import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ApprovalNotificationRequest {
  draftId: string;
  draftTitle: string;
  recipientEmail: string;
  recipientName: string;
  action: 'request' | 'approved' | 'rejected' | 'all_approved' | 'changes_requested';
  actorEmail?: string;
  rejectionReason?: string;
}

serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { 
      draftId, 
      draftTitle, 
      recipientEmail, 
      recipientName, 
      action, 
      actorEmail,
      rejectionReason 
    }: ApprovalNotificationRequest = await req.json();

    let subject = '';
    let htmlContent = '';
    const baseUrl = Deno.env.get("SITE_URL") || "https://your-app.lovable.app";

    switch (action) {
      case 'request':
        subject = `Approval Required: ${draftTitle}`;
        htmlContent = `
          <h1>Approval Request</h1>
          <p>Hello ${recipientName},</p>
          <p>Your approval is required for the agreement: <strong>${draftTitle}</strong></p>
          <p>Please review and provide your approval or feedback.</p>
          <a href="${baseUrl}/smart-licensing-agreement?draft=${draftId}" 
             style="display: inline-block; background-color: #6366f1; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;">
            Review Agreement
          </a>
          <p style="margin-top: 24px; color: #6b7280; font-size: 14px;">
            If you have any questions, please contact the agreement owner.
          </p>
        `;
        break;

      case 'approved':
        subject = `Approval Received: ${draftTitle}`;
        htmlContent = `
          <h1>Approval Received</h1>
          <p>Hello ${recipientName},</p>
          <p><strong>${actorEmail}</strong> has approved the agreement: <strong>${draftTitle}</strong></p>
          <a href="${baseUrl}/smart-licensing-agreement?draft=${draftId}" 
             style="display: inline-block; background-color: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;">
            View Agreement Status
          </a>
        `;
        break;

      case 'rejected':
        subject = `Approval Declined: ${draftTitle}`;
        htmlContent = `
          <h1>Approval Declined</h1>
          <p>Hello ${recipientName},</p>
          <p><strong>${actorEmail}</strong> has declined the agreement: <strong>${draftTitle}</strong></p>
          ${rejectionReason ? `<p><strong>Reason:</strong> ${rejectionReason}</p>` : ''}
          <a href="${baseUrl}/smart-licensing-agreement?draft=${draftId}" 
             style="display: inline-block; background-color: #ef4444; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;">
            View Agreement
          </a>
        `;
        break;

      case 'changes_requested':
        subject = `Changes Requested: ${draftTitle}`;
        htmlContent = `
          <h1>Changes Requested</h1>
          <p>Hello ${recipientName},</p>
          <p><strong>${actorEmail}</strong> has requested changes to the agreement: <strong>${draftTitle}</strong></p>
          ${rejectionReason ? `<p><strong>Feedback:</strong> ${rejectionReason}</p>` : ''}
          <a href="${baseUrl}/smart-licensing-agreement?draft=${draftId}" 
             style="display: inline-block; background-color: #f59e0b; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;">
            Review Feedback
          </a>
        `;
        break;

      case 'all_approved':
        subject = `✅ All Approvals Received: ${draftTitle}`;
        htmlContent = `
          <h1>Agreement Fully Approved!</h1>
          <p>Hello ${recipientName},</p>
          <p>All parties have approved the agreement: <strong>${draftTitle}</strong></p>
          <p>The agreement is now ready for signature collection.</p>
          <a href="${baseUrl}/smart-licensing-agreement?draft=${draftId}" 
             style="display: inline-block; background-color: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;">
            Proceed to Signatures
          </a>
        `;
        break;

      default:
        throw new Error(`Unknown action: ${action}`);
    }

    const emailResponse = await resend.emails.send({
      from: "SLA Notifications <onboarding@resend.dev>",
      to: [recipientEmail],
      subject,
      html: htmlContent,
    });

    console.log("Approval notification sent:", emailResponse);

    return new Response(JSON.stringify({ success: true, emailResponse }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error sending approval notification:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
