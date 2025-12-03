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
    console.log('Starting notification retry process...');

    // Fetch failed notifications that need retry
    const { data: pendingRetries, error: fetchError } = await supabase
      .from('notification_delivery')
      .select('*')
      .in('status', ['failed', 'retrying'])
      .lt('attempt_count', 3)
      .or(`next_retry_at.is.null,next_retry_at.lte.${new Date().toISOString()}`);

    if (fetchError) {
      console.error('Error fetching pending retries:', fetchError);
      throw fetchError;
    }

    console.log(`Found ${pendingRetries?.length || 0} notifications to retry`);

    const results = [];

    for (const delivery of pendingRetries || []) {
      const newAttemptCount = delivery.attempt_count + 1;
      
      // Calculate exponential backoff: 5min, 20min, 1hr
      const backoffMinutes = Math.pow(2, newAttemptCount) * 5;
      const nextRetry = new Date();
      nextRetry.setMinutes(nextRetry.getMinutes() + backoffMinutes);

      try {
        console.log(`Retrying ${delivery.channel} notification (attempt ${newAttemptCount})`);

        let success = false;

        if (delivery.channel === 'email') {
          success = await retryEmailNotification(delivery);
        } else if (delivery.channel === 'webhook') {
          success = await retryWebhookNotification(delivery);
        }

        const newStatus = success ? 'delivered' : 
                          newAttemptCount >= delivery.max_attempts ? 'failed' : 'retrying';

        await supabase
          .from('notification_delivery')
          .update({
            status: newStatus,
            attempt_count: newAttemptCount,
            last_attempt_at: new Date().toISOString(),
            next_retry_at: success ? null : nextRetry.toISOString(),
            error_message: success ? null : delivery.error_message
          })
          .eq('id', delivery.id);

        results.push({
          deliveryId: delivery.id,
          channel: delivery.channel,
          attempt: newAttemptCount,
          success,
          newStatus
        });

      } catch (error) {
        console.error(`Retry failed for delivery ${delivery.id}:`, error);
        
        await supabase
          .from('notification_delivery')
          .update({
            status: newAttemptCount >= delivery.max_attempts ? 'failed' : 'retrying',
            attempt_count: newAttemptCount,
            last_attempt_at: new Date().toISOString(),
            next_retry_at: nextRetry.toISOString(),
            error_message: error instanceof Error ? error.message : 'Unknown error'
          })
          .eq('id', delivery.id);

        results.push({
          deliveryId: delivery.id,
          channel: delivery.channel,
          attempt: newAttemptCount,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }

    console.log('Notification retry process completed');

    return new Response(
      JSON.stringify({ success: true, processed: results.length, results }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in retry-notifications:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

async function retryEmailNotification(delivery: any): Promise<boolean> {
  const metadata = delivery.metadata || {};
  
  if (!metadata.emailPayload) {
    console.log('No email payload stored for retry');
    return false;
  }

  const response = await fetch(
    `${Deno.env.get('SUPABASE_URL')}/functions/v1/send-violation-notification`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')}`,
      },
      body: JSON.stringify(metadata.emailPayload)
    }
  );

  return response.ok;
}

async function retryWebhookNotification(delivery: any): Promise<boolean> {
  const metadata = delivery.metadata || {};
  
  if (!metadata.webhookPayload) {
    console.log('No webhook payload stored for retry');
    return false;
  }

  const response = await fetch(delivery.recipient, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(metadata.headers || {})
    },
    body: JSON.stringify(metadata.webhookPayload)
  });

  return response.ok;
}
