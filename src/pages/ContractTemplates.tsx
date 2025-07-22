
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Star,
  Building,
  Handshake,
  Shield,
  Users,
  Briefcase,
  Globe,
  Truck,
  Home,
  Zap,
  Heart,
  Gavel,
  Clock
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ContractTemplates = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const contractTemplates = [
    {
      id: 'ct-001',
      title: 'Master Service Agreement',
      description: 'Comprehensive service agreement template with detailed terms and conditions for ongoing business relationships.',
      category: 'Service',
      complexity: 'Advanced',
      icon: <Handshake className="w-6 h-6" />,
      color: 'bg-blue-500',
      tags: ['MSA', 'Service', 'B2B'],
      lastUpdated: '2025-01-15',
      downloads: 1247
    },
    {
      id: 'ct-002',
      title: 'Non-Disclosure Agreement',
      description: 'Standard NDA template for protecting confidential information in business discussions.',
      category: 'Legal',
      complexity: 'Basic',
      icon: <Shield className="w-6 h-6" />,
      color: 'bg-green-500',
      tags: ['NDA', 'Confidentiality', 'Legal'],
      lastUpdated: '2025-01-14',
      downloads: 2156
    },
    {
      id: 'ct-003',
      title: 'Employment Contract',
      description: 'Complete employment agreement template with benefits, responsibilities, and termination clauses.',
      category: 'HR',
      complexity: 'Intermediate',
      icon: <Users className="w-6 h-6" />,
      color: 'bg-purple-500',
      tags: ['Employment', 'HR', 'Full-time'],
      lastUpdated: '2025-01-13',
      downloads: 892
    },
    {
      id: 'ct-004',
      title: 'Consulting Agreement',
      description: 'Professional consulting services contract with project scope and payment terms.',
      category: 'Service',
      complexity: 'Intermediate',
      icon: <Briefcase className="w-6 h-6" />,
      color: 'bg-orange-500',
      tags: ['Consulting', 'Professional', 'Project'],
      lastUpdated: '2025-01-12',
      downloads: 734
    },
    {
      id: 'ct-005',
      title: 'International Distribution Agreement',
      description: 'Cross-border distribution contract template with territory and exclusivity provisions.',
      category: 'Distribution',
      complexity: 'Advanced',
      icon: <Globe className="w-6 h-6" />,
      color: 'bg-teal-500',
      tags: ['Distribution', 'International', 'Territory'],
      lastUpdated: '2025-01-11',
      downloads: 456
    },
    {
      id: 'ct-006',
      title: 'Supply Chain Agreement',
      description: 'Comprehensive supplier contract with quality standards and delivery requirements.',
      category: 'Supply',
      complexity: 'Advanced',
      icon: <Truck className="w-6 h-6" />,
      color: 'bg-red-500',
      tags: ['Supply Chain', 'Vendor', 'Quality'],
      lastUpdated: '2025-01-10',
      downloads: 623
    },
    {
      id: 'ct-007',
      title: 'Real Estate Lease Agreement',
      description: 'Commercial and residential lease template with standard terms and conditions.',
      category: 'Real Estate',
      complexity: 'Intermediate',
      icon: <Home className="w-6 h-6" />,
      color: 'bg-indigo-500',
      tags: ['Lease', 'Real Estate', 'Property'],
      lastUpdated: '2025-01-09',
      downloads: 1089
    },
    {
      id: 'ct-008',
      title: 'Software License Agreement',
      description: 'Technology licensing contract with usage rights and restrictions.',
      category: 'Technology',
      complexity: 'Advanced',
      icon: <Zap className="w-6 h-6" />,
      color: 'bg-yellow-500',
      tags: ['Software', 'License', 'Technology'],
      lastUpdated: '2025-01-08',
      downloads: 945
    },
    {
      id: 'ct-009',
      title: 'Partnership Agreement',
      description: 'Business partnership contract defining roles, responsibilities, and profit sharing.',
      category: 'Partnership',
      complexity: 'Advanced',
      icon: <Heart className="w-6 h-6" />,
      color: 'bg-pink-500',
      tags: ['Partnership', 'Business', 'Equity'],
      lastUpdated: '2025-01-07',
      downloads: 567
    },
    {
      id: 'ct-010',
      title: 'Purchase Agreement',
      description: 'Standard purchase contract for goods and services with warranty provisions.',
      category: 'Purchase',
      complexity: 'Basic',
      icon: <Building className="w-6 h-6" />,
      color: 'bg-gray-500',
      tags: ['Purchase', 'Goods', 'Warranty'],
      lastUpdated: '2025-01-06',
      downloads: 1334
    },
    {
      id: 'ct-011',
      title: 'Arbitration Agreement',
      description: 'Dispute resolution contract template with arbitration procedures and guidelines.',
      category: 'Legal',
      complexity: 'Advanced',
      icon: <Gavel className="w-6 h-6" />,
      color: 'bg-amber-500',
      tags: ['Arbitration', 'Legal', 'Dispute'],
      lastUpdated: '2025-01-05',
      downloads: 289
    },
    {
      id: 'ct-012',
      title: 'Maintenance Service Contract',
      description: 'Ongoing maintenance and support services agreement with SLA terms.',
      category: 'Service',
      complexity: 'Intermediate',
      icon: <Clock className="w-6 h-6" />,
      color: 'bg-cyan-500',
      tags: ['Maintenance', 'Service', 'SLA'],
      lastUpdated: '2025-01-04',
      downloads: 412
    }
  ];

  const categories = ['all', 'Service', 'Legal', 'HR', 'Distribution', 'Supply', 'Real Estate', 'Technology', 'Partnership', 'Purchase'];

  const filteredTemplates = contractTemplates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleUseTemplate = (templateId: string, templateTitle: string) => {
    toast({
      title: "Template Selected",
      description: `${templateTitle} template is being prepared for use.`,
    });
  };

  const handlePreviewTemplate = (templateId: string, templateTitle: string) => {
    toast({
      title: "Opening Preview",
      description: `Preview for ${templateTitle} is loading.`,
    });
  };

  const handleDownloadTemplate = (templateId: string, templateTitle: string) => {
    toast({
      title: "Download Started",
      description: `${templateTitle} template is being downloaded.`,
    });
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'Basic': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Contract Templates</h1>
            <p className="text-gray-500">Professional contract templates for various business needs</p>
          </div>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple">
            <FileText className="mr-2 h-4 w-4" />
            Create Custom Template
          </Button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              placeholder="Search contract templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-purple"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Advanced Filters
            </Button>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <Card key={template.id} className="hover:shadow-lg transition-shadow duration-200">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className={`w-12 h-12 rounded-lg ${template.color} flex items-center justify-center text-white mb-3`}>
                    {template.icon}
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm text-gray-500">{template.downloads}</span>
                  </div>
                </div>
                <CardTitle className="text-lg">{template.title}</CardTitle>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-xs">{template.category}</Badge>
                  <Badge className={`text-xs ${getComplexityColor(template.complexity)}`}>
                    {template.complexity}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="pb-4">
                <p className="text-sm text-gray-600 mb-4">{template.description}</p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {template.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <p className="text-xs text-gray-500">Last updated: {template.lastUpdated}</p>
              </CardContent>
              
              <CardFooter className="flex justify-between pt-0">
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePreviewTemplate(template.id, template.title)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Preview
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownloadTemplate(template.id, template.title)}
                  >
                    <Download className="w-4 h-4 mr-1" />
                    Download
                  </Button>
                </div>
                <Button
                  size="sm"
                  className="bg-brand-purple hover:bg-brand-dark-purple"
                  onClick={() => handleUseTemplate(template.id, template.title)}
                >
                  Use Template
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
            <p className="text-gray-500">Try adjusting your search criteria or browse all templates.</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ContractTemplates;
