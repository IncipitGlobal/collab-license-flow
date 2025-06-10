
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { 
  Zap, Target, TrendingUp, Calendar, DollarSign, Users, 
  Clock, BarChart3, Plus, X, CheckCircle, AlertTriangle
} from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';
import { toast } from 'sonner';

interface UsageConditionTriggersProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

interface TriggerCondition {
  id: string;
  type: 'revenue' | 'usage_count' | 'time_based' | 'geographic' | 'performance';
  description: string;
  threshold: number;
  action: string;
  enabled: boolean;
}

export const UsageConditionTriggers: React.FC<UsageConditionTriggersProps> = ({
  data,
  updateData
}) => {
  const [newTrigger, setNewTrigger] = useState<Partial<TriggerCondition>>({
    type: 'revenue',
    description: '',
    threshold: 0,
    action: '',
    enabled: true
  });

  const triggerTypes = [
    { value: 'revenue', label: 'Revenue Milestone', icon: DollarSign },
    { value: 'usage_count', label: 'Usage Count', icon: BarChart3 },
    { value: 'time_based', label: 'Time-Based', icon: Clock },
    { value: 'geographic', label: 'Geographic Expansion', icon: Target },
    { value: 'performance', label: 'Performance Metric', icon: TrendingUp }
  ];

  const actionTypes = [
    'Increase royalty rate by 2%',
    'Unlock new territories',
    'Enable exclusive usage rights',
    'Trigger renegotiation',
    'Activate performance bonus',
    'Extend agreement term',
    'Grant additional usage rights',
    'Reduce minimum guarantee'
  ];

  const addTrigger = () => {
    if (!newTrigger.description || !newTrigger.action) {
      toast.error('Please fill in all trigger details');
      return;
    }

    const trigger: TriggerCondition = {
      id: Date.now().toString(),
      type: newTrigger.type || 'revenue',
      description: newTrigger.description,
      threshold: newTrigger.threshold || 0,
      action: newTrigger.action,
      enabled: true
    };

    const currentTriggers = (data as any).usageConditionTriggers || [];
    updateData({ usageConditionTriggers: [...currentTriggers, trigger] });
    
    setNewTrigger({
      type: 'revenue',
      description: '',
      threshold: 0,
      action: '',
      enabled: true
    });
    
    toast.success('Usage condition trigger added');
  };

  const removeTrigger = (triggerId: string) => {
    const currentTriggers = (data as any).usageConditionTriggers || [];
    const updatedTriggers = currentTriggers.filter((t: TriggerCondition) => t.id !== triggerId);
    updateData({ usageConditionTriggers: updatedTriggers });
    toast.success('Trigger removed');
  };

  const toggleTrigger = (triggerId: string) => {
    const currentTriggers = (data as any).usageConditionTriggers || [];
    const updatedTriggers = currentTriggers.map((t: TriggerCondition) => 
      t.id === triggerId ? { ...t, enabled: !t.enabled } : t
    );
    updateData({ usageConditionTriggers: updatedTriggers });
  };

  const currentTriggers = (data as any).usageConditionTriggers || [];

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-600" />
            Usage Condition Triggers
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Set up automated milestone-based clauses that trigger contract updates, 
            performance bonuses, or new terms based on predefined conditions.
          </p>
        </CardHeader>
      </Card>

      {/* Add New Trigger */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-blue-600" />
            Create New Trigger
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="trigger-type">Trigger Type</Label>
              <Select 
                value={newTrigger.type || ''} 
                onValueChange={(value) => setNewTrigger(prev => ({ ...prev, type: value as any }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select trigger type" />
                </SelectTrigger>
                <SelectContent>
                  {triggerTypes.map(type => (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center gap-2">
                        <type.icon className="w-4 h-4" />
                        {type.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="threshold">Threshold Value</Label>
              <Input
                id="threshold"
                type="number"
                placeholder="Enter threshold value"
                value={newTrigger.threshold || ''}
                onChange={(e) => setNewTrigger(prev => ({ ...prev, threshold: Number(e.target.value) }))}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Condition Description</Label>
            <Input
              id="description"
              placeholder="e.g., 'When total revenue exceeds $1M USD'"
              value={newTrigger.description || ''}
              onChange={(e) => setNewTrigger(prev => ({ ...prev, description: e.target.value }))}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="action">Automated Action</Label>
            <Select 
              value={newTrigger.action || ''} 
              onValueChange={(value) => setNewTrigger(prev => ({ ...prev, action: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select automated action" />
              </SelectTrigger>
              <SelectContent>
                {actionTypes.map(action => (
                  <SelectItem key={action} value={action}>
                    {action}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button onClick={addTrigger} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Trigger Condition
          </Button>
        </CardContent>
      </Card>

      {/* Active Triggers */}
      {currentTriggers.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-green-600" />
              Active Trigger Conditions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {currentTriggers.map((trigger: TriggerCondition) => {
                const TriggerIcon = triggerTypes.find(t => t.value === trigger.type)?.icon || Zap;
                return (
                  <div key={trigger.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <TriggerIcon className="w-5 h-5 mt-1 text-blue-600" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-medium">{trigger.description}</h4>
                            <Badge 
                              variant={trigger.enabled ? "default" : "secondary"}
                              className="text-xs"
                            >
                              {trigger.enabled ? 'Active' : 'Disabled'}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            <strong>Action:</strong> {trigger.action}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            <strong>Threshold:</strong> {trigger.threshold.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleTrigger(trigger.id)}
                        >
                          {trigger.enabled ? 'Disable' : 'Enable'}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeTrigger(trigger.id)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Performance Monitoring */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-purple-600" />
            Monitoring & Alerts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="real-time-monitoring"
                checked={Boolean((data as any).realTimeMonitoring)}
                onCheckedChange={(checked) => updateData({ realTimeMonitoring: Boolean(checked) })}
              />
              <Label htmlFor="real-time-monitoring" className="text-sm">
                Enable real-time condition monitoring
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="email-alerts"
                checked={Boolean((data as any).emailAlerts)}
                onCheckedChange={(checked) => updateData({ emailAlerts: Boolean(checked) })}
              />
              <Label htmlFor="email-alerts" className="text-sm">
                Send email alerts when triggers activate
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="auto-execution"
                checked={Boolean((data as any).autoExecution)}
                onCheckedChange={(checked) => updateData({ autoExecution: Boolean(checked) })}
              />
              <Label htmlFor="auto-execution" className="text-sm">
                Automatically execute trigger actions
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="approval-required"
                checked={Boolean((data as any).approvalRequired)}
                onCheckedChange={(checked) => updateData({ approvalRequired: Boolean(checked) })}
              />
              <Label htmlFor="approval-required" className="text-sm">
                Require manual approval for actions
              </Label>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notification-frequency">Notification Frequency</Label>
            <Select 
              value={(data as any).notificationFrequency || ''} 
              onValueChange={(value) => updateData({ notificationFrequency: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select frequency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="immediate">Immediate</SelectItem>
                <SelectItem value="daily">Daily Summary</SelectItem>
                <SelectItem value="weekly">Weekly Summary</SelectItem>
                <SelectItem value="monthly">Monthly Summary</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      {currentTriggers.length > 0 && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">Triggers Summary</span>
            </div>
            <div className="text-sm text-blue-700 space-y-1">
              <p>• Total triggers configured: {currentTriggers.length}</p>
              <p>• Active triggers: {currentTriggers.filter((t: TriggerCondition) => t.enabled).length}</p>
              <p>• Real-time monitoring: {(data as any).realTimeMonitoring ? 'Enabled' : 'Disabled'}</p>
              <p>• Auto-execution: {(data as any).autoExecution ? 'Enabled' : 'Disabled'}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
