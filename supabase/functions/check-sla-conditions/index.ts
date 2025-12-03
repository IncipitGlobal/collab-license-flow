import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log('Starting SLA condition check...');

    // Fetch all active SLA agreements with their conditions
    const { data: agreements, error: fetchError } = await supabase
      .from('sla_agreements')
      .select(`
        *,
        sla_conditions (*)
      `)
      .eq('status', 'active');

    if (fetchError) {
      console.error('Error fetching agreements:', fetchError);
      throw fetchError;
    }

    console.log(`Found ${agreements?.length || 0} active agreements to check`);

    const results = [];

    if (agreements) {
      for (const agreement of agreements) {
        console.log(`Checking agreement ${agreement.id}`);
        
        const conditions = agreement.sla_conditions || [];
        
        for (const condition of conditions) {
          if (!condition.is_active) continue;

          const checkResult = await checkCondition(agreement, condition);
          results.push({
            agreementId: agreement.id,
            conditionId: condition.id,
            status: checkResult.status,
            details: checkResult.description
          });

          // Log the check result
          const { error: insertError } = await supabase
            .from('condition_checks')
            .insert({
              condition_id: condition.id,
              agreement_id: agreement.id,
              status: checkResult.status,
              actual_value: checkResult.actualValue,
              expected_value: checkResult.expectedValue,
              metadata: checkResult.metadata
            });

          if (insertError) {
            console.error('Error inserting check result:', insertError);
          }

          // Create violation if condition not met
          if (checkResult.status === 'not_met' && checkResult.severity) {
            console.log(`Creating violation for condition ${condition.id}`);
            
            const remediationDays = agreement.agreement_data?.remediationPeriodDays || 30;
            const remediationDeadline = new Date();
            remediationDeadline.setDate(remediationDeadline.getDate() + remediationDays);

            const { error: violationError } = await supabase
              .from('sla_violations')
              .insert({
                agreement_id: agreement.id,
                condition_id: condition.id,
                severity: checkResult.severity,
                violation_description: checkResult.description,
                remediation_deadline: remediationDeadline.toISOString()
              });

            if (violationError) {
              console.error('Error creating violation:', violationError);
            } else {
              // Send email notification
              console.log('Sending email notification for violation');
              try {
                await sendViolationNotification(
                  agreement,
                  checkResult.severity,
                  checkResult.description,
                  remediationDeadline.toISOString(),
                  checkResult.actualValue,
                  checkResult.expectedValue
                );
              } catch (emailError) {
                console.error('Failed to send email notification:', emailError);
                // Don't fail the entire process if email fails
              }
            }
          }
        }

        // Update last checked timestamp
        await supabase
          .from('sla_agreements')
          .update({ last_checked_at: new Date().toISOString() })
          .eq('id', agreement.id);
      }
    }

    console.log('SLA condition check completed');

    return new Response(
      JSON.stringify({ 
        success: true,
        checked: agreements?.length || 0,
        results 
      }), 
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Error in check-sla-conditions:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Unknown error' 
      }), 
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});

