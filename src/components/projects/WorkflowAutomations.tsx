import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { 
  Zap, 
  Plus, 
  Settings, 
  CheckCircle, 
  Bell, 
  FileText, 
  Users, 
  Clock,
  ArrowRight,
  Edit,
  Trash2
} from 'lucide-react';

interface AutomationRule {
  id: string;
  name: string;
  description: string;
  trigger: {
    type: 'milestone_complete' | 'status_change' | 'time_based' | 'document_upload';
    condition: string;
  };
  action: {
    type: 'notify' | 'generate_document' | 'update_status' | 'assign_task';
    details: string;
  };
  isActive: boolean;
  category: string;
}

interface WorkflowAutomationsProps {
  projectId?: string;
}

const defaultAutomations: AutomationRule[] = [
  {
    id: 'auto-1',
    name: 'Legal Review Completion → Generate Agreement',
    description: 'Automatically generate licensing agreement when legal review reaches 100%',
    trigger: {
      type: 'milestone_complete',
      condition: 'Legal Review milestone reaches 100%'
    },
    action: {
      type: 'generate_document',
      details: 'Generate licensing agreement template'
    },
    isActive: true,
    category: 'Legal'
  },
  {
    id: 'auto-2',
    name: 'Product Assets Upload → Notify Marketing',
    description: 'Notify marketing team when product assets are uploaded to the project',
    trigger: {
      type: 'document_upload',
      condition: 'Product assets uploaded'
    },
    action: {
      type: 'notify',
      details: 'Send notification to marketing team'
    },
    isActive: true,
    category: 'Marketing'
  },
  {
    id: 'auto-3',
    name: 'Contract Signed → Update Project Status',
    description: 'Move project to "In Production" when all contracts are signed',
    trigger: {
      type: 'status_change',
      condition: 'All contracts marked as signed'
    },
    action: {
      type: 'update_status',
      details: 'Change project status to "In Production"'
    },
    isActive: true,
    category: 'Project Management'
  },
  {
    id: 'auto-4',
    name: 'Weekly Progress Reminder',
    description: 'Send weekly progress updates to all stakeholders',
    trigger: {
      type: 'time_based',
      condition: 'Every Monday at 9:00 AM'
    },
    action: {
      type: 'notify',
      details: 'Send progress report to all team members'
    },
    isActive: false,
    category: 'Communication'
  },
  {
    id: 'auto-5',
    name: 'Milestone Deadline Approaching',
    description: 'Alert team when milestone deadline is within 3 days',
    trigger: {
      type: 'time_based',
      condition: '3 days before milestone deadline'
    },
    action: {
      type: 'notify',
      details: 'Send deadline reminder to responsible team members'
    },
    isActive: true,
    category: 'Project Management'
  }
];

