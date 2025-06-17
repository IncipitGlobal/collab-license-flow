
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Settings, 
  Plus, 
  X, 
  Edit3, 
  Users, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  FileText,
  Zap,
  RefreshCw,
  Bell,
  History,
  ArrowUp,
  Play,
  Pause
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';

interface AmendmentEngineProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const AmendmentEngine: React.FC<AmendmentEngineProps> = ({ data, updateData }) => {
  const [newTriggerCondition, setNewTriggerCondition] = useState('');
  const [newTriggerThreshold, setNewTriggerThreshold] = useState('');
  const [newTriggerAction, setNewTriggerAction] = useState('');
  const [newTemplateName, setNewTemplateName] = useState('');
  const [newTemplateCategory, setNewTemplateCategory] = useState('');
  const [newTemplateContent, setNewTemplateContent] = useState('');
  const [newEscalationCondition, setNewEscalationCondition] = useState('');
  const [newEscalationTo, setNewEscalationTo] = useState('');
  const [newEscalationTimeout, setNewEscalationTimeout] = useState('');

  const updateAmendmentData = (updates: any) => {
    updateData({
      amendmentEngine: {
        ...data.amendmentEngine,
        ...updates
      }
    });
  };

  const predefinedTriggers = [
    { condition: 'Revenue threshold exceeded', action: 'Increase royalty rate by 5%' },
    { condition: 'Territory expansion triggered', action: 'Add new territory clause' },
    { condition: 'Compliance score below threshold', action: 'Add compliance monitoring clause' },
    { condition: 'Agreement term near expiration', action: 'Propose renewal amendment' },
    { condition: 'New party added to agreement', action: 'Update party responsibilities' },
    { condition: 'Asset performance exceeds expectations', action: 'Renegotiate usage rights' }
  ];

  const predefinedTemplates = [
    { name: 'Royalty Rate Adjustment', category: 'Financial', content: 'Amend Section [X] to adjust royalty rate from [OLD_RATE]% to [NEW_RATE]% effective [DATE].' },
    { name: 'Territory Expansion', category: 'Geographic', content: 'Add the following territories to Schedule A: [NEW_TERRITORIES]. All existing terms apply to these new territories.' },
    { name: 'Performance Enhancement', category: 'Performance', content: 'Insert new performance standards clause requiring [PERFORMANCE_METRICS] with compliance monitoring every [FREQUENCY].' },
    { name: 'Party Addition', category: 'Parties', content: 'Add [NEW_PARTY] as [ROLE] with responsibilities including [RESPONSIBILITIES] and revenue share of [PERCENTAGE]%.' },
    { name: 'Term Extension', category: 'Duration', content: 'Extend agreement term by [DURATION] from current expiration date of [CURRENT_DATE] to new expiration date of [NEW_DATE].' }
  ];

  const addTriggerCondition = (predefined?: any) => {
    const condition = predefined ? predefined.condition : newTriggerCondition.trim();
    const action = predefined ? predefined.action : newTriggerAction.trim();
    const threshold = predefined ? 100 : Number(newTriggerThreshold);

    if (condition && action) {
      const newTrigger = {
        id: Date.now().toString(),
        condition,
        threshold,
        action,
        requiresApproval: true,
        approvers: data.parties?.map(p => p.id) || []
      };

      const currentTriggers = data.amendmentEngine?.triggerConditions || [];
      updateAmendmentData({
        triggerConditions: [...currentTriggers, newTrigger]
      });

      setNewTriggerCondition('');
      setNewTriggerThreshold('');
      setNewTriggerAction('');
    }
  };

