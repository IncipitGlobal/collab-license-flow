-- Create royalty_structures table for linking with agreements
CREATE TABLE public.royalty_structures (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  structure_type TEXT NOT NULL DEFAULT 'standard',
  base_rate NUMERIC NOT NULL DEFAULT 0,
  minimum_guarantee NUMERIC DEFAULT 0,
  payment_frequency TEXT DEFAULT 'quarterly',
  territories JSONB DEFAULT '[]'::jsonb,
  tiers JSONB DEFAULT '[]'::jsonb,
  conditions JSONB DEFAULT '{}'::jsonb,
  metadata JSONB DEFAULT '{}'::jsonb,
  is_template BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.royalty_structures ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view their own royalty structures"
  ON public.royalty_structures
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own royalty structures"
  ON public.royalty_structures
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own royalty structures"
  ON public.royalty_structures
  FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own royalty structures"
  ON public.royalty_structures
  FOR DELETE
  USING (auth.uid() = user_id);

-- Add foreign key constraint to sla_agreements
ALTER TABLE public.sla_agreements
ADD CONSTRAINT fk_sla_agreements_structure
FOREIGN KEY (structure_id) REFERENCES public.royalty_structures(id)
ON DELETE SET NULL;

-- Create trigger for updated_at
CREATE TRIGGER update_royalty_structures_updated_at
  BEFORE UPDATE ON public.royalty_structures
  FOR EACH ROW
  EXECUTE FUNCTION public.update_sla_drafts_updated_at();

-- Add index for faster lookups
CREATE INDEX idx_royalty_structures_user_id ON public.royalty_structures(user_id);
CREATE INDEX idx_royalty_structures_status ON public.royalty_structures(status);

COMMENT ON TABLE public.royalty_structures IS 'Stores royalty structure configurations that can be linked to agreements';