
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import MenuTabs from '@/components/dashboard/MenuTabs';
import Stats from '@/components/dashboard/Stats';
import Tasks from '@/components/dashboard/Tasks';
import TasksOverview from '@/components/dashboard/TasksOverview';
import RecentActivity from '@/components/dashboard/RecentActivity';
import ProjectStatus from '@/components/dashboard/ProjectStatus';
import ActiveProjects from '@/components/dashboard/ActiveProjects';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

const Dashboard = () => {
  const tabs = ['All', 'Projects', 'Licensing', 'Monetization'];
  const [activeTab, setActiveTab] = useState(tabs[0]);
  
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <Button className="bg-brand-purple hover:bg-brand-dark-purple">
          <Plus size={18} className="mr-2" />
          Add Widget
        </Button>
      </div>
      
      <MenuTabs 
        tabs={tabs} 
        activeTab={activeTab}
        onChange={setActiveTab}
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="mb-6">
            <Stats />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="h-64">
              <Tasks />
            </div>
            <div className="h-64">
              <TasksOverview />
            </div>
          </div>
          
          <div>
            <ActiveProjects />
          </div>
        </div>
        
        <div className="space-y-6">
          <RecentActivity />
          <ProjectStatus />
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
