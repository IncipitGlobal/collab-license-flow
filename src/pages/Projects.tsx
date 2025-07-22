
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import KanbanBoard from '@/components/projects/KanbanBoard';
import CreateProjectDialog from '@/components/projects/CreateProjectDialog';
import ProjectCard from '@/components/projects/ProjectCard';
import { Button } from '@/components/ui/button';
import { Plus, Search, Filter, Grid3X3, List } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';

const Projects = () => {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'kanban'>('grid');
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const projects = [
    {
      id: 1,
      title: "Incipit Licensing Program",
      description: "Global merchandise licensing program with retail distribution and e-commerce channels",
      progress: 65,
      team: ["JD", "AR", "MK"],
      dueDate: "2025-06-30",
      tags: ["Merchandise", "Global"],
      status: "In Progress",
      budget: "$500,000",
      revenue: "$1,200,000",
      client: "Incipit Corp",
      startDate: "2025-01-15"
    },
    {
      id: 2,
      title: "Sports Brand Licensing",
      description: "New athletic apparel line collaboration with international distribution",
      progress: 42,
      team: ["JD", "TW"],
      dueDate: "2025-07-15",
      tags: ["Sports", "Apparel"],
      status: "Planning",
      budget: "$350,000",
      revenue: "$800,000",
      client: "Athletic Brands Inc",
      startDate: "2025-02-01"
    },
    {
      id: 3,
      title: "Character Merchandise",
      description: "Toy product line based on animated series characters",
      progress: 78,
      team: ["AR", "BL", "MK"],
      dueDate: "2025-05-22",
      tags: ["Toys", "Animation"],
      status: "Review",
      budget: "$280,000",
      revenue: "$950,000",
      client: "Animation Studios",
      startDate: "2024-12-10"
    },
    {
      id: 4,
      title: "Digital Content Licensing",
      description: "Media distribution rights for streaming platforms",
      progress: 25,
      team: ["JD", "TL"],
      dueDate: "2025-08-10",
      tags: ["Digital", "Media"],
      status: "Planning",
      budget: "$450,000",
      revenue: "$1,500,000",
      client: "StreamTech Media",
      startDate: "2025-03-01"
    }
  ];
  
  const handleCreateProject = (data: any) => {
    console.log('New project data:', data);
    toast({
      title: "Project Created",
      description: `${data.title} has been created successfully.`,
    });
  };

  const handleOpenProject = (projectId: number) => {
    navigate(`/project-details/${projectId}`);
  };
  
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Projects</h1>
        <Button 
          className="bg-brand-purple hover:bg-brand-dark-purple text-white"
          onClick={() => setCreateDialogOpen(true)}
        >
          <Plus size={18} className="mr-2" />
          New Project
        </Button>
      </div>
      
      <div className="flex flex-col space-y-6">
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
                <ProjectCard project={project} onClick={() => handleOpenProject(project.id)} />
              </div>
            ))}
          </div>
        ) : (
          <KanbanBoard />
        )}
      </div>
      
      <CreateProjectDialog 
        open={createDialogOpen} 
        onOpenChange={setCreateDialogOpen}
        onSubmit={handleCreateProject}
      />
    </Layout>
  );
};

export default Projects;
