import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import React from 'npm:react@18.3.1';
import { Resend } from "npm:resend@4.0.0";
import { renderAsync } from 'npm:@react-email/components@0.0.22';
import { CriticalViolationEmail } from './_templates/violation-critical.tsx';
import { MaterialViolationEmail } from './_templates/violation-material.tsx';
import { MinorViolationEmail } from './_templates/violation-minor.tsx';

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ViolationNotificationRequest {
  severity: 'minor' | 'material' | 'critical';
  agreementTitle: string;
  violationDescription: string;
  detectedAt: string;
  remediationDeadline: string;
  actualValue?: number;
  expectedValue?: number;
  recipientEmail: string;
  recipientName: string;
  agreementId: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const {
      severity,
      agreementTitle,
      violationDescription,
      detectedAt,
      remediationDeadline,
      actualValue,
      expectedValue,
      recipientEmail,
      recipientName,
      agreementId,
    }: ViolationNotificationRequest = await req.json();

    console.log('Sending violation notification:', {
      severity,
      agreementTitle,
      recipientEmail,
    });

    const dashboardUrl = Deno.env.get('SUPABASE_URL')?.replace('supabase.co', 'lovable.app') || 'https://app.lovable.app';

    // Select template based on severity
    let emailHtml: string;
    let subject: string;
    
    const emailProps = {
      agreementTitle,
      violationDescription,
      detectedAt,
      remediationDeadline,
      actualValue,
      expectedValue,
      recipientName,
      agreementId,
      dashboardUrl,
    };

    switch (severity) {
      case 'critical':
        emailHtml = await renderAsync(
          React.createElement(CriticalViolationEmail, emailProps)
        );
        subject = '🚨 CRITICAL SLA Violation - Immediate Action Required';
        break;
      
      case 'material':
        emailHtml = await renderAsync(
          React.createElement(MaterialViolationEmail, emailProps)
        );
        subject = '⚠️ Material SLA Violation - Action Required';
        break;
      
      case 'minor':
      default:
        emailHtml = await renderAsync(
          React.createElement(MinorViolationEmail, emailProps)
        );
        subject = '⚡ SLA Condition Alert - Please Review';
        break;
    }

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: 'SLA Monitor <onboarding@resend.dev>',
      to: [recipientEmail],
      subject,
      html: emailHtml,
    });

    if (error) {
      console.error('Resend error:', error);
      throw error;
    }

    console.log('Email sent successfully:', data);

    return new Response(
      JSON.stringify({ 
        success: true, 
        emailId: data?.id,
        severity,
        recipientEmail 
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-violation-notification:", error);
    return new Response(
      JSON.stringify({ 
        error: error.message,
        details: error.toString() 
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
