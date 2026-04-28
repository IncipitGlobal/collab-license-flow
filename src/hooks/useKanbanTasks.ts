import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export interface KanbanTask {
  id: string;
  user_id: string;
  project_id: string | null;
  title: string;
  description: string | null;
  stage: string;
  position: number;
  assignee_id: string | null;
  deadline: string | null;
  created_at: string;
  updated_at: string;
  labels?: KanbanLabel[];
  attachments?: KanbanAttachment[];
  assignee?: ProfileLite | null;
}

export interface KanbanLabel {
  id: string;
  user_id: string;
  name: string;
  color: string;
  created_at: string;
}

export interface KanbanAttachment {
  id: string;
  task_id: string;
  file_name: string;
  storage_path: string;
  mime_type: string | null;
  size_bytes: number | null;
  created_at: string;
}

export interface ProfileLite {
  user_id: string;
  display_name: string | null;
  avatar_url: string | null;
  email: string | null;
}

export const useKanbanTasks = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const qc = useQueryClient();

  const tasksQuery = useQuery({
    queryKey: ['kanban-tasks', user?.id],
    enabled: !!user?.id,
    queryFn: async (): Promise<KanbanTask[]> => {
      const { data: tasks, error } = await supabase
        .from('kanban_tasks')
        .select('*')
        .order('stage')
        .order('position');
      if (error) throw error;

      const taskIds = (tasks || []).map(t => t.id);
      const assigneeIds = Array.from(new Set((tasks || []).map(t => t.assignee_id).filter(Boolean))) as string[];

      const [labelsRes, attachmentsRes, profilesRes] = await Promise.all([
        taskIds.length
          ? supabase
              .from('kanban_task_labels')
              .select('task_id, label:kanban_labels(*)')
              .in('task_id', taskIds)
          : Promise.resolve({ data: [], error: null } as any),
        taskIds.length
          ? supabase.from('kanban_task_attachments').select('*').in('task_id', taskIds)
          : Promise.resolve({ data: [], error: null } as any),
        assigneeIds.length
          ? supabase.from('profiles').select('user_id, display_name, avatar_url, email').in('user_id', assigneeIds)
          : Promise.resolve({ data: [], error: null } as any),
      ]);

      const labelsByTask = new Map<string, KanbanLabel[]>();
      (labelsRes.data || []).forEach((row: any) => {
        if (!row.label) return;
        const arr = labelsByTask.get(row.task_id) || [];
        arr.push(row.label);
        labelsByTask.set(row.task_id, arr);
      });
      const attByTask = new Map<string, KanbanAttachment[]>();
      (attachmentsRes.data || []).forEach((a: any) => {
        const arr = attByTask.get(a.task_id) || [];
        arr.push(a);
        attByTask.set(a.task_id, arr);
      });
      const profilesById = new Map<string, ProfileLite>();
      (profilesRes.data || []).forEach((p: any) => profilesById.set(p.user_id, p));

      return (tasks || []).map(t => ({
        ...t,
        labels: labelsByTask.get(t.id) || [],
        attachments: attByTask.get(t.id) || [],
        assignee: t.assignee_id ? profilesById.get(t.assignee_id) || null : null,
      })) as KanbanTask[];
    },
  });

  const labelsQuery = useQuery({
    queryKey: ['kanban-labels', user?.id],
    enabled: !!user?.id,
    queryFn: async (): Promise<KanbanLabel[]> => {
      const { data, error } = await supabase.from('kanban_labels').select('*').order('name');
      if (error) throw error;
      return (data || []) as KanbanLabel[];
    },
  });

  const profilesQuery = useQuery({
    queryKey: ['profiles-all'],
    enabled: !!user?.id,
    queryFn: async (): Promise<ProfileLite[]> => {
      const { data, error } = await supabase
        .from('profiles')
        .select('user_id, display_name, avatar_url, email')
        .order('display_name');
      if (error) throw error;
      return (data || []) as ProfileLite[];
    },
  });

  const invalidate = () => qc.invalidateQueries({ queryKey: ['kanban-tasks'] });

  const updateTask = useMutation({
    mutationFn: async (input: { id: string; patch: Partial<Pick<KanbanTask, 'title' | 'description' | 'stage' | 'assignee_id' | 'deadline' | 'position'>> }) => {
      const { error } = await supabase.from('kanban_tasks').update(input.patch).eq('id', input.id);
      if (error) throw error;
    },
    onSuccess: invalidate,
    onError: (e: any) => toast({ title: 'Update failed', description: e.message, variant: 'destructive' }),
  });

  const createTask = useMutation({
    mutationFn: async (input: { title: string; stage?: string }) => {
      if (!user?.id) throw new Error('Not signed in');
      const { error } = await supabase.from('kanban_tasks').insert({
        user_id: user.id,
        title: input.title,
        stage: input.stage || 'Idea',
      });
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const createLabel = useMutation({
    mutationFn: async (input: { name: string; color?: string }) => {
      if (!user?.id) throw new Error('Not signed in');
      const { data, error } = await supabase
        .from('kanban_labels')
        .insert({ user_id: user.id, name: input.name, color: input.color || 'primary' })
        .select()
        .single();
      if (error) throw error;
      return data as KanbanLabel;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['kanban-labels'] }),
  });

  const setTaskLabels = useMutation({
    mutationFn: async (input: { taskId: string; labelIds: string[] }) => {
      if (!user?.id) throw new Error('Not signed in');
      // Replace strategy: delete existing then insert selected
      const del = await supabase.from('kanban_task_labels').delete().eq('task_id', input.taskId);
      if (del.error) throw del.error;
      if (input.labelIds.length === 0) return;
      const rows = input.labelIds.map(label_id => ({ task_id: input.taskId, label_id, user_id: user.id! }));
      const { error } = await supabase.from('kanban_task_labels').insert(rows);
      if (error) throw error;
    },
    onSuccess: invalidate,
    onError: (e: any) => toast({ title: 'Label update failed', description: e.message, variant: 'destructive' }),
  });

  const uploadAttachment = useMutation({
    mutationFn: async (input: { taskId: string; file: File }) => {
      if (!user?.id) throw new Error('Not signed in');
      const path = `${user.id}/${input.taskId}/${Date.now()}-${input.file.name}`;
      const up = await supabase.storage.from('kanban-attachments').upload(path, input.file);
      if (up.error) throw up.error;
      const { error } = await supabase.from('kanban_task_attachments').insert({
        task_id: input.taskId,
        user_id: user.id,
        file_name: input.file.name,
        storage_path: path,
        mime_type: input.file.type || null,
        size_bytes: input.file.size,
      });
      if (error) throw error;
    },
    onSuccess: invalidate,
    onError: (e: any) => toast({ title: 'Upload failed', description: e.message, variant: 'destructive' }),
  });

  return {
    tasks: tasksQuery.data || [],
    labels: labelsQuery.data || [],
    profiles: profilesQuery.data || [],
    isLoading: tasksQuery.isLoading,
    createTask,
    updateTask,
    createLabel,
    setTaskLabels,
    uploadAttachment,
  };
};