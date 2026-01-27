import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface SignatureNotificationRequest {
  draftId: string;
  draftTitle: string;
  signerEmail: string;
  signerName?: string;
  action: 'signed' | 'all_signed' | 'reminder';
  recipientEmail: string;
  recipientName?: string;
  remainingSigners?: string[];
}

serve(async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { 
      draftId, 
      draftTitle, 
      signerEmail,
      signerName,
      action, 
      recipientEmail,
      recipientName,
      remainingSigners
    }: SignatureNotificationRequest = await req.json();

    let subject = '';
    let htmlContent = '';
    const baseUrl = Deno.env.get("SITE_URL") || "https://your-app.lovable.app";

    switch (action) {
      case 'signed':
        subject = `Signature Received: ${draftTitle}`;
        htmlContent = `
          <h1>Signature Received</h1>
          <p>Hello ${recipientName || 'there'},</p>
          <p><strong>${signerName || signerEmail}</strong> has signed the agreement: <strong>${draftTitle}</strong></p>
          ${remainingSigners && remainingSigners.length > 0 ? `
            <p><strong>Remaining signers:</strong></p>
            <ul>
              ${remainingSigners.map(s => `<li>${s}</li>`).join('')}
            </ul>
          ` : '<p>All parties have now signed the agreement!</p>'}
          <a href="${baseUrl}/smart-licensing-agreement?draft=${draftId}" 
             style="display: inline-block; background-color: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;">
            View Agreement
          </a>
        `;
        break;

      case 'all_signed':
        subject = `✅ Agreement Fully Signed: ${draftTitle}`;
        htmlContent = `
          <h1>🎉 Agreement Fully Signed!</h1>
          <p>Hello ${recipientName || 'there'},</p>
          <p>All parties have signed the agreement: <strong>${draftTitle}</strong></p>
          <p>The agreement is now complete and legally binding. You can download the signed certificate from the agreement page.</p>
          <a href="${baseUrl}/smart-licensing-agreement?draft=${draftId}" 
             style="display: inline-block; background-color: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;">
            View & Download Certificate
          </a>
          <p style="margin-top: 24px; color: #6b7280; font-size: 14px;">
            This agreement has been cryptographically verified and timestamped.
          </p>
        `;
        break;

      case 'reminder':
        subject = `Reminder: Your Signature Required - ${draftTitle}`;
        htmlContent = `
          <h1>Signature Reminder</h1>
          <p>Hello ${recipientName || 'there'},</p>
          <p>This is a friendly reminder that your signature is still required for the agreement: <strong>${draftTitle}</strong></p>
          <p>Other parties are waiting for your signature to complete the agreement.</p>
          <a href="${baseUrl}/smart-licensing-agreement?draft=${draftId}" 
             style="display: inline-block; background-color: #f59e0b; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;">
            Sign Now
          </a>
        `;
        break;

      default:
        throw new Error(`Unknown action: ${action}`);
    }

    const emailResponse = await resend.emails.send({
      from: "SLA Signatures <onboarding@resend.dev>",
      to: [recipientEmail],
      subject,
      html: htmlContent,
    });

    console.log("Signature notification sent:", emailResponse);

    return new Response(JSON.stringify({ success: true, emailResponse }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error sending signature notification:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
});
