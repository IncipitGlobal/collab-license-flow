
import React from 'react';
import { CustomProgress } from '@/components/ui/custom-progress';
import { MoreHorizontal } from 'lucide-react';

const ActiveProjects = () => {
  const projects = [
    {
      id: 1,
      name: "Incipit",
      description: "Optimizes project management with task tracking, timelines, and real-time...",
      progress: 65,
    },
    {
      id: 2,
      name: "Sports Brand Licensing",
      description: "New athletic apparel line collaboration with international distribution",
      progress: 42,
    },
    {
      id: 3,
      name: "Character Merchandise",
      description: "Toy product line based on animated series characters",
      progress: 78,
    }
  ];
  
  return (
    <div className="stats-card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Active Projects</h2>
        <button>
          <MoreHorizontal className="h-5 w-5 text-gray-500" />
        </button>
      </div>
      
      <div className="space-y-6">
        {projects.map((project) => (
          <div key={project.id}>
            <div className="flex justify-between mb-2">
              <div>
                <h3 className="font-medium">{project.name}</h3>
                <p className="text-sm text-gray-500">
                  {project.description}
                </p>
              </div>
              <button>
                <MoreHorizontal className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            
            <div className="flex items-center space-x-1 mb-2">
              <div className="h-2 w-2 bg-gray-200 rounded-full"></div>
              <div className="h-2 w-2 bg-gray-200 rounded-full"></div>
              <div className="h-2 w-2 bg-gray-200 rounded-full"></div>
            </div>
            
            <CustomProgress value={project.progress} className="h-2 bg-gray-100" indicatorClassName="bg-brand-purple" />
            
            <div className="flex justify-end mt-1">
              <span className="text-sm text-gray-500">{project.progress}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActiveProjects;
