
import React from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { CustomProgress } from '@/components/ui/custom-progress';
import { Calendar, Users, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ProjectCardProps {
  project: {
    id: number | string;
    title: string;
    description: string;
    progress: number;
    team: string[];
    dueDate: string;
    tags: string[];
    status: string;
  };
  onClick: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const formattedDate = new Date(project.dueDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
  
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Planning': return 'bg-blue-100 text-blue-800';
      case 'In Progress': return 'bg-amber-100 text-amber-800';
      case 'Review': return 'bg-purple-100 text-purple-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-t-4 border-t-brand-purple cursor-pointer" onClick={onClick}>
      <CardHeader className="p-4 pb-0 flex flex-row justify-between items-start">
        <div>
          <Badge className={getStatusColor(project.status)} variant="outline">
            {project.status}
          </Badge>
          <h3 className="text-lg font-semibold mt-2">{project.title}</h3>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal size={16} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Edit Project</DropdownMenuItem>
            <DropdownMenuItem>Share</DropdownMenuItem>
            <DropdownMenuItem>Duplicate</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-500">Archive</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="p-4">
        <p className="text-sm text-gray-500 line-clamp-2 mb-4">{project.description}</p>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {project.tags.map((tag) => (
            <Badge key={tag} className="bg-brand-light-purple text-brand-dark-purple" variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        
        <div className="mb-2">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Progress</span>
            <span>{project.progress}%</span>
          </div>
          <CustomProgress value={project.progress} className="h-2 bg-gray-100" indicatorClassName="bg-brand-purple" />
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <div className="flex -space-x-2 overflow-hidden">
          {project.team.map((member, index) => (
            <Avatar key={index} className="border-2 border-white w-7 h-7">
              <AvatarFallback className="text-xs bg-brand-light-purple text-brand-dark-purple">
                {member}
              </AvatarFallback>
            </Avatar>
          ))}
          {project.team.length > 3 && (
            <Avatar className="border-2 border-white w-7 h-7">
              <AvatarFallback className="text-xs bg-gray-200">
                +{project.team.length - 3}
              </AvatarFallback>
            </Avatar>
          )}
        </div>
        
        <div className="flex items-center text-xs text-gray-500">
          <Calendar size={12} className="mr-1" />
          <span>Due {formattedDate}</span>
        </div>
      </CardFooter>
    </Card>
  );
};

export default ProjectCard;
