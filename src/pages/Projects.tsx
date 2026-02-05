import React, { useState, useEffect } from 'react';
import MainLayout from '@/components/MainLayout';
import KanbanBoard from '@/components/projects/KanbanBoard';
import CreateProjectDialog from '@/components/projects/CreateProjectDialog';
import ProjectCard from '@/components/projects/ProjectCard';
import { ProjectTypeSelector } from '@/components/projects/ProjectTypeSelector';
import type { ProjectType } from '@/components/projects/ProjectTypeSelector';
import { WorkflowAutomations } from '@/components/projects/WorkflowAutomations';
import { Button } from '@/components/ui/button';
import { Plus, Search, Filter, Grid3X3, List, Zap, Brain, Loader2 } from 'lucide-react';
import AIProjectCreator from '@/components/projects/AIProjectCreator';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import SmartTemplateFormModal from '@/components/projects/SmartTemplateFormModal';
import { useProjects, CreateProjectInput } from '@/hooks/useProjects';
import { useAuth } from '@/contexts/AuthContext';
 import ProjectFiltersComponent, { ProjectFilters } from '@/components/projects/ProjectFilters';
 import { isAfter, isBefore, parseISO } from 'date-fns';

const Projects = () => {
  const [activeTab, setActiveTab] = useState('projects');
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'kanban'>('grid');
  const [showTypeSelector, setShowTypeSelector] = useState(false);
  const [showAICreator, setShowAICreator] = useState(false);
  const [selectedType, setSelectedType] = useState<ProjectType | null>(null);
  const [smartFormOpen, setSmartFormOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
   const [filters, setFilters] = useState<ProjectFilters>({
     status: '',
     projectType: '',
     dateFrom: undefined,
     dateTo: undefined
   });
  
  const { projects, isLoading, createProject } = useProjects();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  
   // Filter projects based on search and filters
   const filteredProjects = projects.filter(project => {
     // Search filter
     const matchesSearch = 
       project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
       project.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
       (project.tags as string[])?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
     
     if (!matchesSearch) return false;
 
     // Status filter
     if (filters.status && project.status !== filters.status) return false;
 
     // Project type filter
     if (filters.projectType && project.project_type !== filters.projectType) return false;
 
     // Date range filter
     if (filters.dateFrom && project.start_date) {
       const startDate = parseISO(project.start_date);
       if (isBefore(startDate, filters.dateFrom)) return false;
     }
     if (filters.dateTo && project.due_date) {
       const dueDate = parseISO(project.due_date);
       if (isAfter(dueDate, filters.dateTo)) return false;
     }
 
     return true;
   });
 
   const handleClearFilters = () => {
     setFilters({
       status: '',
       projectType: '',
       dateFrom: undefined,
       dateTo: undefined
     });
   };

  const handleCreateProject = async (data: any) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to create projects.",
        variant: "destructive"
      });
      return;
    }

    const projectInput: CreateProjectInput = {
      title: data.title,
      description: data.description,
      status: 'planning',
      project_type: data.type || 'licensing',
      progress: 0,
      start_date: data.startDate,
      due_date: data.dueDate,
      team: data.team || [],
      tags: data.tags || [data.type || 'General'],
      budget: data.budget || {},
      metadata: data.metadata || {}
    };

    try {
      const newProject = await createProject.mutateAsync(projectInput);
      setCreateDialogOpen(false);
      
      // Navigate to the new project details page
      setTimeout(() => {
        navigate(`/project-details/${newProject.id}`, { state: { project: newProject } });
      }, 500);
    } catch (error) {
      console.error('Failed to create project:', error);
    }
  };

  const handleOpenProject = (project: any) => {
    navigate(`/project-details/${project.id}`, { state: { project } });
  };
  
  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Project Management Hub</h1>
          <p className="text-muted-foreground">Manage projects with smart templates and workflow automations</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline"
            onClick={() => setShowTypeSelector(!showTypeSelector)}
            className="gap-2"
          >
            <Brain size={18} />
            Smart Templates
          </Button>
          <Button 
            onClick={() => setCreateDialogOpen(true)}
          >
            <Plus size={18} className="mr-2" />
            New Project
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="projects" className="gap-2">
            <Grid3X3 size={16} />
            Projects
          </TabsTrigger>
          <TabsTrigger value="templates" className="gap-2">
            <Brain size={16} />
            Smart Templates
          </TabsTrigger>
          <TabsTrigger value="automations" className="gap-2">
            <Zap size={16} />
            Automations
          </TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-6">
          {showTypeSelector && (
            <Card className="p-6">
              <ProjectTypeSelector 
                onSelectType={(type) => {
                  setSelectedType(type);
                  setSmartFormOpen(true);
                  setShowTypeSelector(false);
                }}
              />
            </Card>
          )}

          <div className="flex justify-between items-center flex-wrap gap-4">
            <Tabs defaultValue="all" className="w-full max-w-md">
              <TabsList className="bg-muted p-1 rounded-md">
                <TabsTrigger value="all" className="data-[state=active]:bg-background">All Projects</TabsTrigger>
                <TabsTrigger value="my" className="data-[state=active]:bg-background">My Projects</TabsTrigger>
                <TabsTrigger value="archived" className="data-[state=active]:bg-background">Archived</TabsTrigger>
              </TabsList>
            </Tabs>
            
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
                <Input
                  type="text"
                  placeholder="Search projects..."
                  className="pl-9 pr-4 py-2 w-64"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
               <ProjectFiltersComponent 
                 filters={filters} 
                 onFiltersChange={setFilters}
                 onClear={handleClearFilters}
               />
              
              <div className="border rounded-md flex">
                <Button 
                  variant={viewMode === 'grid' ? 'default' : 'ghost'} 
                  size="icon"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid3X3 size={16} />
                </Button>
                <Button 
                  variant={viewMode === 'kanban' ? 'default' : 'ghost'} 
                  size="icon"
                  onClick={() => setViewMode('kanban')}
                >
                  <List size={16} />
                </Button>
              </div>
            </div>
          </div>
          
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project) => (
                  <div key={project.id}>
                    <ProjectCard 
                      project={{
                        id: project.id,
                        title: project.title,
                        description: project.description || '',
                        progress: project.progress,
                        team: (project.team as string[]) || [],
                        dueDate: project.due_date || '',
                        tags: (project.tags as string[]) || [],
                        status: project.status
                      }} 
                      onClick={() => handleOpenProject(project)} 
                    />
                  </div>
                ))
              ) : (
                <div className="col-span-3 text-center py-12 text-muted-foreground">
                  {searchQuery ? 'No projects match your search' : 'No projects yet. Create your first project!'}
                </div>
              )}
            </div>
          ) : (
            <KanbanBoard />
          )}
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold">Smart Project Templates</h2>
              <p className="text-muted-foreground">Choose a template or let AI create a custom project for you</p>
            </div>
            <Button
              onClick={() => setShowAICreator(true)}
              className="gap-2"
            >
              <Brain size={18} />
              AI Project Creator
            </Button>
          </div>
          
          <ProjectTypeSelector 
            onSelectType={(type) => {
              setSelectedType(type);
              setSmartFormOpen(true);
            }}
          />
        </TabsContent>

        <TabsContent value="automations">
          <WorkflowAutomations />
        </TabsContent>
      </Tabs>
      
      <CreateProjectDialog 
        open={createDialogOpen} 
        onOpenChange={setCreateDialogOpen}
        onSubmit={handleCreateProject}
      />

      {/* AI Project Creator Dialog */}
      <Dialog open={showAICreator} onOpenChange={setShowAICreator}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <AIProjectCreator 
            onProjectCreated={async (projectData) => {
              // Create project via database
              await handleCreateProject(projectData);
              setShowAICreator(false);
              toast({
                title: "AI Project Created & Published!",
                description: `${projectData.title} has been intelligently generated and added to your projects.`,
              });
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Smart Template Form Modal */}
      <SmartTemplateFormModal
        open={smartFormOpen}
        onOpenChange={setSmartFormOpen}
        type={selectedType}
        onSubmit={handleCreateProject}
      />
    </MainLayout>
  );
};

export default Projects;
