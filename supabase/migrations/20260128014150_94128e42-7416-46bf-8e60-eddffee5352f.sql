-- Create signature reminders table for tracking when to send reminders
CREATE TABLE public.signature_reminders (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    draft_id UUID NOT NULL REFERENCES public.sla_drafts(id) ON DELETE CASCADE,
    participant_id UUID NOT NULL REFERENCES public.sla_draft_participants(id) ON DELETE CASCADE,
    reminder_interval_hours INTEGER NOT NULL DEFAULT 24,
    last_reminder_sent_at TIMESTAMP WITH TIME ZONE,
    next_reminder_at TIMESTAMP WITH TIME ZONE,
    is_active BOOLEAN NOT NULL DEFAULT true,
    max_reminders INTEGER DEFAULT 5,
    reminders_sent INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE(draft_id, participant_id)
);

-- Enable Row Level Security
ALTER TABLE public.signature_reminders ENABLE ROW LEVEL SECURITY;

-- Policy: Draft owners can manage reminders
CREATE POLICY "Draft owners can manage signature reminders"
ON public.signature_reminders
FOR ALL
USING (draft_id IN (SELECT id FROM public.sla_drafts WHERE user_id = auth.uid()));

-- Policy: System can manage reminders (for cron job)
CREATE POLICY "System can manage all reminders"
ON public.signature_reminders
FOR ALL
USING (true);

-- Create trigger for updated_at
CREATE TRIGGER update_signature_reminders_updated_at
BEFORE UPDATE ON public.signature_reminders
FOR EACH ROW
EXECUTE FUNCTION public.update_sla_drafts_updated_at();