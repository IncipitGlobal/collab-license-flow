import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Webhook, Plus, Trash2, RefreshCw, ExternalLink, CheckCircle, XCircle, AlertTriangle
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
import { Checkbox } from '@/components/ui/checkbox';

interface WebhookConfig {
  id: string;
  name: string;
  webhook_type: 'slack' | 'teams' | 'custom';
  webhook_url: string;
  is_active: boolean;
  severity_filter: string[];
}

export const WebhookConfiguration: React.FC = () => {
  const [webhooks, setWebhooks] = useState<WebhookConfig[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isTesting, setIsTesting] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newWebhook, setNewWebhook] = useState({
    name: '',
    webhook_type: 'slack' as const,
    webhook_url: '',
    severity_filter: ['critical', 'material']
  });
  const hasFetched = useRef(false);

  const fetchWebhooks = useCallback(async () => {
    if (hasFetched.current) return;
    hasFetched.current = true;
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setIsLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('webhook_configurations')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (!error && data) {
        setWebhooks(data as WebhookConfig[]);
      }
    } catch (error) {
      console.error('Error fetching webhooks:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWebhooks();
  }, [fetchWebhooks]);

  const addWebhook = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      toast.error('You must be logged in');
      return;
    }

    if (!newWebhook.name || !newWebhook.webhook_url) {
      toast.error('Please fill in all required fields');
      return;
    }

    const { error } = await supabase
      .from('webhook_configurations')
      .insert({
        user_id: user.id,
        name: newWebhook.name,
        webhook_type: newWebhook.webhook_type,
        webhook_url: newWebhook.webhook_url,
        severity_filter: newWebhook.severity_filter
      });

    if (error) {
      toast.error('Failed to add webhook');
      console.error(error);
    } else {
      toast.success('Webhook added successfully');
      setNewWebhook({ name: '', webhook_type: 'slack', webhook_url: '', severity_filter: ['critical', 'material'] });
      setShowAddForm(false);
      hasFetched.current = false;
      fetchWebhooks();
    }
  };

  const toggleWebhook = async (id: string, isActive: boolean) => {
    const { error } = await supabase
      .from('webhook_configurations')
      .update({ is_active: isActive })
      .eq('id', id);

    if (error) {
      toast.error('Failed to update webhook');
    } else {
      setWebhooks(prev => prev.map(w => w.id === id ? { ...w, is_active: isActive } : w));
    }
  };

  const deleteWebhook = async (id: string) => {
    const { error } = await supabase
      .from('webhook_configurations')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error('Failed to delete webhook');
    } else {
      toast.success('Webhook deleted');
      setWebhooks(prev => prev.filter(w => w.id !== id));
    }
  };

  const testWebhook = async (webhook: WebhookConfig) => {
    setIsTesting(webhook.id);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    try {
      const { error } = await supabase.functions.invoke('forward-webhook', {
        body: {
          violationId: 'test-violation-id',
          severity: 'material',
          agreementTitle: 'Test Agreement',
          violationDescription: 'This is a test notification to verify webhook configuration',
          detectedAt: new Date().toISOString(),
          remediationDeadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          actualValue: 75,
          expectedValue: 100,
          agreementId: 'test-agreement-id',
          userId: user?.id
        }
      });

      if (error) throw error;
      toast.success('Test notification sent');
    } catch (error) {
      toast.error('Failed to send test notification');
      console.error(error);
    } finally {
      setIsTesting(null);
    }
  };

  const toggleSeverityFilter = (severity: string) => {
    setNewWebhook(prev => ({
      ...prev,
      severity_filter: prev.severity_filter.includes(severity)
        ? prev.severity_filter.filter(s => s !== severity)
        : [...prev.severity_filter, severity]
    }));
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
        <CardTitle className="flex items-center gap-2">
          <Webhook className="w-5 h-5" />
          Webhook Integrations
        </CardTitle>
        <CardDescription>
          Forward SLA violations to Slack, Microsoft Teams, or custom endpoints
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {webhooks.length > 0 && (
          <div className="space-y-3">
            {webhooks.map((webhook) => (
              <Card key={webhook.id} className="bg-accent/20">
                <CardContent className="pt-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium">{webhook.name}</span>
                        <Badge variant="outline" className="capitalize">
                          {webhook.webhook_type}
                        </Badge>
                        {webhook.is_active ? (
                          <Badge variant="default" className="bg-green-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Active
                          </Badge>
                        ) : (
                          <Badge variant="secondary">
                            <XCircle className="w-3 h-3 mr-1" />
                            Inactive
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mb-2 truncate max-w-md">
                        {webhook.webhook_url}
                      </p>
                      <div className="flex gap-1">
                        {webhook.severity_filter.map(severity => (
                          <Badge key={severity} variant="outline" className="text-xs">
                            {severity}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={webhook.is_active}
                        onCheckedChange={(checked) => toggleWebhook(webhook.id, checked)}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => testWebhook(webhook)}
                        disabled={isTesting === webhook.id || !webhook.is_active}
                      >
                        {isTesting === webhook.id ? (
                          <RefreshCw className="w-4 h-4 animate-spin" />
                        ) : (
                          <ExternalLink className="w-4 h-4" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteWebhook(webhook.id)}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {showAddForm ? (
          <Card className="bg-accent/30">
            <CardContent className="pt-4 space-y-4">
              <div className="space-y-2">
                <Label>Webhook Name</Label>
                <Input
                  placeholder="e.g., Engineering Slack Channel"
                  value={newWebhook.name}
                  onChange={(e) => setNewWebhook(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label>Integration Type</Label>
                <Select
                  value={newWebhook.webhook_type}
                  onValueChange={(value) => setNewWebhook(prev => ({ ...prev, webhook_type: value as any }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="slack">Slack</SelectItem>
                    <SelectItem value="teams">Microsoft Teams</SelectItem>
                    <SelectItem value="custom">Custom Webhook</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Webhook URL</Label>
                <Input
                  placeholder="https://hooks.slack.com/services/..."
                  value={newWebhook.webhook_url}
                  onChange={(e) => setNewWebhook(prev => ({ ...prev, webhook_url: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label>Severity Filter</Label>
                <div className="flex gap-4">
                  {['critical', 'material', 'minor'].map(severity => (
                    <div key={severity} className="flex items-center gap-2">
                      <Checkbox
                        id={`severity-${severity}`}
                        checked={newWebhook.severity_filter.includes(severity)}
                        onCheckedChange={() => toggleSeverityFilter(severity)}
                      />
                      <Label htmlFor={`severity-${severity}`} className="capitalize text-sm">
                        {severity}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={addWebhook} className="flex-1">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Webhook
                </Button>
                <Button variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Button variant="outline" className="w-full" onClick={() => setShowAddForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Webhook Integration
          </Button>
        )}

        <div className="p-3 bg-muted/50 rounded-lg">
          <p className="text-xs text-muted-foreground flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            Webhooks will be triggered when SLA violations matching your severity filter are detected. 
            Test your webhook to ensure it's configured correctly.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
