-- Create escalation rules table for automatic violation escalation
CREATE TABLE public.escalation_rules (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  name TEXT NOT NULL,
  severity_trigger TEXT NOT NULL DEFAULT 'critical',
  timeout_hours INTEGER NOT NULL DEFAULT 24,
  escalation_email TEXT NOT NULL,
  escalation_level INTEGER NOT NULL DEFAULT 1,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create escalation history table to track escalations
CREATE TABLE public.escalation_history (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  violation_id UUID NOT NULL REFERENCES public.sla_violations(id),
  rule_id UUID NOT NULL REFERENCES public.escalation_rules(id),
  escalated_to TEXT NOT NULL,
  escalation_level INTEGER NOT NULL,
  escalated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  notification_sent BOOLEAN NOT NULL DEFAULT false
);

-- Enable RLS
ALTER TABLE public.escalation_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.escalation_history ENABLE ROW LEVEL SECURITY;

-- RLS policies for escalation_rules
CREATE POLICY "Users can view their own rules" ON public.escalation_rules
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own rules" ON public.escalation_rules
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own rules" ON public.escalation_rules
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own rules" ON public.escalation_rules
  FOR DELETE USING (auth.uid() = user_id);

-- RLS policies for escalation_history
CREATE POLICY "Users can view escalation history for their violations" ON public.escalation_history
  FOR SELECT USING (
    violation_id IN (
      SELECT v.id FROM sla_violations v
      JOIN sla_agreements a ON v.agreement_id = a.id
      WHERE a.user_id = auth.uid()
    )
  );

CREATE POLICY "System can insert escalation history" ON public.escalation_history
  FOR INSERT WITH CHECK (true);

-- Trigger for updated_at
CREATE TRIGGER update_escalation_rules_updated_at
  BEFORE UPDATE ON public.escalation_rules
  FOR EACH ROW
  EXECUTE FUNCTION public.update_notification_preferences_updated_at();