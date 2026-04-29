
import React, { useState } from 'react';
import MainLayout from '@/components/MainLayout';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileSearch, Plus, FolderPlus, FileText, Briefcase } from 'lucide-react';
import { SearchFilters } from '@/components/agreements/SearchFilters';
import { FileTree, FileTreeItem } from '@/components/ui/file-tree';
import { useNavigate } from 'react-router-dom';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PageHeader } from '@/components/shared/PageHeader';
import { EmptyState } from '@/components/shared/EmptyState';

const ContractRepository = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  
  // Sample contracts data
  const contracts = [
    {
      id: 'cont-001',
      title: 'Service Agreement',
      category: 'Service',
      client: 'ABC Corporation',
      status: 'Active',
      created: 'May 15, 2025',
      expires: 'May 15, 2026'
    },
    {
      id: 'cont-002',
      title: 'Supply Chain Contract',
      category: 'Supply',
      client: 'Global Logistics Inc.',
      status: 'In Review',
      created: 'May 10, 2025',
      expires: 'May 10, 2027'
    },
    {
      id: 'cont-003',
      title: 'Non-Disclosure Agreement',
      category: 'Legal',
      client: 'Tech Innovations LLC',
      status: 'Draft',
      created: 'May 5, 2025',
      expires: 'N/A'
    },
    {
      id: 'cont-004',
      title: 'Employment Contract',
      category: 'HR',
      client: 'Internal',
      status: 'Active',
      created: 'April 28, 2025',
      expires: 'April 28, 2026'
    }
  ];
  
  // Sample file structure for contract repository
  const folderStructure: FileTreeItem[] = [
    {
      id: 'service',
      name: 'Service Contracts',
      type: 'folder',
      children: [
        { id: 'cont-001', name: 'Service Agreement.docx', type: 'file', icon: <FileText size={16}/> }
      ]
    },
    {
      id: 'supply',
      name: 'Supply Contracts',
      type: 'folder',
      children: [
        { id: 'cont-002', name: 'Supply Chain Contract.docx', type: 'file', icon: <FileText size={16}/> }
      ]
    },
    {
      id: 'legal',
      name: 'Legal Documents',
      type: 'folder',
      children: [
        { id: 'cont-003', name: 'Non-Disclosure Agreement.docx', type: 'file', icon: <FileText size={16}/> }
      ]
    },
    {
      id: 'hr',
      name: 'HR Contracts',
      type: 'folder',
      children: [
        { id: 'cont-004', name: 'Employment Contract.docx', type: 'file', icon: <FileText size={16}/> }
      ]
    }
  ];
  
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
  
  const handleCreateContract = () => {
    navigate('/agreements/editor?type=contract');
  };
  
  const handleSelectFile = (item: FileTreeItem) => {
    if (item.type === 'file') {
      navigate(`/agreements/editor?id=${item.id}&type=contract`);
    }
  };
  
  const filteredContracts = searchQuery
    ? contracts.filter(contract => 
        contract.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contract.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contract.client.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : contracts;

  return (
    <MainLayout>
      <div className="mb-6">
        <PageHeader
          title="Contract Repository"
          description="Manage all your contracts in one place"
          actions={
            <>
              <Button variant="outline">
                <FolderPlus size={18} className="mr-2" />
                New Folder
              </Button>
              <Button className="bg-primary hover:bg-primary/90" onClick={handleCreateContract}>
                <Plus size={18} className="mr-2" />
                New Contract
              </Button>
            </>
          }
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar with filters and file tree */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Filters</CardTitle>
            </CardHeader>
            <CardContent>
              <SearchFilters />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">File Explorer</CardTitle>
            </CardHeader>
            <CardContent>
              <FileTree 
                items={folderStructure} 
                onSelect={handleSelectFile}
                initialExpanded={['service']}
              />
            </CardContent>
          </Card>
        </div>

        {/* Main content area */}
        <div className="lg:col-span-3">
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex flex-1 relative">
                  <FileSearch className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground" />
                  <Input 
                    placeholder="Search contracts..." 
                    className="flex-1 pl-8"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Button variant="outline" className="whitespace-nowrap">
                  <FileSearch size={18} className="mr-2" />
                  Advanced Search
                </Button>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="all">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All Contracts</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="drafts">Drafts</TabsTrigger>
              <TabsTrigger value="review">In Review</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <Card>
                <CardContent className="pt-6">
                  <ScrollArea className="h-[500px]">
                    <div className="rounded-md border">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b bg-muted/40">
                            <th className="p-3 text-left text-sm font-medium text-foreground">Title</th>
                            <th className="p-3 text-left text-sm font-medium text-foreground">Category</th>
                            <th className="p-3 text-left text-sm font-medium text-foreground">Client</th>
                            <th className="p-3 text-left text-sm font-medium text-foreground">Status</th>
                            <th className="p-3 text-left text-sm font-medium text-foreground">Created</th>
                            <th className="p-3 text-left text-sm font-medium text-foreground">Expires</th>
                            <th className="p-3 text-left text-sm font-medium text-foreground">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredContracts.map(contract => (
                            <tr key={contract.id} className="border-b hover:bg-muted/40">
                              <td className="p-3 text-sm font-medium">
                                <div className="flex items-center">
                                  <FileText size={16} className="mr-2 text-foreground" />
                                  {contract.title}
                                </div>
                              </td>
                              <td className="p-3 text-sm">{contract.category}</td>
                              <td className="p-3 text-sm">{contract.client}</td>
                              <td className="p-3 text-sm">{getStatusBadge(contract.status)}</td>
                              <td className="p-3 text-sm">{contract.created}</td>
                              <td className="p-3 text-sm">{contract.expires}</td>
                              <td className="p-3 text-sm">
                                <Button variant="ghost" size="sm" onClick={() => navigate(`/agreements/editor?id=${contract.id}&type=contract`)}>
                                  View
                                </Button>
                              </td>
                            </tr>
                          ))}
                          {filteredContracts.length === 0 && (
                            <tr>
                              <td colSpan={7} className="p-0">
                                <EmptyState
                                  variant="compact"
                                  icon={<FileText className="h-5 w-5" />}
                                  title="No contracts found"
                                  description="Try adjusting your search or filters."
                                />
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="active">
              <Card>
                <CardContent className="pt-6">
                  <div className="h-[500px] flex items-center justify-center">
                    <p className="text-foreground">Active contracts will be shown here.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="drafts">
              <Card>
                <CardContent className="pt-6">
                  <div className="h-[500px] flex items-center justify-center">
                    <p className="text-foreground">Draft contracts will be shown here.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="review">
              <Card>
                <CardContent className="pt-6">
                  <div className="h-[500px] flex items-center justify-center">
                    <p className="text-foreground">Contracts in review will be shown here.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </MainLayout>
  );
};

export default ContractRepository;