export const WorkflowAutomations: React.FC<WorkflowAutomationsProps> = ({ projectId }) => {
  const [automations, setAutomations] = useState<AutomationRule[]>(defaultAutomations);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [editingAutomation, setEditingAutomation] = useState<AutomationRule | null>(null);
  const { toast } = useToast();

  const [newAutomation, setNewAutomation] = useState({
    name: '',
    description: '',
    triggerType: 'milestone_complete' as const,
    triggerCondition: '',
    actionType: 'notify' as const,
    actionDetails: '',
    category: 'Project Management'
  });

  const toggleAutomation = (id: string) => {
    setAutomations(prev => prev.map(auto => 
      auto.id === id ? { ...auto, isActive: !auto.isActive } : auto
    ));
    
    const automation = automations.find(a => a.id === id);
    toast({
      title: `Automation ${automation?.isActive ? 'Disabled' : 'Enabled'}`,
      description: `"${automation?.name}" has been ${automation?.isActive ? 'disabled' : 'enabled'}`,
    });
  };

  const handleCreateAutomation = () => {
    const automation: AutomationRule = {
      id: `auto-${Date.now()}`,
      name: newAutomation.name,
      description: newAutomation.description,
      trigger: {
        type: newAutomation.triggerType,
        condition: newAutomation.triggerCondition
      },
      action: {
        type: newAutomation.actionType,
        details: newAutomation.actionDetails
      },
      isActive: true,
      category: newAutomation.category
    };

    setAutomations(prev => [...prev, automation]);
    setShowCreateDialog(false);
    setNewAutomation({
      name: '',
      description: '',
      triggerType: 'milestone_complete',
      triggerCondition: '',
      actionType: 'notify',
      actionDetails: '',
      category: 'Project Management'
    });

    toast({
      title: "Automation Created",
      description: `"${automation.name}" has been created and activated`,
    });
  };

  const deleteAutomation = (id: string) => {
    const automation = automations.find(a => a.id === id);
    setAutomations(prev => prev.filter(auto => auto.id !== id));
    
    toast({
      title: "Automation Deleted",
      description: `"${automation?.name}" has been removed`,
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Legal': return 'bg-info/10 text-info';
      case 'Marketing': return 'bg-success/10 text-success';
      case 'Project Management': return 'bg-primary/10 text-primary';
      case 'Communication': return 'bg-warning/10 text-warning';
      default: return 'bg-muted/40 text-foreground';
    }
  };

  const getTriggerIcon = (type: string) => {
    switch (type) {
      case 'milestone_complete': return <CheckCircle className="h-4 w-4" />;
      case 'status_change': return <Settings className="h-4 w-4" />;
      case 'time_based': return <Clock className="h-4 w-4" />;
      case 'document_upload': return <FileText className="h-4 w-4" />;
      default: return <Zap className="h-4 w-4" />;
    }
  };

  const getActionIcon = (type: string) => {
    switch (type) {
      case 'notify': return <Bell className="h-4 w-4" />;
      case 'generate_document': return <FileText className="h-4 w-4" />;
      case 'update_status': return <Settings className="h-4 w-4" />;
      case 'assign_task': return <Users className="h-4 w-4" />;
      default: return <Zap className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Workflow Automations</h2>
          <p className="text-foreground">Automate repetitive tasks and streamline your project workflows</p>
        </div>
        
        <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
          <DialogTrigger asChild>
            <Button className="bg-brand-purple hover:bg-brand-dark-purple">
              <Plus className="h-4 w-4 mr-2" />
              Create Automation
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Automation</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="automation-name">Automation Name</Label>
                <Input
                  id="automation-name"
                  value={newAutomation.name}
                  onChange={(e) => setNewAutomation(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Notify team when milestone complete"
                />
              </div>
              
              <div>
                <Label htmlFor="automation-description">Description</Label>
                <Textarea
                  id="automation-description"
                  value={newAutomation.description}
                  onChange={(e) => setNewAutomation(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe what this automation does..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="trigger-type">Trigger Type</Label>
                  <Select
                    value={newAutomation.triggerType}
                    onValueChange={(value: any) => setNewAutomation(prev => ({ ...prev, triggerType: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="milestone_complete">Milestone Complete</SelectItem>
                      <SelectItem value="status_change">Status Change</SelectItem>
                      <SelectItem value="time_based">Time Based</SelectItem>
                      <SelectItem value="document_upload">Document Upload</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="action-type">Action Type</Label>
                  <Select
                    value={newAutomation.actionType}
                    onValueChange={(value: any) => setNewAutomation(prev => ({ ...prev, actionType: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="notify">Send Notification</SelectItem>
                      <SelectItem value="generate_document">Generate Document</SelectItem>
                      <SelectItem value="update_status">Update Status</SelectItem>
                      <SelectItem value="assign_task">Assign Task</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="trigger-condition">Trigger Condition</Label>
                <Input
                  id="trigger-condition"
                  value={newAutomation.triggerCondition}
                  onChange={(e) => setNewAutomation(prev => ({ ...prev, triggerCondition: e.target.value }))}
                  placeholder="e.g., Legal Review reaches 100%"
                />
              </div>

              <div>
                <Label htmlFor="action-details">Action Details</Label>
                <Input
                  id="action-details"
                  value={newAutomation.actionDetails}
                  onChange={(e) => setNewAutomation(prev => ({ ...prev, actionDetails: e.target.value }))}
                  placeholder="e.g., Send email to marketing team"
                />
              </div>

              <div>
                <Label htmlFor="category">Category</Label>
                <Select
                  value={newAutomation.category}
                  onValueChange={(value) => setNewAutomation(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Project Management">Project Management</SelectItem>
                    <SelectItem value="Legal">Legal</SelectItem>
                    <SelectItem value="Marketing">Marketing</SelectItem>
                    <SelectItem value="Communication">Communication</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateAutomation} className="bg-brand-purple hover:bg-brand-dark-purple">
                  Create Automation
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        {automations.map((automation) => (
          <Card key={automation.id} className="border border-border">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <CardTitle className="text-lg">{automation.name}</CardTitle>
                    <Badge className={getCategoryColor(automation.category)}>
                      {automation.category}
                    </Badge>
                    <Badge variant={automation.isActive ? "default" : "secondary"}>
                      {automation.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  <CardDescription>{automation.description}</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={automation.isActive}
                    onCheckedChange={() => toggleAutomation(automation.id)}
                  />
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => deleteAutomation(automation.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-2 bg-muted/40 rounded-md">
                  {getTriggerIcon(automation.trigger.type)}
                  <span className="text-sm font-medium">Trigger:</span>
                  <span className="text-sm text-foreground">{automation.trigger.condition}</span>
                </div>
                
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
                
                <div className="flex items-center gap-2 px-3 py-2 bg-muted/40 rounded-md">
                  {getActionIcon(automation.action.type)}
                  <span className="text-sm font-medium">Action:</span>
                  <span className="text-sm text-foreground">{automation.action.details}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {automations.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Zap className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No Automations Yet</h3>
            <p className="text-foreground mb-4">
              Create your first automation to streamline repetitive tasks
            </p>
            <Button 
              onClick={() => setShowCreateDialog(true)}
              className="bg-brand-purple hover:bg-brand-dark-purple"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create First Automation
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};