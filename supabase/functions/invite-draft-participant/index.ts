import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface InvitationRequest {
  email: string;
  role: string;
  invitationToken: string;
  draftId: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Get user from auth header
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      throw new Error("No authorization header");
    }

    const { data: { user }, error: userError } = await supabaseClient.auth.getUser(
      authHeader.replace("Bearer ", "")
    );

    if (userError || !user) {
      throw new Error("Unauthorized");
    }

    const { email, role, invitationToken, draftId }: InvitationRequest = await req.json();

    console.log(`Processing invitation for ${email} to draft ${draftId}`);

    // Get draft details
    const { data: draft, error: draftError } = await supabaseClient
      .from("sla_drafts")
      .select("title")
      .eq("id", draftId)
      .single();

    if (draftError) {
      console.error("Error fetching draft:", draftError);
      throw new Error("Draft not found");
    }

    // Get inviter details
    const { data: inviterProfile } = await supabaseClient.auth.admin.getUserById(user.id);
    const inviterEmail = inviterProfile.user?.email || "A colleague";

    const acceptUrl = `${Deno.env.get("SUPABASE_URL")?.replace(".supabase.co", ".lovable.app")}/accept-invitation?token=${invitationToken}`;

    const roleDescriptions: Record<string, string> = {
      viewer: "view the agreement",
      editor: "view and edit the agreement",
      reviewer: "review and comment on the agreement",
      signer: "review and sign the agreement"
    };

    const emailResponse = await resend.emails.send({
      from: "SLA Platform <onboarding@resend.dev>",
      to: [email],
      subject: `You've been invited to collaborate on "${draft.title}"`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">You're Invited!</h1>
          </div>
          
          <div style="background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px;">
            <p style="margin-top: 0;">Hi there,</p>
            
            <p><strong>${inviterEmail}</strong> has invited you to collaborate on an SLA agreement:</p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #e5e7eb; margin: 20px 0;">
              <h2 style="margin: 0 0 10px 0; color: #111;">${draft.title}</h2>
              <p style="margin: 0; color: #666;">
                <strong>Your role:</strong> <span style="background: #667eea; color: white; padding: 2px 8px; border-radius: 4px; font-size: 12px; text-transform: uppercase;">${role}</span>
              </p>
              <p style="margin: 10px 0 0 0; color: #666; font-size: 14px;">
                You will be able to ${roleDescriptions[role] || "access the agreement"}.
              </p>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${acceptUrl}" style="display: inline-block; background: #667eea; color: white; padding: 14px 32px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px;">
                Accept Invitation
              </a>
            </div>
            
            <p style="font-size: 14px; color: #666;">
              This invitation will expire in 7 days. If you didn't expect this invitation, you can safely ignore this email.
            </p>
            
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
            
            <p style="font-size: 12px; color: #999; margin-bottom: 0;">
              This email was sent by the SLA Management Platform.
            </p>
          </div>
        </body>
        </html>
      `,
    });

    console.log("Email sent successfully:", emailResponse);

    return new Response(JSON.stringify({ success: true, emailResponse }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error in invite-draft-participant:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
