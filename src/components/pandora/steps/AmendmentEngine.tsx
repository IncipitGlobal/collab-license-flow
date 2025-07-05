
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
  Shield
} from 'lucide-react';
import { StepProps } from '@/types/pandora';

export const AmendmentEngine: React.FC<StepProps> = ({ data, updateData }) => {
  const [selectedTrigger, setSelectedTrigger] = useState<string | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showWorkflowModal, setShowWorkflowModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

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
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="triggers">Triggers</TabsTrigger>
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
                <Button className="bg-purple-600 hover:bg-purple-700">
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

              {/* Trigger Explanation */}
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Activity className="w-6 h-6 text-blue-600 mt-1" />
                    <div>
                      <h3 className="font-medium text-blue-900 mb-2">How Amendment Triggers Work</h3>
                      <div className="space-y-2 text-sm text-blue-800">
                        <p><strong>Automatic Triggers:</strong> Run continuously, execute actions immediately when conditions are met</p>
                        <p><strong>Manual Triggers:</strong> Flag conditions for human review, require approval before execution</p>
                        <p><strong>Pause/Run Controls:</strong> Pause triggers during maintenance or sensitive periods, run to reactivate</p>
                        <p><strong>Best Practices:</strong> Start with manual triggers, graduate to automatic as confidence builds</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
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
              <Card>
                <CardHeader>
                  <CardTitle>Engine Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Execution Mode</label>
                      <select className="w-full mt-1 px-3 py-2 border rounded-md">
                        <option value="immediate">Immediate Execution</option>
                        <option value="scheduled">Scheduled Execution</option>
                        <option value="approval">Require Approval</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Notification Recipients</label>
                      <select className="w-full mt-1 px-3 py-2 border rounded-md">
                        <option value="all">All Stakeholders</option>
                        <option value="legal">Legal Team Only</option>
                        <option value="business">Business Team Only</option>
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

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
