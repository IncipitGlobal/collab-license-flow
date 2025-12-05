-- User roles for RBAC
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Security definer function for role checking
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role
  )
$$;

-- Users can view their own roles
CREATE POLICY "Users can view their own roles"
ON public.user_roles
FOR SELECT
USING (auth.uid() = user_id);

-- Secure draft storage
CREATE TABLE public.sla_drafts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL DEFAULT 'Untitled Draft',
  draft_data JSONB NOT NULL DEFAULT '{}',
  status TEXT DEFAULT 'draft',
  version INTEGER DEFAULT 1,
  is_template BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.sla_drafts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own drafts"
ON public.sla_drafts FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own drafts"
ON public.sla_drafts FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own drafts"
ON public.sla_drafts FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own drafts"
ON public.sla_drafts FOR DELETE
USING (auth.uid() = user_id);

-- Draft version history
CREATE TABLE public.sla_draft_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  draft_id UUID REFERENCES public.sla_drafts(id) ON DELETE CASCADE NOT NULL,
  version INTEGER NOT NULL,
  draft_data JSONB NOT NULL,
  changed_by UUID REFERENCES auth.users(id) NOT NULL,
  change_summary TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.sla_draft_versions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view versions of their drafts"
ON public.sla_draft_versions FOR SELECT
USING (draft_id IN (SELECT id FROM public.sla_drafts WHERE user_id = auth.uid()));

CREATE POLICY "Users can create versions of their drafts"
ON public.sla_draft_versions FOR INSERT
WITH CHECK (draft_id IN (SELECT id FROM public.sla_drafts WHERE user_id = auth.uid()));

-- Draft participants and invitations
CREATE TABLE public.sla_draft_participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  draft_id UUID REFERENCES public.sla_drafts(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id),
  email TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'viewer',
  party_id TEXT,
  invitation_token TEXT UNIQUE,
  invitation_status TEXT DEFAULT 'pending',
  permissions JSONB DEFAULT '{"view": true, "edit": false, "comment": true, "sign": false}',
  invited_at TIMESTAMPTZ DEFAULT now(),
  accepted_at TIMESTAMPTZ,
  invited_by UUID REFERENCES auth.users(id) NOT NULL
);

ALTER TABLE public.sla_draft_participants ENABLE ROW LEVEL SECURITY;

-- Owners can manage participants
CREATE POLICY "Draft owners can manage participants"
ON public.sla_draft_participants FOR ALL
USING (draft_id IN (SELECT id FROM public.sla_drafts WHERE user_id = auth.uid()));

-- Participants can view their own invitations
CREATE POLICY "Users can view their invitations"
ON public.sla_draft_participants FOR SELECT
USING (user_id = auth.uid() OR email = (SELECT email FROM auth.users WHERE id = auth.uid()));

-- Participants can update their own invitation status
CREATE POLICY "Users can accept their invitations"
ON public.sla_draft_participants FOR UPDATE
USING (user_id = auth.uid() OR email = (SELECT email FROM auth.users WHERE id = auth.uid()));

-- Draft comments for collaboration
CREATE TABLE public.sla_draft_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  draft_id UUID REFERENCES public.sla_drafts(id) ON DELETE CASCADE NOT NULL,
  step_number INTEGER NOT NULL,
  field_path TEXT,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  content TEXT NOT NULL,
  resolved BOOLEAN DEFAULT false,
  resolved_by UUID REFERENCES auth.users(id),
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.sla_draft_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Draft participants can view comments"
ON public.sla_draft_comments FOR SELECT
USING (
  draft_id IN (SELECT id FROM public.sla_drafts WHERE user_id = auth.uid())
  OR draft_id IN (SELECT draft_id FROM public.sla_draft_participants WHERE user_id = auth.uid() AND invitation_status = 'accepted')
);

CREATE POLICY "Draft participants can create comments"
ON public.sla_draft_comments FOR INSERT
WITH CHECK (
  auth.uid() = user_id AND (
    draft_id IN (SELECT id FROM public.sla_drafts WHERE user_id = auth.uid())
    OR draft_id IN (SELECT draft_id FROM public.sla_draft_participants WHERE user_id = auth.uid() AND invitation_status = 'accepted')
  )
);

CREATE POLICY "Comment authors can update their comments"
ON public.sla_draft_comments FOR UPDATE
USING (user_id = auth.uid());

-- SLA Reports history
CREATE TABLE public.sla_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  agreement_id UUID REFERENCES public.sla_agreements(id),
  report_type TEXT NOT NULL,
  date_range_start TIMESTAMPTZ NOT NULL,
  date_range_end TIMESTAMPTZ NOT NULL,
  report_data JSONB NOT NULL DEFAULT '{}',
  pdf_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.sla_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own reports"
ON public.sla_reports FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own reports"
ON public.sla_reports FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Enable realtime for collaboration
ALTER PUBLICATION supabase_realtime ADD TABLE public.sla_drafts;
ALTER PUBLICATION supabase_realtime ADD TABLE public.sla_draft_participants;
ALTER PUBLICATION supabase_realtime ADD TABLE public.sla_draft_comments;

-- Trigger to update updated_at
CREATE OR REPLACE FUNCTION public.update_sla_drafts_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER update_sla_drafts_updated_at
BEFORE UPDATE ON public.sla_drafts
FOR EACH ROW
EXECUTE FUNCTION public.update_sla_drafts_updated_at();