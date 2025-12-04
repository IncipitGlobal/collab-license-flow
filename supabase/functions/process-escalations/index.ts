import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { Resend } from "npm:resend@2.0.0";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const resendApiKey = Deno.env.get('RESEND_API_KEY');

const supabase = createClient(supabaseUrl, supabaseServiceKey);

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log('Starting escalation check...');

    // Get all unresolved violations
    const { data: violations, error: violationsError } = await supabase
      .from('sla_violations')
      .select(`
        *,
        sla_agreements!inner(user_id, agreement_data)
      `)
      .eq('is_resolved', false);

    if (violationsError) {
      throw new Error(`Error fetching violations: ${violationsError.message}`);
    }

    if (!violations || violations.length === 0) {
      console.log('No unresolved violations found');
      return new Response(
        JSON.stringify({ message: 'No violations to escalate', escalated: 0 }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Found ${violations.length} unresolved violations`);

    let escalatedCount = 0;

    for (const violation of violations) {
      const userId = violation.sla_agreements.user_id;
      const detectedAt = new Date(violation.detected_at);
      const hoursElapsed = (Date.now() - detectedAt.getTime()) / (1000 * 60 * 60);

      // Get escalation rules for this user
      const { data: rules, error: rulesError } = await supabase
        .from('escalation_rules')
        .select('*')
        .eq('user_id', userId)
        .eq('is_active', true)
        .eq('severity_trigger', violation.severity)
        .order('escalation_level', { ascending: true });

      if (rulesError || !rules || rules.length === 0) {
        continue;
      }

      // Check which escalation level should be triggered
      for (const rule of rules) {
        if (hoursElapsed < rule.timeout_hours) {
          continue;
        }

        // Check if this escalation has already been done
        const { data: existingEscalation } = await supabase
          .from('escalation_history')
          .select('id')
          .eq('violation_id', violation.id)
          .eq('rule_id', rule.id)
          .single();

        if (existingEscalation) {
          continue;
        }

        console.log(`Escalating violation ${violation.id} to level ${rule.escalation_level}`);

        // Create escalation history record
        const { error: historyError } = await supabase
          .from('escalation_history')
          .insert({
            violation_id: violation.id,
            rule_id: rule.id,
            escalated_to: rule.escalation_email,
            escalation_level: rule.escalation_level,
            notification_sent: false
          });

        if (historyError) {
          console.error('Error creating escalation history:', historyError);
          continue;
        }

        // Send escalation email
        if (resendApiKey) {
          const resend = new Resend(resendApiKey);
          
          const agreementData = violation.sla_agreements.agreement_data as any;
          const agreementTitle = agreementData?.agreementTitle || 'SLA Agreement';

          try {
            await resend.emails.send({
              from: 'SLA Monitor <onboarding@resend.dev>',
              to: [rule.escalation_email],
              subject: `🚨 ESCALATION Level ${rule.escalation_level}: Unresolved ${violation.severity} SLA Violation`,
              html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
                  <div style="background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%); color: white; padding: 20px; border-radius: 8px 8px 0 0;">
                    <h1 style="margin: 0; font-size: 24px;">⚠️ Escalation Notice - Level ${rule.escalation_level}</h1>
                    <p style="margin: 10px 0 0 0; opacity: 0.9;">This violation requires immediate attention</p>
                  </div>
                  
                  <div style="background: #fef2f2; padding: 20px; border: 1px solid #fecaca;">
                    <h2 style="color: #991b1b; margin-top: 0;">Violation Details</h2>
                    <table style="width: 100%; border-collapse: collapse;">
                      <tr>
                        <td style="padding: 8px 0; color: #666;"><strong>Agreement:</strong></td>
                        <td style="padding: 8px 0;">${agreementTitle}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #666;"><strong>Severity:</strong></td>
                        <td style="padding: 8px 0;">
                          <span style="background: #dc2626; color: white; padding: 4px 12px; border-radius: 4px; text-transform: uppercase;">
                            ${violation.severity}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #666;"><strong>Description:</strong></td>
                        <td style="padding: 8px 0;">${violation.violation_description}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #666;"><strong>Detected:</strong></td>
                        <td style="padding: 8px 0;">${new Date(violation.detected_at).toLocaleString()}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #666;"><strong>Hours Unresolved:</strong></td>
                        <td style="padding: 8px 0;">${Math.round(hoursElapsed)} hours</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #666;"><strong>Escalation Level:</strong></td>
                        <td style="padding: 8px 0;">${rule.escalation_level}</td>
                      </tr>
                    </table>
                  </div>
                  
                  <div style="background: #fff; padding: 20px; border: 1px solid #e5e7eb; border-top: 0; border-radius: 0 0 8px 8px;">
                    <p style="color: #374151; margin: 0;">
                      This violation has exceeded the ${rule.timeout_hours}-hour threshold and requires your immediate attention.
                    </p>
                  </div>
                </div>
              `,
            });

            // Update escalation history to mark notification as sent
            await supabase
              .from('escalation_history')
              .update({ notification_sent: true })
              .eq('violation_id', violation.id)
              .eq('rule_id', rule.id);

            console.log(`Escalation email sent to ${rule.escalation_email}`);
            escalatedCount++;
          } catch (emailError) {
            console.error('Error sending escalation email:', emailError);
          }
        }
      }
    }

    console.log(`Escalation check complete. Escalated ${escalatedCount} violations.`);

    return new Response(
      JSON.stringify({ 
        message: 'Escalation check complete', 
        escalated: escalatedCount,
        totalViolations: violations.length
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in escalation check:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
