
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Star, 
  Clock, 
  Users, 
  Search,
  Eye,
  Plus,
  TrendingUp,
  Building,
  UserCheck,
  Shield,
  Handshake
} from 'lucide-react';

// Contract template data with categories
const contractTemplateData = [
  {
    id: 'CONT-001',
    name: 'Employment Contract',
    category: 'employment',
    description: 'Comprehensive employment agreement with terms, conditions, and benefits',
    lastUpdated: 'May 18, 2025',
    usageCount: 45,
    starred: true,
    tags: ['employment', 'HR', 'benefits'],
    content: 'Employment contract content...'
  },
  {
    id: 'CONT-002',
    name: 'Non-Disclosure Agreement',
    category: 'confidentiality',
    description: 'Standard NDA for protecting confidential business information',
    lastUpdated: 'May 16, 2025',
    usageCount: 78,
    starred: true,
    tags: ['NDA', 'confidentiality', 'protection'],
    content: 'NDA content...'
  },
  {
    id: 'CONT-003',
    name: 'Service Agreement',
    category: 'service',
    description: 'Professional services contract template for consulting work',
    lastUpdated: 'May 14, 2025',
    usageCount: 32,
    starred: false,
    tags: ['services', 'consulting', 'professional'],
    content: 'Service agreement content...'
  },
  {
    id: 'CONT-004',
    name: 'Supply Agreement',
    category: 'supply',
    description: 'Contract template for supplier relationships and procurement',
    lastUpdated: 'May 12, 2025',
    usageCount: 28,
    starred: false,
    tags: ['supply', 'procurement', 'vendor'],
    content: 'Supply agreement content...'
  },
  {
    id: 'CONT-005',
    name: 'Partnership Agreement',
    category: 'partnership',
    description: 'Business partnership contract with profit sharing and responsibilities',
    lastUpdated: 'May 10, 2025',
    usageCount: 19,
    starred: true,
    tags: ['partnership', 'business', 'profit-sharing'],
    content: 'Partnership agreement content...'
  },
  {
    id: 'CONT-006',
    name: 'Software License Agreement',
    category: 'licensing',
    description: 'End-user license agreement for software products',
    lastUpdated: 'May 8, 2025',
    usageCount: 67,
    starred: false,
    tags: ['software', 'licensing', 'EULA'],
    content: 'Software license content...'
  }
];

const ContractTemplates = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();
  const navigate = useNavigate();

  const filteredTemplates = contractTemplateData.filter(template =>
    template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleUseTemplate = (templateId: string) => {
    navigate(`/contracts/editor?template=${templateId}`);
    toast({
      title: "Template Applied",
      description: "Template has been loaded in the contract editor",
    });
  };

  const handlePreviewTemplate = (template: any) => {
    // Open preview modal - implementation would be similar to licensing templates
    toast({
      title: "Preview",
      description: `Previewing ${template.name}`,
    });
  };

  const handleCreateNew = () => {
    navigate('/contracts/editor?type=contract');
  };

  // Get category statistics
  const categoryStats = contractTemplateData.reduce((acc, template) => {
    acc[template.category] = (acc[template.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'employment':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'confidentiality':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'service':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'supply':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'partnership':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'licensing':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'employment':
        return <UserCheck size={20} className="text-blue-600" />;
      case 'confidentiality':
        return <Shield size={20} className="text-red-600" />;
      case 'service':
        return <Building size={20} className="text-green-600" />;
      case 'supply':
        return <TrendingUp size={20} className="text-orange-600" />;
      case 'partnership':
        return <Handshake size={20} className="text-purple-600" />;
      case 'licensing':
        return <FileText size={20} className="text-indigo-600" />;
      default:
        return <FileText size={20} className="text-gray-600" />;
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Contract Templates</h1>
              <p className="text-gray-600 mt-2">
                Professional contract templates for various business needs
              </p>
            </div>
            <Button 
              className="bg-brand-purple hover:bg-brand-dark-purple gap-2"
              onClick={handleCreateNew}
            >
              <Plus size={16} />
              Create New Contract
            </Button>
          </div>

          {/* Statistics Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Templates</p>
                    <p className="text-2xl font-bold text-gray-900">{contractTemplateData.length}</p>
                  </div>
                  <FileText className="h-8 w-8 text-gray-600" />
                </div>
              </CardContent>
            </Card>

            {Object.entries(categoryStats).map(([category, count]) => (
              <Card key={category}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 capitalize">
                        {category === 'confidentiality' ? 'NDAs' : category}
                      </p>
                      <p className="text-2xl font-bold">{count}</p>
                    </div>
                    <div className="w-8 h-8 flex items-center justify-center">
                      {getCategoryIcon(category)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Search */}
          <div className="flex gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search contract templates by name, description, or tags..."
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
            <Card key={template.id} className="hover:shadow-lg transition-shadow duration-300 border border-gray-200">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-gray-100 p-3 rounded-lg">
                      {getCategoryIcon(template.category)}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg font-semibold text-gray-900 line-clamp-2">
                        {template.name}
                      </CardTitle>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge className={`text-xs px-2 py-1 ${getCategoryColor(template.category)}`}>
                          {template.category}
                        </Badge>
                        {template.starred && (
                          <Star size={16} className="text-yellow-500 fill-yellow-500" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600 line-clamp-3">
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

                <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t">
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
                    onClick={() => handleUseTemplate(template.id)}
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
            <FileText size={64} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
            <p className="text-gray-500">
              Try adjusting your search terms or browse all available templates.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ContractTemplates;
