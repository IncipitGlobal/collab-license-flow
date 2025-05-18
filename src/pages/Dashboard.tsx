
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
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from '@/components/ui/tabs';
import KanbanBoard from '@/components/projects/KanbanBoard';
import LicensingOverview from '@/components/licensing/LicensingOverview';
import MonetizationDashboard from '@/components/monetization/MonetizationDashboard';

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
      
      <Tabs defaultValue="all" className="w-full mb-6">
        <TabsList className="grid grid-cols-4 w-full max-w-md">
          <TabsTrigger value="all" onClick={() => setActiveTab('All')}>All</TabsTrigger>
          <TabsTrigger value="projects" onClick={() => setActiveTab('Projects')}>Projects</TabsTrigger>
          <TabsTrigger value="licensing" onClick={() => setActiveTab('Licensing')}>Licensing</TabsTrigger>
          <TabsTrigger value="monetization" onClick={() => setActiveTab('Monetization')}>Monetization</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="pt-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="mb-6">
                <Stats />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="h-auto">
                  <Tasks />
                </div>
                <div className="h-auto">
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
        </TabsContent>
        
        <TabsContent value="projects" className="pt-4">
          <KanbanBoard />
        </TabsContent>
        
        <TabsContent value="licensing" className="pt-4">
          <LicensingOverview />
        </TabsContent>
        
        <TabsContent value="monetization" className="pt-4">
          <MonetizationDashboard />
        </TabsContent>
      </Tabs>
    </Layout>
  );
};

export default Dashboard;
