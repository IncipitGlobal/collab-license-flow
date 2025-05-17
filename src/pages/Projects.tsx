
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import KanbanBoard from '@/components/projects/KanbanBoard';
import { Button } from '@/components/ui/button';
import { Plus, Search, Filter } from 'lucide-react';
import MenuTabs from '@/components/dashboard/MenuTabs';

const Projects = () => {
  const tabs = ['All Projects', 'My Projects', 'Archived'];
  const [activeTab, setActiveTab] = useState(tabs[0]);
  
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Projects</h1>
        <Button className="bg-brand-purple hover:bg-brand-dark-purple">
          <Plus size={18} className="mr-2" />
          New Project
        </Button>
      </div>
      
      <div className="flex justify-between items-center mb-6">
        <MenuTabs 
          tabs={tabs} 
          activeTab={activeTab}
          onChange={setActiveTab}
        />
        
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search projects..."
              className="pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-md text-sm"
            />
          </div>
          
          <Button variant="outline" className="flex items-center gap-2">
            <Filter size={16} />
            Filter
          </Button>
        </div>
      </div>
      
      <KanbanBoard />
    </Layout>
  );
};

export default Projects;
