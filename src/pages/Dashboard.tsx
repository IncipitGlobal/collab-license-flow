
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/AppSidebar"
import Navbar from '@/components/Navbar';
import Stats from '@/components/dashboard/Stats';
import Tasks from '@/components/dashboard/Tasks';
import TasksOverview from '@/components/dashboard/TasksOverview';
import RecentActivity from '@/components/dashboard/RecentActivity';
import ProjectStatus from '@/components/dashboard/ProjectStatus';
import ActiveProjects from '@/components/dashboard/ActiveProjects';
import { Button } from '@/components/ui/button';
import {
  Plus, 
  BarChart3, 
  FileText, 
  BookOpen,
  ArrowRight,
  Briefcase,
  DollarSign
} from 'lucide-react';
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from '@/components/ui/tabs';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import KanbanBoard from '@/components/projects/KanbanBoard';
import LicensingOverview from '@/components/licensing/LicensingOverview';
import MonetizationDashboard from '@/components/monetization/MonetizationDashboard';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('all');
  const navigate = useNavigate();
  
  // Integration cards showing the connections between apps
  const integrationCards = [
    {
      title: "Projects & Licensing",
      description: "Connect projects with licensing agreements for seamless management",
      icon: <Briefcase size={24} />,
      color: "bg-blue-500",
      primaryButton: {
        label: "Go to Projects",
        path: "/projects"
      },
      secondaryButton: {
        label: "View Licensing",
        path: "/licensing"
      }
    },
    {
      title: "RoyalFin & Projects",
      description: "Track financial performance of your projects with built-in royalty management",
      icon: <DollarSign size={24} />,
      color: "bg-purple-500",
      primaryButton: {
        label: "Go to RoyalFin",
        path: "/royalfin"
      },
      secondaryButton: {
        label: "View Projects",
        path: "/projects"
      }
    },
    {
      title: "Licensing & RoyalFin",
      description: "Seamlessly manage agreements and associated royalty payments in one place",
      icon: <BookOpen size={24} />,
      color: "bg-emerald-500",
      primaryButton: {
        label: "Go to Licensing",
        path: "/licensing"
      },
      secondaryButton: {
        label: "View RoyalFin",
        path: "/royalfin"
      }
    }
  ];
  
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        
        <div className="flex flex-1 flex-col w-full">
          <header className="h-12 flex items-center border-b bg-background sticky top-0 z-10">
            <SidebarTrigger className="ml-2" />
            <Navbar>
              <div className="flex-1" />
            </Navbar>
          </header>
          
          <main className="flex-1 p-4 md:p-6 overflow-auto">
            <div className="container mx-auto max-w-7xl">
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Dashboard</h1>
                <Button className="bg-primary hover:bg-primary/90">
                  <Plus size={18} className="mr-2" />
                  Add Widget
                </Button>
              </div>
      
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mb-6">
                <TabsList className="grid grid-cols-4 w-full max-w-md">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="projects">Projects</TabsTrigger>
                  <TabsTrigger value="licensing">Licensing</TabsTrigger>
                  <TabsTrigger value="monetization">Monetization</TabsTrigger>
                </TabsList>
                
                <TabsContent value="all" className="pt-4">
                  {/* Integration Section */}
                  <Card className="mb-6">
                    <CardHeader>
                      <CardTitle>Integrated Workflows</CardTitle>
                      <CardDescription>Connect different modules for streamlined operations</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {integrationCards.map((card, index) => (
                          <Card key={index} className="border shadow-sm hover:shadow-md transition-all">
                            <CardHeader className="pb-2">
                              <div className={`w-12 h-12 rounded-lg ${card.color} flex items-center justify-center text-white mb-3`}>
                                {card.icon}
                              </div>
                              <CardTitle>{card.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <p className="text-gray-500">{card.description}</p>
                            </CardContent>
                            <CardFooter className="flex flex-col space-y-2">
                              <Button 
                                className="w-full bg-brand-purple hover:bg-brand-dark-purple"
                                onClick={() => navigate(card.primaryButton.path)}
                              >
                                {card.primaryButton.label}
                                <ArrowRight size={16} className="ml-2" />
                              </Button>
                              <Button 
                                variant="outline" 
                                className="w-full"
                                onClick={() => navigate(card.secondaryButton.path)}
                              >
                                {card.secondaryButton.label}
                              </Button>
                            </CardFooter>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                  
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
                      
                      {/* Quick Access Card */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Quick Access</CardTitle>
                          <CardDescription>Access frequently used features</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <Button className="w-full justify-start" onClick={() => navigate('/royalfin/analytics')}>
                            <BarChart3 size={18} className="mr-2" />
                            Financial Analytics
                          </Button>
                          <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/agreements/editor')}>
                            <FileText size={18} className="mr-2" />
                            Create Agreement
                          </Button>
                          <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/royalfin/smart-agreement')}>
                            <BookOpen size={18} className="mr-2" />
                            New Royalty Agreement
                          </Button>
                        </CardContent>
                      </Card>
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
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;
