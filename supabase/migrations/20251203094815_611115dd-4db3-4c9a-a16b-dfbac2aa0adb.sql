-- Webhook configurations for external notifications
CREATE TABLE public.webhook_configurations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  name TEXT NOT NULL,
  webhook_type TEXT NOT NULL CHECK (webhook_type IN ('slack', 'teams', 'custom')),
  webhook_url TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  severity_filter TEXT[] DEFAULT ARRAY['critical', 'material'],
  headers JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Violation resolution workflow
CREATE TABLE public.violation_resolutions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  violation_id UUID NOT NULL REFERENCES sla_violations(id),
  resolution_type TEXT NOT NULL CHECK (resolution_type IN ('remediation', 'waiver', 'dispute', 'escalation')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_review', 'approved', 'rejected')),
  documentation_url TEXT,
  resolution_notes TEXT,
  submitted_by UUID NOT NULL,
  submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  reviewed_by UUID,
  reviewed_at TIMESTAMP WITH TIME ZONE,
  approval_chain JSONB DEFAULT '[]',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Notification delivery tracking with retry support
CREATE TABLE public.notification_delivery (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  notification_id UUID REFERENCES notification_history(id),
  channel TEXT NOT NULL CHECK (channel IN ('email', 'webhook', 'in_app')),
  recipient TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'delivered', 'failed', 'retrying')),
  attempt_count INTEGER NOT NULL DEFAULT 0,
  max_attempts INTEGER NOT NULL DEFAULT 3,
  last_attempt_at TIMESTAMP WITH TIME ZONE,
  next_retry_at TIMESTAMP WITH TIME ZONE,
  error_message TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.webhook_configurations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.violation_resolutions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notification_delivery ENABLE ROW LEVEL SECURITY;

-- RLS Policies for webhook_configurations
CREATE POLICY "Users can view their own webhooks" 
ON public.webhook_configurations FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own webhooks" 
ON public.webhook_configurations FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own webhooks" 
ON public.webhook_configurations FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own webhooks" 
ON public.webhook_configurations FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for violation_resolutions
CREATE POLICY "Users can view resolutions for their violations" 
ON public.violation_resolutions FOR SELECT 
USING (violation_id IN (
  SELECT v.id FROM sla_violations v 
  JOIN sla_agreements a ON v.agreement_id = a.id 
  WHERE a.user_id = auth.uid()
));

CREATE POLICY "Users can submit resolutions for their violations" 
ON public.violation_resolutions FOR INSERT 
WITH CHECK (violation_id IN (
  SELECT v.id FROM sla_violations v 
  JOIN sla_agreements a ON v.agreement_id = a.id 
  WHERE a.user_id = auth.uid()
));

CREATE POLICY "Users can update their submitted resolutions" 
ON public.violation_resolutions FOR UPDATE 
USING (submitted_by = auth.uid() OR reviewed_by = auth.uid());

-- RLS Policies for notification_delivery
CREATE POLICY "Users can view their notification deliveries" 
ON public.notification_delivery FOR SELECT 
USING (notification_id IN (
  SELECT id FROM notification_history WHERE user_id = auth.uid()
));

CREATE POLICY "System can manage notification deliveries" 
ON public.notification_delivery FOR ALL USING (true);

-- Update triggers
CREATE TRIGGER update_webhook_configurations_updated_at
BEFORE UPDATE ON public.webhook_configurations
FOR EACH ROW EXECUTE FUNCTION public.update_notification_preferences_updated_at();

CREATE TRIGGER update_violation_resolutions_updated_at
BEFORE UPDATE ON public.violation_resolutions
FOR EACH ROW EXECUTE FUNCTION public.update_notification_preferences_updated_at();

CREATE TRIGGER update_notification_delivery_updated_at
BEFORE UPDATE ON public.notification_delivery
FOR EACH ROW EXECUTE FUNCTION public.update_notification_preferences_updated_at();