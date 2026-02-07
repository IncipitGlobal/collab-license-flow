-- Royalty Structure Version Control and Audit Trails
CREATE TABLE public.royalty_structure_versions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  structure_id UUID NOT NULL REFERENCES public.royalty_structures(id) ON DELETE CASCADE,
  version INTEGER NOT NULL,
  version_data JSONB NOT NULL,
  change_summary TEXT,
  changed_by UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.royalty_structure_versions ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view versions of their structures"
ON public.royalty_structure_versions
FOR SELECT
USING (structure_id IN (
  SELECT id FROM public.royalty_structures WHERE user_id = auth.uid()
));

CREATE POLICY "Users can create versions of their structures"
ON public.royalty_structure_versions
FOR INSERT
WITH CHECK (structure_id IN (
  SELECT id FROM public.royalty_structures WHERE user_id = auth.uid()
));

-- AI Advisor Feedback table
CREATE TABLE public.ai_advisor_feedback (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  analysis_type TEXT NOT NULL,
  model_used TEXT NOT NULL DEFAULT 'google/gemini-3-flash-preview',
  recommendation_category TEXT NOT NULL,
  recommendation_content JSONB NOT NULL,
  feedback_rating INTEGER CHECK (feedback_rating >= 1 AND feedback_rating <= 5),
  feedback_text TEXT,
  was_applied BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.ai_advisor_feedback ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own feedback"
ON public.ai_advisor_feedback
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own feedback"
ON public.ai_advisor_feedback
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own feedback"
ON public.ai_advisor_feedback
FOR UPDATE
USING (auth.uid() = user_id);

-- Analytics anomaly alerts table
CREATE TABLE public.analytics_anomalies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  anomaly_type TEXT NOT NULL,
  severity TEXT NOT NULL DEFAULT 'medium',
  metric_name TEXT NOT NULL,
  expected_value NUMERIC,
  actual_value NUMERIC,
  deviation_percentage NUMERIC,
  description TEXT NOT NULL,
  is_acknowledged BOOLEAN DEFAULT false,
  acknowledged_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.analytics_anomalies ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own anomalies"
ON public.analytics_anomalies
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own anomalies"
ON public.analytics_anomalies
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own anomalies"
ON public.analytics_anomalies
FOR UPDATE
USING (auth.uid() = user_id);

-- Custom dashboard layouts table
CREATE TABLE public.dashboard_layouts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  name TEXT NOT NULL DEFAULT 'Default',
  layout_config JSONB NOT NULL DEFAULT '{}'::jsonb,
  chart_settings JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.dashboard_layouts ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can manage their own layouts"
ON public.dashboard_layouts
FOR ALL
USING (auth.uid() = user_id);

-- Index for performance
CREATE INDEX idx_structure_versions_structure ON public.royalty_structure_versions(structure_id);
CREATE INDEX idx_ai_feedback_project ON public.ai_advisor_feedback(project_id);
CREATE INDEX idx_anomalies_project ON public.analytics_anomalies(project_id);