
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Zap, Target, TrendingUp, Calendar, 
  Plus, X, CheckCircle, AlertTriangle, Settings
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';
import { toast } from 'sonner';

interface UsageConditionTriggersProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const UsageConditionTriggers: React.FC<UsageConditionTriggersProps> = ({ data, updateData }) => {
  const [newMilestoneTrigger, setNewMilestoneTrigger] = useState({
    milestone: '',
    trigger: '',
    action: ''
  });

  const [newPerformanceTrigger, setNewPerformanceTrigger] = useState({
    metric: '',
    threshold: 0,
    action: ''
  });

  const addMilestoneTrigger = () => {
    if (!newMilestoneTrigger.milestone || !newMilestoneTrigger.trigger || !newMilestoneTrigger.action) {
      toast.error('Please fill in all milestone trigger fields');
      return;
    }

    const trigger = {
      id: `milestone-${Date.now()}`,
      ...newMilestoneTrigger
    };

    const currentTriggers = data.milestoneBasedTriggers || [];
    updateData({
      milestoneBasedTriggers: [...currentTriggers, trigger]
    });

    setNewMilestoneTrigger({ milestone: '', trigger: '', action: '' });
    toast.success('Milestone trigger added');
  };

  const addPerformanceTrigger = () => {
    if (!newPerformanceTrigger.metric || newPerformanceTrigger.threshold <= 0 || !newPerformanceTrigger.action) {
      toast.error('Please fill in all performance trigger fields');
      return;
    }

    const trigger = {
      id: `performance-${Date.now()}`,
      ...newPerformanceTrigger
    };

    const currentTriggers = data.performanceTriggers || [];
    updateData({
      performanceTriggers: [...currentTriggers, trigger]
    });

    setNewPerformanceTrigger({ metric: '', threshold: 0, action: '' });
    toast.success('Performance trigger added');
  };

  const removeMilestoneTrigger = (id: string) => {
    const updatedTriggers = (data.milestoneBasedTriggers || []).filter(t => t.id !== id);
    updateData({ milestoneBasedTriggers: updatedTriggers });
    toast.info('Milestone trigger removed');
  };

  const removePerformanceTrigger = (id: string) => {
    const updatedTriggers = (data.performanceTriggers || []).filter(t => t.id !== id);
    updateData({ performanceTriggers: updatedTriggers });
    toast.info('Performance trigger removed');
  };

  const milestoneOptions = [
    'First sale milestone',
    'Revenue threshold reached',
    'Territory expansion',
    'Product launch completion',
    'Marketing campaign launch',
    'Compliance certification',
    'Partnership activation',
    'Platform integration'
  ];

  const triggerConditions = [
    'Automatic upon achievement',
    'Manual verification required',
    'Third-party confirmation',
    'Time-delayed activation',
    'Conditional approval needed'
  ];

  const actionOptions = [
    'Unlock new territory',
    'Increase royalty rate',
    'Extend agreement term',
    'Add new asset rights',
    'Modify payment terms',
    'Enable co-branding',
    'Activate premium features',
    'Grant exclusivity rights'
  ];

