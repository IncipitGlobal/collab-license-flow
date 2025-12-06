import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { RealtimeChannel } from '@supabase/supabase-js';

interface PresenceUser {
  id: string;
  email: string;
  initials: string;
  color: string;
  activeStep?: number;
  lastSeen: string;
}

const COLORS = [
  'hsl(var(--primary))',
  'hsl(142, 76%, 36%)',
  'hsl(262, 83%, 58%)',
  'hsl(24, 95%, 53%)',
  'hsl(346, 77%, 50%)',
  'hsl(199, 89%, 48%)',
];

const getColorForUser = (userId: string): string => {
  const hash = userId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return COLORS[hash % COLORS.length];
};

const getInitials = (email: string): string => {
  const parts = email.split('@')[0].split(/[._-]/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return email.slice(0, 2).toUpperCase();
};

export const useRealtimePresence = (draftId: string | null) => {
  const { user } = useAuth();
  const [onlineUsers, setOnlineUsers] = useState<PresenceUser[]>([]);
  const [channel, setChannel] = useState<RealtimeChannel | null>(null);

  useEffect(() => {
    if (!draftId || !user) return;

    const presenceChannel = supabase.channel(`draft-presence:${draftId}`, {
      config: {
        presence: {
          key: user.id,
        },
      },
    });

    presenceChannel
      .on('presence', { event: 'sync' }, () => {
        const state = presenceChannel.presenceState();
        const users: PresenceUser[] = [];
        
        Object.entries(state).forEach(([key, presences]) => {
          if (Array.isArray(presences) && presences.length > 0) {
            const presence = presences[0] as any;
            users.push({
              id: key,
              email: presence.email || 'Unknown',
              initials: getInitials(presence.email || 'UN'),
              color: getColorForUser(key),
              activeStep: presence.activeStep,
              lastSeen: presence.lastSeen || new Date().toISOString(),
            });
          }
        });
        
        setOnlineUsers(users);
      })
      .on('presence', { event: 'join' }, ({ key, newPresences }) => {
        console.log('User joined:', key, newPresences);
      })
      .on('presence', { event: 'leave' }, ({ key, leftPresences }) => {
        console.log('User left:', key, leftPresences);
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await presenceChannel.track({
            email: user.email,
            activeStep: 1,
            lastSeen: new Date().toISOString(),
          });
        }
      });

    setChannel(presenceChannel);

    return () => {
      supabase.removeChannel(presenceChannel);
    };
  }, [draftId, user]);

  const updateActiveStep = useCallback(async (step: number) => {
    if (channel && user) {
      await channel.track({
        email: user.email,
        activeStep: step,
        lastSeen: new Date().toISOString(),
      });
    }
  }, [channel, user]);

  return { onlineUsers, updateActiveStep, currentUserId: user?.id };
};
