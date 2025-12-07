import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface MentionNotificationRequest {
  mentionedEmail: string;
  mentionerName: string;
  draftTitle: string;
  stepName: string;
  commentContent: string;
  draftUrl: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { 
      mentionedEmail, 
      mentionerName, 
      draftTitle, 
      stepName, 
      commentContent,
      draftUrl 
    }: MentionNotificationRequest = await req.json();

    if (!mentionedEmail || !mentionerName || !draftTitle) {
      throw new Error("Missing required fields");
    }

    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%); color: white; padding: 30px; border-radius: 12px 12px 0 0; }
            .content { background: #f8fafc; padding: 30px; border-radius: 0 0 12px 12px; }
            .comment-box { background: white; border-left: 4px solid #6366f1; padding: 15px; margin: 20px 0; border-radius: 0 8px 8px 0; }
            .button { display: inline-block; background: #6366f1; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; margin-top: 20px; }
            .footer { text-align: center; color: #64748b; font-size: 12px; margin-top: 30px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 style="margin: 0;">You were mentioned in a comment</h1>
            </div>
            <div class="content">
              <p><strong>${mentionerName}</strong> mentioned you in a comment on:</p>
              <p style="font-size: 18px; font-weight: 600; color: #1e293b;">${draftTitle}</p>
              <p style="color: #64748b;">Section: ${stepName}</p>
              
              <div class="comment-box">
                <p style="margin: 0;">${commentContent}</p>
              </div>
              
              <a href="${draftUrl}" class="button">View Comment</a>
              
              <div class="footer">
                <p>This notification was sent from the SLA Agreement Platform.</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    const { data, error } = await resend.emails.send({
      from: "SLA Platform <notifications@lovable.app>",
      to: [mentionedEmail],
      subject: `${mentionerName} mentioned you in "${draftTitle}"`,
      html: emailHtml,
    });

    if (error) {
      console.error("Error sending email:", error);
      throw error;
    }

    console.log("Mention notification sent successfully:", data);

    return new Response(
      JSON.stringify({ success: true, messageId: data?.id }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error("Error in send-mention-notification:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
};

serve(handler);