  const performanceMetrics = [
    'Monthly Revenue',
    'Units Sold',
    'Market Share',
    'Customer Satisfaction',
    'Brand Recognition',
    'Social Media Engagement',
    'Conversion Rate',
    'Territory Coverage'
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-600" />
            Usage Condition Triggers
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure milestone-based clauses and performance-triggered contract modifications
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="milestones" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="milestones">Milestone-Based Triggers</TabsTrigger>
              <TabsTrigger value="performance">Performance Triggers</TabsTrigger>
            </TabsList>

            <TabsContent value="milestones" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Milestone-Based Contract Clauses</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Automatically modify agreement terms when specific milestones are achieved
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 border rounded-lg space-y-4">
                    <h3 className="font-medium">Add New Milestone Trigger</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Milestone Event</Label>
                        <Select
                          value={newMilestoneTrigger.milestone}
                          onValueChange={(value) => setNewMilestoneTrigger({ ...newMilestoneTrigger, milestone: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select milestone" />
                          </SelectTrigger>
                          <SelectContent>
                            {milestoneOptions.map(milestone => (
                              <SelectItem key={milestone} value={milestone}>
                                {milestone}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Trigger Condition</Label>
                        <Select
                          value={newMilestoneTrigger.trigger}
                          onValueChange={(value) => setNewMilestoneTrigger({ ...newMilestoneTrigger, trigger: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select trigger" />
                          </SelectTrigger>
                          <SelectContent>
                            {triggerConditions.map(condition => (
                              <SelectItem key={condition} value={condition}>
                                {condition}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Resulting Action</Label>
                        <Select
                          value={newMilestoneTrigger.action}
                          onValueChange={(value) => setNewMilestoneTrigger({ ...newMilestoneTrigger, action: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select action" />
                          </SelectTrigger>
                          <SelectContent>
                            {actionOptions.map(action => (
                              <SelectItem key={action} value={action}>
                                {action}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <Button onClick={addMilestoneTrigger}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Milestone Trigger
                    </Button>
                  </div>

                  {data.milestoneBasedTriggers && data.milestoneBasedTriggers.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="font-medium">Active Milestone Triggers</h3>
                      {data.milestoneBasedTriggers.map((trigger) => (
                        <div key={trigger.id} className="p-4 border rounded-lg">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <Target className="w-4 h-4 text-blue-600" />
                                <span className="font-medium">{trigger.milestone}</span>
                              </div>
                              <div className="text-sm text-gray-600 space-y-1">
                                <p><span className="font-medium">Trigger:</span> {trigger.trigger}</p>
                                <p><span className="font-medium">Action:</span> {trigger.action}</p>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeMilestoneTrigger(trigger.id)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="performance" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Performance-Based Triggers</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Automatically adjust terms based on performance metrics and thresholds
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 border rounded-lg space-y-4">
                    <h3 className="font-medium">Add New Performance Trigger</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Performance Metric</Label>
                        <Select
                          value={newPerformanceTrigger.metric}
                          onValueChange={(value) => setNewPerformanceTrigger({ ...newPerformanceTrigger, metric: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select metric" />
                          </SelectTrigger>
                          <SelectContent>
                            {performanceMetrics.map(metric => (
                              <SelectItem key={metric} value={metric}>
                                {metric}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Threshold Value</Label>
                        <Input
                          type="number"
                          min="0"
                          value={newPerformanceTrigger.threshold}
                          onChange={(e) => setNewPerformanceTrigger({ 
                            ...newPerformanceTrigger, 
                            threshold: parseFloat(e.target.value) || 0 
                          })}
                          placeholder="Enter threshold value"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Triggered Action</Label>
                        <Select
                          value={newPerformanceTrigger.action}
                          onValueChange={(value) => setNewPerformanceTrigger({ ...newPerformanceTrigger, action: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select action" />
                          </SelectTrigger>
                          <SelectContent>
                            {actionOptions.map(action => (
                              <SelectItem key={action} value={action}>
                                {action}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <Button onClick={addPerformanceTrigger}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Performance Trigger
                    </Button>
                  </div>

                  {data.performanceTriggers && data.performanceTriggers.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="font-medium">Active Performance Triggers</h3>
                      {data.performanceTriggers.map((trigger) => (
                        <div key={trigger.id} className="p-4 border rounded-lg">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-green-600" />
                                <span className="font-medium">{trigger.metric}</span>
                                <Badge variant="outline">≥ {trigger.threshold.toLocaleString()}</Badge>
                              </div>
                              <div className="text-sm text-gray-600">
                                <p><span className="font-medium">Action:</span> {trigger.action}</p>
                              </div>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removePerformanceTrigger(trigger.id)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Settings className="w-4 h-4 text-yellow-600" />
                      <span className="font-medium text-yellow-900">AI Monitoring Integration</span>
                    </div>
                    <p className="text-sm text-yellow-700">
                      Performance triggers are monitored in real-time by AI systems that automatically 
                      evaluate metrics and execute contract modifications when thresholds are met.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Summary Card */}
      <Card className="bg-yellow-50 border-yellow-200">
        <CardContent className="pt-6">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-yellow-600" />
            <span className="font-medium text-yellow-900">Trigger Configuration Summary</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium">Milestone Triggers:</span>
              <p className="text-yellow-700">{data.milestoneBasedTriggers?.length || 0} configured</p>
            </div>
            <div>
              <span className="font-medium">Performance Triggers:</span>
              <p className="text-yellow-700">{data.performanceTriggers?.length || 0} configured</p>
            </div>
          </div>
          {(data.milestoneBasedTriggers?.length || 0) + (data.performanceTriggers?.length || 0) > 0 && (
            <div className="mt-2 p-2 bg-yellow-100 rounded text-xs text-yellow-800">
              Smart contract automation will monitor and execute these triggers automatically
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