// Send violation notification via email with retry tracking
async function sendViolationNotification(
  agreement: any,
  severity: string,
  violationDescription: string,
  remediationDeadline: string,
  actualValue?: number,
  expectedValue?: number
) {
  const agreementData = agreement.agreement_data;
  
  // Extract email addresses from agreement parties
  const parties = agreementData?.parties || [];
  
  for (const party of parties) {
    if (party.email) {
      const emailPayload = {
        severity,
        agreementTitle: agreementData.agreementTitle || 'Smart Licensing Agreement',
        violationDescription,
        detectedAt: new Date().toISOString(),
        remediationDeadline,
        actualValue,
        expectedValue,
        recipientEmail: party.email,
        recipientName: party.legalName || party.role,
        agreementId: agreement.id,
      };

      try {
        const response = await fetch(
          `${Deno.env.get('SUPABASE_URL')}/functions/v1/send-violation-notification`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')}`,
            },
            body: JSON.stringify(emailPayload),
          }
        );

        const deliveryStatus = response.ok ? 'delivered' : 'failed';
        const errorMessage = response.ok ? null : `HTTP ${response.status}`;

        // Track email delivery
        await supabase.from('notification_delivery').insert({
          channel: 'email',
          recipient: party.email,
          status: deliveryStatus,
          attempt_count: 1,
          last_attempt_at: new Date().toISOString(),
          next_retry_at: response.ok ? null : new Date(Date.now() + 5 * 60 * 1000).toISOString(),
          error_message: errorMessage,
          metadata: { emailPayload }
        });

        if (!response.ok) {
          console.error(`Failed to send email to ${party.email}:`, await response.text());
        } else {
          console.log(`Notification email sent to ${party.email}`);
        }
      } catch (error) {
        console.error(`Error sending email to ${party.email}:`, error);
        
        // Track failed delivery for retry
        await supabase.from('notification_delivery').insert({
          channel: 'email',
          recipient: party.email,
          status: 'failed',
          attempt_count: 1,
          last_attempt_at: new Date().toISOString(),
          next_retry_at: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
          error_message: error instanceof Error ? error.message : 'Unknown error',
          metadata: { emailPayload }
        });
      }
    }
  }

  // Forward to webhooks
  if (agreement.user_id) {
    try {
      await fetch(
        `${Deno.env.get('SUPABASE_URL')}/functions/v1/forward-webhook`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')}`,
          },
          body: JSON.stringify({
            violationId: `violation-${Date.now()}`,
            severity,
            agreementTitle: agreementData.agreementTitle || 'Smart Licensing Agreement',
            violationDescription,
            detectedAt: new Date().toISOString(),
            remediationDeadline,
            actualValue,
            expectedValue,
            agreementId: agreement.id,
            userId: agreement.user_id
          }),
        }
      );
      console.log('Webhook forwarding triggered');
    } catch (error) {
      console.error('Error triggering webhook forward:', error);
    }
  }
}

// Check specific condition logic
async function checkCondition(agreement: any, condition: any) {
  const { condition_type, condition_config } = condition;
  
  console.log(`Checking condition type: ${condition_type}`);
  
  switch (condition_type) {
    case 'payment_deadline':
      return await checkPaymentDeadline(agreement, condition_config);
    
    case 'kpi_target':
      return await checkKPITarget(agreement, condition_config);
    
    case 'quality_standard':
      return await checkQualityStandard(agreement, condition_config);
    
    case 'reporting_deadline':
      return await checkReportingDeadline(agreement, condition_config);
    
    case 'revenue_threshold':
      return await checkRevenueThreshold(agreement, condition_config);
    
    default:
      return { 
        status: 'pending', 
        description: `Unknown condition type: ${condition_type}`,
        actualValue: null,
        expectedValue: null
      };
  }
}

// Check if payment deadlines are being met
async function checkPaymentDeadline(agreement: any, config: any) {
  const { data: metrics } = await supabase
    .from('agreement_metrics')
    .select('*')
    .eq('agreement_id', agreement.id)
    .eq('metric_name', 'payment_received')
    .order('recorded_at', { ascending: false })
    .limit(1);

  const daysSinceLastPayment = metrics && metrics.length > 0
    ? Math.floor((Date.now() - new Date(metrics[0].recorded_at).getTime()) / (1000 * 60 * 60 * 24))
    : 999;

  const maxDays = config.max_days_overdue || 30;

  if (daysSinceLastPayment > maxDays) {
    return {
      status: 'not_met',
      severity: daysSinceLastPayment > maxDays * 2 ? 'critical' : 'material',
      description: `Payment overdue by ${daysSinceLastPayment} days (threshold: ${maxDays} days)`,
      actualValue: daysSinceLastPayment,
      expectedValue: maxDays,
      metadata: { lastPayment: metrics?.[0]?.recorded_at }
    };
  }

  return { 
    status: 'met', 
    description: 'Payment schedule on track',
    actualValue: daysSinceLastPayment, 
    expectedValue: maxDays 
  };
}

