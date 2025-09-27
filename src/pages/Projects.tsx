
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import KanbanBoard from '@/components/projects/KanbanBoard';
import CreateProjectDialog from '@/components/projects/CreateProjectDialog';
import ProjectCard from '@/components/projects/ProjectCard';
import { ProjectTypeSelector } from '@/components/projects/ProjectTypeSelector';
import type { ProjectType } from '@/components/projects/ProjectTypeSelector';
import { WorkflowAutomations } from '@/components/projects/WorkflowAutomations';
import { Button } from '@/components/ui/button';
import { Plus, Search, Filter, Grid3X3, List, Zap, Brain } from 'lucide-react';
import AIProjectCreator from '@/components/projects/AIProjectCreator';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import MenuTabs from '@/components/dashboard/MenuTabs';
import { useToast } from '@/hooks/use-toast';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import SmartTemplateFormModal from '@/components/projects/SmartTemplateFormModal';

const Projects = () => {
  const [activeTab, setActiveTab] = useState('projects');
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'kanban'>('grid');
  const [showTypeSelector, setShowTypeSelector] = useState(false);
  const [showAICreator, setShowAICreator] = useState(false);
  const [selectedType, setSelectedType] = useState<ProjectType | null>(null);
  const [smartFormOpen, setSmartFormOpen] = useState(false);
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Incipit Licensing Program",
      description: "Global merchandise licensing program with retail distribution and e-commerce channels",
      progress: 65,
      team: ["JD", "AR", "MK"],
      dueDate: "2025-06-30",
      tags: ["Merchandise", "Global"],
      status: "In Progress"
    },
    {
      id: 2,
      title: "Sports Brand Licensing",
      description: "New athletic apparel line collaboration with international distribution",
      progress: 42,
      team: ["JD", "TW"],
      dueDate: "2025-07-15",
      tags: ["Sports", "Apparel"],
      status: "Planning"
    },
    {
      id: 3,
      title: "Character Merchandise",
      description: "Toy product line based on animated series characters",
      progress: 78,
      team: ["AR", "BL", "MK"],
      dueDate: "2025-05-22",
      tags: ["Toys", "Animation"],
      status: "Review"
    },
    {
      id: 4,
      title: "Digital Content Licensing",
      description: "Media distribution rights for streaming platforms",
      progress: 25,
      team: ["JD", "TL"],
      dueDate: "2025-08-10",
      tags: ["Digital", "Media"],
      status: "Planning"
    }
  ]);
  
  const navigate = useNavigate();
  const { toast } = useToast();

  // Load projects from localStorage on component mount
  React.useEffect(() => {
    const storedProjects = JSON.parse(localStorage.getItem('projects') || '[]');
    if (storedProjects.length > 0) {
      setProjects(prevProjects => [...prevProjects, ...storedProjects]);
    }
  }, []);
  
  // Listen for storage changes (when AI creates a project)
  React.useEffect(() => {
    const handleStorageChange = () => {
      const storedProjects = JSON.parse(localStorage.getItem('projects') || '[]');
      setProjects(prevProjects => {
        const existingIds = prevProjects.map(p => p.id);
        const newProjects = storedProjects.filter((p: any) => !existingIds.includes(p.id));
        return [...prevProjects, ...newProjects];
      });
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Check for changes every second (for same-tab updates)
    const interval = setInterval(handleStorageChange, 1000);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);
  
  const handleCreateProject = (data: any) => {
    // Generate a new project ID
    const newProjectId = Date.now();
    const newProject = {
      ...data,
      id: newProjectId,
      progress: 0,
      team: data.team || ["PM", "Lead"],
      status: "Planning",
      tags: data.tags || [data.type || "General"]
    };
    
    // Add to projects list (state)
    setProjects(prevProjects => [...prevProjects, newProject]);

    // Persist to localStorage so it appears across sessions and in ProjectDetails lookups
    const existing = JSON.parse(localStorage.getItem('projects') || '[]');
    localStorage.setItem('projects', JSON.stringify([...existing, newProject]));
    
    console.log('New project data:', newProject);
    toast({
      title: "Project Created",
      description: `${data.title} has been created successfully.`,
    });
    
    // Navigate to the new project details page
    setTimeout(() => {
      navigate(`/project-details/${newProjectId}`, { state: { project: newProject } });
    }, 800);
  };

  const handleOpenProject = (project: any) => {
    // Navigate to the project details page with state to avoid fallback
    navigate(`/project-details/${project.id}`, { state: { project } });
  };
  
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Project Management Hub</h1>
          <p className="text-gray-600">Manage projects with smart templates and workflow automations</p>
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
            className="bg-brand-purple hover:bg-brand-dark-purple text-white"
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
              <TabsList className="bg-gray-100 p-1 rounded-md">
                <TabsTrigger value="all" className="data-[state=active]:bg-white">All Projects</TabsTrigger>
                <TabsTrigger value="my" className="data-[state=active]:bg-white">My Projects</TabsTrigger>
                <TabsTrigger value="archived" className="data-[state=active]:bg-white">Archived</TabsTrigger>
              </TabsList>
            </Tabs>
            
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <Input
                  type="text"
                  placeholder="Search projects..."
                  className="pl-9 pr-4 py-2 w-64"
                />
              </div>
              
              <Button variant="outline" className="flex items-center gap-2">
                <Filter size={16} />
                Filter
              </Button>
              
              <div className="border rounded-md flex">
                <Button 
                  variant={viewMode === 'grid' ? 'default' : 'ghost'} 
                  size="icon"
                  onClick={() => setViewMode('grid')}
                  className={viewMode === 'grid' ? 'bg-brand-purple text-white' : ''}
                >
                  <Grid3X3 size={16} />
                </Button>
                <Button 
                  variant={viewMode === 'kanban' ? 'default' : 'ghost'} 
                  size="icon"
                  onClick={() => setViewMode('kanban')}
                  className={viewMode === 'kanban' ? 'bg-brand-purple text-white' : ''}
                >
                  <List size={16} />
                </Button>
              </div>
            </div>
          </div>
          
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div key={project.id}>
                  <ProjectCard project={project} onClick={() => handleOpenProject(project)} />
                </div>
              ))}
            </div>
          ) : (
            <KanbanBoard />
          )}
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold">Smart Project Templates</h2>
              <p className="text-gray-600">Choose a template or let AI create a custom project for you</p>
            </div>
            <Button
              onClick={() => setShowAICreator(true)}
              className="bg-brand-purple hover:bg-brand-dark-purple gap-2"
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
            onProjectCreated={(projectData) => {
              // Add the AI-generated project to the list
              setProjects(prevProjects => [...prevProjects, projectData]);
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
    </Layout>
  );
};

export default Projects;
