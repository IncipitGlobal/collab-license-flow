import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardFooter 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { 
  ChevronRight,
  BarChart3, 
  PieChart,
  DollarSign, 
  CalendarClock, 
  CreditCard, 
  Coins, 
  FileText, 
  BarChart,
  PanelRight,
  BookOpen,
  Receipt,
  Link as LinkIcon,
  ArrowRight,
  Briefcase,
  FileSearch,
  FileCheck
} from 'lucide-react';

// Import the main dashboard components
import RoyaltyDashboard from '@/components/royalfin/RoyaltyDashboard';
import FinancialOperations from '@/components/royalfin/FinancialOperations';
import SalesTracking from '@/components/royalfin/SalesTracking';
import Reports from '@/components/royalfin/Reports';
import Compliance from '@/components/royalfin/Compliance';

const RoyalFin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const navigate = useNavigate();
  const { toast } = useToast();

  const featureCards = [
    {
      title: "Royalty Management",
      description: "Setup and manage complex royalty structures with automatic calculations",
      icon: <Coins size={24} />,
      color: "bg-indigo-500",
      action: () => setActiveTab('royalty')
    },
    {
      title: "Financial Operations",
      description: "Manage invoices, payments, multi-currency operations, and financial forecasts",
      icon: <DollarSign size={24} />,
      color: "bg-emerald-500",
      action: () => setActiveTab('financial')
    },
    {
      title: "Sales & Revenue",
      description: "Track performance across channels, regions, and product categories",
      icon: <BarChart size={24} />,
      color: "bg-amber-500",
      action: () => setActiveTab('sales')
    },
    {
      title: "Reports & Analytics",
      description: "Customizable dashboards and reports for comprehensive insights",
      icon: <FileText size={24} />,
      color: "bg-blue-500",
      action: () => setActiveTab('reports')
    },
    {
      title: "Compliance & Audit",
      description: "Ensure financial compliance with audit trails and document management",
      icon: <BookOpen size={24} />,
      color: "bg-purple-500",
      action: () => setActiveTab('compliance')
    }
  ];

  const actionCards = [
    {
      title: "Smart Agreement Builder",
      description: "Create comprehensive, dynamic royalty agreements",
      icon: <FileCheck size={20} />,
      action: () => navigate('/royalfin/smart-agreement')
    },
    {
      title: "Generate Statements",
      description: "Create royalty statements for all active agreements",
      icon: <FileText size={20} />,
      action: () => navigate('/royalfin/statements/generate')
    },
    {
      title: "Financial Dashboard",
      description: "View financial performance and forecasts",
      icon: <BarChart3 size={20} />,
      action: () => setActiveTab('financial')
    },
    {
      title: "Process Payments",
      description: "Review and process pending royalty payments",
      icon: <CreditCard size={20} />,
      action: () => navigate('/royalfin/payments')
    }
  ];

  const quickLinks = [
    {
      title: "Revenue Reports",
      path: "/royalfin/reports/revenue",
      icon: <PieChart size={16} />
    },
    {
      title: "Payment Schedule",
      path: "/royalfin/payments/schedule",
      icon: <CalendarClock size={16} />
    },
    {
      title: "Royalty Structures",
      path: "/royalfin/royalty/structures",
      icon: <PanelRight size={16} />
    }
  ];

  // New integration links section
  const integrationLinks = [
    {
      title: "Link to Projects",
      description: "Connect royalty agreements with specific projects",
      icon: <Briefcase size={20} />,
      color: "bg-blue-500",
      action: () => navigate('/projects')
    },
    {
      title: "Link to Licensing",
      description: "Associate with licensing agreements and contracts",
      icon: <FileSearch size={20} />,
      color: "bg-purple-500",
      action: () => navigate('/licensing')
    }
  ];

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">RoyalFin</h1>
          <p className="text-gray-500">Royalty, Accounting, and Financial Management</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={() => navigate('/licensing')}>
            <LinkIcon size={18} className="mr-2" />
            Licensing
          </Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple" onClick={() => navigate('/royalfin/dashboard')}>
            <PieChart size={18} className="mr-2" />
            Financial Overview
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-5 w-full">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="royalty">Royalty</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="sales">Sales</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6 py-4">
          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {featureCards.map((card, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                  <div className={`w-12 h-12 rounded-lg ${card.color} flex items-center justify-center text-white mb-3`}>
                    {card.icon}
                  </div>
                  <CardTitle>{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500">{card.description}</p>
                </CardContent>
                <CardFooter>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-between" 
                    onClick={card.action}
                  >
                    <span>Explore</span>
                    <ChevronRight size={16} />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {actionCards.map((card, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center">
                    {card.icon}
                    <span className="ml-2">{card.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500">{card.description}</p>
                </CardContent>
                <CardFooter>
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    onClick={card.action}
                  >
                    Start
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Integration Links */}
          <Card>
            <CardHeader>
              <CardTitle>Integrations</CardTitle>
              <CardDescription>Connect RoyalFin with other modules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {integrationLinks.map((link, index) => (
                  <Card key={index} className="border shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-4 flex items-center">
                      <div className={`w-10 h-10 rounded-lg ${link.color} flex items-center justify-center text-white mr-4`}>
                        {link.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium">{link.title}</h3>
                        <p className="text-sm text-gray-500">{link.description}</p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={link.action}>
                        <ArrowRight size={16} />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Links */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Links</CardTitle>
              <CardDescription>Frequently accessed pages and reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {quickLinks.map((link, index) => (
                  <Button 
                    key={index} 
                    variant="outline" 
                    className="justify-start"
                    onClick={() => {
                      toast({
                        title: "Navigating",
                        description: `Opening ${link.title}...`
                      });
                      navigate(link.path);
                    }}
                  >
                    {link.icon}
                    <span className="ml-2">{link.title}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="royalty" className="py-4">
          <RoyaltyDashboard />
        </TabsContent>

        <TabsContent value="financial" className="py-4">
          <FinancialOperations />
        </TabsContent>

        <TabsContent value="sales" className="py-4">
          <SalesTracking />
        </TabsContent>

        <TabsContent value="reports" className="py-4">
          <Reports />
        </TabsContent>

        <TabsContent value="compliance" className="py-4">
          <Compliance />
        </TabsContent>
      </Tabs>
    </Layout>
  );
};

export default RoyalFin;
