-- Create draft_approvals table for multi-party approval workflow
CREATE TABLE public.draft_approvals (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  draft_id UUID NOT NULL REFERENCES public.sla_drafts(id) ON DELETE CASCADE,
  participant_id UUID NOT NULL REFERENCES public.sla_draft_participants(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'changes_requested')),
  approved_at TIMESTAMP WITH TIME ZONE,
  rejection_reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE (draft_id, participant_id)
);

-- Enable RLS
ALTER TABLE public.draft_approvals ENABLE ROW LEVEL SECURITY;

-- RLS policies for draft_approvals
CREATE POLICY "Draft participants can view approvals"
ON public.draft_approvals
FOR SELECT
USING (
  draft_id IN (
    SELECT id FROM sla_drafts WHERE user_id = auth.uid()
  ) OR
  draft_id IN (
    SELECT draft_id FROM sla_draft_participants 
    WHERE user_id = auth.uid() AND invitation_status = 'accepted'
  )
);

CREATE POLICY "Participants can update their own approval"
ON public.draft_approvals
FOR UPDATE
USING (
  participant_id IN (
    SELECT id FROM sla_draft_participants 
    WHERE user_id = auth.uid()
  )
);

CREATE POLICY "Draft owners can create approval requests"
ON public.draft_approvals
FOR INSERT
WITH CHECK (
  draft_id IN (
    SELECT id FROM sla_drafts WHERE user_id = auth.uid()
  )
);

-- Add approval_required column to sla_drafts
ALTER TABLE public.sla_drafts ADD COLUMN IF NOT EXISTS approval_required BOOLEAN DEFAULT false;
ALTER TABLE public.sla_drafts ADD COLUMN IF NOT EXISTS approved_at TIMESTAMP WITH TIME ZONE;

-- Create trigger for updated_at
CREATE TRIGGER update_draft_approvals_updated_at
BEFORE UPDATE ON public.draft_approvals
FOR EACH ROW
EXECUTE FUNCTION public.update_sla_drafts_updated_at();