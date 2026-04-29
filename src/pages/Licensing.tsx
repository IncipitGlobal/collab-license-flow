import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import MenuTabs from '@/components/dashboard/MenuTabs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Plus, FileText, Download, MoreHorizontal, Archive, FileCog, FileSearch, Files, Library, FolderArchive, Wand, Briefcase, Mail, BrainCircuit, MessageSquare, BarChart, DollarSign, ArrowRight, CreditCard, BookOpen, Receipt, FileQuestion } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import LicensingOverview from '@/components/licensing/LicensingOverview';
import LicensingTemplates from '@/components/licensing/LicensingTemplates';
import LicensingRepository from '@/components/licensing/LicensingRepository';
import LicensingAIAssistant from '@/components/licensing/LicensingAIAssistant';
import { LicensingActionsMenu } from '@/components/licensing/LicensingActionsMenu';
import { PageHeader } from '@/components/shared/PageHeader';

const Licensing = () => {
  const tabs = ['Agreements', 'Contracts', 'Templates', 'Repository', 'AI Assistant'];
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const navigate = useNavigate();
  const {
    toast
  } = useToast();
  const agreements = [{
    id: 'AGR-001',
    title: 'Sports Brand Licensing',
    type: 'Merchandise',
    status: 'Active',
    created: 'June 10, 2025',
    expires: 'June 10, 2027'
  }, {
    id: 'AGR-002',
    title: 'Character Licensing for Toys',
    type: 'Product',
    status: 'In Review',
    created: 'June 5, 2025',
    expires: 'June 5, 2028'
  }, {
    id: 'AGR-003',
    title: 'Music Distribution Rights',
    type: 'Digital',
    status: 'Draft',
    created: 'June 1, 2025',
    expires: 'N/A'
  }];
  const contracts = [{
    id: 'CONT-001',
    title: 'Service Agreement',
    type: 'Service',
    status: 'Active',
    created: 'May 15, 2025',
    expires: 'May 15, 2026'
  }, {
    id: 'CONT-002',
    title: 'Supply Chain Contract',
    type: 'Supply',
    status: 'In Review',
    created: 'May 10, 2025',
    expires: 'May 10, 2027'
  }];
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-success/10 text-success hover:bg-success/15">{status}</Badge>;
      case 'In Review':
        return <Badge className="bg-warning/10 text-warning hover:bg-warning/15">{status}</Badge>;
      case 'Draft':
        return <Badge className="bg-muted/40 text-foreground hover:bg-muted">{status}</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  // Updated feature cards with fixed links
  const featureCards = [
    {
      title: "Agreement Repository",
      description: "Centralized storage for all your agreements with advanced search and filtering",
      icon: <Archive size={24} />,
      color: "bg-info",
      link: "/agreements/repository"
    }, 
    {
      title: "Agreement Editor",
      description: "Collaborative editing tools for contracts with version control",
      icon: <FileCog size={24} />,
      color: "bg-primary",
      link: "/agreements/editor"
    }, 
    {
      title: "Agreement Templates",
      description: "Pre-built templates for various types of agreements",
      icon: <Files size={24} />,
      color: "bg-success",
      link: "/agreements/templates"
    }, 
    {
      title: "Licensing Agreement Builder",
      description: "Interactive tool to create custom licensing agreements",
      icon: <Wand size={24} />,
      color: "bg-warning",
      link: "/licensing/builder"
    }, 
    {
      title: "Contract Repository",
      description: "Manage all your contracts in one centralized location",
      icon: <Briefcase size={24} />,
      color: "bg-success",
      link: "/contracts/repository"
    }
  ];

  // AI feature cards functionality remains the same
  const aiFeatureCards = [
    {
      title: "Email Assistant",
      description: "Generate professional emails for licensing proposals, updates, and negotiations",
      icon: <Mail size={24} />,
      color: "bg-info",
      action: () => handleAIFeature("email")
    }, 
    {
      title: "Smart Agreement Drafting",
      description: "Get AI-suggested clauses and auto-fill terms based on your IP data",
      icon: <BrainCircuit size={24} />,
      color: "bg-destructive",
      action: () => handleAIFeature("agreement")
    }, 
    {
      title: "Budget Insights",
      description: "Predict budget overages and get AI recommendations on cost optimization",
      icon: <BarChart size={24} />,
      color: "bg-success",
      action: () => handleAIFeature("budget")
    }, 
    {
      title: "Progress Assistant",
      description: "Get AI-powered recommendations on next steps based on project status",
      icon: <MessageSquare size={24} />,
      color: "bg-info",
      action: () => handleAIFeature("progress")
    }
  ];

  // Updated RoyalFin integration cards with correct links to our new pages
  const royalFinIntegrationCards = [
    {
      title: "Royalty Management",
      description: "Connect agreements to royalty management in RoyalFin",
      icon: <DollarSign size={24} />,
      color: "bg-info",
      link: "/royalfin"
    }, 
    {
      title: "Payment Processing",
      description: "Process payments for licensing agreements",
      icon: <CreditCard size={24} />,
      color: "bg-success",
      link: "/royalfin/payments"
    }, 
    {
      title: "Financial Analytics",
      description: "View financial performance of your licensing agreements",
      icon: <BarChart size={24} />,
      color: "bg-info",
      link: "/royalfin/analytics"
    }, 
    {
      title: "Invoice Generator",
      description: "Create professional invoices for your licensing agreements",
      icon: <Receipt size={24} />,
      color: "bg-primary",
      link: "/royalfin/invoice"
    }, 
    {
      title: "Proposal Generator",
      description: "Create compelling licensing proposals for new partners",
      icon: <FileQuestion size={24} />,
      color: "bg-destructive",
      link: "/royalfin/proposal"
    }
  ];

  const handleAIFeature = (featureType: string) => {
    switch (featureType) {
      case "email":
        toast({
          title: "Email Assistant Activated",
          description: "AI is generating personalized email templates based on your project data..."
        });
        break;
      case "agreement":
        toast({
          title: "Smart Agreement Drafting",
          description: "Analyzing your IP data to suggest optimized clauses for your agreements..."
        });
        break;
      case "budget":
        toast({
          title: "Budget Insights Processing",
          description: "AI is analyzing financial data to provide budget optimization recommendations..."
        });
        break;
      case "progress":
        toast({
          title: "Progress Assistant",
          description: "Generating personalized next steps based on your current project status..."
        });
        break;
    }
  };

  // New function to handle Recently Generated buttons
  const handleRecentlyGenerated = (action: string, title: string) => {
    toast({
      title: `${action} - ${title}`,
      description: `${action === 'View' ? 'Viewing' : 'Editing'} the generated content for ${title}`
    });
  };

  return <MainLayout>
      <div className="mb-6">
        <PageHeader
          title="Licensing"
          description="Manage licensing agreements, contracts, and related documents"
          actions={
            <>
              <Button variant="outline" onClick={() => navigate('/royalfin')}>
                <DollarSign size={18} className="mr-2" />
                RoyalFin
              </Button>
              <Link to="/agreements/editor">
                <Button variant="outline">
                  <Plus size={18} className="mr-2" />
                  New Agreement
                </Button>
              </Link>
              <Link to="/agreements/editor?type=contract">
                <Button className="bg-primary hover:bg-primary/90">
                  <Plus size={18} className="mr-2" />
                  New Contract
                </Button>
              </Link>
            </>
          }
        />
      </div>

      {/* RoyalFin Integration Section - Updated with correct links */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>RoyalFin Integration</CardTitle>
          <CardDescription>Connect your licensing agreements with royalty management</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {royalFinIntegrationCards.map((card, index) => <Card key={index} className="border shadow-sm hover:shadow-md transition-all">
                <CardHeader className="pb-2">
                  <div className={`w-10 h-10 rounded-lg ${card.color} flex items-center justify-center text-white mb-2`}>
                    {card.icon}
                  </div>
                  <CardTitle className="text-lg">{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground">{card.description}</p>
                </CardContent>
                <CardFooter>
                  <Link to={card.link} className="w-full">
                    <Button className="w-full bg-brand-purple hover:bg-brand-dark-purple">
                      Explore
                      <ArrowRight size={16} className="ml-2" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>)}
          </div>
        </CardContent>
      </Card>

      {/* Feature Cards - Keeping the same structure */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 mb-8">
        {featureCards.map(card => <Card key={card.title} className="h-full transition-all hover:shadow-md">
            <CardHeader className="pb-2">
              <div className={`w-12 h-12 rounded-lg ${card.color} flex items-center justify-center text-white mb-3`}>
                {card.icon}
              </div>
              <CardTitle className="text-lg">{card.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">{card.description}</p>
            </CardContent>
            <CardFooter>
              <Link to={card.link} className="w-full">
                <Button variant="ghost" className="w-full justify-between">
                  <span>Explore</span>
                  <ArrowRight size={16} />
                </Button>
              </Link>
            </CardFooter>
          </Card>)}
      </div>
      
      <MenuTabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
      
      {activeTab === 'Agreements' && <Card>
          <CardHeader className="pb-3">
            <div className="flex justify-between items-center">
              <CardTitle>Recent Agreements</CardTitle>
              <Button variant="outline" size="sm" onClick={() => navigate('/royalfin/royalty/structures')}>
                <BookOpen size={16} className="mr-2" />
                Manage Royalties
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Expires</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {agreements.map(agreement => <TableRow key={agreement.id}>
                    <TableCell>{agreement.id}</TableCell>
                    <TableCell className="font-medium">
                      <div className="flex items-center">
                        <FileText size={16} className="mr-2 text-foreground" />
                        {agreement.title}
                      </div>
                    </TableCell>
                    <TableCell>{agreement.type}</TableCell>
                    <TableCell>{getStatusBadge(agreement.status)}</TableCell>
                    <TableCell>{agreement.created}</TableCell>
                    <TableCell>{agreement.expires}</TableCell>
                    <TableCell>
                      <div className="flex gap-2 items-center">
                        <button 
                          className="p-1 text-foreground hover:text-foreground"
                          onClick={() => {
                            toast({
                              title: "Downloading",
                              description: `${agreement.title} is being downloaded...`
                            });
                          }}
                        >
                          <Download size={16} />
                        </button>
                        <LicensingActionsMenu item={agreement} type="agreement" />
                      </div>
                    </TableCell>
                  </TableRow>)}
              </TableBody>
            </Table>
          </CardContent>
        </Card>}
      
      {activeTab === 'Contracts' && <Card>
          <CardHeader className="pb-3">
            <CardTitle>Recent Contracts</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Expires</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {contracts.map(contract => <TableRow key={contract.id}>
                    <TableCell>{contract.id}</TableCell>
                    <TableCell className="font-medium">
                      <div className="flex items-center">
                        <Briefcase size={16} className="mr-2 text-foreground" />
                        {contract.title}
                      </div>
                    </TableCell>
                    <TableCell>{contract.type}</TableCell>
                    <TableCell>{getStatusBadge(contract.status)}</TableCell>
                    <TableCell>{contract.created}</TableCell>
                    <TableCell>{contract.expires}</TableCell>
                    <TableCell>
                      <div className="flex gap-2 items-center">
                        <button 
                          className="p-1 text-foreground hover:text-foreground"
                          onClick={() => {
                            toast({
                              title: "Downloading",
                              description: `${contract.title} is being downloaded...`
                            });
                          }}
                        >
                          <Download size={16} />
                        </button>
                        <LicensingActionsMenu item={contract} type="contract" />
                      </div>
                    </TableCell>
                  </TableRow>)}
              </TableBody>
            </Table>
          </CardContent>
        </Card>}

      {activeTab === 'Templates' && <LicensingTemplates />}
      {activeTab === 'Repository' && <LicensingRepository />}
      {activeTab === 'AI Assistant' && <LicensingAIAssistant />}
    </MainLayout>;
};

export default Licensing;
