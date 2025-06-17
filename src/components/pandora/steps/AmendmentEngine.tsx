
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { 
  Settings, 
  GitBranch, 
  Users, 
  Clock, 
  Bell,
  Plus,
  X,
  FileText,
  CheckCircle,
  AlertTriangle,
  Mail,
  MessageSquare,
  Webhook
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';

interface AmendmentEngineProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const AmendmentEngine: React.FC<AmendmentEngineProps> = ({ data, updateData }) => {
  const [newCondition, setNewCondition] = useState('');
  const [newThreshold, setNewThreshold] = useState('');
  const [newAction, setNewAction] = useState('');
  const [newTemplateName, setNewTemplateName] = useState('');
  const [newTemplateCategory, setNewTemplateCategory] = useState('');
  const [newTemplateContent, setNewTemplateContent] = useState('');

  const updateAmendmentData = (updates: any) => {
    updateData({
      amendmentEngine: {
        ...data.amendmentEngine,
        ...updates
      }
    });
  };

  const addTriggerCondition = () => {
    if (newCondition.trim() && newThreshold && newAction.trim()) {
      const newTrigger = {
        id: Date.now().toString(),
        condition: newCondition.trim(),
        threshold: Number(newThreshold),
        action: newAction.trim(),
        requiresApproval: true,
        approvers: data.parties?.map(p => p.legalName) || []
      };
      
      const currentConditions = data.amendmentEngine?.triggerConditions || [];
      updateAmendmentData({
        triggerConditions: [...currentConditions, newTrigger]
      });
      
      setNewCondition('');
      setNewThreshold('');
      setNewAction('');
    }
  };

  const addAmendmentTemplate = () => {
    if (newTemplateName.trim() && newTemplateCategory && newTemplateContent.trim()) {
      const newTemplate = {
        id: Date.now().toString(),
        name: newTemplateName.trim(),
        category: newTemplateCategory,
        template: newTemplateContent.trim(),
        variables: extractVariables(newTemplateContent)
      };
      
      const currentTemplates = data.amendmentEngine?.amendmentTemplates || [];
      updateAmendmentData({
        amendmentTemplates: [...currentTemplates, newTemplate]
      });
      
      setNewTemplateName('');
      setNewTemplateCategory('');
      setNewTemplateContent('');
    }
  };

  const extractVariables = (template: string): string[] => {
    const matches = template.match(/\{(\w+)\}/g);
    return matches ? matches.map(match => match.slice(1, -1)) : [];
  };

  const addEscalationRule = () => {
    const newRule = {
      condition: 'No response within timeout',
      escalateTo: data.parties?.[0]?.legalName || 'Escalation Contact',
      timeoutHours: 48
    };
    
    const currentRules = data.amendmentEngine?.approvalWorkflow?.escalationRules || [];
    updateAmendmentData({
      approvalWorkflow: {
        ...data.amendmentEngine?.approvalWorkflow,
        escalationRules: [...currentRules, newRule]
      }
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-indigo-600" />
            Smart Amendment Engine
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Automate agreement modifications with intelligent triggers, approval workflows, and version control
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Auto-Amendment Settings */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Auto-Amendment Settings</h3>
              <Switch
                checked={data.amendmentEngine?.enableAutoAmendments || false}
                onCheckedChange={(checked) => updateAmendmentData({ enableAutoAmendments: checked })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Switch
                  checked={data.amendmentEngine?.versionControl || false}
                  onCheckedChange={(checked) => updateAmendmentData({ versionControl: checked })}
                />
                <Label>Enable Version Control</Label>
              </div>

              <div className="flex items-center gap-2">
                <Switch
                  checked={data.amendmentEngine?.auditTrail || false}
                  onCheckedChange={(checked) => updateAmendmentData({ auditTrail: checked })}
                />
                <Label>Enable Audit Trail</Label>
              </div>
            </div>
          </div>

          {/* Trigger Conditions */}
          <div className="space-y-4">
            <h3 className="font-medium">Amendment Trigger Conditions</h3>
            
            <Card className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label>Condition</Label>
                  <Input
                    placeholder="e.g., Revenue exceeds"
                    value={newCondition}
                    onChange={(e) => setNewCondition(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Threshold</Label>
                  <Input
                    type="number"
                    placeholder="Value"
                    value={newThreshold}
                    onChange={(e) => setNewThreshold(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Action</Label>
                  <Input
                    placeholder="e.g., Increase royalty rate"
                    value={newAction}
                    onChange={(e) => setNewAction(e.target.value)}
                  />
                </div>
                <div className="flex items-end">
                  <Button onClick={addTriggerCondition} className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Trigger
                  </Button>
                </div>
              </div>
            </Card>

            {data.amendmentEngine?.triggerConditions && data.amendmentEngine.triggerConditions.length > 0 && (
              <div className="space-y-3">
                {data.amendmentEngine.triggerConditions.map((trigger) => (
                  <Card key={trigger.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <div className="font-medium">
                          {trigger.condition} {trigger.threshold}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Action: {trigger.action}
                        </div>
                        <div className="flex items-center gap-2">
                          {trigger.requiresApproval ? (
                            <Badge variant="outline" className="text-xs">
                              <Users className="w-3 h-3 mr-1" />
                              Requires Approval
                            </Badge>
                          ) : (
                            <Badge variant="secondary" className="text-xs">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Auto-Execute
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {trigger.approvers.length} approvers
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Amendment Templates */}
          <div className="space-y-4">
            <h3 className="font-medium">Amendment Templates</h3>
            
            <Card className="p-4">
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Template Name</Label>
                    <Input
                      placeholder="e.g., Royalty Rate Adjustment"
                      value={newTemplateName}
                      onChange={(e) => setNewTemplateName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select value={newTemplateCategory} onValueChange={setNewTemplateCategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="financial">Financial Terms</SelectItem>
                        <SelectItem value="territory">Territory Expansion</SelectItem>
                        <SelectItem value="performance">Performance Metrics</SelectItem>
                        <SelectItem value="legal">Legal Provisions</SelectItem>
                        <SelectItem value="operational">Operational Changes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Template Content</Label>
                  <Textarea
                    placeholder="Enter amendment template with variables like {newRate}, {effectiveDate}..."
                    value={newTemplateContent}
                    onChange={(e) => setNewTemplateContent(e.target.value)}
                    rows={4}
                  />
                </div>
                <Button onClick={addAmendmentTemplate} className="w-full">
                  <FileText className="w-4 h-4 mr-2" />
                  Add Template
                </Button>
              </div>
            </Card>

            {data.amendmentEngine?.amendmentTemplates && data.amendmentEngine.amendmentTemplates.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.amendmentEngine.amendmentTemplates.map((template) => (
                  <Card key={template.id} className="p-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{template.name}</span>
                        <Badge variant="outline">{template.category}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {template.template.substring(0, 100)}...
                      </p>
                      {template.variables.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {template.variables.map(variable => (
                            <Badge key={variable} variant="secondary" className="text-xs">
                              {variable}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Approval Workflow */}
          <div className="space-y-4">
            <h3 className="font-medium">Approval Workflow</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Minimum Approvals Required</Label>
                <Input
                  type="number"
                  min="1"
                  value={data.amendmentEngine?.approvalWorkflow?.minimumApprovals || ''}
                  onChange={(e) => updateAmendmentData({
                    approvalWorkflow: {
                      ...data.amendmentEngine?.approvalWorkflow,
                      minimumApprovals: Number(e.target.value)
                    }
                  })}
                />
              </div>

              <div className="space-y-2">
                <Label>Approval Timeout (Days)</Label>
                <Input
                  type="number"
                  min="1"
                  value={data.amendmentEngine?.approvalWorkflow?.timeoutDays || ''}
                  onChange={(e) => updateAmendmentData({
                    approvalWorkflow: {
                      ...data.amendmentEngine?.approvalWorkflow,
                      timeoutDays: Number(e.target.value)
                    }
                  })}
                />
              </div>

              <div className="flex items-center gap-2 pt-6">
                <Switch
                  checked={data.amendmentEngine?.approvalWorkflow?.requireUnanimous || false}
                  onCheckedChange={(checked) => updateAmendmentData({
                    approvalWorkflow: {
                      ...data.amendmentEngine?.approvalWorkflow,
                      requireUnanimous: checked
                    }
                  })}
                />
                <Label>Require Unanimous Approval</Label>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Escalation Rules</h4>
                <Button onClick={addEscalationRule} variant="outline" size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Rule
                </Button>
              </div>

              {data.amendmentEngine?.approvalWorkflow?.escalationRules && data.amendmentEngine.approvalWorkflow.escalationRules.length > 0 && (
                <div className="space-y-2">
                  {data.amendmentEngine.approvalWorkflow.escalationRules.map((rule, index) => (
                    <Card key={index} className="p-3">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <div className="text-sm font-medium">{rule.condition}</div>
                          <div className="text-xs text-muted-foreground">
                            Escalate to: {rule.escalateTo} after {rule.timeoutHours}h
                          </div>
                        </div>
                        <Badge variant="outline">
                          <Clock className="w-3 h-3 mr-1" />
                          {rule.timeoutHours}h
                        </Badge>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Notification Settings */}
          <div className="space-y-4">
            <h3 className="font-medium">Notification Settings</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <div>
                    <span className="font-medium">Email Notifications</span>
                    <p className="text-sm text-muted-foreground">Send email alerts</p>
                  </div>
                </div>
                <Switch
                  checked={data.amendmentEngine?.notificationSettings?.email || false}
                  onCheckedChange={(checked) => updateAmendmentData({
                    notificationSettings: {
                      ...data.amendmentEngine?.notificationSettings,
                      email: checked
                    }
                  })}
                />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-5 h-5 text-green-600" />
                  <div>
                    <span className="font-medium">SMS Notifications</span>
                    <p className="text-sm text-muted-foreground">Send SMS alerts</p>
                  </div>
                </div>
                <Switch
                  checked={data.amendmentEngine?.notificationSettings?.sms || false}
                  onCheckedChange={(checked) => updateAmendmentData({
                    notificationSettings: {
                      ...data.amendmentEngine?.notificationSettings,
                      sms: checked
                    }
                  })}
                />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Webhook className="w-5 h-5 text-purple-600" />
                  <div>
                    <span className="font-medium">Webhooks</span>
                    <p className="text-sm text-muted-foreground">API integrations</p>
                  </div>
                </div>
                <Badge variant="outline">
                  {data.amendmentEngine?.notificationSettings?.webhooks?.length || 0} configured
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
