import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  ArrowUpCircle, Plus, Trash2, RefreshCw, Clock, Users, AlertTriangle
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

interface EscalationRule {
  id: string;
  name: string;
  severity_trigger: string;
  timeout_hours: number;
  escalation_email: string;
  escalation_level: number;
  is_active: boolean;
}

export const EscalationWorkflows: React.FC = () => {
  const [rules, setRules] = useState<EscalationRule[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newRule, setNewRule] = useState({
    name: '',
    severity_trigger: 'critical',
    timeout_hours: 24,
    escalation_email: '',
    escalation_level: 1
  });
  const hasFetched = useRef(false);

  const fetchRules = useCallback(async () => {
    if (hasFetched.current) return;
    hasFetched.current = true;
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setIsLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('escalation_rules')
        .select('*')
        .eq('user_id', user.id)
        .order('escalation_level', { ascending: true });

      if (!error && data) {
        setRules(data as EscalationRule[]);
      }
    } catch (error) {
      console.error('Error fetching escalation rules:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRules();
  }, [fetchRules]);

  const addRule = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      toast.error('You must be logged in');
      return;
    }

    if (!newRule.name || !newRule.escalation_email) {
      toast.error('Please fill in all required fields');
      return;
    }

    const { error } = await supabase
      .from('escalation_rules')
      .insert({
        user_id: user.id,
        ...newRule
      });

    if (error) {
      toast.error('Failed to add escalation rule');
      console.error(error);
    } else {
      toast.success('Escalation rule added');
      setNewRule({ name: '', severity_trigger: 'critical', timeout_hours: 24, escalation_email: '', escalation_level: 1 });
      setShowAddForm(false);
      hasFetched.current = false;
      fetchRules();
    }
  };

  const toggleRule = async (id: string, isActive: boolean) => {
    const { error } = await supabase
      .from('escalation_rules')
      .update({ is_active: isActive })
      .eq('id', id);

    if (error) {
      toast.error('Failed to update rule');
    } else {
      setRules(prev => prev.map(r => r.id === id ? { ...r, is_active: isActive } : r));
    }
  };

  const deleteRule = async (id: string) => {
    const { error } = await supabase
      .from('escalation_rules')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error('Failed to delete rule');
    } else {
      toast.success('Rule deleted');
      setRules(prev => prev.filter(r => r.id !== id));
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-600';
      case 'material': return 'bg-amber-600';
      case 'minor': return 'bg-blue-600';
      default: return 'bg-muted';
    }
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
          <ArrowUpCircle className="w-5 h-5" />
          Escalation Workflows
        </CardTitle>
        <CardDescription>
          Automatically escalate unresolved violations to higher authorities after a timeout
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {rules.length > 0 && (
          <div className="space-y-3">
            {rules.map((rule) => (
              <Card key={rule.id} className="bg-accent/20">
                <CardContent className="pt-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium">{rule.name}</span>
                        <Badge className={getSeverityColor(rule.severity_trigger)}>
                          {rule.severity_trigger}
                        </Badge>
                        <Badge variant="outline">
                          Level {rule.escalation_level}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          After {rule.timeout_hours}h
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {rule.escalation_email}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={rule.is_active}
                        onCheckedChange={(checked) => toggleRule(rule.id, checked)}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteRule(rule.id)}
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
                <Label>Rule Name</Label>
                <Input
                  placeholder="e.g., Escalate to Legal Team"
                  value={newRule.name}
                  onChange={(e) => setNewRule(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Severity Trigger</Label>
                  <Select
                    value={newRule.severity_trigger}
                    onValueChange={(value) => setNewRule(prev => ({ ...prev, severity_trigger: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="material">Material</SelectItem>
                      <SelectItem value="minor">Minor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Timeout (hours)</Label>
                  <Input
                    type="number"
                    min={1}
                    value={newRule.timeout_hours}
                    onChange={(e) => setNewRule(prev => ({ ...prev, timeout_hours: parseInt(e.target.value) || 24 }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Escalation Email</Label>
                  <Input
                    type="email"
                    placeholder="manager@company.com"
                    value={newRule.escalation_email}
                    onChange={(e) => setNewRule(prev => ({ ...prev, escalation_email: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Escalation Level</Label>
                  <Select
                    value={newRule.escalation_level.toString()}
                    onValueChange={(value) => setNewRule(prev => ({ ...prev, escalation_level: parseInt(value) }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Level 1 (First escalation)</SelectItem>
                      <SelectItem value="2">Level 2 (Manager)</SelectItem>
                      <SelectItem value="3">Level 3 (Director)</SelectItem>
                      <SelectItem value="4">Level 4 (Executive)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-2">
                <Button onClick={addRule} className="flex-1">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Rule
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
            Add Escalation Rule
          </Button>
        )}

        <div className="p-3 bg-muted/50 rounded-lg">
          <p className="text-xs text-muted-foreground flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            Escalation rules run automatically. When a violation remains unresolved past the timeout, 
            notifications are sent to the configured email addresses in order of escalation level.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
