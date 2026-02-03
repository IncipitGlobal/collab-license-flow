-- Create projects table for persistent storage
CREATE TABLE public.projects (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'planning',
  project_type TEXT DEFAULT 'licensing',
  progress INTEGER DEFAULT 0,
  start_date DATE,
  due_date DATE,
  team JSONB DEFAULT '[]'::jsonb,
  tags JSONB DEFAULT '[]'::jsonb,
  budget JSONB DEFAULT '{}'::jsonb,
  metadata JSONB DEFAULT '{}'::jsonb,
  ai_recommendations JSONB DEFAULT '[]'::jsonb,
  linked_agreements JSONB DEFAULT '[]'::jsonb,
  linked_structures JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view their own projects"
  ON public.projects FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own projects"
  ON public.projects FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own projects"
  ON public.projects FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own projects"
  ON public.projects FOR DELETE
  USING (auth.uid() = user_id);

-- Create trigger for updated_at
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION public.update_sla_drafts_updated_at();

-- Add indexes
CREATE INDEX idx_projects_user_id ON public.projects(user_id);
CREATE INDEX idx_projects_status ON public.projects(status);

-- Create project_analytics table for AI insights
CREATE TABLE public.project_analytics (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  analysis_type TEXT NOT NULL,
  insights JSONB NOT NULL DEFAULT '{}',
  recommendations JSONB DEFAULT '[]'::jsonb,
  confidence_score NUMERIC DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.project_analytics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their project analytics"
  ON public.project_analytics FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create project analytics"
  ON public.project_analytics FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX idx_project_analytics_project_id ON public.project_analytics(project_id);

COMMENT ON TABLE public.projects IS 'Stores licensing projects with metadata and AI recommendations';
COMMENT ON TABLE public.project_analytics IS 'Stores AI-generated analytics and insights for projects';