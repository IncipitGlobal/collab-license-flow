
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import MenuTabs from '@/components/dashboard/MenuTabs';
import { Button } from '@/components/ui/button';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardFooter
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
  Wand
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const Licensing = () => {
  const tabs = ['Agreements', 'Templates', 'Repository'];
  const [activeTab, setActiveTab] = useState(tabs[0]);
  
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
    }
  ];
  
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Licensing</h1>
        <Link to="/agreements/editor">
          <Button className="bg-brand-purple hover:bg-brand-dark-purple">
            <Plus size={18} className="mr-2" />
            Create Agreement
          </Button>
        </Link>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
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
      
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Recent Agreements</CardTitle>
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
    </Layout>
  );
};

export default Licensing;
