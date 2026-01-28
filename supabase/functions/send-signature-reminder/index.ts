import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface ReminderPayload {
  draftId: string;
  draftTitle: string;
  recipientEmail: string;
  recipientName?: string;
  daysWaiting?: number;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Check if this is a cron job (no body) or manual trigger
    let remindersToSend: ReminderPayload[] = [];
    
    const contentType = req.headers.get("content-type");
    if (contentType?.includes("application/json")) {
      const body = await req.json();
      
      if (body.manual && body.draftId) {
        // Manual trigger for a specific draft
        remindersToSend = [{
          draftId: body.draftId,
          draftTitle: body.draftTitle || 'Agreement',
          recipientEmail: body.recipientEmail,
          recipientName: body.recipientName,
          daysWaiting: body.daysWaiting
        }];
      }
    } else {
      // Cron job: find all pending reminders
      const now = new Date();
      
      const { data: pendingReminders, error: reminderError } = await supabase
        .from('signature_reminders')
        .select(`
          id,
          draft_id,
          participant_id,
          reminders_sent,
          max_reminders,
          last_reminder_sent_at
        `)
        .eq('is_active', true)
        .lte('next_reminder_at', now.toISOString());

      if (reminderError) {
        console.error('Error fetching reminders:', reminderError);
        throw reminderError;
      }

      if (pendingReminders && pendingReminders.length > 0) {
        for (const reminder of pendingReminders) {
          // Check if participant has already signed
          const { data: existingSignature } = await supabase
            .from('draft_signatures')
            .select('id')
            .eq('draft_id', reminder.draft_id)
            .eq('participant_id', reminder.participant_id)
            .single();

          if (existingSignature) {
            // Deactivate reminder since they've signed
            await supabase
              .from('signature_reminders')
              .update({ is_active: false })
              .eq('id', reminder.id);
            continue;
          }

          // Check max reminders
          if (reminder.reminders_sent >= (reminder.max_reminders || 5)) {
            await supabase
              .from('signature_reminders')
              .update({ is_active: false })
              .eq('id', reminder.id);
            continue;
          }

          // Get participant and draft info
          const { data: participant } = await supabase
            .from('sla_draft_participants')
            .select('email, role')
            .eq('id', reminder.participant_id)
            .single();

          const { data: draft } = await supabase
            .from('sla_drafts')
            .select('title')
            .eq('id', reminder.draft_id)
            .single();

          if (participant && draft) {
            const daysSinceLastReminder = reminder.last_reminder_sent_at 
              ? Math.floor((now.getTime() - new Date(reminder.last_reminder_sent_at).getTime()) / (1000 * 60 * 60 * 24))
              : 0;

            remindersToSend.push({
              draftId: reminder.draft_id,
              draftTitle: draft.title,
              recipientEmail: participant.email,
              recipientName: participant.email.split('@')[0],
              daysWaiting: daysSinceLastReminder
            });

            // Update reminder record
            const nextReminder = new Date();
            nextReminder.setHours(nextReminder.getHours() + 24); // Default 24 hours

            await supabase
              .from('signature_reminders')
              .update({
                last_reminder_sent_at: now.toISOString(),
                next_reminder_at: nextReminder.toISOString(),
                reminders_sent: (reminder.reminders_sent || 0) + 1
              })
              .eq('id', reminder.id);
          }
        }
      }
    }

    // Send emails
    const results = [];
    for (const reminder of remindersToSend) {
      try {
        const emailResponse = await resend.emails.send({
          from: "Agreements <noreply@lovable.app>",
          to: [reminder.recipientEmail],
          subject: `Reminder: Your Signature is Required - ${reminder.draftTitle}`,
          html: `
            <!DOCTYPE html>
            <html>
            <head>
              <meta charset="utf-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
            </head>
            <body style="font-family: 'Segoe UI', Arial, sans-serif; background-color: #f4f4f5; margin: 0; padding: 20px;">
              <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                <div style="background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); padding: 32px; text-align: center;">
                  <h1 style="color: white; margin: 0; font-size: 24px;">Signature Reminder</h1>
                </div>
                <div style="padding: 32px;">
                  <p style="color: #374151; font-size: 16px; line-height: 1.6;">
                    Hi ${reminder.recipientName || 'there'},
                  </p>
                  <p style="color: #374151; font-size: 16px; line-height: 1.6;">
                    This is a friendly reminder that your signature is still needed on the following agreement:
                  </p>
                  <div style="background: #f9fafb; border-radius: 8px; padding: 20px; margin: 24px 0; border-left: 4px solid #6366f1;">
                    <h3 style="margin: 0 0 8px 0; color: #111827;">${reminder.draftTitle}</h3>
                    ${reminder.daysWaiting ? `<p style="margin: 0; color: #6b7280; font-size: 14px;">Awaiting your signature for ${reminder.daysWaiting} day(s)</p>` : ''}
                  </div>
                  <p style="color: #374151; font-size: 16px; line-height: 1.6;">
                    Please sign the agreement at your earliest convenience to finalize the process.
                  </p>
                  <div style="text-align: center; margin-top: 32px;">
                    <a href="${Deno.env.get("SITE_URL") || "https://collab-license-flow.lovable.app"}/smart-licensing-agreement?draft=${reminder.draftId}" 
                       style="background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; display: inline-block;">
                      Sign Agreement Now
                    </a>
                  </div>
                </div>
                <div style="background: #f9fafb; padding: 20px; text-align: center; border-top: 1px solid #e5e7eb;">
                  <p style="margin: 0; color: #9ca3af; font-size: 12px;">
                    This is an automated reminder. If you've already signed, please disregard this email.
                  </p>
                </div>
              </div>
            </body>
            </html>
          `,
        });

        results.push({ email: reminder.recipientEmail, success: true, id: emailResponse.id });
        console.log(`Reminder sent to ${reminder.recipientEmail}`);
      } catch (emailError) {
        console.error(`Failed to send reminder to ${reminder.recipientEmail}:`, emailError);
        results.push({ email: reminder.recipientEmail, success: false, error: String(emailError) });
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        remindersProcessed: remindersToSend.length,
        results 
      }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error: any) {
    console.error("Error in send-signature-reminder:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
