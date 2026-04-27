
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { TemplatePreviewModal } from './TemplatePreviewModal';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Star, 
  Clock, 
  Users, 
  Search,
  Eye,
  Download,
  Copy
} from 'lucide-react';
import { templateData, getCategoryColor } from '@/components/agreements/AgreementTemplates';

const LicensingTemplates = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const filteredTemplates = templateData.filter(template =>
    template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handlePreviewTemplate = (template: any) => {
    setSelectedTemplate(template);
    setIsPreviewOpen(true);
  };

  const handleUseTemplate = (template: any) => {
    // Navigate to editor with template content encoded as base64 to avoid URI malformed errors
    const base64Content = btoa(unescape(encodeURIComponent(template.content)));
    navigate(`/agreements/editor?template=${template.id}&content=${base64Content}`);
    toast({
      title: "Template Applied",
      description: `${template.name} has been loaded in the editor`,
    });
  };

  const handleCopyTemplate = (template: any) => {
    navigator.clipboard.writeText(template.content);
    toast({
      title: "Template Copied",
      description: "Template content has been copied to clipboard",
    });
  };

  const handleDownloadTemplate = (template: any) => {
    const blob = new Blob([template.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${template.name.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Template Downloaded",
      description: `${template.name} has been downloaded successfully`,
    });
  };

  // Get category statistics
  const categoryStats = templateData.reduce((acc, template) => {
    acc[template.category] = (acc[template.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Agreement Templates</h1>
            <p className="text-foreground mt-2">
              Browse and customize professional agreement templates for your licensing needs
            </p>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Total Templates</p>
                  <p className="text-2xl font-bold text-foreground">{templateData.length}</p>
                </div>
                <FileText className="h-8 w-8 text-info" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Licensing</p>
                  <p className="text-2xl font-bold text-info">{categoryStats.licensing || 0}</p>
                </div>
                <div className="w-8 h-8 bg-info/10 rounded-full flex items-center justify-center">
                  <FileText className="h-4 w-4 text-info" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Copyrights</p>
                  <p className="text-2xl font-bold text-success">{categoryStats.copyrights || 0}</p>
                </div>
                <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                  <FileText className="h-4 w-4 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Co-branding</p>
                  <p className="text-2xl font-bold text-primary">{categoryStats['co-branding'] || 0}</p>
                </div>
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <FileText className="h-4 w-4 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Trademarks</p>
                  <p className="text-2xl font-bold text-warning">{categoryStats.trademarks || 0}</p>
                </div>
                <div className="w-8 h-8 bg-warning/10 rounded-full flex items-center justify-center">
                  <FileText className="h-4 w-4 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Service</p>
                  <p className="text-2xl font-bold text-destructive">{categoryStats.service || 0}</p>
                </div>
                <div className="w-8 h-8 bg-destructive/10 rounded-full flex items-center justify-center">
                  <FileText className="h-4 w-4 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <div className="flex gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search templates by name, description, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="hover:shadow-lg transition-shadow duration-300 border border-border">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-info/10 p-3 rounded-lg">
                    <FileText size={24} className="text-info" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg font-semibold text-foreground line-clamp-2">
                      {template.name}
                    </CardTitle>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className={`text-xs px-2 py-1 ${getCategoryColor(template.category)}`}>
                        {template.category}
                      </Badge>
                      {template.starred && (
                        <Star size={16} className="text-warning fill-warning" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-foreground line-clamp-3">
                {template.description}
              </p>

              <div className="flex flex-wrap gap-1">
                {template.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
                {template.tags.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{template.tags.length - 3}
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between text-xs text-foreground pt-2 border-t">
                <div className="flex items-center gap-1">
                  <Clock size={12} />
                  {template.lastUpdated}
                </div>
                <div className="flex items-center gap-1">
                  <Users size={12} />
                  Used {template.usageCount} times
                </div>
              </div>

              <div className="flex gap-2 pt-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handlePreviewTemplate(template)}
                >
                  <Eye size={16} className="mr-2" />
                  Preview
                </Button>
                <Button
                  size="sm"
                  className="flex-1 bg-brand-purple hover:bg-brand-dark-purple"
                  onClick={() => handleUseTemplate(template)}
                >
                  <FileText size={16} className="mr-2" />
                  Use Template
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <FileText size={64} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No templates found</h3>
          <p className="text-foreground">
            Try adjusting your search terms or browse all available templates.
          </p>
        </div>
      )}

      <TemplatePreviewModal
        template={selectedTemplate}
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onUseTemplate={handleUseTemplate}
        onCopyTemplate={handleCopyTemplate}
        onDownloadTemplate={handleDownloadTemplate}
      />
    </div>
  );
};

export default LicensingTemplates;
