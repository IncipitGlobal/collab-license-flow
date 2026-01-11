-- Create draft_signatures table for digital signature collection
CREATE TABLE public.draft_signatures (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  draft_id UUID NOT NULL REFERENCES public.sla_drafts(id) ON DELETE CASCADE,
  participant_id UUID REFERENCES public.sla_draft_participants(id) ON DELETE SET NULL,
  user_id UUID NOT NULL,
  signature_data TEXT NOT NULL,
  signature_type TEXT NOT NULL DEFAULT 'draw',
  signed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.draft_signatures ENABLE ROW LEVEL SECURITY;

-- RLS policies for draft_signatures
CREATE POLICY "Users can view signatures for their drafts"
ON public.draft_signatures
FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.sla_drafts 
    WHERE id = draft_id AND user_id = auth.uid()
  )
  OR
  EXISTS (
    SELECT 1 FROM public.sla_draft_participants 
    WHERE draft_id = draft_signatures.draft_id AND user_id = auth.uid()
  )
);

CREATE POLICY "Users can add their own signature"
ON public.draft_signatures
FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Add finalization columns to sla_drafts
ALTER TABLE public.sla_drafts 
ADD COLUMN IF NOT EXISTS finalized_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS signatures_required BOOLEAN DEFAULT false;