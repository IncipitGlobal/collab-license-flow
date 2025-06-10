
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Zap, Plus, X, CheckCircle } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface UsageConditionTriggersProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const UsageConditionTriggers: React.FC<UsageConditionTriggersProps> = ({ data, updateData }) => {
  const [newTrigger, setNewTrigger] = useState({
    type: '',
    description: '',
    threshold: 0,
    action: ''
  });

  const addTrigger = () => {
    if (!newTrigger.type || !newTrigger.description || !newTrigger.action) {
      toast.error('Please fill all trigger fields');
      return;
    }

    const trigger = {
      id: Date.now().toString(),
      type: newTrigger.type as any,
      description: newTrigger.description,
      threshold: newTrigger.threshold,
      action: newTrigger.action,
      enabled: true
    };

    const currentTriggers = data.usageConditionTriggers || [];
    updateData({ usageConditionTriggers: [...currentTriggers, trigger] });
    setNewTrigger({ type: '', description: '', threshold: 0, action: '' });
    toast.success('Trigger added');
  };

  const removeTrigger = (index: number) => {
    const currentTriggers = data.usageConditionTriggers || [];
    const updatedTriggers = currentTriggers.filter((_, i) => i !== index);
    updateData({ usageConditionTriggers: updatedTriggers });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-600" />
            Usage Condition Triggers
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="real-time-monitoring"
                checked={Boolean(data.realTimeMonitoring)}
                onCheckedChange={(checked) => updateData({ realTimeMonitoring: Boolean(checked) })}
              />
              <Label htmlFor="real-time-monitoring">Real-time monitoring</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="auto-execution"
                checked={Boolean(data.autoExecution)}
                onCheckedChange={(checked) => updateData({ autoExecution: Boolean(checked) })}
              />
              <Label htmlFor="auto-execution">Auto-execution</Label>
            </div>
          </div>

          <div className="border-t pt-4">
            <Label className="text-base font-medium">Add New Trigger</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
              <Select 
                value={newTrigger.type} 
                onValueChange={(value) => setNewTrigger({ ...newTrigger, type: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Trigger type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="revenue">Revenue</SelectItem>
                  <SelectItem value="usage_count">Usage Count</SelectItem>
                  <SelectItem value="time_based">Time Based</SelectItem>
                  <SelectItem value="geographic">Geographic</SelectItem>
                  <SelectItem value="performance">Performance</SelectItem>
                </SelectContent>
              </Select>
              <Input
                placeholder="Description"
                value={newTrigger.description}
                onChange={(e) => setNewTrigger({ ...newTrigger, description: e.target.value })}
              />
              <Input
                type="number"
                placeholder="Threshold"
                value={newTrigger.threshold || ''}
                onChange={(e) => setNewTrigger({ ...newTrigger, threshold: Number(e.target.value) })}
              />
              <Input
                placeholder="Action"
                value={newTrigger.action}
                onChange={(e) => setNewTrigger({ ...newTrigger, action: e.target.value })}
              />
            </div>
            <Button onClick={addTrigger} className="mt-2 w-full" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Trigger
            </Button>
          </div>

          {data.usageConditionTriggers && data.usageConditionTriggers.length > 0 && (
            <div className="space-y-2">
              <Label>Current Triggers</Label>
              {data.usageConditionTriggers.map((trigger, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <span className="font-medium capitalize">{trigger.type}: {trigger.description}</span>
                    <div className="text-sm text-gray-500">
                      Threshold: {trigger.threshold} → {trigger.action}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeTrigger(index)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
