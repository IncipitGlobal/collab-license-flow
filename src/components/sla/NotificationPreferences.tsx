import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Bell, Mail, AlertTriangle, AlertCircle, Info, Clock, Save, RefreshCw
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from '@/components/ui/input';

interface Preferences {
  email_enabled: boolean;
  minor_violations_enabled: boolean;
  material_violations_enabled: boolean;
  critical_violations_enabled: boolean;
  frequency_limit: 'immediate' | 'hourly' | 'daily';
  quiet_hours_enabled: boolean;
  quiet_hours_start: string;
  quiet_hours_end: string;
}

const defaultPreferences: Preferences = {
  email_enabled: true,
  minor_violations_enabled: true,
  material_violations_enabled: true,
  critical_violations_enabled: true,
  frequency_limit: 'immediate',
  quiet_hours_enabled: false,
  quiet_hours_start: '22:00',
  quiet_hours_end: '08:00'
};

export const NotificationPreferences: React.FC = () => {
  const [preferences, setPreferences] = useState<Preferences>(defaultPreferences);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const hasFetched = useRef(false);

  const fetchPreferences = useCallback(async () => {
    if (hasFetched.current) return;
    hasFetched.current = true;
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setIsLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('notification_preferences')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (data && !error) {
        setPreferences({
          email_enabled: data.email_enabled,
          minor_violations_enabled: data.minor_violations_enabled,
          material_violations_enabled: data.material_violations_enabled,
          critical_violations_enabled: data.critical_violations_enabled,
          frequency_limit: data.frequency_limit as Preferences['frequency_limit'],
          quiet_hours_enabled: data.quiet_hours_enabled,
          quiet_hours_start: data.quiet_hours_start || '22:00',
          quiet_hours_end: data.quiet_hours_end || '08:00'
        });
      }
    } catch (error) {
      console.error('Error fetching preferences:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPreferences();
  }, [fetchPreferences]);

  const updatePreference = <K extends keyof Preferences>(key: K, value: Preferences[K]) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const savePreferences = async () => {
    setIsSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      toast.error('You must be logged in to save preferences');
      setIsSaving(false);
      return;
    }

    const { error } = await supabase
      .from('notification_preferences')
      .upsert({
        user_id: user.id,
        ...preferences
      }, {
        onConflict: 'user_id'
      });

    if (error) {
      console.error('Error saving preferences:', error);
      toast.error('Failed to save preferences');
    } else {
      toast.success('Preferences saved successfully');
      setHasChanges(false);
    }
    setIsSaving(false);
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <RefreshCw className="w-6 h-6 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notification Preferences
            </CardTitle>
            <CardDescription>
              Customize how and when you receive notifications
            </CardDescription>
          </div>
          {hasChanges && (
            <Badge variant="secondary" className="animate-pulse">
              Unsaved changes
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Email Notifications */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold flex items-center gap-2">
            <Mail className="w-4 h-4" />
            Email Notifications
          </h3>
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <Label className="font-medium">Enable Email Notifications</Label>
              <p className="text-xs text-muted-foreground mt-1">
                Receive notifications via email in addition to in-app
              </p>
            </div>
            <Switch
              checked={preferences.email_enabled}
              onCheckedChange={(checked) => updatePreference('email_enabled', checked)}
            />
          </div>
        </div>

        {/* Severity Levels */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Violation Severity Levels
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <Badge variant="destructive">Critical</Badge>
                <span className="text-sm">Immediate action required</span>
              </div>
              <Switch
                checked={preferences.critical_violations_enabled}
                onCheckedChange={(checked) => updatePreference('critical_violations_enabled', checked)}
              />
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <Badge variant="secondary">Material</Badge>
                <span className="text-sm">Significant breach requiring attention</span>
              </div>
              <Switch
                checked={preferences.material_violations_enabled}
                onCheckedChange={(checked) => updatePreference('material_violations_enabled', checked)}
              />
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <Badge variant="outline">Minor</Badge>
                <span className="text-sm">Low priority informational</span>
              </div>
              <Switch
                checked={preferences.minor_violations_enabled}
                onCheckedChange={(checked) => updatePreference('minor_violations_enabled', checked)}
              />
            </div>
          </div>
        </div>

        {/* Frequency Limit */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Notification Frequency
          </h3>
          <div className="p-4 border rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Frequency Limit</Label>
                <p className="text-xs text-muted-foreground mt-1">
                  How often to receive notification digests
                </p>
              </div>
              <Select
                value={preferences.frequency_limit}
                onValueChange={(value) => updatePreference('frequency_limit', value as Preferences['frequency_limit'])}
              >
                <SelectTrigger className="w-[150px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="immediate">Immediate</SelectItem>
                  <SelectItem value="hourly">Hourly Digest</SelectItem>
                  <SelectItem value="daily">Daily Digest</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Quiet Hours */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold flex items-center gap-2">
            <Info className="w-4 h-4" />
            Quiet Hours
          </h3>
          <div className="p-4 border rounded-lg space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-medium">Enable Quiet Hours</Label>
                <p className="text-xs text-muted-foreground mt-1">
                  Pause non-critical notifications during specified hours
                </p>
              </div>
              <Switch
                checked={preferences.quiet_hours_enabled}
                onCheckedChange={(checked) => updatePreference('quiet_hours_enabled', checked)}
              />
            </div>
            {preferences.quiet_hours_enabled && (
              <div className="flex items-center gap-4 pt-2">
                <div className="flex items-center gap-2">
                  <Label className="text-sm">From:</Label>
                  <Input
                    type="time"
                    value={preferences.quiet_hours_start}
                    onChange={(e) => updatePreference('quiet_hours_start', e.target.value)}
                    className="w-32"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Label className="text-sm">To:</Label>
                  <Input
                    type="time"
                    value={preferences.quiet_hours_end}
                    onChange={(e) => updatePreference('quiet_hours_end', e.target.value)}
                    className="w-32"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Save Button */}
        <Button 
          onClick={savePreferences} 
          disabled={!hasChanges || isSaving}
          className="w-full"
        >
          {isSaving ? (
            <>
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Preferences
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};