  const addAmendmentTemplate = (predefined?: any) => {
    const name = predefined ? predefined.name : newTemplateName.trim();
    const category = predefined ? predefined.category : newTemplateCategory.trim();
    const content = predefined ? predefined.content : newTemplateContent.trim();

    if (name && category && content) {
      const newTemplate = {
        id: Date.now().toString(),
        name,
        category,
        template: content,
        variables: extractVariables(content)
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

  const addEscalationRule = () => {
    if (newEscalationCondition.trim() && newEscalationTo.trim()) {
      const newRule = {
        condition: newEscalationCondition.trim(),
        escalateTo: newEscalationTo.trim(),
        timeoutHours: Number(newEscalationTimeout) || 24
      };

      const currentRules = data.amendmentEngine?.approvalWorkflow?.escalationRules || [];
      updateAmendmentData({
        approvalWorkflow: {
          ...data.amendmentEngine?.approvalWorkflow,
          escalationRules: [...currentRules, newRule]
        }
      });

      setNewEscalationCondition('');
      setNewEscalationTo('');
      setNewEscalationTimeout('');
    }
  };

  const extractVariables = (template: string): string[] => {
    const matches = template.match(/\[([^\]]+)\]/g);
    return matches ? matches.map(match => match.slice(1, -1)) : [];
  };

  const mockActiveAmendments = [
    {
      id: '1',
      title: 'Royalty Rate Increase',
      status: 'pending_approval',
      trigger: 'Revenue threshold exceeded',
      proposedDate: '2024-01-15',
      approvals: 2,
      required: 3
    },
    {
      id: '2',
      title: 'Territory Expansion - EU',
      status: 'approved',
      trigger: 'Manual request',
      proposedDate: '2024-01-10',
      approvals: 3,
      required: 3
    }
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-orange-600" />
            Amendment Engine & Automation
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure automated amendment triggers, approval workflows, and template management for dynamic agreement updates
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="triggers">Triggers</TabsTrigger>
              <TabsTrigger value="templates">Templates</TabsTrigger>
              <TabsTrigger value="workflow">Workflow</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Amendment Engine Status */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Amendment Engine Status</h3>
                  <Switch
                    checked={data.amendmentEngine?.enableAutoAmendments || false}
                    onCheckedChange={(checked) => updateAmendmentData({ enableAutoAmendments: checked })}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-4 h-4 text-blue-600" />
                      <span className="font-medium">Active Triggers</span>
                    </div>
                    <div className="text-2xl font-bold">{data.amendmentEngine?.triggerConditions?.length || 0}</div>
                    <div className="text-sm text-muted-foreground">Automated conditions</div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-green-600" />
                      <span className="font-medium">Templates</span>
                    </div>
                    <div className="text-2xl font-bold">{data.amendmentEngine?.amendmentTemplates?.length || 0}</div>
                    <div className="text-sm text-muted-foreground">Ready to use</div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-purple-600" />
                      <span className="font-medium">Pending</span>
                    </div>
                    <div className="text-2xl font-bold">2</div>
                    <div className="text-sm text-muted-foreground">Awaiting approval</div>
                  </Card>
                </div>
              </div>

              {/* Active Amendments */}
              <div className="space-y-4">
                <h3 className="font-medium">Active Amendments</h3>
                
                {mockActiveAmendments.map((amendment) => (
                  <Card key={amendment.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{amendment.title}</div>
                        <div className="text-sm text-muted-foreground">
                          Triggered by: {amendment.trigger}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Proposed: {amendment.proposedDate}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-center">
                          <div className="text-sm font-medium">
                            {amendment.approvals}/{amendment.required}
                          </div>
                          <div className="text-xs text-muted-foreground">Approvals</div>
                        </div>
                        <Badge 
                          variant={amendment.status === 'approved' ? 'secondary' : 'outline'}
                          className={amendment.status === 'approved' ? 'bg-green-100 text-green-800' : ''}
                        >
                          {amendment.status.replace('_', ' ')}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <Edit3 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="space-y-4">
                <h3 className="font-medium">Quick Actions</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto p-4 justify-start">
                    <Plus className="w-5 h-5 mr-3" />
                    <div className="text-left">
                      <div className="font-medium">Create Manual Amendment</div>
                      <div className="text-sm text-muted-foreground">Draft a custom amendment</div>
                    </div>
                  </Button>

                  <Button variant="outline" className="h-auto p-4 justify-start">
                    <RefreshCw className="w-5 h-5 mr-3" />
                    <div className="text-left">
                      <div className="font-medium">Review Pending</div>
                      <div className="text-sm text-muted-foreground">Approve or reject amendments</div>
                    </div>
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="triggers" className="space-y-6">
              {/* Predefined Triggers */}
              <div className="space-y-4">
                <h3 className="font-medium">Predefined Trigger Conditions</h3>
                <div className="grid grid-cols-1 gap-2">
                  {predefinedTriggers.map((trigger, index) => (
                    <Card key={index} className="p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-sm">{trigger.condition}</div>
                          <div className="text-xs text-muted-foreground">{trigger.action}</div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => addTriggerCondition(trigger)}
                        >
                          <Plus className="w-3 h-3 mr-1" />
                          Add
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Custom Trigger Input */}
              <div className="space-y-4">
                <h3 className="font-medium">Custom Trigger Conditions</h3>
                
                <Card className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Trigger Condition</Label>
                      <Input
                        placeholder="e.g., Monthly revenue exceeds..."
                        value={newTriggerCondition}
                        onChange={(e) => setNewTriggerCondition(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Threshold Value</Label>
                      <Input
                        type="number"
                        placeholder="e.g., 100000"
                        value={newTriggerThreshold}
                        onChange={(e) => setNewTriggerThreshold(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label>Automated Action</Label>
                      <Input
                        placeholder="e.g., Increase royalty rate to 12%"
                        value={newTriggerAction}
                        onChange={(e) => setNewTriggerAction(e.target.value)}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Button onClick={() => addTriggerCondition()} className="w-full">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Custom Trigger
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Active Triggers */}
              {data.amendmentEngine?.triggerConditions && data.amendmentEngine.triggerConditions.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-medium">Active Triggers ({data.amendmentEngine.triggerConditions.length})</h3>
                  
                  <div className="space-y-3">
                    {data.amendmentEngine.triggerConditions.map((trigger) => (
                      <Card key={trigger.id} className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <div className="font-medium">{trigger.condition}</div>
                            <div className="text-sm text-muted-foreground">
                              Threshold: {trigger.threshold}
                            </div>
                            <div className="text-sm text-blue-600">
                              Action: {trigger.action}
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge variant="outline" className="text-xs">
                                {trigger.requiresApproval ? 'Requires Approval' : 'Auto-Execute'}
                              </Badge>
                              <Badge variant="secondary" className="text-xs">
                                {trigger.approvers?.length || 0} approvers
                              </Badge>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Switch defaultChecked />
                            <Button variant="ghost" size="sm">
                              <Edit3 className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="templates" className="space-y-6">
              {/* Predefined Templates */}
              <div className="space-y-4">
                <h3 className="font-medium">Predefined Amendment Templates</h3>
                <div className="grid grid-cols-1 gap-3">
                  {predefinedTemplates.map((template, index) => (
                    <Card key={index} className="p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="font-medium">{template.name}</div>
                          <Badge variant="outline" className="text-xs mt-1">
                            {template.category}
                          </Badge>
                          <p className="text-sm text-muted-foreground mt-2">
                            {template.content.length > 100 
                              ? template.content.substring(0, 100) + '...' 
                              : template.content}
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => addAmendmentTemplate(template)}
                        >
                          <Plus className="w-3 h-3 mr-1" />
                          Add
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Custom Template Input */}
              <div className="space-y-4">
                <h3 className="font-medium">Custom Amendment Templates</h3>
                
                <Card className="p-4">
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Template Name</Label>
                        <Input
                          placeholder="e.g., Custom Royalty Adjustment"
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
                            <SelectItem value="Financial">Financial</SelectItem>
                            <SelectItem value="Geographic">Geographic</SelectItem>
                            <SelectItem value="Performance">Performance</SelectItem>
                            <SelectItem value="Parties">Parties</SelectItem>
                            <SelectItem value="Duration">Duration</SelectItem>
                            <SelectItem value="Custom">Custom</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Template Content</Label>
                      <Textarea
                        placeholder="Enter amendment template with variables in [BRACKETS]..."
                        value={newTemplateContent}
                        onChange={(e) => setNewTemplateContent(e.target.value)}
                        rows={4}
                      />
                      <p className="text-xs text-muted-foreground">
                        Use [VARIABLE_NAME] for dynamic values that will be replaced when creating amendments
                      </p>
                    </div>
                    <Button onClick={() => addAmendmentTemplate()} className="w-full">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Template
                    </Button>
                  </div>
                </Card>
              </div>

              {/* Active Templates */}
              {data.amendmentEngine?.amendmentTemplates && data.amendmentEngine.amendmentTemplates.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-medium">Your Templates ({data.amendmentEngine.amendmentTemplates.length})</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {data.amendmentEngine.amendmentTemplates.map((template) => (
                      <Card key={template.id} className="p-4">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="font-medium">{template.name}</div>
                              <Badge variant="outline" className="text-xs mt-1">
                                {template.category}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-1">
                              <Button variant="ghost" size="sm">
                                <Edit3 className="w-3 h-3" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {template.template.length > 120 
                              ? template.template.substring(0, 120) + '...' 
                              : template.template}
                          </p>
                          {template.variables && template.variables.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {template.variables.map((variable, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  {variable}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="workflow" className="space-y-6">
              {/* Approval Workflow Configuration */}
              <div className="space-y-4">
                <h3 className="font-medium">Approval Workflow Settings</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="p-4">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Require Unanimous Approval</span>
                        <Switch
                          checked={data.amendmentEngine?.approvalWorkflow?.requireUnanimous || false}
                          onCheckedChange={(checked) => updateAmendmentData({
                            approvalWorkflow: {
                              ...data.amendmentEngine?.approvalWorkflow,
                              requireUnanimous: checked
                            }
                          })}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Minimum Approvals Required</Label>
                        <Input
                          type="number"
                          placeholder="e.g., 2"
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
                          placeholder="e.g., 7"
                          value={data.amendmentEngine?.approvalWorkflow?.timeoutDays || ''}
                          onChange={(e) => updateAmendmentData({
                            approvalWorkflow: {
                              ...data.amendmentEngine?.approvalWorkflow,
                              timeoutDays: Number(e.target.value)
                            }
                          })}
                        />
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Version Control</span>
                        <Switch
                          checked={data.amendmentEngine?.versionControl || false}
                          onCheckedChange={(checked) => updateAmendmentData({ versionControl: checked })}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="font-medium">Audit Trail</span>
                        <Switch
                          checked={data.amendmentEngine?.auditTrail || false}
                          onCheckedChange={(checked) => updateAmendmentData({ auditTrail: checked })}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Notification Methods</Label>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Email Notifications</span>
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
                          <div className="flex items-center justify-between">
                            <span className="text-sm">SMS Notifications</span>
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
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Escalation Rules */}
              <div className="space-y-4">
                <h3 className="font-medium">Escalation Rules</h3>
                
                <Card className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Escalation Condition</Label>
                      <Input
                        placeholder="e.g., No response after 48 hours"
                        value={newEscalationCondition}
                        onChange={(e) => setNewEscalationCondition(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Escalate To</Label>
                      <Select value={newEscalationTo} onValueChange={setNewEscalationTo}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select party" />
                        </SelectTrigger>
                        <SelectContent>
                          {data.parties?.map(party => (
                            <SelectItem key={party.id} value={party.legalName}>
                              {party.legalName}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Timeout (Hours)</Label>
                      <Input
                        type="number"
                        placeholder="24"
                        value={newEscalationTimeout}
                        onChange={(e) => setNewEscalationTimeout(e.target.value)}
                      />
                    </div>
                  </div>
                  <Button onClick={addEscalationRule} className="w-full mt-4">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Escalation Rule
                  </Button>
                </Card>

                {data.amendmentEngine?.approvalWorkflow?.escalationRules && data.amendmentEngine.approvalWorkflow.escalationRules.length > 0 && (
                  <div className="space-y-3">
                    {data.amendmentEngine.approvalWorkflow.escalationRules.map((rule, index) => (
                      <Card key={index} className="p-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-sm">{rule.condition}</div>
                            <div className="text-xs text-muted-foreground">
                              Escalate to: {rule.escalateTo} after {rule.timeoutHours} hours
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              <ArrowUp className="w-3 h-3 mr-1" />
                              Active
                            </Badge>
                            <Button variant="ghost" size="sm">
                              <X className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="history" className="space-y-6">
              {/* Amendment History */}
              <div className="space-y-4">
                <h3 className="font-medium">Amendment History & Audit Trail</h3>
                
                <div className="space-y-3">
                  {[
                    {
                      id: '1',
                      title: 'Royalty Rate Adjustment',
                      date: '2024-01-15',
                      status: 'approved',
                      initiator: 'System Trigger',
                      description: 'Automated increase from 8% to 10% due to revenue threshold'
                    },
                    {
                      id: '2',
                      title: 'Territory Expansion - APAC',
                      date: '2024-01-10',
                      status: 'approved',
                      initiator: 'John Smith',
                      description: 'Manual addition of Asian Pacific territories to agreement scope'
                    },
                    {
                      id: '3',
                      title: 'Performance Clause Update',
                      date: '2024-01-05',
                      status: 'rejected',
                      initiator: 'Performance Monitor',
                      description: 'Proposed stricter performance standards - rejected by majority vote'
                    }
                  ].map((amendment) => (
                    <Card key={amendment.id} className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{amendment.title}</span>
                            <Badge 
                              variant={
                                amendment.status === 'approved' ? 'secondary' :
                                amendment.status === 'rejected' ? 'destructive' : 'outline'
                              }
                              className={
                                amendment.status === 'approved' ? 'bg-green-100 text-green-800' :
                                amendment.status === 'rejected' ? 'bg-red-100 text-red-800' : ''
                              }
                            >
                              {amendment.status}
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Initiated by: {amendment.initiator} on {amendment.date}
                          </div>
                          <p className="text-sm">{amendment.description}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <History className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <FileText className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Statistics */}
              <div className="space-y-4">
                <h3 className="font-medium">Amendment Statistics</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card className="p-4 text-center">
                    <div className="text-2xl font-bold text-green-600">15</div>
                    <div className="text-sm text-muted-foreground">Total Amendments</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <div className="text-2xl font-bold text-blue-600">12</div>
                    <div className="text-sm text-muted-foreground">Approved</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <div className="text-2xl font-bold text-orange-600">2</div>
                    <div className="text-sm text-muted-foreground">Pending</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <div className="text-2xl font-bold text-red-600">1</div>
                    <div className="text-sm text-muted-foreground">Rejected</div>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {data.amendmentEngine?.enableAutoAmendments && (
        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-orange-600" />
              <span className="font-medium text-orange-900">Amendment Engine Active</span>
            </div>
            <p className="text-sm text-orange-600 mt-1">
              Automated amendment processing is enabled with {data.amendmentEngine.triggerConditions?.length || 0} active triggers
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
