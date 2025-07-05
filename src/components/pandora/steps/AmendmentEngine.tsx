import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  Settings, 
  Play, 
  Pause, 
  Edit, 
  Eye, 
  FileText, 
  Zap, 
  Clock, 
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  RotateCcw,
  Activity,
  Users,
  DollarSign,
  Shield,
  Plus,
  Brain,
  Bell,
  Lock,
  Database,
  Workflow
} from 'lucide-react';
import { StepProps } from '@/types/pandora';
import { TemplateManagement } from './amendment/TemplateManagement';
import { TriggerCreation } from './amendment/TriggerCreation';

export const AmendmentEngine: React.FC<StepProps> = ({ data, updateData }) => {
  const [selectedTrigger, setSelectedTrigger] = useState<string | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showWorkflowModal, setShowWorkflowModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showCreateTriggerModal, setShowCreateTriggerModal] = useState(false);

  // Mock triggers data
  const triggers = [
    {
      id: 'revenue-threshold',
      name: 'Revenue Threshold Trigger',
      description: 'Automatically adjust royalty rates when revenue exceeds $500K',
      status: 'active',
      type: 'performance',
      condition: 'Revenue > $500,000',
      action: 'Increase royalty rate by 2%',
      lastTriggered: '2024-06-10',
      triggerCount: 3,
      isAutomatic: true
    },
    {
      id: 'compliance-alert',
      name: 'Compliance Violation Response',
      description: 'Suspend territory operations when compliance drops below 85%',
      status: 'paused',
      type: 'compliance',
      condition: 'Compliance Score < 85%',
      action: 'Suspend territory + Send notification',
      lastTriggered: 'Never',
      triggerCount: 0,
      isAutomatic: true
    },
    {
      id: 'partner-performance',
      name: 'Partner Performance Review',
      description: 'Review partnership terms when engagement drops significantly',
      status: 'active',
      type: 'partnership',
      condition: 'Engagement Rate < 70% for 30 days',
      action: 'Flag for manual review',
      lastTriggered: '2024-05-28',
      triggerCount: 1,
      isAutomatic: false
    },
    {
      id: 'territory-expansion',
      name: 'Territory Expansion Trigger',
      description: 'Propose new territory when market penetration exceeds 80%',
      status: 'active',
      type: 'expansion',
      condition: 'Market Penetration > 80%',
      action: 'Generate expansion proposal',
      lastTriggered: '2024-06-05',
      triggerCount: 2,
      isAutomatic: false
    }
  ];

  // Mock amendment history data
  const amendmentHistory = [
    {
      id: 'amd-001',
      title: 'Royalty Rate Adjustment - North America',
      type: 'Automatic',
      date: '2024-06-10',
      status: 'completed',
      triggeredBy: 'Revenue Threshold Trigger',
      description: 'Royalty rate increased from 15% to 17% due to revenue exceeding $500K threshold',
      affectedParties: ['Licensor Corp', 'NA Distribution Inc'],
      approvalRequired: false,
      executionTime: '2 minutes',
      impact: 'Revenue increase of ~$12K annually'
    },
    {
      id: 'amd-002',
      title: 'Partnership Terms Review - APAC Region',
      type: 'Manual',
      date: '2024-05-28',
      status: 'pending-approval',
      triggeredBy: 'Partner Performance Review',
      description: 'Performance review flagged APAC partner for terms renegotiation',
      affectedParties: ['APAC Partners Ltd', 'Regional Manager'],
      approvalRequired: true,
      executionTime: 'Pending',
      impact: 'Potential revenue impact: TBD'
    },
    {
      id: 'amd-003',
      title: 'Territory Expansion Proposal - Europe',
      type: 'Automatic',
      date: '2024-06-05',
      status: 'completed',
      triggeredBy: 'Territory Expansion Trigger',
      description: 'Market penetration in Germany reached 82%, expansion proposal generated',
      affectedParties: ['EU Operations', 'Legal Team'],
      approvalRequired: true,
      executionTime: '5 minutes',
      impact: 'Potential new market: €200K annually'
    }
  ];

  const handleEditTrigger = (triggerId: string) => {
    setSelectedTrigger(triggerId);
    setShowEditModal(true);
  };

  const handleToggleTrigger = (triggerId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'paused' : 'active';
    console.log(`${newStatus === 'active' ? 'Activating' : 'Pausing'} trigger:`, triggerId);
    // Here you would update the trigger status
  };

  const handleViewWorkflow = (amendmentId: string) => {
    setSelectedTrigger(amendmentId);
    setShowWorkflowModal(true);
  };

  const handleViewDetails = (amendmentId: string) => {
    setSelectedTrigger(amendmentId);
    setShowDetailsModal(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'pending-approval': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'performance': return <DollarSign className="w-4 h-4" />;
      case 'compliance': return <Shield className="w-4 h-4" />;
      case 'partnership': return <Users className="w-4 h-4" />;
      case 'expansion': return <ArrowRight className="w-4 h-4" />;
      default: return <Settings className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-purple-600" />
            Smart Amendment Engine
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Automated contract amendments based on performance triggers and business conditions
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="triggers" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="triggers">Triggers</TabsTrigger>
              <TabsTrigger value="templates">Templates</TabsTrigger>
              <TabsTrigger value="history">Amendment History</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="triggers" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Amendment Triggers</h3>
                  <p className="text-sm text-muted-foreground">
                    Configure automatic and manual triggers for contract amendments
                  </p>
                </div>
                <Button 
                  className="bg-purple-600 hover:bg-purple-700"
                  onClick={() => setShowCreateTriggerModal(true)}
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Create New Trigger
                </Button>
              </div>

              <div className="grid gap-4">
                {triggers.map((trigger) => (
                  <Card key={trigger.id} className="relative">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3 flex-1">
                          <div className="p-2 rounded-lg bg-gray-100">
                            {getTypeIcon(trigger.type)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-medium">{trigger.name}</h4>
                              <Badge className={getStatusColor(trigger.status)}>
                                {trigger.status}
                              </Badge>
                              {trigger.isAutomatic && (
                                <Badge variant="outline" className="text-xs">
                                  <Zap className="w-3 h-3 mr-1" />
                                  Auto
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">{trigger.description}</p>
                            
                            <div className="grid grid-cols-2 gap-4 text-xs">
                              <div>
                                <span className="font-medium text-gray-600">Condition:</span>
                                <div className="text-blue-600 font-mono">{trigger.condition}</div>
                              </div>
                              <div>
                                <span className="font-medium text-gray-600">Action:</span>
                                <div className="text-green-600">{trigger.action}</div>
                              </div>
                              <div>
                                <span className="font-medium text-gray-600">Last Triggered:</span>
                                <div>{trigger.lastTriggered}</div>
                              </div>
                              <div>
                                <span className="font-medium text-gray-600">Trigger Count:</span>
                                <div>{trigger.triggerCount} times</div>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 ml-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditTrigger(trigger.id)}
                          >
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            variant={trigger.status === 'active' ? 'destructive' : 'default'}
                            size="sm"
                            onClick={() => handleToggleTrigger(trigger.id, trigger.status)}
                          >
                            {trigger.status === 'active' ? (
                              <>
                                <Pause className="w-4 h-4 mr-1" />
                                Pause
                              </>
                            ) : (
                              <>
                                <Play className="w-4 h-4 mr-1" />
                                Run
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Trigger Usage Guide */}
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Activity className="w-6 h-6 text-blue-600 mt-1" />
                    <div>
                      <h3 className="font-medium text-blue-900 mb-2">How to Get the Most from Amendment Triggers</h3>
                      <div className="space-y-3 text-sm text-blue-800">
                        <div>
                          <strong>Pause/Run Strategy:</strong>
                          <p>• <strong>Run:</strong> Activates trigger monitoring - conditions are continuously checked</p>
                          <p>• <strong>Pause:</strong> Temporarily stops monitoring - use during maintenance or sensitive periods</p>
                          <p>• <strong>Best Practice:</strong> Pause triggers before major system changes or contract renegotiations</p>
                        </div>
                        <div>
                          <strong>Automatic vs Manual Execution:</strong>
                          <p>• <strong>Automatic:</strong> Executes immediately when conditions are met (use for established, tested triggers)</p>
                          <p>• <strong>Manual:</strong> Flags conditions for human review before execution (recommended for new triggers)</p>
                          <p>• <strong>Graduation Path:</strong> Start manual → Monitor performance → Switch to automatic</p>
                        </div>
                        <div>
                          <strong>Optimization Tips:</strong>
                          <p>• Monitor trigger frequency - too frequent may indicate overly sensitive conditions</p>
                          <p>• Review trigger history monthly to identify patterns and optimization opportunities</p>
                          <p>• Use pause feature strategically during high-stakes negotiations</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="templates" className="space-y-6">
              <TemplateManagement onCreateTemplate={(template) => console.log('Template created:', template)} />
            </TabsContent>

            <TabsContent value="history" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Amendment History</h3>
                  <p className="text-sm text-muted-foreground">
                    Track all contract amendments and their execution details
                  </p>
                </div>
                <div className="flex gap-2">
                  <select className="px-3 py-1 border rounded-md text-sm">
                    <option value="all">All Types</option>
                    <option value="automatic">Automatic</option>
                    <option value="manual">Manual</option>
                  </select>
                  <select className="px-3 py-1 border rounded-md text-sm">
                    <option value="all">All Status</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                {amendmentHistory.map((amendment) => (
                  <Card key={amendment.id}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3 flex-1">
                          <div className="p-2 rounded-lg bg-purple-100">
                            <FileText className="w-4 h-4 text-purple-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-medium">{amendment.title}</h4>
                              <Badge className={getStatusColor(amendment.status)}>
                                {amendment.status.replace('-', ' ')}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {amendment.type}
                              </Badge>
                            </div>
                            
                            <p className="text-sm text-muted-foreground mb-3">{amendment.description}</p>
                            
                            <div className="grid grid-cols-3 gap-4 text-xs">
                              <div>
                                <span className="font-medium text-gray-600">Triggered By:</span>
                                <div className="text-blue-600">{amendment.triggeredBy}</div>
                              </div>
                              <div>
                                <span className="font-medium text-gray-600">Execution Time:</span>
                                <div>{amendment.executionTime}</div>
                              </div>
                              <div>
                                <span className="font-medium text-gray-600">Impact:</span>
                                <div className="text-green-600">{amendment.impact}</div>
                              </div>
                            </div>
                            
                            <div className="mt-2 pt-2 border-t">
                              <span className="font-medium text-gray-600 text-xs">Affected Parties:</span>
                              <div className="flex gap-1 mt-1">
                                {amendment.affectedParties.map((party, idx) => (
                                  <Badge key={idx} variant="secondary" className="text-xs">
                                    {party}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 ml-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewWorkflow(amendment.id)}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View Workflow
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewDetails(amendment.id)}
                          >
                            <FileText className="w-4 h-4 mr-1" />
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* AI Configuration */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="w-5 h-5 text-purple-600" />
                      AI Enhancement Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>AI-Powered Condition Analysis</Label>
                        <p className="text-sm text-muted-foreground">Use AI to optimize trigger conditions</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Smart Template Suggestions</Label>
                        <p className="text-sm text-muted-foreground">AI suggests templates based on context</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Predictive Amendment Alerts</Label>
                        <p className="text-sm text-muted-foreground">Predict when amendments might be needed</p>
                      </div>
                      <Switch />
                    </div>
                    <div>
                      <Label>AI Confidence Threshold</Label>
                      <Select defaultValue="75">
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="50">50% - Low confidence</SelectItem>
                          <SelectItem value="75">75% - Medium confidence</SelectItem>
                          <SelectItem value="90">90% - High confidence</SelectItem>
                          <SelectItem value="95">95% - Very high confidence</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                {/* Engine Configuration */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-5 h-5 text-blue-600" />
                      Engine Configuration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Default Execution Mode</Label>
                      <Select defaultValue="approval">
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediate">Immediate Execution</SelectItem>
                          <SelectItem value="scheduled">Scheduled Execution</SelectItem>
                          <SelectItem value="approval">Require Approval</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Trigger Evaluation Frequency</Label>
                      <Select defaultValue="5">
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Every minute</SelectItem>
                          <SelectItem value="5">Every 5 minutes</SelectItem>
                          <SelectItem value="15">Every 15 minutes</SelectItem>
                          <SelectItem value="60">Every hour</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Maximum Concurrent Amendments</Label>
                      <Select defaultValue="3">
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 amendment</SelectItem>
                          <SelectItem value="3">3 amendments</SelectItem>
                          <SelectItem value="5">5 amendments</SelectItem>
                          <SelectItem value="unlimited">Unlimited</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                {/* Notification Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="w-5 h-5 text-orange-600" />
                      Notification Preferences
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Primary Recipients</Label>
                      <Select defaultValue="all">
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Stakeholders</SelectItem>
                          <SelectItem value="legal">Legal Team Only</SelectItem>
                          <SelectItem value="business">Business Team Only</SelectItem>
                          <SelectItem value="custom">Custom Recipients</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label>Email Notifications</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Slack Notifications</Label>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>SMS Alerts (Critical only)</Label>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>In-App Notifications</Label>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Security & Access */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lock className="w-5 h-5 text-red-600" />
                      Security & Access Control
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Require Multi-Factor Authentication</Label>
                        <p className="text-sm text-muted-foreground">For high-impact amendments</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Digital Signature Requirement</Label>
                        <p className="text-sm text-muted-foreground">All amendments must be signed</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div>
                      <Label>Amendment Approval Hierarchy</Label>
                      <Select defaultValue="standard">
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">No approval required</SelectItem>
                          <SelectItem value="standard">Standard approval</SelectItem>
                          <SelectItem value="enhanced">Enhanced approval</SelectItem>
                          <SelectItem value="board">Board approval required</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                {/* Data & Backup */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Database className="w-5 h-5 text-green-600" />
                      Data Management
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Amendment History Retention</Label>
                      <Select defaultValue="unlimited">
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1year">1 Year</SelectItem>
                          <SelectItem value="3years">3 Years</SelectItem>
                          <SelectItem value="7years">7 Years</SelectItem>
                          <SelectItem value="unlimited">Unlimited</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Automatic Backups</Label>
                        <p className="text-sm text-muted-foreground">Daily backups of all data</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Audit Trail Logging</Label>
                        <p className="text-sm text-muted-foreground">Comprehensive activity logs</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>

                {/* Integration Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Workflow className="w-5 h-5 text-indigo-600" />
                      Integration & Workflow
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>External System Integration</Label>
                      <div className="mt-2 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">CRM Integration</span>
                          <Switch />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">ERP Integration</span>
                          <Switch />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Document Management</span>
                          <Switch defaultChecked />
                        </div>
                      </div>
                    </div>
                    <div>
                      <Label>Workflow Automation Level</Label>
                      <Select defaultValue="balanced">
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="minimal">Minimal automation</SelectItem>
                          <SelectItem value="balanced">Balanced approach</SelectItem>
                          <SelectItem value="aggressive">Aggressive automation</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Create Trigger Modal */}
      {showCreateTriggerModal && (
        <TriggerCreation
          onCreateTrigger={(trigger) => {
            console.log('New trigger created:', trigger);
            setShowCreateTriggerModal(false);
          }}
          onClose={() => setShowCreateTriggerModal(false)}
        />
      )}

      {/* Edit Trigger Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-[600px] max-w-[90vw]">
            <CardHeader>
              <CardTitle>Edit Amendment Trigger</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Trigger Name</label>
                  <input className="w-full mt-1 px-3 py-2 border rounded-md" defaultValue="Revenue Threshold Trigger" />
                </div>
                <div>
                  <label className="text-sm font-medium">Condition</label>
                  <input className="w-full mt-1 px-3 py-2 border rounded-md" defaultValue="Revenue > $500,000" />
                </div>
                <div>
                  <label className="text-sm font-medium">Action</label>
                  <textarea className="w-full mt-1 px-3 py-2 border rounded-md" rows={3} defaultValue="Increase royalty rate by 2%" />
                </div>
                <div className="flex gap-2 pt-4">
                  <Button variant="outline" className="flex-1" onClick={() => setShowEditModal(false)}>
                    Cancel
                  </Button>
                  <Button className="flex-1" onClick={() => setShowEditModal(false)}>
                    Save Changes
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* View Workflow Modal */}
      {showWorkflowModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-[700px] max-w-[90vw]">
            <CardHeader>
              <CardTitle>Amendment Workflow</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">Trigger Activated</h4>
                    <p className="text-sm text-muted-foreground">Revenue threshold exceeded - trigger fired</p>
                    <span className="text-xs text-gray-500">2024-06-10 14:23:45</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Activity className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">Amendment Generated</h4>
                    <p className="text-sm text-muted-foreground">Contract amendment created automatically</p>
                    <span className="text-xs text-gray-500">2024-06-10 14:24:12</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <FileText className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">Amendment Executed</h4>
                    <p className="text-sm text-muted-foreground">Royalty rate updated in system</p>
                    <span className="text-xs text-gray-500">2024-06-10 14:25:33</span>
                  </div>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button variant="outline" className="flex-1" onClick={() => setShowWorkflowModal(false)}>
                    Close
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* View Details Modal */}
      {showDetailsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-[600px] max-w-[90vw]">
            <CardHeader>
              <CardTitle>Amendment Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-600">Amendment ID:</span>
                    <div>AMD-001</div>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Type:</span>
                    <div>Automatic</div>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Status:</span>
                    <Badge className="bg-green-100 text-green-800 ml-2">Completed</Badge>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Execution Time:</span>
                    <div>2 minutes</div>
                  </div>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Description:</span>
                  <p className="text-sm mt-1">Royalty rate increased from 15% to 17% due to revenue exceeding $500K threshold in North America territory.</p>
                </div>
                <div>
                  <span className="font-medium text-gray-600">Business Impact:</span>
                  <p className="text-sm mt-1 text-green-600">Estimated revenue increase of $12,000 annually</p>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button variant="outline" className="flex-1" onClick={() => setShowDetailsModal(false)}>
                    Close
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Revert Amendment
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
