
import React, { useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { CustomProgress } from '@/components/ui/custom-progress';
import { toast } from '@/hooks/use-toast';
import { FileTree, FileTreeItem } from '@/components/ui/file-tree';
import {
  Calendar,
  Clock,
  FileText,
  MessageSquare,
  Users,
  Plus,
  Share2,
  Mail,
  Phone,
  File,
  BellRing,
  CheckCircle,
  X,
  Coins,
  Activity,
  BarChart,
  ChartGantt,
  BrainCircuit
} from 'lucide-react';
import ProjectChat from '@/components/projects/ProjectChat';
import ProjectTeam from '@/components/projects/ProjectTeam';
import ProjectMilestones from '@/components/projects/ProjectMilestones';
import ProjectFinance from '@/components/projects/ProjectFinance';
import BudgetAnalyzer from '@/components/projects/BudgetAnalyzer';
import ActivityInsights from '@/components/projects/ActivityInsights';
import TimelineAnalytics from '@/components/projects/TimelineAnalytics';
import ProjectAIAssistant from '@/components/projects/ProjectAIAssistant';
import AddTaskDialog from '@/components/projects/AddTaskDialog';
import GenerateProposalDialog from '@/components/projects/GenerateProposalDialog';
import CreateInvoiceDialog from '@/components/projects/CreateInvoiceDialog';
import { InviteMemberModal } from '@/components/projects/InviteMemberModal';
import { QuickActionsModal } from '@/components/projects/QuickActionsModal';
import { TeamMemberActions } from '@/components/projects/TeamMemberActions';
import { ServiceProviderCard } from '@/components/projects/ServiceProviderCard';
import { EnhancedAIAdvisor } from '@/components/projects/EnhancedAIAdvisor';

const ProjectDetails = () => {
  const { id } = useParams<{id: string}>();
  const [activeTab, setActiveTab] = useState('overview');
  const [addTaskDialogOpen, setAddTaskDialogOpen] = useState(false);
  const [generateProposalDialogOpen, setGenerateProposalDialogOpen] = useState(false);
  const [createInvoiceDialogOpen, setCreateInvoiceDialogOpen] = useState(false);
  const [inviteMemberModalOpen, setInviteMemberModalOpen] = useState(false);
  const [quickActionModalOpen, setQuickActionModalOpen] = useState(false);
  const [selectedQuickAction, setSelectedQuickAction] = useState<'agreement' | 'message' | 'email' | 'upload' | 'reminder' | null>(null);
  
  const location = useLocation();
  const routedProject = (location.state as any)?.project;
  
  // Try to recover the project from localStorage when opened via direct navigation
  const storedProjects = React.useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('projects') || '[]');
    } catch {
      return [];
    }
  }, []);
  const projectFromStorage = storedProjects.find((p: any) => p.id === Number(id));
  
  // Fallback project if none provided via navigation state or storage
  const rawProject = routedProject ?? projectFromStorage ?? {
    id: Number(id),
    title: "Incipit Licensing Program",
    description: "Global merchandise licensing program with retail distribution and e-commerce channels. This project involves multiple stakeholders across different regions and requires careful coordination of licensing agreements, legal compliance, and distribution logistics.",
    progress: 65,
    start_date: "2025-01-15",
    due_date: "2025-06-30",
    team: [
      { id: 1, name: "Jane Doe", role: "Project Lead", avatar: "JD" },
      { id: 2, name: "Alex Rivera", role: "Legal Advisor", avatar: "AR" },
      { id: 3, name: "Mike Kim", role: "Marketing Director", avatar: "MK" }
    ],
    tags: ["Merchandise", "Global", "Retail"],
    status: "In Progress"
  };
  
  // Normalize the project to handle both camelCase and snake_case date fields
  const project = {
    ...rawProject,
    startDate: rawProject.start_date || rawProject.startDate,
    dueDate: rawProject.due_date || rawProject.dueDate
  };
  
  // Normalize team to a consistent object shape
  const normalizedTeam = React.useMemo(() => {
    const t = (project as any).team ?? [];
    return t.map((m: any, idx: number) => {
      if (typeof m === 'string') {
        const initials = (m || '').slice(0, 2).toUpperCase();
        return { id: idx + 1, name: m, role: 'Team Member', avatar: initials };
      }
      return {
        id: m.id ?? idx + 1,
        name: m.name ?? 'Member',
        role: m.role ?? 'Team Member',
        avatar: m.avatar ?? ((m.name || 'TM').slice(0, 2).toUpperCase())
      };
    });
  }, [project]);
  
  // Mock files structure
  const files: FileTreeItem[] = [
    {
      id: "agreements",
      name: "Agreements",
      type: "folder",
      children: [
        { id: "licensing-1", name: "Master Licensing Agreement.docx", type: "file" },
        { id: "distribution-1", name: "Distribution Agreement.pdf", type: "file" }
      ]
    },
    {
      id: "contracts",
      name: "Contracts",
      type: "folder",
      children: [
        { id: "contract-1", name: "Manufacturer Contract.docx", type: "file" },
        { id: "contract-2", name: "Retailer Terms.pdf", type: "file" }
      ]
    },
    {
      id: "assets",
      name: "Assets",
      type: "folder",
      children: [
        { id: "branding", name: "Brand Guidelines.pdf", type: "file" },
        { id: "logo", name: "Logo Pack.zip", type: "file" }
      ]
    }
  ];
  
  const handleInviteTeam = () => {
    setInviteMemberModalOpen(true);
  };
  
  const handleOpenFile = (item: FileTreeItem) => {
    if (item.type === 'file') {
      toast({
        title: "Opening File",
        description: `${item.name} is being opened.`
      });
    }
  };
  
  const handleShareProject = () => {
    toast({
      title: "Share Options",
      description: "Project sharing options displayed."
    });
  };

  const handleAddTask = (task: any) => {
    toast({
      title: "Task Added",
      description: `Task "${task.title}" has been added to the project.`
    });
  };

  const handleGenerateProposal = () => {
    setGenerateProposalDialogOpen(true);
  };

  const handleCreateInvoice = () => {
    setCreateInvoiceDialogOpen(true);
  };

  // Quick action handlers
  const handleQuickAction = (action: 'agreement' | 'message' | 'email' | 'upload' | 'reminder') => {
    setSelectedQuickAction(action);
    setQuickActionModalOpen(true);
  };

  return (
    <MainLayout>
      <div className="mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-2xl font-bold">{project.title}</h1>
              <Badge className="bg-warning/10 text-warning">{project.status}</Badge>
            </div>
            <p className="text-foreground">{project.description}</p>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleShareProject}>
              <Share2 size={16} className="mr-2" />
              Share
            </Button>
            <Button 
              className="bg-brand-purple hover:bg-brand-dark-purple"
              onClick={() => setAddTaskDialogOpen(true)}
            >
              <Plus size={16} className="mr-2" />
              Add Task
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4 flex flex-col items-center justify-center">
              <Calendar className="text-primary mb-1" size={20} />
              <p className="text-xs text-muted-foreground">Start Date</p>
              <p className="font-medium">
                {project.startDate 
                  ? (() => {
                      const [year, month, day] = project.startDate.split('-').map(Number);
                      const date = new Date(year, month - 1, day);
                      return isNaN(date.getTime()) ? 'Not set' : date.toLocaleDateString();
                    })()
                  : 'Not set'}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex flex-col items-center justify-center">
              <Calendar className="text-primary mb-1" size={20} />
              <p className="text-xs text-muted-foreground">Due Date</p>
              <p className="font-medium">
                {project.dueDate 
                  ? (() => {
                      const [year, month, day] = project.dueDate.split('-').map(Number);
                      const date = new Date(year, month - 1, day);
                      return isNaN(date.getTime()) ? 'Not set' : date.toLocaleDateString();
                    })()
                  : 'Not set'}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex flex-col items-center justify-center">
              <Users className="text-primary mb-1" size={20} />
              <p className="text-xs text-muted-foreground">Team</p>
              <p className="font-medium">{normalizedTeam.length} Members</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex flex-col items-center justify-center">
              <Clock className="text-primary mb-1" size={20} />
              <p className="text-xs text-muted-foreground">Progress</p>
              <div className="w-full mt-1">
                <CustomProgress value={project.progress} className="h-2 bg-muted" indicatorClassName="bg-primary" />
                <p className="text-xs text-center mt-1">{project.progress}%</p>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="bg-muted/40 p-1 mb-4 rounded-md">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="milestones">Milestones</TabsTrigger>
            <TabsTrigger value="finance">Finance</TabsTrigger>
            <TabsTrigger value="budget">Budget Analysis</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="chat">Communications</TabsTrigger>
            <TabsTrigger value="ai-assistant" className="flex items-center">
              <BrainCircuit className="mr-1 h-3.5 w-3.5" /> AI Assistant
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle>Project Timeline</CardTitle>
                    <CardDescription>Track project progress against milestones</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ProjectMilestones />
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Latest project updates and changes</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[1, 2, 3].map((i) => {
                        const member = normalizedTeam.length > 0 ? normalizedTeam[(i - 1) % normalizedTeam.length] : { name: 'Team Member', avatar: 'TM' };
                        return (
                          <div key={i} className="flex gap-3 pb-4 border-b border-border">
                            <Avatar className="w-8 h-8">
                              <AvatarFallback>{member.avatar}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm"><span className="font-medium">{member.name}</span> updated the <span className="text-brand-purple">Distribution Agreement</span></p>
                              <p className="text-xs text-foreground">{i} hour{i > 1 ? 's' : ''} ago</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div>
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle>Team</CardTitle>
                    <CardDescription>Project participants</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {normalizedTeam.map((member) => (
                        <div key={member.id} className="flex items-center justify-between gap-2 p-2 rounded-md hover:bg-muted/40">
                          <div className="flex items-center gap-2">
                            <Avatar>
                              <AvatarFallback className="bg-brand-light-purple text-brand-dark-purple">
                                {member.avatar}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-sm">{member.name}</p>
                              <p className="text-xs text-foreground">{member.role}</p>
                            </div>
                          </div>
                          <TeamMemberActions member={member} />
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full mt-3" onClick={handleInviteTeam}>
                      <Plus size={16} className="mr-1" /> Invite Member
                    </Button>
                  </CardContent>
                </Card>

                <ServiceProviderCard />
                
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>Common project tasks</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <Button 
                        variant="outline" 
                        className="w-full justify-start hover:bg-muted/40"
                        onClick={() => handleQuickAction('agreement')}
                      >
                        <FileText size={16} className="mr-2" /> Create Agreement
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full justify-start hover:bg-muted/40"
                        onClick={() => handleQuickAction('message')}
                      >
                        <MessageSquare size={16} className="mr-2" /> Send Message
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full justify-start hover:bg-muted/40"
                        onClick={() => handleQuickAction('email')}
                      >
                        <Mail size={16} className="mr-2" /> Send Email
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full justify-start hover:bg-muted/40"
                        onClick={() => handleQuickAction('upload')}
                      >
                        <File size={16} className="mr-2" /> Upload Document
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full justify-start hover:bg-muted/40"
                        onClick={() => handleQuickAction('reminder')}
                      >
                        <BellRing size={16} className="mr-2" /> Set Reminder
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="team" className="mt-0">
            <ProjectTeam team={normalizedTeam} onInvite={handleInviteTeam} />
          </TabsContent>
          
          <TabsContent value="documents" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle>Project Files</CardTitle>
                    <CardDescription>Browse project documents</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <FileTree
                      items={files}
                      onSelect={handleOpenFile}
                      initialExpanded={["agreements"]}
                      className="max-h-[500px] overflow-auto"
                    />
                    <Button 
                      className="w-full mt-4"
                      onClick={() => {
                        const input = document.createElement('input');
                        input.type = 'file';
                        input.onchange = (e: any) => {
                          const file = e.target.files[0];
                          if (file) {
                            toast({
                              title: "File Uploaded",
                              description: `${file.name} has been added to the project documents.`
                            });
                          }
                        };
                        input.click();
                      }}
                    >
                      <Plus size={16} className="mr-2" /> Upload File
                    </Button>
                  </CardContent>
                </Card>
              </div>
              <div className="md:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Documents</CardTitle>
                    <CardDescription>Recently updated files</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { name: "Master Licensing Agreement.docx", type: "Agreement", date: "2 days ago", user: "JD" },
                        { name: "Distribution Agreement.pdf", type: "Agreement", date: "1 week ago", user: "AR" },
                        { name: "Brand Guidelines.pdf", type: "Asset", date: "2 weeks ago", user: "MK" }
                      ].map((doc, i) => (
                        <div 
                          key={i} 
                          className="flex justify-between items-center p-3 rounded-md bg-muted/40 hover:bg-muted/40 cursor-pointer"
                          onClick={() => {
                            toast({
                              title: "Opening Document",
                              description: `Opening ${doc.name}...`
                            });
                          }}
                        >
                          <div className="flex items-center gap-3">
                            <FileText className="text-brand-purple" size={20} />
                            <div>
                              <p className="font-medium">{doc.name}</p>
                              <div className="flex items-center gap-2 text-xs text-foreground">
                                <Badge variant="outline" className="text-xs">{doc.type}</Badge>
                                <span>Updated {doc.date}</span>
                              </div>
                            </div>
                          </div>
                          <Avatar className="w-6 h-6">
                            <AvatarFallback className="text-xs">{doc.user}</AvatarFallback>
                          </Avatar>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="milestones" className="mt-0">
            <Card>
              <CardHeader>
                <CardTitle>Project Milestones</CardTitle>
                <CardDescription>Track key project deliverables</CardDescription>
              </CardHeader>
              <CardContent>
                <ProjectMilestones />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="finance" className="mt-0">
            <ProjectFinance projectId={Number(id)} />
          </TabsContent>
          
          <TabsContent value="budget" className="mt-0">
            <BudgetAnalyzer projectId={Number(id)} />
          </TabsContent>
          
          <TabsContent value="insights" className="mt-0">
            <ActivityInsights projectId={Number(id)} />
          </TabsContent>
          
          <TabsContent value="timeline" className="mt-0">
            <div className="space-y-6">
              <TimelineAnalytics projectId={Number(id)} />
              
              <Card>
                <CardHeader>
                  <CardTitle>Delayed Tasks</CardTitle>
                  <CardDescription>Tasks that require attention</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { task: "Legal review pending", date: "May 28, 2025", delay: "3 days" },
                    { task: "Contract approval needed", date: "May 27, 2025", delay: "5 days" }
                  ].map((delayed, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-destructive/10 rounded-md">
                      <div className="flex items-center gap-3">
                        <X className="text-destructive" size={20} />
                        <div>
                          <p className="font-medium text-sm">{delayed.task}</p>
                          <p className="text-xs text-foreground">Original due: {delayed.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-destructive/10 text-destructive border-destructive/20">Delayed by {delayed.delay}</Badge>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => {
                            toast({
                              title: "Resolving Task",
                              description: `Marking "${delayed.task}" as resolved...`
                            });
                          }}
                        >
                          Resolve
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="chat" className="mt-0">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Communication Tools</CardTitle>
                  <CardDescription>Send emails and make calls to team members</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button 
                      variant="outline" 
                      className="h-20 flex-col gap-2"
                      onClick={() => {
                        toast({
                          title: "Email Composer",
                          description: "Opening email composer for team communication..."
                        });
                      }}
                    >
                      <Mail size={24} />
                      <span>Send Email to Team</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      className="h-20 flex-col gap-2"
                      onClick={() => {
                        toast({
                          title: "Call Scheduler",
                          description: "Opening call scheduler for team communication..."
                        });
                      }}
                    >
                      <Phone size={24} />
                      <span>Schedule Calls</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Team Members</CardTitle>
                  <CardDescription>Quick contact options for team members</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {normalizedTeam.map((member) => (
                      <div key={member.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/40">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback className="bg-brand-light-purple text-brand-dark-purple">
                              {member.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{member.name}</p>
                            <p className="text-sm text-foreground">{member.role}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => {
                              toast({
                                title: "Sending Email",
                                description: `Opening email to ${member.name}...`
                              });
                            }}
                          >
                            <Mail size={16} className="mr-1" />
                            Email
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => {
                              toast({
                                title: "Calling",
                                description: `Initiating call with ${member.name}...`
                              });
                            }}
                          >
                            <Phone size={16} className="mr-1" />
                            Call
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <ProjectChat projectId={Number(id)} team={normalizedTeam} />
            </div>
          </TabsContent>
          
          <TabsContent value="ai-assistant" className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <EnhancedAIAdvisor 
                project={{
                  id: project.id?.toString(),
                  title: project.title,
                  description: project.description,
                  project_type: 'licensing',
                  tags: project.tags,
                  territories: ['Global']
                }}
              />
              <ProjectAIAssistant projectId={Number(id)} projectTitle={project.title} />
            </div>
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Dialogs */}
      <AddTaskDialog 
        open={addTaskDialogOpen}
        onOpenChange={setAddTaskDialogOpen}
        projectTeam={normalizedTeam}
        onSubmit={handleAddTask}
      />
      
      <GenerateProposalDialog 
        open={generateProposalDialogOpen}
        onOpenChange={setGenerateProposalDialogOpen}
        projectId={Number(id)}
      />
      
      <CreateInvoiceDialog 
        open={createInvoiceDialogOpen}
        onOpenChange={setCreateInvoiceDialogOpen}
        projectId={Number(id)}
      />

      <InviteMemberModal
        isOpen={inviteMemberModalOpen}
        onClose={() => setInviteMemberModalOpen(false)}
        projectTitle={project.title}
      />

      <QuickActionsModal
        isOpen={quickActionModalOpen}
        onClose={() => {
          setQuickActionModalOpen(false);
          setSelectedQuickAction(null);
        }}
        action={selectedQuickAction}
        projectTitle={project.title}
      />
    </MainLayout>
  );
};

export default ProjectDetails;
