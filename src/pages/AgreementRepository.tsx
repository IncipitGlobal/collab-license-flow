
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
import { FileSearch, Plus, FolderPlus, FileText, FileCog } from 'lucide-react';
import { AgreementList } from '@/components/agreements/AgreementList';
import { SearchFilters } from '@/components/agreements/SearchFilters';
import { FileTree, FileTreeItem } from '@/components/ui/file-tree';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/shared/PageHeader';

const AgreementRepository = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  // Sample file structure for agreement repository
  const folderStructure: FileTreeItem[] = [
    {
      id: 'licensing',
      name: 'Licensing',
      type: 'folder',
      children: [
        {
          id: 'merchandise',
          name: 'Merchandise Agreements',
          type: 'folder',
          children: [
            { id: 'agr-001', name: 'Sports Brand Licensing.docx', type: 'file', icon: <FileText size={16}/> },
            { id: 'agr-002', name: 'Character Licensing for Toys.docx', type: 'file', icon: <FileText size={16}/> }
          ]
        },
        {
          id: 'digital',
          name: 'Digital Rights',
          type: 'folder',
          children: [
            { id: 'agr-003', name: 'Music Distribution Rights.docx', type: 'file', icon: <FileText size={16}/> }
          ]
        }
      ]
    },
    {
      id: 'contracts',
      name: 'Contracts',
      type: 'folder',
      children: [
        { id: 'cont-001', name: 'Service Agreement.docx', type: 'file', icon: <FileText size={16}/> }
      ]
    },
    {
      id: 'templates',
      name: 'Templates',
      type: 'folder',
      children: [
        { id: 'tmpl-001', name: 'Standard Licensing Template.docx', type: 'file', icon: <FileText size={16}/> },
        { id: 'tmpl-002', name: 'NDA Template.docx', type: 'file', icon: <FileText size={16}/> }
      ]
    }
  ];

  const handleCreateAgreement = () => {
    navigate('/agreements/editor');
  };

  const handleSelectFile = (item: FileTreeItem) => {
    if (item.type === 'file') {
      navigate(`/agreements/editor?id=${item.id}`);
    }
  };

  return (
    <MainLayout>
      <div className="mb-6">
        <PageHeader
          title="Agreement Repository"
          description="Browse, search and organize all your agreements"
          actions={
            <>
              <Button variant="outline">
                <FolderPlus size={18} className="mr-2" />
                New Folder
              </Button>
              <Button className="bg-primary hover:bg-primary/90" onClick={handleCreateAgreement}>
                <Plus size={18} className="mr-2" />
                New Agreement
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
                initialExpanded={['licensing']}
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
                    placeholder="Search agreements..." 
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
              <TabsTrigger value="all">All Agreements</TabsTrigger>
              <TabsTrigger value="recent">Recently Updated</TabsTrigger>
              <TabsTrigger value="drafts">Drafts</TabsTrigger>
              <TabsTrigger value="archived">Archived</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <AgreementList searchQuery={searchQuery} />
            </TabsContent>
            <TabsContent value="recent">
              <AgreementList searchQuery={searchQuery} filter="recent" />
            </TabsContent>
            <TabsContent value="drafts">
              <AgreementList searchQuery={searchQuery} filter="draft" />
            </TabsContent>
            <TabsContent value="archived">
              <AgreementList searchQuery={searchQuery} filter="archived" />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </MainLayout>
  );
};

export default AgreementRepository;
