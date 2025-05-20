
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import MenuTabs from '@/components/dashboard/MenuTabs';
import { Button } from '@/components/ui/button';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardFooter,
  CardDescription
} from '@/components/ui/card';
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableHead, 
  TableCell 
} from '@/components/ui/table';
import { 
  Plus, 
  FileText, 
  Download, 
  MoreHorizontal, 
  Archive, 
  FileCog, 
  FileSearch,
  Files,
  Library,
  FolderArchive,
  Wand,
  Briefcase,
  Mail,
  BrainCircuit,
  MessageSquare,
  BarChart,
  DollarSign,
  ArrowRight,
  CreditCard,
  BookOpen
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

const Licensing = () => {
  const tabs = ['Agreements', 'Contracts', 'Templates', 'Repository', 'AI Assistant'];
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const agreements = [
    {
      id: 'AGR-001',
      title: 'Sports Brand Licensing',
      type: 'Merchandise',
      status: 'Active',
      created: 'June 10, 2025',
      expires: 'June 10, 2027'
    },
    {
      id: 'AGR-002',
      title: 'Character Licensing for Toys',
      type: 'Product',
      status: 'In Review',
      created: 'June 5, 2025',
      expires: 'June 5, 2028'
    },
    {
      id: 'AGR-003',
      title: 'Music Distribution Rights',
      type: 'Digital',
      status: 'Draft',
      created: 'June 1, 2025',
      expires: 'N/A'
    }
  ];
  
  const contracts = [
    {
      id: 'CONT-001',
      title: 'Service Agreement',
      type: 'Service',
      status: 'Active',
      created: 'May 15, 2025',
      expires: 'May 15, 2026'
    },
    {
      id: 'CONT-002',
      title: 'Supply Chain Contract',
      type: 'Supply',
      status: 'In Review',
      created: 'May 10, 2025',
      expires: 'May 10, 2027'
    }
  ];
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">{status}</Badge>;
      case 'In Review':
        return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">{status}</Badge>;
      case 'Draft':
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-200">{status}</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };
  
  const featureCards = [
    {
      title: "Agreement Repository",
      description: "Centralized storage for all your agreements with advanced search and filtering",
      icon: <Archive size={24} />,
      color: "bg-blue-500",
      link: "/agreements"
    },
    {
      title: "Agreement Editor",
      description: "Collaborative editing tools for contracts with version control",
      icon: <FileCog size={24} />,
      color: "bg-purple-500",
      link: "/agreements/editor"
    },
    {
      title: "Agreement Templates",
      description: "Pre-built templates for various types of agreements",
      icon: <Files size={24} />,
      color: "bg-green-500",
      link: "/templates"
    },
    {
      title: "Licensing Agreement Builder",
      description: "Interactive tool to create custom licensing agreements",
      icon: <Wand size={24} />,
      color: "bg-amber-500",
      link: "/builder"
    },
    {
      title: "Contract Repository",
      description: "Manage all your contracts in one centralized location",
      icon: <Briefcase size={24} />,
      color: "bg-teal-500",
      link: "/contracts"
    }
  ];

  const aiFeatureCards = [
    {
      title: "Email Assistant",
      description: "Generate professional emails for licensing proposals, updates, and negotiations",
      icon: <Mail size={24} />,
      color: "bg-indigo-500",
      action: () => handleAIFeature("email")
    },
    {
      title: "Smart Agreement Drafting",
      description: "Get AI-suggested clauses and auto-fill terms based on your IP data",
      icon: <BrainCircuit size={24} />,
      color: "bg-rose-500",
      action: () => handleAIFeature("agreement")
    },
    {
      title: "Budget Insights",
      description: "Predict budget overages and get AI recommendations on cost optimization",
      icon: <BarChart size={24} />,
      color: "bg-emerald-500",
      action: () => handleAIFeature("budget")
    },
    {
      title: "Progress Assistant",
      description: "Get AI-powered recommendations on next steps based on project status",
      icon: <MessageSquare size={24} />,
      color: "bg-sky-500",
      action: () => handleAIFeature("progress")
    }
  ];

  // New RoyalFin integration cards
  const royalFinIntegrationCards = [
    {
      title: "Royalty Management",
      description: "Connect agreements to royalty management in RoyalFin",
      icon: <DollarSign size={24} />,
      color: "bg-indigo-500",
      action: () => navigate('/royalfin/royalty')
    },
    {
      title: "Payment Processing",
      description: "Process payments for licensing agreements",
      icon: <CreditCard size={24} />,
      color: "bg-green-500",
      action: () => navigate('/royalfin/payments')
    },
    {
      title: "Financial Analytics",
      description: "View financial performance of your licensing agreements",
      icon: <BarChart size={24} />,
      color: "bg-blue-500",
      action: () => navigate('/royalfin/analytics')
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
  
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Licensing</h1>
          <p className="text-gray-500">Manage licensing agreements, contracts, and related documents</p>
        </div>
        <div className="flex gap-2">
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
            <Button className="bg-brand-purple hover:bg-brand-dark-purple">
              <Plus size={18} className="mr-2" />
              New Contract
            </Button>
          </Link>
        </div>
      </div>

      {/* RoyalFin Integration Section */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>RoyalFin Integration</CardTitle>
          <CardDescription>Connect your licensing agreements with royalty management</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {royalFinIntegrationCards.map((card, index) => (
              <Card key={index} className="border shadow-sm hover:shadow-md transition-all">
                <CardHeader className="pb-2">
                  <div className={`w-10 h-10 rounded-lg ${card.color} flex items-center justify-center text-white mb-2`}>
                    {card.icon}
                  </div>
                  <CardTitle className="text-lg">{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500">{card.description}</p>
                </CardContent>
                <CardFooter>
                  <Button 
                    className="w-full bg-brand-purple hover:bg-brand-dark-purple"
                    onClick={card.action}
                  >
                    Explore
                    <ArrowRight size={16} className="ml-2" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 mb-8">
        {featureCards.map((card) => (
          <Link to={card.link} key={card.title} className="block h-full">
            <Card className="h-full transition-all hover:shadow-md">
              <CardHeader className="pb-2">
                <div className={`w-12 h-12 rounded-lg ${card.color} flex items-center justify-center text-white mb-3`}>
                  {card.icon}
                </div>
                <CardTitle>{card.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-500">{card.description}</p>
              </CardContent>
              <CardFooter>
                <Button variant="ghost" className="w-full justify-start px-0">
                  <span className="mr-auto">Explore</span>
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path>
                  </svg>
                </Button>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
      
      <MenuTabs 
        tabs={tabs} 
        activeTab={activeTab}
        onChange={setActiveTab}
      />
      
      {activeTab === 'Agreements' && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex justify-between items-center">
              <CardTitle>Recent Agreements</CardTitle>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => navigate('/royalfin/royalty')}
              >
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
                {agreements.map((agreement) => (
                  <TableRow key={agreement.id}>
                    <TableCell>{agreement.id}</TableCell>
                    <TableCell className="font-medium">
                      <div className="flex items-center">
                        <FileText size={16} className="mr-2 text-gray-500" />
                        {agreement.title}
                      </div>
                    </TableCell>
                    <TableCell>{agreement.type}</TableCell>
                    <TableCell>{getStatusBadge(agreement.status)}</TableCell>
                    <TableCell>{agreement.created}</TableCell>
                    <TableCell>{agreement.expires}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <button className="p-1 text-gray-500 hover:text-gray-700">
                          <Download size={16} />
                        </button>
                        <button className="p-1 text-gray-500 hover:text-gray-700">
                          <MoreHorizontal size={16} />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
      
      {activeTab === 'Contracts' && (
        <Card>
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
                {contracts.map((contract) => (
                  <TableRow key={contract.id}>
                    <TableCell>{contract.id}</TableCell>
                    <TableCell className="font-medium">
                      <div className="flex items-center">
                        <Briefcase size={16} className="mr-2 text-gray-500" />
                        {contract.title}
                      </div>
                    </TableCell>
                    <TableCell>{contract.type}</TableCell>
                    <TableCell>{getStatusBadge(contract.status)}</TableCell>
                    <TableCell>{contract.created}</TableCell>
                    <TableCell>{contract.expires}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <button className="p-1 text-gray-500 hover:text-gray-700">
                          <Download size={16} />
                        </button>
                        <button className="p-1 text-gray-500 hover:text-gray-700">
                          <MoreHorizontal size={16} />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {activeTab === 'Templates' && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="py-8 text-center text-gray-500">Templates content will be displayed here.</p>
          </CardContent>
        </Card>
      )}

      {activeTab === 'Repository' && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Repository</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="py-8 text-center text-gray-500">Repository content will be displayed here.</p>
          </CardContent>
        </Card>
      )}

      {activeTab === 'AI Assistant' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>AI-Powered Assistance</CardTitle>
              <p className="text-gray-500">Intelligent features to enhance your licensing workflow</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {aiFeatureCards.map((feature, index) => (
                  <Card key={index} className="border-none shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center text-white mb-4`}>
                        {feature.icon}
                      </div>
                      <h3 className="text-lg font-medium mb-2">{feature.title}</h3>
                      <p className="text-gray-500 text-sm mb-4">{feature.description}</p>
                      <Button 
                        onClick={feature.action}
                        className="w-full bg-brand-purple hover:bg-brand-dark-purple"
                      >
                        Use Feature
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Recently Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <Mail size={16} className="text-brand-purple" />
                    <p className="font-medium">Follow-up Email: Sports Brand Licensing</p>
                  </div>
                  <p className="text-sm text-gray-500 mb-3">Generated on May 18, 2025</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">View</Button>
                    <Button size="sm" variant="outline">Edit</Button>
                  </div>
                </div>
                
                <div className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <BrainCircuit size={16} className="text-brand-purple" />
                    <p className="font-medium">Clause Suggestions: Distribution Agreement</p>
                  </div>
                  <p className="text-sm text-gray-500 mb-3">Generated on May 16, 2025</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">View</Button>
                    <Button size="sm" variant="outline">Edit</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </Layout>
  );
};

export default Licensing;
