import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { PANDORAData } from '@/types/pandora';

interface Draft {
  id: string;
  title: string;
  draft_data: PANDORAData;
  status: string;
  version: number;
  created_at: string;
  updated_at: string;
}

export const useDraftPersistence = () => {
  const { user } = useAuth();
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [currentDraft, setCurrentDraft] = useState<Draft | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const autoSaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchDrafts = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('sla_drafts')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false });

      if (error) throw error;
      setDrafts((data || []).map(d => ({
        ...d,
        draft_data: d.draft_data as unknown as PANDORAData
      })) as Draft[]);
    } catch (err) {
      console.error('Error fetching drafts:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchDrafts();
  }, [fetchDrafts]);

  const saveDraft = useCallback(async (
    data: PANDORAData,
    title?: string,
    draftId?: string
  ): Promise<Draft | null> => {
    if (!user) return null;
    setSaving(true);

    try {
      if (draftId || currentDraft?.id) {
        const id = draftId || currentDraft!.id;
        const newVersion = (currentDraft?.version || 0) + 1;

        // Save version history - use any to bypass strict typing
        await (supabase.from('sla_draft_versions') as any).insert({
          draft_id: id,
          version: newVersion,
          draft_data: data,
          changed_by: user.id,
          change_summary: 'Auto-saved changes'
        });

        // Update draft
        const { data: updatedDraft, error } = await supabase
          .from('sla_drafts')
          .update({
            draft_data: data as any,
            title: title || currentDraft?.title,
            version: newVersion
          })
          .eq('id', id)
          .select()
          .single();

        if (error) throw error;
        const mapped = {
          ...updatedDraft,
          draft_data: updatedDraft.draft_data as unknown as PANDORAData
        } as Draft;
        setCurrentDraft(mapped);
        await fetchDrafts();
        return mapped;
      } else {
        // Create new draft - use any to bypass strict typing
        const { data: newDraft, error } = await (supabase.from('sla_drafts') as any)
          .insert({
            user_id: user.id,
            title: title || 'Untitled Draft',
            draft_data: data,
            status: 'draft',
            version: 1
          })
          .select()
          .single();

        if (error) throw error;
        const mapped = {
          ...newDraft,
          draft_data: newDraft.draft_data as unknown as PANDORAData
        } as Draft;
        setCurrentDraft(mapped);
        await fetchDrafts();
        return mapped;
      }
    } catch (err) {
      console.error('Error saving draft:', err);
      toast.error('Failed to save draft');
      return null;
    } finally {
      setSaving(false);
    }
  }, [user, currentDraft, fetchDrafts]);

  const loadDraft = useCallback(async (draftId: string): Promise<PANDORAData | null> => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('sla_drafts')
        .select('*')
        .eq('id', draftId)
        .single();

      if (error) throw error;
      const mapped = {
        ...data,
        draft_data: data.draft_data as unknown as PANDORAData
      } as Draft;
      setCurrentDraft(mapped);
      return mapped.draft_data;
    } catch (err) {
      console.error('Error loading draft:', err);
      toast.error('Failed to load draft');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteDraft = useCallback(async (draftId: string) => {
    try {
      const { error } = await supabase
        .from('sla_drafts')
        .delete()
        .eq('id', draftId);

      if (error) throw error;
      
      if (currentDraft?.id === draftId) {
        setCurrentDraft(null);
      }
      await fetchDrafts();
      toast.success('Draft deleted');
    } catch (err) {
      console.error('Error deleting draft:', err);
      toast.error('Failed to delete draft');
    }
  }, [currentDraft, fetchDrafts]);

  const autoSave = useCallback((data: PANDORAData) => {
    if (autoSaveTimer.current) {
      clearTimeout(autoSaveTimer.current);
    }

    autoSaveTimer.current = setTimeout(() => {
      saveDraft(data);
    }, 3000);
  }, [saveDraft]);

  useEffect(() => {
    return () => {
      if (autoSaveTimer.current) {
        clearTimeout(autoSaveTimer.current);
      }
    };
  }, []);

  return {
    drafts,
    currentDraft,
    loading,
    saving,
    saveDraft,
    loadDraft,
    deleteDraft,
    autoSave,
    fetchDrafts,
    setCurrentDraft
  };
};
