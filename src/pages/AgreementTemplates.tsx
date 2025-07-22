
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText, Plus, Search, Filter, Eye, Check } from 'lucide-react';
import AgreementTemplates, { Template, TemplateCategory } from '@/components/agreements/AgreementTemplates';
import { useToast } from '@/hooks/use-toast';

const TemplatesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('all');
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const handleCreateTemplate = () => {
    navigate('/agreements/editor');
  };
  
  const handlePreviewTemplate = (template: Template) => {
    setSelectedTemplate(template);
    setPreviewOpen(true);
  };
  
  const handleUseTemplate = () => {
    if (!selectedTemplate) return;
    
    // Determine the editor path based on the template category
    const isContract = selectedTemplate.category === 'services' || 
                      selectedTemplate.category === 'partnership';
    
    const editorPath = isContract 
      ? `/contracts/editor?type=contract&template=${selectedTemplate.id}`
      : `/agreements/editor?template=${selectedTemplate.id}`;
      
    navigate(editorPath);
    setPreviewOpen(false);
    
    toast({
      title: "Template Applied",
      description: `${selectedTemplate.name} has been loaded in the editor`,
    });
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };
  
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Agreement Templates</h1>
          <p className="text-gray-500">Find the perfect starting point for your agreements</p>
        </div>
        <Button className="bg-brand-purple hover:bg-brand-dark-purple" onClick={handleCreateTemplate}>
          <Plus size={18} className="mr-2" />
          Create Template
        </Button>
      </div>
      
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex flex-1 relative">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input 
                placeholder="Search templates..." 
                className="flex-1 pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" className="whitespace-nowrap">
              <Filter size={18} className="mr-2" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <Tabs defaultValue="all" value={activeTab} onValueChange={handleTabChange} className="mb-6">
        <TabsList className="overflow-x-auto flex-nowrap">
          <TabsTrigger value="all">All Templates</TabsTrigger>
          <TabsTrigger value="licensing">Licensing</TabsTrigger>
          <TabsTrigger value="distribution">Distribution</TabsTrigger>
          <TabsTrigger value="partnership">Partnership</TabsTrigger>
          <TabsTrigger value="copyright">Copyright</TabsTrigger>
          <TabsTrigger value="co-branding">Co-Branding</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="pt-4">
          <AgreementTemplates 
            showUseButtons={false}
            showPreviewButtons={true}
            onSelectTemplate={handlePreviewTemplate}
            searchQuery={searchQuery}
            filterCategory="all"
          />
        </TabsContent>
        
        {['licensing', 'distribution', 'partnership', 'copyright', 'co-branding', 'services'].map((category) => (
          <TabsContent key={category} value={category} className="pt-4">
            <AgreementTemplates 
              showUseButtons={false}
              showPreviewButtons={true}
              onSelectTemplate={handlePreviewTemplate}
              searchQuery={searchQuery}
              filterCategory={category as TemplateCategory}
            />
          </TabsContent>
        ))}
      </Tabs>
      
      {/* Preview Dialog */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{selectedTemplate?.name}</DialogTitle>
            <DialogDescription>{selectedTemplate?.description}</DialogDescription>
          </DialogHeader>
          
          <div className="mt-4 space-y-4">
            <div className="flex flex-wrap gap-2">
              {selectedTemplate?.tags.map(tag => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Template Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[400px]">
                  <pre className="whitespace-pre-wrap text-sm font-mono">
                    {selectedTemplate?.content}
                  </pre>
                </ScrollArea>
              </CardContent>
            </Card>
            
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setPreviewOpen(false)}>
                Cancel
              </Button>
              <Button 
                className="bg-brand-purple hover:bg-brand-dark-purple"
                onClick={handleUseTemplate}
              >
                <Check size={16} className="mr-2" />
                Use This Template
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default TemplatesPage;
