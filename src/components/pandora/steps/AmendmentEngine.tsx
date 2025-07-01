import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Settings, 
  Zap, 
  FileText,
  GitBranch,
  History,
  Plus,
  Edit,
  Trash2,
  Play,
  Pause,
  CheckCircle,
  AlertTriangle,
  Clock,
  Users,
  Bell,
  Mail,
  Smartphone,
  Webhook,
  Eye,
  Download,
  Filter,
  Calendar,
  User,
  Wand2
} from 'lucide-react';
import { StepProps } from '@/types/pandora';
import { TemplateCreationModal } from './TemplateCreationModal';
import { TriggerCreationModal } from './TriggerCreationModal';
import { AmendmentHistoryModal } from './AmendmentHistoryModal';

export const AmendmentEngine: React.FC<StepProps> = ({ data, updateData }) => {
  const [selectedTrigger, setSelectedTrigger] = useState<string>('');
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showTriggerModal, setShowTriggerModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<any>(null);
  const [editingTemplate, setEditingTemplate] = useState<any>(null);
  
  const updateAmendmentData = (updates: any) => {
    updateData({
      amendmentEngine: {
        ...data.amendmentEngine,
        ...updates
      }
    });
  };

  // Mock data for demonstrations
  const mockTriggers = [
    {
      id: '1',
      name: 'Revenue Threshold Breach',
      condition: 'Monthly revenue > $50,000',
      threshold: 50000,
      action: 'Increase royalty rate by 2%',
      status: 'active',
      lastTriggered: '2024-06-15',
      triggerCount: 3
    },
    {
      id: '2',
      name: 'Territory Expansion Request',
      condition: 'New territory performance > baseline',
      threshold: 85,
      action: 'Auto-approve territory expansion',
      status: 'pending',
      lastTriggered: null,
      triggerCount: 0
    },
    {
      id: '3',
      name: 'Compliance Score Drop',
      condition: 'Compliance score < 80%',
      threshold: 80,
      action: 'Initiate compliance review process',
      status: 'active',
      lastTriggered: '2024-06-20',
      triggerCount: 1
    }
  ];

  const mockTemplates = [
    {
      id: '1',
      name: 'Royalty Rate Adjustment',
      category: 'Financial',
      description: 'Standard template for adjusting royalty rates based on performance metrics',
      variables: ['newRate', 'effectiveDate', 'justification'],
      usage: 45,
      lastUsed: '2024-06-18'
    },
    {
      id: '2',
      name: 'Territory Expansion',
      category: 'Geographic',
      description: 'Template for adding new territories to existing agreements',
      variables: ['territories', 'exclusions', 'localCompliance'],
      usage: 23,
      lastUsed: '2024-06-10'
    },
    {
      id: '3',
      name: 'Performance Milestone Update',
      category: 'Performance',
      description: 'Template for updating performance targets and milestones',
      variables: ['milestones', 'metrics', 'penalties'],
      usage: 12,
      lastUsed: '2024-05-28'
    }
  ];

  const mockWorkflowSteps = [
    {
      id: '1',
      step: 'Trigger Detection',
      status: 'completed',
      timestamp: '2024-06-20 09:15:00',
      actor: 'System',
      details: 'Revenue threshold exceeded by 15%'
    },
    {
      id: '2',
      step: 'Template Selection',
      status: 'completed',
      timestamp: '2024-06-20 09:16:00',
      actor: 'AI Engine',
      details: 'Selected "Royalty Rate Adjustment" template'
    },
    {
      id: '3',
      step: 'Stakeholder Notification',
      status: 'completed',
      timestamp: '2024-06-20 09:17:00',
      actor: 'System',
      details: 'Notified 3 approvers via email and SMS'
    },
    {
      id: '4',
      step: 'Approval Pending',
      status: 'in-progress',
      timestamp: '2024-06-20 09:18:00',
      actor: 'Pending',
      details: '2 of 3 approvals received (66%)'
    }
  ];

  const mockHistory = [
    {
      id: '1',
      amendmentType: 'Royalty Rate Change',
      date: '2024-06-15',
      version: 'v2.3',
      initiatedBy: 'Auto-trigger',
      status: 'approved',
      approvers: ['John Smith', 'Sarah Chen'],
      changes: 'Increased royalty rate from 8% to 10%',
      impact: 'Revenue increase of $12,000/month'
    },
    {
      id: '2',
      amendmentType: 'Territory Addition',
      date: '2024-06-10',
      version: 'v2.2',
      initiatedBy: 'Manual Request',
      status: 'approved',
      approvers: ['John Smith', 'Sarah Chen', 'Mike Johnson'],
      changes: 'Added Germany and France to covered territories',
      impact: 'Market expansion by 35%'
    },
    {
      id: '3',
      amendmentType: 'Compliance Update',
      date: '2024-05-28',
      version: 'v2.1',
      initiatedBy: 'Regulatory Change',
      status: 'approved',
      approvers: ['Sarah Chen'],
      changes: 'Updated GDPR compliance requirements',
      impact: 'Enhanced data protection standards'
    }
  ];

  const handleTemplateEdit = (template: any) => {
    setEditingTemplate(template);
    setShowTemplateModal(true);
  };

  const handleTemplateCreate = () => {
    setEditingTemplate(null);
    setShowTemplateModal(true);
  };

  const handleTemplateSave = (templateData: any) => {
    console.log('Template saved:', templateData);
    // Here you would save the template to your data store
    setShowTemplateModal(false);
    setEditingTemplate(null);
  };

  const handleHistoryView = (historyItem: any) => {
    setSelectedHistoryItem(historyItem);
    setShowHistoryModal(true);
  };

  const handleAITemplateGenerate = () => {
    // Open template modal with AI generation flag
    setEditingTemplate({ aiGenerated: true });
    setShowTemplateModal(true);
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
            AI-powered automatic amendments with intelligent triggers, templates, and approval workflows
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="triggers" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="triggers">Triggers</TabsTrigger>
              <TabsTrigger value="templates">Templates</TabsTrigger>
              <TabsTrigger value="workflow">Workflow</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>

            <TabsContent value="triggers" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Amendment Triggers</h3>
                  <p className="text-sm text-muted-foreground">
                    Configure conditions that automatically initiate agreement amendments
                  </p>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setShowTriggerModal(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Trigger
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockTriggers.map((trigger) => (
                  <Card key={trigger.id} className="relative">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <Badge variant={trigger.status === 'active' ? 'default' : 'secondary'}>
                          {trigger.status}
                        </Badge>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      <CardTitle className="text-base">{trigger.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-orange-600" />
                          <span className="text-sm font-medium">Condition</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{trigger.condition}</p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Settings className="w-4 h-4 text-blue-600" />
                          <span className="text-sm font-medium">Action</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{trigger.action}</p>
                      </div>

                      <div className="pt-2 border-t space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Triggered: {trigger.triggerCount} times</span>
                          <span>Last: {trigger.lastTriggered || 'Never'}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-dashed">
                <CardContent className="flex flex-col items-center justify-center py-8">
                  <Plus className="w-12 h-12 text-gray-400 mb-4" />
                  <h3 className="font-medium mb-2">Create Custom Trigger</h3>
                  <p className="text-sm text-muted-foreground text-center mb-4">
                    Set up automated amendment triggers based on performance metrics, compliance scores, or custom conditions
                  </p>
                  <Button variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Trigger
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="templates" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Amendment Templates</h3>
                  <p className="text-sm text-muted-foreground">
                    Pre-configured templates for common amendment scenarios
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    className="bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100"
                    onClick={handleAITemplateGenerate}
                  >
                    <Wand2 className="w-4 h-4 mr-2" />
                    Generate with AI
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700" onClick={handleTemplateCreate}>
                    <Plus className="w-4 h-4 mr-2" />
                    New Template
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {mockTemplates.map((template) => (
                  <Card key={template.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">{template.category}</Badge>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" onClick={() => console.log('View template:', template.id)}>
                            <Eye className="w-3 h-3" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleTemplateEdit(template)}>
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => console.log('Delete template:', template.id)}>
                            <Trash2 className="w-3 h-3 text-red-500" />
                          </Button>
                        </div>
                      </div>
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{template.description}</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label className="text-sm font-medium">Template Variables</Label>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {template.variables.map((variable) => (
                            <Badge key={variable} variant="secondary" className="text-xs">
                              [{variable}]
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center pt-2 border-t">
                        <div className="text-sm text-muted-foreground">
                          Used {template.usage} times
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Last used: {template.lastUsed}
                        </div>
                      </div>

                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full"
                        onClick={() => console.log('Use template:', template.id)}
                      >
                        <FileText className="w-3 h-3 mr-2" />
                        Use Template
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <Wand2 className="w-8 h-8 text-blue-600" />
                    <div className="flex-1">
                      <h4 className="font-medium">AI Template Generation</h4>
                      <p className="text-sm text-muted-foreground">
                        Let AI create custom amendment templates based on your specific needs and agreement patterns
                      </p>
                    </div>
                    <Button 
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      onClick={handleAITemplateGenerate}
                    >
                      <Wand2 className="w-4 h-4 mr-2" />
                      Generate Template
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="workflow" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Amendment Workflow</h3>
                  <p className="text-sm text-muted-foreground">
                    Track current amendment processes and approval status
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GitBranch className="w-5 h-5 text-green-600" />
                    Active Amendment Process
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Revenue-based royalty rate adjustment initiated on June 20, 2024
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockWorkflowSteps.map((step, index) => (
                      <div key={step.id} className="flex items-start gap-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            step.status === 'completed' ? 'bg-green-100 text-green-600' :
                            step.status === 'in-progress' ? 'bg-blue-100 text-blue-600' :
                            'bg-gray-100 text-gray-400'
                          }`}>
                            {step.status === 'completed' ? <CheckCircle className="w-4 h-4" /> :
                             step.status === 'in-progress' ? <Clock className="w-4 h-4" /> :
                             <AlertTriangle className="w-4 h-4" />}
                          </div>
                          {index < mockWorkflowSteps.length - 1 && (
                            <div className="w-px h-8 bg-gray-200 mt-2" />
                          )}
                        </div>
                        <div className="flex-1 pb-4">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{step.step}</h4>
                            <Badge variant={
                              step.status === 'completed' ? 'default' :
                              step.status === 'in-progress' ? 'secondary' : 'outline'
                            }>
                              {step.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{step.details}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              {step.actor}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {step.timestamp}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Approval Progress</h4>
                        <p className="text-sm text-muted-foreground">2 of 3 approvals received</p>
                      </div>
                      <Progress value={66} className="w-32" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="text-center p-4">
                  <div className="text-2xl font-bold text-blue-600">3</div>
                  <div className="text-sm text-muted-foreground">Active Workflows</div>
                </Card>
                <Card className="text-center p-4">
                  <div className="text-2xl font-bold text-green-600">12</div>
                  <div className="text-sm text-muted-foreground">Completed This Month</div>
                </Card>
                <Card className="text-center p-4">
                  <div className="text-2xl font-bold text-orange-600">2.3 days</div>
                  <div className="text-sm text-muted-foreground">Avg. Processing Time</div>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="history" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Amendment History</h3>
                  <p className="text-sm text-muted-foreground">
                    Complete audit trail of all agreement amendments and modifications
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Calendar className="w-4 h-4 mr-2" />
                    Date Range
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export History
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                {mockHistory.map((amendment) => (
                  <Card key={amendment.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-3">
                            <h4 className="font-medium">{amendment.amendmentType}</h4>
                            <Badge variant={amendment.status === 'approved' ? 'default' : 'secondary'}>
                              {amendment.status}
                            </Badge>
                            <Badge variant="outline">{amendment.version}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{amendment.changes}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {amendment.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              {amendment.initiatedBy}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {amendment.approvers.join(', ')}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-green-600">{amendment.impact}</div>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="mt-2"
                            onClick={() => handleHistoryView(amendment)}
                          >
                            <Eye className="w-3 h-3 mr-1" />
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-gray-50">
                <CardContent className="text-center py-8">
                  <History className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="font-medium mb-2">Complete Audit Trail</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    All amendment activities are automatically logged and timestamped for complete transparency and compliance
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div className="text-center">
                      <div className="text-lg font-bold">47</div>
                      <div className="text-xs text-muted-foreground">Total Amendments</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold">98%</div>
                      <div className="text-xs text-muted-foreground">Approval Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold">1.8 days</div>
                      <div className="text-xs text-muted-foreground">Avg. Response Time</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Modals */}
      <TemplateCreationModal
        isOpen={showTemplateModal}
        onClose={() => {
          setShowTemplateModal(false);
          setEditingTemplate(null);
        }}
        onSave={handleTemplateSave}
        editingTemplate={editingTemplate}
      />

      <TriggerCreationModal
        isOpen={showTriggerModal}
        onClose={() => setShowTriggerModal(false)}
        onSave={(triggerData) => {
          console.log('Trigger saved:', triggerData);
          setShowTriggerModal(false);
        }}
      />

      <AmendmentHistoryModal
        isOpen={showHistoryModal}
        onClose={() => setShowHistoryModal(false)}
        historyItem={selectedHistoryItem}
      />
    </div>
  );
};
