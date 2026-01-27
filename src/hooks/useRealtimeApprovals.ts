import { useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { RealtimePostgresChangesPayload } from '@supabase/supabase-js';

interface Approval {
  id: string;
  draft_id: string;
  participant_id: string;
  status: string;
  approved_at: string | null;
  rejection_reason: string | null;
  created_at: string;
  updated_at: string;
}

type PayloadType = RealtimePostgresChangesPayload<Approval>;

interface UseRealtimeApprovalsOptions {
  draftId: string | null;
  onInsert?: (approval: Approval) => void;
  onDelete?: (approvalId: string) => void;
  onUpdate?: (approval: Approval) => void;
}

export function useRealtimeApprovals({
  draftId,
  onInsert,
  onDelete,
  onUpdate
}: UseRealtimeApprovalsOptions) {
  const handleChange = useCallback((payload: PayloadType) => {
    if (payload.eventType === 'INSERT' && payload.new) {
      onInsert?.(payload.new as Approval);
    } else if (payload.eventType === 'DELETE' && payload.old) {
      onDelete?.((payload.old as Approval).id);
    } else if (payload.eventType === 'UPDATE' && payload.new) {
      onUpdate?.(payload.new as Approval);
    }
  }, [onInsert, onDelete, onUpdate]);

  useEffect(() => {
    if (!draftId) return;

    const channel = supabase
      .channel(`approvals-${draftId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'draft_approvals',
          filter: `draft_id=eq.${draftId}`
        },
        handleChange
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [draftId, handleChange]);
}
