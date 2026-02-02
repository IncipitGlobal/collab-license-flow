-- Add structure_id column to link agreements with royalty structures
-- Note: This creates a logical reference - actual royalty_structures table would need to be created separately
ALTER TABLE IF EXISTS sla_agreements 
ADD COLUMN IF NOT EXISTS structure_id uuid;

-- Add a comment to document the purpose
COMMENT ON COLUMN sla_agreements.structure_id IS 'References a royalty structure configuration for this agreement';