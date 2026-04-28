
-- 1) profiles table for assignee picker
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  display_name TEXT,
  avatar_url TEXT,
  email TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Profiles are viewable by authenticated users"
  ON public.profiles FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = user_id);

-- shared updated_at function (idempotent)
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (user_id, display_name, email, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.email,
    NEW.raw_user_meta_data->>'avatar_url'
  )
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- backfill for existing users
INSERT INTO public.profiles (user_id, display_name, email)
SELECT id, COALESCE(raw_user_meta_data->>'display_name', split_part(email, '@', 1)), email
FROM auth.users
ON CONFLICT (user_id) DO NOTHING;

-- 2) kanban_tasks
CREATE TABLE public.kanban_tasks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  project_id UUID,
  title TEXT NOT NULL,
  description TEXT,
  stage TEXT NOT NULL DEFAULT 'Idea',
  position INTEGER NOT NULL DEFAULT 0,
  assignee_id UUID,
  deadline TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
ALTER TABLE public.kanban_tasks ENABLE ROW LEVEL SECURITY;
CREATE INDEX idx_kanban_tasks_user_stage ON public.kanban_tasks(user_id, stage, position);

CREATE POLICY "Users view own tasks" ON public.kanban_tasks FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users insert own tasks" ON public.kanban_tasks FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own tasks" ON public.kanban_tasks FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users delete own tasks" ON public.kanban_tasks FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE TRIGGER update_kanban_tasks_updated_at
  BEFORE UPDATE ON public.kanban_tasks
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- 3) kanban_labels
CREATE TABLE public.kanban_labels (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  name TEXT NOT NULL,
  color TEXT NOT NULL DEFAULT 'primary',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
ALTER TABLE public.kanban_labels ENABLE ROW LEVEL SECURITY;
CREATE UNIQUE INDEX idx_kanban_labels_user_name ON public.kanban_labels(user_id, lower(name));

CREATE POLICY "Users view own labels" ON public.kanban_labels FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users insert own labels" ON public.kanban_labels FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own labels" ON public.kanban_labels FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users delete own labels" ON public.kanban_labels FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- 4) kanban_task_labels (junction)
CREATE TABLE public.kanban_task_labels (
  task_id UUID NOT NULL REFERENCES public.kanban_tasks(id) ON DELETE CASCADE,
  label_id UUID NOT NULL REFERENCES public.kanban_labels(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  PRIMARY KEY (task_id, label_id)
);
ALTER TABLE public.kanban_task_labels ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own task labels" ON public.kanban_task_labels FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users insert own task labels" ON public.kanban_task_labels FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own task labels" ON public.kanban_task_labels FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- 5) kanban_task_attachments
CREATE TABLE public.kanban_task_attachments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  task_id UUID NOT NULL REFERENCES public.kanban_tasks(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  file_name TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  mime_type TEXT,
  size_bytes INTEGER,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
ALTER TABLE public.kanban_task_attachments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users view own task attachments" ON public.kanban_task_attachments FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users insert own task attachments" ON public.kanban_task_attachments FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own task attachments" ON public.kanban_task_attachments FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- 6) storage bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('kanban-attachments', 'kanban-attachments', false)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Users read own attachments"
  ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'kanban-attachments' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Users upload own attachments"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'kanban-attachments' AND auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Users delete own attachments"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'kanban-attachments' AND auth.uid()::text = (storage.foldername(name))[1]);
