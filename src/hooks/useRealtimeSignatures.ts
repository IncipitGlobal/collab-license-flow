import { useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { RealtimePostgresChangesPayload } from '@supabase/supabase-js';

interface Signature {
  id: string;
  user_id: string;
  draft_id: string;
  signature_data: string;
  signature_type: string;
  signed_at: string;
  participant_id: string | null;
}

type PayloadType = RealtimePostgresChangesPayload<Signature>;

interface UseRealtimeSignaturesOptions {
  draftId: string | null;
  onInsert?: (signature: Signature) => void;
  onDelete?: (signatureId: string) => void;
  onUpdate?: (signature: Signature) => void;
}

export function useRealtimeSignatures({
  draftId,
  onInsert,
  onDelete,
  onUpdate
}: UseRealtimeSignaturesOptions) {
  const handleChange = useCallback((payload: PayloadType) => {
    if (payload.eventType === 'INSERT' && payload.new) {
      onInsert?.(payload.new as Signature);
    } else if (payload.eventType === 'DELETE' && payload.old) {
      onDelete?.((payload.old as Signature).id);
    } else if (payload.eventType === 'UPDATE' && payload.new) {
      onUpdate?.(payload.new as Signature);
    }
  }, [onInsert, onDelete, onUpdate]);

  useEffect(() => {
    if (!draftId) return;

    const channel = supabase
      .channel(`signatures-${draftId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'draft_signatures',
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
