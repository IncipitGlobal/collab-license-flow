
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { 
  Zap, 
  Plus, 
  Settings, 
  Target, 
  Brain, 
  CheckCircle, 
  AlertTriangle,
  Info,
  Lightbulb
} from 'lucide-react';

interface TriggerCreationProps {
  onCreateTrigger: (trigger: any) => void;
  onClose: () => void;
}

export const TriggerCreation: React.FC<TriggerCreationProps> = ({ onCreateTrigger, onClose }) => {
  const [step, setStep] = useState(1);
  const [triggerData, setTriggerData] = useState({
    name: '',
    description: '',
    type: '',
    category: '',
    condition: '',
    action: '',
    isAutomatic: false,
    priority: 'medium',
    template: '',
    notifications: [],
    threshold: '',
    metric: ''
  });

  const triggerTypes = [
    { value: 'performance', label: 'Performance Based', icon: '📈', description: 'Triggered by KPI metrics' },
    { value: 'financial', label: 'Financial Threshold', icon: '💰', description: 'Revenue or cost thresholds' },
    { value: 'compliance', label: 'Compliance Alert', icon: '🛡️', description: 'Regulatory compliance issues' },
    { value: 'partnership', label: 'Partnership Event', icon: '🤝', description: 'Partner relationship changes' },
    { value: 'temporal', label: 'Time Based', icon: '⏰', description: 'Date or time-based triggers' },
    { value: 'custom', label: 'Custom Logic', icon: '⚙️', description: 'Custom business rules' }
  ];

  const metrics = [
    { value: 'revenue', label: 'Revenue', unit: '$' },
    { value: 'compliance_score', label: 'Compliance Score', unit: '%' },
    { value: 'market_penetration', label: 'Market Penetration', unit: '%' },
    { value: 'partner_engagement', label: 'Partner Engagement', unit: '%' },
    { value: 'territory_count', label: 'Territory Count', unit: 'count' },
    { value: 'days_since', label: 'Days Since Event', unit: 'days' }
  ];

  const actions = [
    { value: 'adjust_royalty', label: 'Adjust Royalty Rate', description: 'Modify royalty percentage' },
    { value: 'suspend_territory', label: 'Suspend Territory', description: 'Temporarily halt operations' },
    { value: 'send_notification', label: 'Send Notification', description: 'Alert stakeholders' },
    { value: 'create_amendment', label: 'Create Amendment', description: 'Generate contract amendment' },
    { value: 'escalate_review', label: 'Escalate for Review', description: 'Flag for manual review' },
    { value: 'approve_expansion', label: 'Approve Expansion', description: 'Authorize new territories' }
  ];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleCreate = () => {
    const newTrigger = {
      ...triggerData,
      id: 'trigger-' + Date.now(),
      status: 'draft',
      createdDate: new Date().toISOString(),
      triggerCount: 0,
      lastTriggered: 'Never'
    };
    onCreateTrigger(newTrigger);
    onClose();
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Zap className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold">Create New Amendment Trigger</h3>
              <p className="text-muted-foreground">Set up automated business rules for your agreements</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label>Trigger Name</Label>
                <Input
                  placeholder="e.g., High Performance Bonus Trigger"
                  value={triggerData.name}
                  onChange={(e) => setTriggerData(prev => ({ ...prev, name: e.target.value }))}
                  className="mt-1"
                />
              </div>

              <div>
                <Label>Description</Label>
                <Textarea
                  placeholder="Describe what this trigger does and when it should activate..."
                  value={triggerData.description}
                  onChange={(e) => setTriggerData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="mt-1"
                />
              </div>

              <div>
                <Label>Trigger Type</Label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {triggerTypes.map((type) => (
                    <Card 
                      key={type.value}
                      className={`cursor-pointer transition-all ${
                        triggerData.type === type.value 
                          ? 'border-purple-500 bg-purple-50' 
                          : 'hover:border-gray-300'
                      }`}
                      onClick={() => setTriggerData(prev => ({ ...prev, type: type.value }))}
                    >
                      <CardContent className="pt-4">
                        <div className="text-center">
                          <div className="text-2xl mb-2">{type.icon}</div>
                          <h4 className="font-medium text-sm">{type.label}</h4>
                          <p className="text-xs text-muted-foreground mt-1">{type.description}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Target className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold">Define Trigger Conditions</h3>
              <p className="text-muted-foreground">Set the conditions that will activate this trigger</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Metric to Monitor</Label>
                  <Select 
                    value={triggerData.metric} 
                    onValueChange={(value) => setTriggerData(prev => ({ ...prev, metric: value }))}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select metric" />
                    </SelectTrigger>
                    <SelectContent>
                      {metrics.map((metric) => (
                        <SelectItem key={metric.value} value={metric.value}>
                          {metric.label} ({metric.unit})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Threshold Value</Label>
                  <Input
                    placeholder="e.g., 500000 or 85"
                    value={triggerData.threshold}
                    onChange={(e) => setTriggerData(prev => ({ ...prev, threshold: e.target.value }))}
                    className="mt-1"
                  />
                </div>
              </div>

              <div>
                <Label>Complete Condition</Label>
                <Input
                  placeholder="e.g., Revenue > $500,000 for 30 days"
                  value={triggerData.condition}
                  onChange={(e) => setTriggerData(prev => ({ ...prev, condition: e.target.value }))}
                  className="mt-1"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Use operators like {`>`}, {`<`}, =, {`>=`}, {`<=`} and combine with AND/OR
                </p>
              </div>

              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-blue-900">Condition Examples</h4>
                      <div className="text-sm text-blue-800 space-y-1 mt-2">
                        <div>• <code>Revenue {`>`} $500,000</code> - When revenue exceeds half a million</div>
                        <div>• <code>Compliance Score {`<`} 85%</code> - When compliance drops below 85%</div>
                        <div>• <code>Market Penetration {`>`} 80% AND Territory = "EMEA"</code> - Complex conditions</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Settings className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold">Configure Actions</h3>
              <p className="text-muted-foreground">Define what happens when the trigger activates</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label>Primary Action</Label>
                <Select 
                  value={triggerData.action} 
                  onValueChange={(value) => setTriggerData(prev => ({ ...prev, action: value }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select action" />
                  </SelectTrigger>
                  <SelectContent>
                    {actions.map((action) => (
                      <SelectItem key={action.value} value={action.value}>
                        <div>
                          <div>{action.label}</div>
                          <div className="text-xs text-muted-foreground">{action.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Priority Level</Label>
                  <Select 
                    value={triggerData.priority} 
                    onValueChange={(value) => setTriggerData(prev => ({ ...prev, priority: value }))}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low Priority</SelectItem>
                      <SelectItem value="medium">Medium Priority</SelectItem>
                      <SelectItem value="high">High Priority</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2 mt-6">
                  <Switch 
                    checked={triggerData.isAutomatic}
                    onCheckedChange={(checked) => setTriggerData(prev => ({ ...prev, isAutomatic: checked }))}
                  />
                  <Label>Automatic Execution</Label>
                </div>
              </div>

              <Card className={`border-2 ${triggerData.isAutomatic ? 'border-orange-200 bg-orange-50' : 'border-green-200 bg-green-50'}`}>
                <CardContent className="pt-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className={`w-5 h-5 mt-0.5 ${triggerData.isAutomatic ? 'text-orange-600' : 'text-green-600'}`} />
                    <div>
                      <h4 className={`font-medium ${triggerData.isAutomatic ? 'text-orange-900' : 'text-green-900'}`}>
                        {triggerData.isAutomatic ? 'Automatic Execution' : 'Manual Review Required'}
                      </h4>
                      <p className={`text-sm mt-1 ${triggerData.isAutomatic ? 'text-orange-800' : 'text-green-800'}`}>
                        {triggerData.isAutomatic 
                          ? 'This trigger will execute automatically when conditions are met. Use with caution.'
                          : 'This trigger will flag conditions for human review before execution. Recommended for new triggers.'
                        }
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold">Review & Confirm</h3>
              <p className="text-muted-foreground">Review your trigger configuration before creating</p>
            </div>

            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Trigger Name</Label>
                      <p className="font-medium">{triggerData.name}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Type</Label>
                      <p className="font-medium">{triggerTypes.find(t => t.value === triggerData.type)?.label}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Condition</Label>
                      <p className="font-mono text-sm bg-gray-100 p-2 rounded">{triggerData.condition}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Action</Label>
                      <p className="font-medium">{actions.find(a => a.value === triggerData.action)?.label}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Execution Mode</Label>
                      <Badge variant={triggerData.isAutomatic ? "destructive" : "default"}>
                        {triggerData.isAutomatic ? 'Automatic' : 'Manual Review'}
                      </Badge>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-600">Priority</Label>
                      <Badge variant="outline">{triggerData.priority}</Badge>
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium text-gray-600">Description</Label>
                    <p className="text-sm text-muted-foreground">{triggerData.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-4">
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900">Best Practices</h4>
                    <div className="text-sm text-blue-800 space-y-1 mt-2">
                      <div>• Start with manual review mode to test trigger behavior</div>
                      <div>• Use specific, measurable conditions to avoid false triggers</div>
                      <div>• Set appropriate priority levels for proper escalation</div>
                      <div>• Monitor trigger performance and adjust thresholds as needed</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-3xl max-h-[90vh] overflow-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Create New Trigger - Step {step} of 4</CardTitle>
            <Button variant="ghost" size="sm" onClick={onClose}>✕</Button>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-purple-600 h-2 rounded-full transition-all duration-300" 
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </CardHeader>
        <CardContent>
          {renderStep()}
          
          <div className="flex justify-between mt-8 pt-6 border-t">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={step === 1}
            >
              Previous
            </Button>
            <div className="flex gap-2">
              {step < 4 ? (
                <Button
                  onClick={handleNext}
                  disabled={
                    (step === 1 && (!triggerData.name || !triggerData.type)) ||
                    (step === 2 && (!triggerData.condition || !triggerData.metric)) ||
                    (step === 3 && !triggerData.action)
                  }
                >
                  Next Step
                </Button>
              ) : (
                <Button
                  onClick={handleCreate}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Create Trigger
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
