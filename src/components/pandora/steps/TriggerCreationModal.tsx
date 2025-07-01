
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Zap, Target, DollarSign, Shield, Globe, Users } from 'lucide-react';

interface TriggerCreationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (trigger: any) => void;
}

export const TriggerCreationModal: React.FC<TriggerCreationModalProps> = ({ isOpen, onClose, onSave }) => {
  const [triggerData, setTriggerData] = useState({
    name: '',
    category: '',
    condition: '',
    threshold: '',
    action: '',
    enabled: true,
    priority: 'medium',
    notifications: []
  });

  const triggerCategories = [
    { id: 'financial', name: 'Financial Performance', icon: DollarSign, color: 'green' },
    { id: 'compliance', name: 'Compliance & Legal', icon: Shield, color: 'blue' },
    { id: 'territory', name: 'Territory Expansion', icon: Globe, color: 'purple' },
    { id: 'performance', name: 'Asset Performance', icon: Target, color: 'orange' },
    { id: 'partnership', name: 'Partnership Events', icon: Users, color: 'pink' }
  ];

  const conditionTemplates = {
    financial: [
      'Monthly revenue exceeds threshold',
      'Quarterly growth rate above percentage',
      'Profit margin drops below threshold',
      'Revenue per territory reaches target'
    ],
    compliance: [
      'Compliance score falls below threshold',
      'Regulatory requirement changes',
      'Audit findings require action',
      'Certificate expiration approaching'
    ],
    territory: [
      'Territory performance exceeds baseline',
      'Market penetration reaches target',
      'New territory request submitted',
      'Territory exclusivity period expires'
    ],
    performance: [
      'Asset utilization drops below threshold',
      'Engagement metrics exceed target',
      'Performance milestone achieved',
      'Quality score improvement detected'
    ],
    partnership: [
      'New partner application received',
      'Partner performance review due',
      'Partnership agreement renewal needed',
      'Partner compliance status changes'
    ]
  };

  const actionTemplates = {
    financial: [
      'Adjust royalty rate automatically',
      'Trigger revenue sharing recalculation',
      'Initiate financial review process',
      'Generate performance bonus'
    ],
    compliance: [
      'Initiate compliance audit',
      'Update regulatory requirements',
      'Send compliance alert to stakeholders',
      'Schedule compliance training'
    ],
    territory: [
      'Auto-approve territory expansion',
      'Initiate market analysis',
      'Update territory boundaries',
      'Trigger negotiation process'
    ],
    performance: [
      'Optimize asset allocation',
      'Trigger performance review',
      'Update performance targets',
      'Generate improvement recommendations'
    ],
    partnership: [
      'Auto-approve qualified partners',
      'Initiate partner review process',
      'Send renewal notifications',
      'Update partnership terms'
    ]
  };

  const handleSave = () => {
    onSave(triggerData);
    onClose();
    setTriggerData({
      name: '',
      category: '',
      condition: '',
      threshold: '',
      action: '',
      enabled: true,
      priority: 'medium',
      notifications: []
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-600" />
            Create New Amendment Trigger
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="basic">Basic Configuration</TabsTrigger>
            <TabsTrigger value="conditions">Conditions & Actions</TabsTrigger>
            <TabsTrigger value="advanced">Advanced Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label>Trigger Name</Label>
                  <Input
                    placeholder="e.g., High Revenue Growth Trigger"
                    value={triggerData.name}
                    onChange={(e) => setTriggerData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                
                <div>
                  <Label>Category</Label>
                  <div className="grid grid-cols-1 gap-2 mt-2">
                    {triggerCategories.map((category) => (
                      <div
                        key={category.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-all ${
                          triggerData.category === category.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setTriggerData(prev => ({ ...prev, category: category.id }))}
                      >
                        <div className="flex items-center gap-3">
                          <category.icon className={`w-5 h-5 text-${category.color}-600`} />
                          <span className="font-medium">{category.name}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label>Priority Level</Label>
                  <Select value={triggerData.priority} onValueChange={(value) => setTriggerData(prev => ({ ...prev, priority: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low Priority</SelectItem>
                      <SelectItem value="medium">Medium Priority</SelectItem>
                      <SelectItem value="high">High Priority</SelectItem>
                      <SelectItem value="critical">Critical Priority</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Enable Trigger</Label>
                    <p className="text-sm text-muted-foreground">Activate this trigger immediately</p>
                  </div>
                  <Switch
                    checked={triggerData.enabled}
                    onCheckedChange={(checked) => setTriggerData(prev => ({ ...prev, enabled: checked }))}
                  />
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">AI Recommendation</h4>
                  <p className="text-sm text-blue-700">
                    Based on your agreement type, we recommend setting up financial performance triggers first, 
                    followed by compliance monitoring triggers for optimal automation.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="conditions" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label>Trigger Condition</Label>
                {triggerData.category && (
                  <div className="space-y-2 mt-2">
                    <Select onValueChange={(value) => setTriggerData(prev => ({ ...prev, condition: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a condition template" />
                      </SelectTrigger>
                      <SelectContent>
                        {conditionTemplates[triggerData.category as keyof typeof conditionTemplates]?.map((condition) => (
                          <SelectItem key={condition} value={condition}>{condition}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">Or write a custom condition below</p>
                    <Textarea
                      placeholder="Custom condition logic..."
                      value={triggerData.condition}
                      onChange={(e) => setTriggerData(prev => ({ ...prev, condition: e.target.value }))}
                    />
                  </div>
                )}
              </div>

              <div>
                <Label>Trigger Action</Label>
                {triggerData.category && (
                  <div className="space-y-2 mt-2">
                    <Select onValueChange={(value) => setTriggerData(prev => ({ ...prev, action: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an action template" />
                      </SelectTrigger>
                      <SelectContent>
                        {actionTemplates[triggerData.category as keyof typeof actionTemplates]?.map((action) => (
                          <SelectItem key={action} value={action}>{action}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">Or write a custom action below</p>
                    <Textarea
                      placeholder="Custom action to perform..."
                      value={triggerData.action}
                      onChange={(e) => setTriggerData(prev => ({ ...prev, action: e.target.value }))}
                    />
                  </div>
                )}
              </div>
            </div>

            <div>
              <Label>Threshold Value</Label>
              <div className="flex gap-2 mt-2">
                <Input
                  placeholder="Enter threshold value"
                  value={triggerData.threshold}
                  onChange={(e) => setTriggerData(prev => ({ ...prev, threshold: e.target.value }))}
                />
                <Select defaultValue="currency">
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="currency">Currency</SelectItem>
                    <SelectItem value="percentage">Percentage</SelectItem>
                    <SelectItem value="number">Number</SelectItem>
                    <SelectItem value="score">Score</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="advanced" className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label>Notification Recipients</Label>
                <div className="space-y-2 mt-2">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="email" />
                    <label htmlFor="email">Email notifications</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="sms" />
                    <label htmlFor="sms">SMS alerts</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="dashboard" />
                    <label htmlFor="dashboard">Dashboard notifications</label>
                  </div>
                </div>
              </div>

              <div>
                <Label>Execution Delay</Label>
                <Select defaultValue="immediate">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="immediate">Execute immediately</SelectItem>
                    <SelectItem value="5min">5 minutes delay</SelectItem>
                    <SelectItem value="1hour">1 hour delay</SelectItem>
                    <SelectItem value="1day">1 day delay</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Cooldown Period</Label>
                <Select defaultValue="none">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No cooldown</SelectItem>
                    <SelectItem value="1hour">1 hour</SelectItem>
                    <SelectItem value="1day">1 day</SelectItem>
                    <SelectItem value="1week">1 week</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-between pt-6 border-t">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Create Trigger
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
