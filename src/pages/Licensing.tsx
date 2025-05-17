
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import MenuTabs from '@/components/dashboard/MenuTabs';
import { Button } from '@/components/ui/button';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle
} from '@/components/ui/card';
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableHead, 
  TableCell 
} from '@/components/ui/table';
import { Plus, FileText, Download, MoreHorizontal } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const Licensing = () => {
  const tabs = ['Agreements', 'Templates', 'Signature Requests'];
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
  
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Licensing</h1>
        <Button className="bg-brand-purple hover:bg-brand-dark-purple">
          <Plus size={18} className="mr-2" />
          Create Agreement
        </Button>
      </div>
      
      <MenuTabs 
        tabs={tabs} 
        activeTab={activeTab}
        onChange={setActiveTab}
      />
      
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Agreements</CardTitle>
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
