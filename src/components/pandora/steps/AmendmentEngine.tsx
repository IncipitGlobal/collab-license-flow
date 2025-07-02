import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { 
  Settings, 
  FileText, 
  Plus, 
  Edit3, 
  Trash2, 
  Eye,
  Clock,
  Zap,
  AlertTriangle,
  CheckCircle,
  Brain,
  Target,
  Workflow,
  Play,
  Pause
} from 'lucide-react';
import { StepProps } from '@/types/pandora';
import { TemplateCreationModal } from './TemplateCreationModal';
import { TriggerCreationModal } from './TriggerCreationModal';
import { AmendmentHistoryModal } from './AmendmentHistoryModal';

export const AmendmentEngine: React.FC<StepProps> = ({ data, updateData }) => {
  const [activeTemplate, setActiveTemplate] = useState<string | null>(null);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showTriggerModal, setShowTriggerModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<any>(null);
  const [selectedTrigger, setSelectedTrigger] = useState<any>(null);
  const [editingTemplate, setEditingTemplate] = useState<any>(null);

  const automationTriggers = [
    {
      id: 'revenue-threshold',
      name: 'Revenue Threshold Alert',
      description: 'Trigger amendment when revenue exceeds defined threshold',
      type: 'performance',
      status: 'active',
      conditions: {
        metric: 'revenue',
        operator: 'greater_than',
        value: 500000,
        timeframe: 'quarterly'
      },
      actions: ['notify_parties', 'suggest_rate_adjustment'],
      lastTriggered: '2024-06-15 14:30:00',
      triggerCount: 3
    },
    {
      id: 'compliance-deadline',
      name: 'Compliance Deadline Reminder',
      description: 'Auto-reminder for upcoming compliance requirements',
      type: 'compliance',
      status: 'active',
      conditions: {
        metric: 'compliance_due_date',
        operator: 'days_before',
        value: 30,
        timeframe: 'daily'
      },
      actions: ['send_notification', 'prepare_documents'],
      lastTriggered: '2024-06-20 09:00:00',
      triggerCount: 12
    },
    {
      id: 'partner-performance',
      name: 'Partner Performance Review',
      description: 'Quarterly partner performance evaluation trigger',
      type: 'partnership',
      status: 'active',
      conditions: {
        metric: 'partner_score',
        operator: 'less_than',
        value: 75,
        timeframe: 'quarterly'
      },
      actions: ['schedule_review', 'generate_report'],
      lastTriggered: '2024-06-01 10:15:00',
      triggerCount: 2
    },
    {
      id: 'market-expansion',
      name: 'Market Expansion Opportunity',
      description: 'Detect new market opportunities based on performance data',
      type: 'opportunity',
      status: 'paused',
      conditions: {
        metric: 'market_penetration',
        operator: 'greater_than',
        value: 80,
        timeframe: 'monthly'
      },
      actions: ['analyze_opportunity', 'suggest_expansion'],
      lastTriggered: null,
      triggerCount: 0
    }
  ];

  const mockTemplates = [
    {
      id: 'royalty-adjustment',
      name: 'Royalty Rate Adjustment',
      description: 'Template for adjusting royalty rates based on performance',
      category: 'financial',
      status: 'active',
      usage: 15,
      lastModified: '2024-06-10',
      clauses: [
        'Royalty rate modification clause',
        'Performance threshold definitions',
        'Effective date specifications'
      ]
    },
    {
      id: 'term-extension',
      name: 'Agreement Term Extension',
      description: 'Template for extending the agreement term based on mutual consent',
      category: 'legal',
      status: 'active',
      usage: 8,
      lastModified: '2024-06-05',
      clauses: [
        'Extension term clause',
        'Renewal conditions',
        'Amendment effective date'
      ]
    },
    {
      id: 'territory-expansion',
      name: 'Territory Expansion',
      description: 'Template for expanding the licensed territory',
      category: 'market',
      status: 'inactive',
      usage: 3,
      lastModified: '2024-05-28',
      clauses: [
        'Territory definition clause',
        'Market compliance requirements',
        'Revenue sharing adjustments'
      ]
    },
    {
      id: 'compliance-update',
      name: 'Compliance Update',
      description: 'Template for updating compliance requirements',
      category: 'compliance',
      status: 'active',
      usage: 12,
      lastModified: '2024-06-18',
      clauses: [
        'Regulatory compliance clause',
        'Audit requirements',
        'Liability limitations'
      ]
    }
  ];

  const mockHistory = [
    {
      id: 'amend-001',
      type: 'Royalty Rate Adjustment',
      date: '2024-06-15',
      status: 'completed',
      parties: ['TechCorp Ltd.', 'InnovateLabs Inc.'],
      changes: ['Increased royalty rate from 8% to 10%', 'Updated payment terms'],
      approvals: { required: 2, received: 2 }
    },
    {
      id: 'amend-002',
      type: 'Territory Expansion',
      date: '2024-06-10',
      status: 'pending',
      parties: ['GlobalTech Inc.', 'LicenseMasters Co.'],
      changes: ['Expanded territory to include Asia-Pacific region'],
      approvals: { required: 3, received: 2 }
    },
    {
      id: 'amend-003',
      type: 'Compliance Update',
      date: '2024-06-05',
      status: 'rejected',
      parties: ['LegalEase Corp.', 'ComplianceFirst Ltd.'],
      changes: ['Updated GDPR compliance requirements'],
      approvals: { required: 2, received: 1 }
    },
    {
      id: 'amend-004',
      type: 'Term Extension',
      date: '2024-05-28',
      status: 'completed',
      parties: ['SecureData Systems', 'TrustNet Solutions'],
      changes: ['Extended agreement term by 2 years'],
      approvals: { required: 2, received: 2 }
    }
  ];

  const handleViewTrigger = (trigger: any) => {
    setSelectedTrigger(trigger);
  };

  const handleToggleTrigger = (triggerId: string) => {
    console.log('Toggling trigger:', triggerId);
    // Mock toggle logic
  };

  const handleEditTrigger = (trigger: any) => {
    setSelectedTrigger(trigger);
    setShowTriggerModal(true);
  };

  const handleSaveTemplate = (template: any) => {
    console.log('Saving template:', template);
    // Here you would normally save to your data store
    setShowTemplateModal(false);
    setEditingTemplate(null);
  };

  const handleSaveTrigger = (trigger: any) => {
    console.log('Saving trigger:', trigger);
    // Here you would normally save to your data store
    setShowTriggerModal(false);
    setSelectedTrigger(null);
  };

  const getTriggerTypeColor = (type: string) => {
    switch (type) {
      case 'performance': return 'text-green-600 bg-green-50';
      case 'compliance': return 'text-blue-600 bg-blue-50';
      case 'partnership': return 'text-purple-600 bg-purple-50';
      case 'opportunity': return 'text-orange-600 bg-orange-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const updateAmendmentData = (updates: any) => {
    updateData({
      amendmentEngine: {
        ...data.amendmentEngine,
        ...updates
      }
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-blue-600" />
            Smart Amendment Engine
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Automate agreement amendments with AI-powered templates and intelligent triggers
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="templates" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="templates">Templates</TabsTrigger>
              <TabsTrigger value="triggers">Triggers</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="templates" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Amendment Templates</h3>
                  <p className="text-sm text-muted-foreground">
                    Create and manage templates for common contract amendments
                  </p>
                </div>
                <Button onClick={() => setShowTemplateModal(true)} className="bg-purple-600 hover:bg-purple-700">
                  <Plus className="w-4 h-4 mr-2" />
                  New Template
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockTemplates.map((template) => (
                  <Card
                    key={template.id}
                    className={`transition-all hover:shadow-md ${activeTemplate === template.id ? 'border-2 border-blue-500' : ''}`}
                    onClick={() => setActiveTemplate(template.id)}
                  >
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium">{template.name}</h4>
                          <p className="text-sm text-muted-foreground">{template.description}</p>
                        </div>
                        <Badge variant={template.status === 'active' ? 'default' : 'secondary'}>
                          {template.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-4 text-sm">
                        <div>
                          <span className="font-medium">Category:</span>
                          <span className="ml-1 capitalize">{template.category}</span>
                        </div>
                        <div>
                          <span className="font-medium">Last Modified:</span>
                          <span className="ml-1">{template.lastModified}</span>
                        </div>
                        <div>
                          <span className="font-medium">Usage:</span>
                          <span className="ml-1">{template.usage} times</span>
                        </div>
                        <div>
                          <span className="font-medium">Clauses:</span>
                          <span className="ml-1">{template.clauses.length}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="triggers" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Automation Triggers</h3>
                  <p className="text-sm text-muted-foreground">
                    Set up automated triggers for contract amendments based on performance metrics
                  </p>
                </div>
                <Button onClick={() => setShowTriggerModal(true)} className="bg-purple-600 hover:bg-purple-700">
                  <Plus className="w-4 h-4 mr-2" />
                  New Trigger
                </Button>
              </div>

              {/* Trigger Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="text-center">
                  <CardContent className="pt-6">
                    <div className="text-2xl font-bold text-green-600">
                      {automationTriggers.filter(t => t.status === 'active').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Active Triggers</div>
                  </CardContent>
                </Card>
                <Card className="text-center">
                  <CardContent className="pt-6">
                    <div className="text-2xl font-bold text-blue-600">
                      {automationTriggers.reduce((sum, t) => sum + t.triggerCount, 0)}
                    </div>
                    <div className="text-sm text-muted-foreground">Total Executions</div>
                  </CardContent>
                </Card>
                <Card className="text-center">
                  <CardContent className="pt-6">
                    <div className="text-2xl font-bold text-purple-600">
                      {automationTriggers.filter(t => t.status === 'paused').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Paused</div>
                  </CardContent>
                </Card>
                <Card className="text-center">
                  <CardContent className="pt-6">
                    <div className="text-2xl font-bold text-orange-600">4</div>
                    <div className="text-sm text-muted-foreground">Trigger Types</div>
                  </CardContent>
                </Card>
              </div>

              {/* Triggers List */}
              <div className="space-y-4">
                {automationTriggers.map((trigger) => (
                  <Card key={trigger.id} className="transition-all hover:shadow-md">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div className={`p-2 rounded-lg ${getTriggerTypeColor(trigger.type)}`}>
                              <Zap className="w-4 h-4" />
                            </div>
                            <div>
                              <h4 className="font-medium">{trigger.name}</h4>
                              <p className="text-sm text-muted-foreground">{trigger.description}</p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm">
                            <div>
                              <span className="font-medium">Status:</span>
                              <Badge variant={trigger.status === 'active' ? 'default' : 'secondary'} className="ml-2">
                                {trigger.status}
                              </Badge>
                            </div>
                            <div>
                              <span className="font-medium">Type:</span>
                              <span className="ml-2 capitalize">{trigger.type}</span>
                            </div>
                            <div>
                              <span className="font-medium">Executions:</span>
                              <span className="ml-2">{trigger.triggerCount}</span>
                            </div>
                            <div>
                              <span className="font-medium">Last Triggered:</span>
                              <span className="ml-2">{trigger.lastTriggered || 'Never'}</span>
                            </div>
                          </div>

                          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                            <div className="text-sm">
                              <strong>Condition:</strong> When {trigger.conditions.metric} is {trigger.conditions.operator.replace('_', ' ')} {trigger.conditions.value}
                              {trigger.conditions.timeframe && ` (${trigger.conditions.timeframe})`}
                            </div>
                            <div className="text-sm mt-1">
                              <strong>Actions:</strong> {trigger.actions.join(', ')}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 ml-4">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleViewTrigger(trigger)}
                          >
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditTrigger(trigger)}
                          >
                            <Edit3 className="w-3 h-3 mr-1" />
                            Edit
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleToggleTrigger(trigger.id)}
                          >
                            {trigger.status === 'active' ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="history" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Amendment History</h3>
                  <p className="text-sm text-muted-foreground">
                    Track and review all past contract amendments
                  </p>
                </div>
                <Button variant="outline">
                  <Workflow className="w-4 h-4 mr-2" />
                  View Workflow
                </Button>
              </div>

              <div className="space-y-4">
                {mockHistory.map((historyItem) => (
                  <Card key={historyItem.id} className="transition-all hover:shadow-md">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium">{historyItem.type}</h4>
                          <p className="text-sm text-muted-foreground">
                            {historyItem.changes.join(', ')}
                          </p>
                        </div>
                        <Badge variant={historyItem.status === 'completed' ? 'default' : historyItem.status === 'pending' ? 'secondary' : 'destructive'}>
                          {historyItem.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mt-4 text-sm">
                        <div>
                          <span className="font-medium">Date:</span>
                          <span className="ml-1">{historyItem.date}</span>
                        </div>
                        <div>
                          <span className="font-medium">Parties:</span>
                          <span className="ml-1">{historyItem.parties.join(', ')}</span>
                        </div>
                        <div>
                          <span className="font-medium">Approvals:</span>
                          <span className="ml-1">
                            {historyItem.approvals.received} / {historyItem.approvals.required}
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-end mt-4">
                        <Button variant="outline" size="sm" onClick={() => {
                          setSelectedHistoryItem(historyItem);
                          setShowHistoryModal(true);
                        }}>
                          <Eye className="w-3 h-3 mr-1" />
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold">Engine Settings</h3>
                <p className="text-sm text-muted-foreground">
                  Configure the behavior and automation rules for the amendment engine
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>General Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="auto-approval">Auto-Approval Threshold</Label>
                    <Input type="number" id="auto-approval" placeholder="Enter threshold" />
                    <p className="text-sm text-muted-foreground">
                      Set the threshold for automatic approval of amendments
                    </p>
                  </div>
                  <div>
                    <Label htmlFor="notification-email">Notification Email</Label>
                    <Input type="email" id="notification-email" placeholder="Enter email" />
                    <p className="text-sm text-muted-foreground">
                      Receive notifications for new amendment requests
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>AI Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="ai-suggestions">Enable AI Suggestions</Label>
                    <Switch id="ai-suggestions" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="ai-auto-fill">Enable AI Auto-Fill</Label>
                    <Switch id="ai-auto-fill" />
                  </div>
                  <Textarea placeholder="Custom AI prompts and instructions..." />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Modals */}
      {showTemplateModal && (
        <TemplateCreationModal
          isOpen={showTemplateModal}
          onClose={() => {
            setShowTemplateModal(false);
            setEditingTemplate(null);
          }}
          onSave={handleSaveTemplate}
          editingTemplate={editingTemplate}
        />
      )}

      {showTriggerModal && (
        <TriggerCreationModal
          isOpen={showTriggerModal}
          onClose={() => {
            setShowTriggerModal(false);
            setSelectedTrigger(null);
          }}
          onSave={handleSaveTrigger}
        />
      )}

      {showHistoryModal && selectedHistoryItem && (
        <AmendmentHistoryModal
          isOpen={showHistoryModal}
          onClose={() => {
            setShowHistoryModal(false);
            setSelectedHistoryItem(null);
          }}
          amendment={selectedHistoryItem}
        />
      )}

      {/* Trigger Detail Modal */}
      {selectedTrigger && !showTriggerModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-purple-600" />
                Trigger Details: {selectedTrigger.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Status</label>
                    <Badge variant={selectedTrigger.status === 'active' ? 'default' : 'secondary'} className="ml-2">
                      {selectedTrigger.status}
                    </Badge>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Type</label>
                    <div className="capitalize">{selectedTrigger.type}</div>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Description</label>
                  <p className="text-sm text-muted-foreground">{selectedTrigger.description}</p>
                </div>

                <div>
                  <label className="text-sm font-medium">Trigger Conditions</label>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="text-sm">
                      <strong>Metric:</strong> {selectedTrigger.conditions.metric}<br/>
                      <strong>Operator:</strong> {selectedTrigger.conditions.operator.replace('_', ' ')}<br/>
                      <strong>Value:</strong> {selectedTrigger.conditions.value}<br/>
                      <strong>Timeframe:</strong> {selectedTrigger.conditions.timeframe}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Actions</label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedTrigger.actions.map((action: string, index: number) => (
                      <Badge key={index} variant="outline">{action}</Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Execution Count</label>
                    <div className="text-2xl font-bold text-blue-600">{selectedTrigger.triggerCount}</div>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Last Triggered</label>
                    <div className="text-sm">{selectedTrigger.lastTriggered || 'Never'}</div>
                  </div>
                </div>

                <div className="flex justify-between pt-4 border-t">
                  <Button variant="outline" onClick={() => setSelectedTrigger(null)}>
                    Close
                  </Button>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => handleEditTrigger(selectedTrigger)}>
                      <Edit3 className="w-4 h-4 mr-2" />
                      Edit Trigger
                    </Button>
                    <Button 
                      onClick={() => handleToggleTrigger(selectedTrigger.id)}
                      className={selectedTrigger.status === 'active' ? 'bg-orange-600 hover:bg-orange-700' : 'bg-green-600 hover:bg-green-700'}
                    >
                      {selectedTrigger.status === 'active' ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                      {selectedTrigger.status === 'active' ? 'Pause' : 'Activate'}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