// Check KPI targets
async function checkKPITarget(agreement: any, config: any) {
  const { data: metrics } = await supabase
    .from('agreement_metrics')
    .select('*')
    .eq('agreement_id', agreement.id)
    .eq('metric_name', config.metric_name || 'Monthly Sales')
    .order('recorded_at', { ascending: false })
    .limit(1);

  if (!metrics || metrics.length === 0) {
    return {
      status: 'warning',
      severity: 'minor',
      description: `No data available for metric: ${config.metric_name}`,
      actualValue: null,
      expectedValue: config.target || 0
    };
  }

  const currentValue = metrics[0].metric_value;
  const target = config.target || 0;
  const percentage = (currentValue / target) * 100;

  if (percentage < 70) {
    return {
      status: 'not_met',
      severity: percentage < 50 ? 'critical' : 'material',
      description: `${config.metric_name} is ${percentage.toFixed(1)}% of target (${currentValue} / ${target})`,
      actualValue: currentValue,
      expectedValue: target
    };
  }

  return { 
    status: percentage >= 100 ? 'met' : 'warning',
    description: `${config.metric_name} at ${percentage.toFixed(1)}% of target`,
    actualValue: currentValue,
    expectedValue: target
  };
}

// Check quality standards
async function checkQualityStandard(agreement: any, config: any) {
  const { data: metrics } = await supabase
    .from('agreement_metrics')
    .select('*')
    .eq('agreement_id', agreement.id)
    .eq('metric_name', 'quality_score')
    .order('recorded_at', { ascending: false })
    .limit(1);

  const minScore = config.minimum_score || 80;
  const currentScore = metrics?.[0]?.metric_value || 0;

  if (currentScore < minScore) {
    return {
      status: 'not_met',
      severity: currentScore < minScore * 0.8 ? 'material' : 'minor',
      description: `Quality score ${currentScore} below minimum ${minScore}`,
      actualValue: currentScore,
      expectedValue: minScore
    };
  }

  return {
    status: 'met',
    description: `Quality standard met (${currentScore}/${minScore})`,
    actualValue: currentScore,
    expectedValue: minScore
  };
}

// Check reporting deadlines
async function checkReportingDeadline(agreement: any, config: any) {
  const { data: metrics } = await supabase
    .from('agreement_metrics')
    .select('*')
    .eq('agreement_id', agreement.id)
    .eq('metric_name', 'report_submitted')
    .order('recorded_at', { ascending: false })
    .limit(1);

  const daysSinceLastReport = metrics && metrics.length > 0
    ? Math.floor((Date.now() - new Date(metrics[0].recorded_at).getTime()) / (1000 * 60 * 60 * 24))
    : 999;

  const maxDays = config.reporting_frequency_days || 30;

  if (daysSinceLastReport > maxDays) {
    return {
      status: 'not_met',
      severity: 'material',
      description: `Report overdue by ${daysSinceLastReport - maxDays} days`,
      actualValue: daysSinceLastReport,
      expectedValue: maxDays
    };
  }

  return {
    status: 'met',
    description: 'Reporting schedule current',
    actualValue: daysSinceLastReport,
    expectedValue: maxDays
  };
}

// Check revenue thresholds
async function checkRevenueThreshold(agreement: any, config: any) {
  const { data: metrics } = await supabase
    .from('agreement_metrics')
    .select('*')
    .eq('agreement_id', agreement.id)
    .eq('metric_name', 'revenue')
    .order('recorded_at', { ascending: false })
    .limit(1);

  const currentRevenue = metrics?.[0]?.metric_value || 0;
  const minimumRevenue = config.minimum_revenue || 0;

  if (currentRevenue < minimumRevenue) {
    return {
      status: 'not_met',
      severity: 'material',
      description: `Revenue ${currentRevenue} below minimum ${minimumRevenue}`,
      actualValue: currentRevenue,
      expectedValue: minimumRevenue
    };
  }

  return {
    status: 'met',
    description: `Revenue threshold met ($${currentRevenue.toLocaleString()})`,
    actualValue: currentRevenue,
    expectedValue: minimumRevenue
  };
}
