import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { 
  Bell, 
  Clock, 
  Mail, 
  Save, 
  RefreshCw,
  User,
  Calendar
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface Participant {
  id: string;
  email: string;
  role: string;
  invitation_status: string;
}

interface ReminderConfig {
  id?: string;
  participant_id: string;
  reminder_interval_hours: number;
  max_reminders: number;
  is_active: boolean;
  reminders_sent: number;
  last_reminder_sent_at: string | null;
  next_reminder_at: string | null;
}

interface SignatureReminderConfigProps {
  draftId: string;
  participants: Participant[];
  onConfigUpdated?: () => void;
}

export const SignatureReminderConfig: React.FC<SignatureReminderConfigProps> = ({
  draftId,
  participants,
  onConfigUpdated
}) => {
  const { toast } = useToast();
  const [configs, setConfigs] = useState<Record<string, ReminderConfig>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    fetchReminderConfigs();
  }, [draftId]);

  const fetchReminderConfigs = async () => {
    try {
      const { data, error } = await supabase
        .from('signature_reminders')
        .select('*')
        .eq('draft_id', draftId);

      if (error) throw error;

      const configMap: Record<string, ReminderConfig> = {};
      data?.forEach(config => {
        configMap[config.participant_id] = {
          id: config.id,
          participant_id: config.participant_id,
          reminder_interval_hours: config.reminder_interval_hours,
          max_reminders: config.max_reminders ?? 5,
          is_active: config.is_active,
          reminders_sent: config.reminders_sent ?? 0,
          last_reminder_sent_at: config.last_reminder_sent_at,
          next_reminder_at: config.next_reminder_at
        };
      });

      // Initialize default configs for participants without existing configs
      participants.forEach(p => {
        if (!configMap[p.id]) {
          configMap[p.id] = {
            participant_id: p.id,
            reminder_interval_hours: 24,
            max_reminders: 5,
            is_active: true,
            reminders_sent: 0,
            last_reminder_sent_at: null,
            next_reminder_at: null
          };
        }
      });

      setConfigs(configMap);
    } catch (error) {
      console.error('Error fetching reminder configs:', error);
      toast({
        title: "Error",
        description: "Failed to load reminder configurations",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const updateConfig = (participantId: string, field: keyof ReminderConfig, value: any) => {
    setConfigs(prev => ({
      ...prev,
      [participantId]: {
        ...prev[participantId],
        [field]: value
      }
    }));
  };

  const saveConfig = async (participantId: string) => {
    setSaving(participantId);
    const config = configs[participantId];

    try {
      if (config.id) {
        // Update existing config
        const { error } = await supabase
          .from('signature_reminders')
          .update({
            reminder_interval_hours: config.reminder_interval_hours,
            max_reminders: config.max_reminders,
            is_active: config.is_active,
            next_reminder_at: config.is_active 
              ? new Date(Date.now() + config.reminder_interval_hours * 60 * 60 * 1000).toISOString()
              : null
          })
          .eq('id', config.id);

        if (error) throw error;
      } else {
        // Create new config
        const { data, error } = await supabase
          .from('signature_reminders')
          .insert({
            draft_id: draftId,
            participant_id: participantId,
            reminder_interval_hours: config.reminder_interval_hours,
            max_reminders: config.max_reminders,
            is_active: config.is_active,
            next_reminder_at: config.is_active 
              ? new Date(Date.now() + config.reminder_interval_hours * 60 * 60 * 1000).toISOString()
              : null
          })
          .select()
          .single();

        if (error) throw error;
        
        setConfigs(prev => ({
          ...prev,
          [participantId]: {
            ...prev[participantId],
            id: data.id
          }
        }));
      }

      toast({
        title: "Configuration Saved",
        description: "Reminder settings have been updated successfully"
      });

      onConfigUpdated?.();
    } catch (error) {
      console.error('Error saving config:', error);
      toast({
        title: "Error",
        description: "Failed to save reminder configuration",
        variant: "destructive"
      });
    } finally {
      setSaving(null);
    }
  };

  const resetReminders = async (participantId: string) => {
    const config = configs[participantId];
    if (!config.id) return;

    try {
      const { error } = await supabase
        .from('signature_reminders')
        .update({
          reminders_sent: 0,
          last_reminder_sent_at: null,
          next_reminder_at: new Date(Date.now() + config.reminder_interval_hours * 60 * 60 * 1000).toISOString()
        })
        .eq('id', config.id);

      if (error) throw error;

      setConfigs(prev => ({
        ...prev,
        [participantId]: {
          ...prev[participantId],
          reminders_sent: 0,
          last_reminder_sent_at: null,
          next_reminder_at: new Date(Date.now() + config.reminder_interval_hours * 60 * 60 * 1000).toISOString()
        }
      }));

      toast({
        title: "Reminders Reset",
        description: "Reminder counter has been reset for this participant"
      });
    } catch (error) {
      console.error('Error resetting reminders:', error);
      toast({
        title: "Error",
        description: "Failed to reset reminders",
        variant: "destructive"
      });
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          Loading reminder configurations...
        </CardContent>
      </Card>
    );
  }

  const pendingSigners = participants.filter(p => p.invitation_status === 'accepted');

  if (pendingSigners.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          No participants available for signature reminders
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Signature Reminder Settings
        </CardTitle>
        <CardDescription>
          Configure automated email reminders for pending signers
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {pendingSigners.map(participant => {
          const config = configs[participant.id];
          if (!config) return null;

          return (
            <div 
              key={participant.id} 
              className="border rounded-lg p-4 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{participant.email}</p>
                    <p className="text-sm text-muted-foreground capitalize">{participant.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={config.is_active ? "default" : "secondary"}>
                    {config.is_active ? "Active" : "Paused"}
                  </Badge>
                  {config.reminders_sent > 0 && (
                    <Badge variant="outline">
                      {config.reminders_sent}/{config.max_reminders} sent
                    </Badge>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Interval (hours)
                  </Label>
                  <Input
                    type="number"
                    min="1"
                    max="168"
                    value={config.reminder_interval_hours}
                    onChange={(e) => updateConfig(participant.id, 'reminder_interval_hours', parseInt(e.target.value) || 24)}
                    placeholder="24"
                  />
                  <p className="text-xs text-muted-foreground">
                    Hours between reminders (1-168)
                  </p>
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Max Reminders
                  </Label>
                  <Input
                    type="number"
                    min="1"
                    max="20"
                    value={config.max_reminders}
                    onChange={(e) => updateConfig(participant.id, 'max_reminders', parseInt(e.target.value) || 5)}
                    placeholder="5"
                  />
                  <p className="text-xs text-muted-foreground">
                    Maximum reminders to send (1-20)
                  </p>
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Status
                  </Label>
                  <div className="flex items-center space-x-2 pt-2">
                    <Switch
                      checked={config.is_active}
                      onCheckedChange={(checked) => updateConfig(participant.id, 'is_active', checked)}
                    />
                    <span className="text-sm">
                      {config.is_active ? "Reminders enabled" : "Reminders paused"}
                    </span>
                  </div>
                </div>
              </div>

              {config.last_reminder_sent_at && (
                <div className="text-sm text-muted-foreground bg-muted/50 rounded p-2">
                  Last reminder sent: {new Date(config.last_reminder_sent_at).toLocaleString()}
                </div>
              )}

              <div className="flex gap-2 justify-end">
                {config.id && config.reminders_sent > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => resetReminders(participant.id)}
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Reset Counter
                  </Button>
                )}
                <Button
                  size="sm"
                  onClick={() => saveConfig(participant.id)}
                  disabled={saving === participant.id}
                >
                  <Save className="h-4 w-4 mr-2" />
                  {saving === participant.id ? "Saving..." : "Save Settings"}
                </Button>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default SignatureReminderConfig;
