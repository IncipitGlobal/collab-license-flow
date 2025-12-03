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

interface WebhookPayload {
  violationId: string;
  severity: string;
  agreementTitle: string;
  violationDescription: string;
  detectedAt: string;
  remediationDeadline: string;
  actualValue?: number;
  expectedValue?: number;
  agreementId: string;
  userId: string;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const payload: WebhookPayload = await req.json();
    console.log('Processing webhook forward request:', payload);

    // Fetch active webhooks for the user that match severity filter
    const { data: webhooks, error: fetchError } = await supabase
      .from('webhook_configurations')
      .select('*')
      .eq('user_id', payload.userId)
      .eq('is_active', true)
      .contains('severity_filter', [payload.severity]);

    if (fetchError) {
      console.error('Error fetching webhooks:', fetchError);
      throw fetchError;
    }

    console.log(`Found ${webhooks?.length || 0} webhooks to forward to`);

    const results = [];

    for (const webhook of webhooks || []) {
      try {
        const webhookPayload = formatWebhookPayload(webhook.webhook_type, payload);
        
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
          ...(webhook.headers || {})
        };

        console.log(`Sending to ${webhook.webhook_type} webhook: ${webhook.name}`);
        
        const response = await fetch(webhook.webhook_url, {
          method: 'POST',
          headers,
          body: JSON.stringify(webhookPayload)
        });

        const success = response.ok;
        
        // Track delivery
        await supabase.from('notification_delivery').insert({
          channel: 'webhook',
          recipient: webhook.webhook_url,
          status: success ? 'delivered' : 'failed',
          attempt_count: 1,
          last_attempt_at: new Date().toISOString(),
          error_message: success ? null : `HTTP ${response.status}`,
          metadata: { webhook_id: webhook.id, webhook_type: webhook.webhook_type }
        });

        results.push({
          webhookId: webhook.id,
          name: webhook.name,
          success,
          status: response.status
        });

        if (!success) {
          console.error(`Webhook ${webhook.name} failed with status ${response.status}`);
        }
      } catch (error) {
        console.error(`Error sending to webhook ${webhook.name}:`, error);
        
        await supabase.from('notification_delivery').insert({
          channel: 'webhook',
          recipient: webhook.webhook_url,
          status: 'failed',
          attempt_count: 1,
          last_attempt_at: new Date().toISOString(),
          error_message: error instanceof Error ? error.message : 'Unknown error',
          metadata: { webhook_id: webhook.id, webhook_type: webhook.webhook_type }
        });

        results.push({
          webhookId: webhook.id,
          name: webhook.name,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }

    return new Response(
      JSON.stringify({ success: true, results }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in forward-webhook:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

function formatWebhookPayload(type: string, payload: WebhookPayload) {
  const severityEmoji = payload.severity === 'critical' ? '🚨' : 
                        payload.severity === 'material' ? '⚠️' : '📋';
  
  switch (type) {
    case 'slack':
      return {
        blocks: [
          {
            type: "header",
            text: {
              type: "plain_text",
              text: `${severityEmoji} SLA Violation Alert`,
              emoji: true
            }
          },
          {
            type: "section",
            fields: [
              { type: "mrkdwn", text: `*Agreement:*\n${payload.agreementTitle}` },
              { type: "mrkdwn", text: `*Severity:*\n${payload.severity.toUpperCase()}` },
              { type: "mrkdwn", text: `*Detected:*\n${new Date(payload.detectedAt).toLocaleString()}` },
              { type: "mrkdwn", text: `*Deadline:*\n${new Date(payload.remediationDeadline).toLocaleString()}` }
            ]
          },
          {
            type: "section",
            text: {
              type: "mrkdwn",
              text: `*Description:*\n${payload.violationDescription}`
            }
          },
          ...(payload.actualValue !== undefined ? [{
            type: "context",
            elements: [
              { type: "mrkdwn", text: `Actual: ${payload.actualValue} | Expected: ${payload.expectedValue}` }
            ]
          }] : [])
        ]
      };

    case 'teams':
      return {
        "@type": "MessageCard",
        "@context": "http://schema.org/extensions",
        "themeColor": payload.severity === 'critical' ? 'FF0000' : 
                      payload.severity === 'material' ? 'FFA500' : '0076D7',
        "summary": `SLA Violation: ${payload.agreementTitle}`,
        "sections": [{
          "activityTitle": `${severityEmoji} SLA Violation Alert`,
          "facts": [
            { "name": "Agreement", "value": payload.agreementTitle },
            { "name": "Severity", "value": payload.severity.toUpperCase() },
            { "name": "Description", "value": payload.violationDescription },
            { "name": "Detected At", "value": new Date(payload.detectedAt).toLocaleString() },
            { "name": "Remediation Deadline", "value": new Date(payload.remediationDeadline).toLocaleString() },
            ...(payload.actualValue !== undefined ? [
              { "name": "Actual Value", "value": String(payload.actualValue) },
              { "name": "Expected Value", "value": String(payload.expectedValue) }
            ] : [])
          ],
          "markdown": true
        }]
      };

    case 'custom':
    default:
      return {
        event: 'sla_violation',
        data: {
          violationId: payload.violationId,
          severity: payload.severity,
          agreementTitle: payload.agreementTitle,
          agreementId: payload.agreementId,
          description: payload.violationDescription,
          detectedAt: payload.detectedAt,
          remediationDeadline: payload.remediationDeadline,
          actualValue: payload.actualValue,
          expectedValue: payload.expectedValue
        },
        timestamp: new Date().toISOString()
      };
  }
}
