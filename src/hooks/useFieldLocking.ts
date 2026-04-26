import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { RealtimeChannel } from '@supabase/supabase-js';

interface FieldLock {
  fieldPath: string;
  userId: string;
  email: string;
  lockedAt: string;
}

interface UseFieldLockingResult {
  lockedFields: FieldLock[];
  lockField: (fieldPath: string) => void;
  unlockField: (fieldPath: string) => void;
  isFieldLockedByOther: (fieldPath: string) => boolean;
  getFieldLocker: (fieldPath: string) => FieldLock | undefined;
}

const LOCK_TIMEOUT_MS = 30000; // 30 seconds

export const useFieldLocking = (draftId: string | null): UseFieldLockingResult => {
  const { user } = useAuth();
  const [lockedFields, setLockedFields] = useState<FieldLock[]>([]);
  const [channel, setChannel] = useState<RealtimeChannel | null>(null);
  const myLocks = useRef<Set<string>>(new Set());
  const lockTimeouts = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  useEffect(() => {
    if (!draftId || !user) return;

    const lockChannel = supabase.channel(`field-locks:${draftId}`, {
      config: {
        presence: {
          key: user.id,
        },
        broadcast: {
          self: false,
        },
      },
    });

    lockChannel
      .on('presence', { event: 'sync' }, () => {
        const state = lockChannel.presenceState();
        const allLocks: FieldLock[] = [];

        Object.entries(state).forEach(([userId, presences]) => {
          if (Array.isArray(presences) && presences.length > 0) {
            const presence = presences[0] as any;
            const userLocks = presence.lockedFields || [];
            userLocks.forEach((fieldPath: string) => {
              allLocks.push({
                fieldPath,
                userId,
                email: presence.email || 'Unknown',
                lockedAt: presence.lockedAt || new Date().toISOString(),
              });
            });
          }
        });

        setLockedFields(allLocks);
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await lockChannel.track({
            email: user.email,
            lockedFields: [],
            lockedAt: new Date().toISOString(),
          });
        }
      });

    setChannel(lockChannel);

    return () => {
      // Clear all timeouts
      lockTimeouts.current.forEach((timeout) => clearTimeout(timeout));
      lockTimeouts.current.clear();
      myLocks.current.clear();
      supabase.removeChannel(lockChannel);
    };
  }, [draftId, user]);

  const updatePresence = useCallback(async () => {
    if (channel && user) {
      await channel.track({
        email: user.email,
        lockedFields: Array.from(myLocks.current),
        lockedAt: new Date().toISOString(),
      });
    }
  }, [channel, user]);

  const lockField = useCallback(
    (fieldPath: string) => {
      if (!user) return;

      // Check if already locked by someone else
      const existingLock = lockedFields.find(
        (lock) => lock.fieldPath === fieldPath && lock.userId !== user.id
      );
      if (existingLock) return;

      // Add to my locks
      myLocks.current.add(fieldPath);
      updatePresence();

      // Clear existing timeout for this field
      if (lockTimeouts.current.has(fieldPath)) {
        clearTimeout(lockTimeouts.current.get(fieldPath));
      }

      // Set auto-unlock timeout
      const timeout = setTimeout(() => {
        myLocks.current.delete(fieldPath);
        lockTimeouts.current.delete(fieldPath);
        updatePresence();
      }, LOCK_TIMEOUT_MS);

      lockTimeouts.current.set(fieldPath, timeout);
    },
    [user, lockedFields, updatePresence]
  );

  const unlockField = useCallback(
    (fieldPath: string) => {
      if (!user) return;

      myLocks.current.delete(fieldPath);

      // Clear timeout
      if (lockTimeouts.current.has(fieldPath)) {
        clearTimeout(lockTimeouts.current.get(fieldPath));
        lockTimeouts.current.delete(fieldPath);
      }

      updatePresence();
    },
    [user, updatePresence]
  );

  const isFieldLockedByOther = useCallback(
    (fieldPath: string): boolean => {
      if (!user) return false;
      return lockedFields.some(
        (lock) => lock.fieldPath === fieldPath && lock.userId !== user.id
      );
    },
    [user, lockedFields]
  );

  const getFieldLocker = useCallback(
    (fieldPath: string): FieldLock | undefined => {
      return lockedFields.find((lock) => lock.fieldPath === fieldPath);
    },
    [lockedFields]
  );

  return {
    lockedFields,
    lockField,
    unlockField,
    isFieldLockedByOther,
    getFieldLocker,
  };
};
