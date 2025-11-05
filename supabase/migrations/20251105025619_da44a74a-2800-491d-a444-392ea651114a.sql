-- Create SLA agreements table for live monitoring
CREATE TABLE IF NOT EXISTS public.sla_agreements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agreement_hash TEXT UNIQUE,
  user_id UUID REFERENCES auth.users(id),
  agreement_data JSONB NOT NULL,
  status TEXT CHECK (status IN ('active', 'breached', 'compliant', 'terminated')) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_checked_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create SLA conditions table
CREATE TABLE IF NOT EXISTS public.sla_conditions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agreement_id UUID REFERENCES public.sla_agreements(id) ON DELETE CASCADE,
  condition_type TEXT NOT NULL,
  condition_config JSONB NOT NULL,
  check_frequency TEXT CHECK (check_frequency IN ('realtime', 'hourly', 'daily', 'weekly', 'monthly')) DEFAULT 'daily',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create condition checks log table
CREATE TABLE IF NOT EXISTS public.condition_checks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  condition_id UUID REFERENCES public.sla_conditions(id) ON DELETE CASCADE,
  agreement_id UUID REFERENCES public.sla_agreements(id) ON DELETE CASCADE,
  check_time TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  status TEXT CHECK (status IN ('met', 'not_met', 'pending', 'warning')) DEFAULT 'pending',
  actual_value NUMERIC,
  expected_value NUMERIC,
  metadata JSONB
);

-- Create SLA violations table
CREATE TABLE IF NOT EXISTS public.sla_violations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agreement_id UUID REFERENCES public.sla_agreements(id) ON DELETE CASCADE,
  condition_id UUID REFERENCES public.sla_conditions(id) ON DELETE CASCADE,
  severity TEXT CHECK (severity IN ('minor', 'material', 'critical')) DEFAULT 'minor',
  violation_description TEXT NOT NULL,
  detected_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  resolved_at TIMESTAMP WITH TIME ZONE,
  remediation_deadline TIMESTAMP WITH TIME ZONE,
  is_resolved BOOLEAN DEFAULT false
);

-- Create agreement metrics table for KPI tracking
CREATE TABLE IF NOT EXISTS public.agreement_metrics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agreement_id UUID REFERENCES public.sla_agreements(id) ON DELETE CASCADE,
  metric_name TEXT NOT NULL,
  metric_value NUMERIC NOT NULL,
  recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  source TEXT DEFAULT 'manual'
);

-- Enable RLS
ALTER TABLE public.sla_agreements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sla_conditions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.condition_checks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sla_violations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agreement_metrics ENABLE ROW LEVEL SECURITY;

-- RLS Policies for sla_agreements
CREATE POLICY "Users can view their own agreements"
  ON public.sla_agreements FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own agreements"
  ON public.sla_agreements FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own agreements"
  ON public.sla_agreements FOR UPDATE
  USING (auth.uid() = user_id);

-- RLS Policies for sla_conditions
CREATE POLICY "Users can view conditions for their agreements"
  ON public.sla_conditions FOR SELECT
  USING (
    agreement_id IN (
      SELECT id FROM public.sla_agreements WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create conditions for their agreements"
  ON public.sla_conditions FOR INSERT
  WITH CHECK (
    agreement_id IN (
      SELECT id FROM public.sla_agreements WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update conditions for their agreements"
  ON public.sla_conditions FOR UPDATE
  USING (
    agreement_id IN (
      SELECT id FROM public.sla_agreements WHERE user_id = auth.uid()
    )
  );

-- RLS Policies for condition_checks
CREATE POLICY "Users can view checks for their agreements"
  ON public.condition_checks FOR SELECT
  USING (
    agreement_id IN (
      SELECT id FROM public.sla_agreements WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create checks for their agreements"
  ON public.condition_checks FOR INSERT
  WITH CHECK (
    agreement_id IN (
      SELECT id FROM public.sla_agreements WHERE user_id = auth.uid()
    )
  );

-- RLS Policies for sla_violations
CREATE POLICY "Users can view violations for their agreements"
  ON public.sla_violations FOR SELECT
  USING (
    agreement_id IN (
      SELECT id FROM public.sla_agreements WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create violations for their agreements"
  ON public.sla_violations FOR INSERT
  WITH CHECK (
    agreement_id IN (
      SELECT id FROM public.sla_agreements WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update violations for their agreements"
  ON public.sla_violations FOR UPDATE
  USING (
    agreement_id IN (
      SELECT id FROM public.sla_agreements WHERE user_id = auth.uid()
    )
  );

-- RLS Policies for agreement_metrics
CREATE POLICY "Users can view metrics for their agreements"
  ON public.agreement_metrics FOR SELECT
  USING (
    agreement_id IN (
      SELECT id FROM public.sla_agreements WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create metrics for their agreements"
  ON public.agreement_metrics FOR INSERT
  WITH CHECK (
    agreement_id IN (
      SELECT id FROM public.sla_agreements WHERE user_id = auth.uid()
    )
  );

-- Enable realtime for live updates
ALTER PUBLICATION supabase_realtime ADD TABLE public.sla_violations;
ALTER PUBLICATION supabase_realtime ADD TABLE public.condition_checks;
ALTER PUBLICATION supabase_realtime ADD TABLE public.agreement_metrics;

-- Create indexes for better performance
CREATE INDEX idx_sla_agreements_user_id ON public.sla_agreements(user_id);
CREATE INDEX idx_sla_agreements_status ON public.sla_agreements(status);
CREATE INDEX idx_sla_conditions_agreement_id ON public.sla_conditions(agreement_id);
CREATE INDEX idx_condition_checks_agreement_id ON public.condition_checks(agreement_id);
CREATE INDEX idx_sla_violations_agreement_id ON public.sla_violations(agreement_id);
CREATE INDEX idx_sla_violations_resolved ON public.sla_violations(is_resolved);
CREATE INDEX idx_agreement_metrics_agreement_id ON public.agreement_metrics(agreement_id);