
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Star,
  Shield,
  Globe,
  Zap,
  Users,
  Building,
  Handshake,
  Crown,
  Palette,
  Music,
  Gamepad2,
  Camera,
  Shirt
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const AgreementTemplates = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const agreementTemplates = [
    {
      id: 'at-001',
      title: 'Standard Licensing Agreement',
      description: 'Comprehensive licensing template for intellectual property with royalty structures and usage terms.',
      category: 'Licensing',
      complexity: 'Intermediate',
      icon: <Shield className="w-6 h-6" />,
      color: 'bg-blue-500',
      tags: ['IP', 'Royalty', 'Standard'],
      lastUpdated: '2025-01-15',
      downloads: 1547,
      featured: true
    },
    {
      id: 'at-002',
      title: 'International Distribution Agreement',
      description: 'Cross-border distribution rights with territory exclusivity and performance metrics.',
      category: 'Distribution',
      complexity: 'Advanced',
      icon: <Globe className="w-6 h-6" />,
      color: 'bg-green-500',
      tags: ['International', 'Territory', 'Distribution'],
      lastUpdated: '2025-01-14',
      downloads: 987,
      featured: false
    },
    {
      id: 'at-003',
      title: 'Technology Transfer Agreement',
      description: 'Technical know-how and patent licensing with development milestones.',
      category: 'Technology',
      complexity: 'Advanced',
      icon: <Zap className="w-6 h-6" />,
      color: 'bg-purple-500',
      tags: ['Technology', 'Patents', 'Transfer'],
      lastUpdated: '2025-01-13',
      downloads: 756,
      featured: true
    },
    {
      id: 'at-004',
      title: 'Joint Venture Agreement',
      description: 'Partnership structure for collaborative business ventures with shared resources.',
      category: 'Partnership',
      complexity: 'Advanced',
      icon: <Users className="w-6 h-6" />,
      color: 'bg-orange-500',
      tags: ['Joint Venture', 'Partnership', 'Collaboration'],
      lastUpdated: '2025-01-12',
      downloads: 623,
      featured: false
    },
    {
      id: 'at-005',
      title: 'Franchise Agreement',
      description: 'Complete franchise licensing with brand standards and operational guidelines.',
      category: 'Franchise',
      complexity: 'Advanced',
      icon: <Building className="w-6 h-6" />,
      color: 'bg-red-500',
      tags: ['Franchise', 'Brand', 'Operations'],
      lastUpdated: '2025-01-11',
      downloads: 892,
      featured: false
    },
    {
      id: 'at-006',
      title: 'Co-Branding Agreement',
      description: 'Brand collaboration template with marketing rights and revenue sharing.',
      category: 'Branding',
      complexity: 'Intermediate',
      icon: <Handshake className="w-6 h-6" />,
      color: 'bg-teal-500',
      tags: ['Co-branding', 'Marketing', 'Revenue'],
      lastUpdated: '2025-01-10',
      downloads: 534,
      featured: true
    },
    // New templates
    {
      id: 'at-007',
      title: 'Premium Brand Licensing',
      description: 'Luxury brand licensing agreement with strict quality controls and premium positioning.',
      category: 'Licensing',
      complexity: 'Advanced',
      icon: <Crown className="w-6 h-6" />,
      color: 'bg-yellow-500',
      tags: ['Premium', 'Luxury', 'Quality'],
      lastUpdated: '2025-01-09',
      downloads: 412,
      featured: true
    },
    {
      id: 'at-008',
      title: 'Creative Content Licensing',
      description: 'Artist and creator licensing template for digital content and media distribution.',
      category: 'Creative',
      complexity: 'Intermediate',
      icon: <Palette className="w-6 h-6" />,
      color: 'bg-pink-500',
      tags: ['Creative', 'Digital', 'Media'],
      lastUpdated: '2025-01-08',
      downloads: 789,
      featured: false
    },
    {
      id: 'at-009',
      title: 'Music Licensing Agreement',
      description: 'Comprehensive music rights licensing for commercial use and synchronization.',
      category: 'Entertainment',
      complexity: 'Advanced',
      icon: <Music className="w-6 h-6" />,
      color: 'bg-indigo-500',
      tags: ['Music', 'Rights', 'Commercial'],
      lastUpdated: '2025-01-07',
      downloads: 1156,
      featured: true
    },
    {
      id: 'at-010',
      title: 'Gaming License Agreement',
      description: 'Video game licensing template with platform distribution and revenue models.',
      category: 'Gaming',
      complexity: 'Advanced',
      icon: <Gamepad2 className="w-6 h-6" />,
      color: 'bg-cyan-500',
      tags: ['Gaming', 'Platform', 'Digital'],
      lastUpdated: '2025-01-06',
      downloads: 678,
      featured: false
    },
    {
      id: 'at-011',
      title: 'Photography Rights Agreement',
      description: 'Professional photography licensing with usage rights and attribution requirements.',
      category: 'Media',
      complexity: 'Intermediate',
      icon: <Camera className="w-6 h-6" />,
      color: 'bg-emerald-500',
      tags: ['Photography', 'Rights', 'Attribution'],
      lastUpdated: '2025-01-05',
      downloads: 445,
      featured: false
    },
    {
      id: 'at-012',
      title: 'Fashion Licensing Agreement',
      description: 'Apparel and fashion brand licensing with design rights and manufacturing terms.',
      category: 'Fashion',
      complexity: 'Intermediate',
      icon: <Shirt className="w-6 h-6" />,
      color: 'bg-rose-500',
      tags: ['Fashion', 'Apparel', 'Design'],
      lastUpdated: '2025-01-04',
      downloads: 823,
      featured: true
    }
  ];

  const categories = ['all', 'Licensing', 'Distribution', 'Technology', 'Partnership', 'Franchise', 'Branding', 'Creative', 'Entertainment', 'Gaming', 'Media', 'Fashion'];

  const filteredTemplates = agreementTemplates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredTemplates = agreementTemplates.filter(template => template.featured);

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
            <h1 className="text-2xl font-bold">Agreement Templates</h1>
            <p className="text-gray-500">Professional licensing and partnership agreement templates</p>
          </div>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple">
            <FileText className="mr-2 h-4 w-4" />
            Create Custom Template
          </Button>
        </div>

        {/* Featured Templates */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Featured Templates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredTemplates.slice(0, 3).map((template) => (
              <Card key={template.id} className="border-2 border-brand-purple/20 hover:shadow-lg transition-shadow duration-200">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 rounded-lg ${template.color} flex items-center justify-center text-white mb-3`}>
                      {template.icon}
                    </div>
                    <Badge className="bg-brand-purple text-white">Featured</Badge>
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
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Updated: {template.lastUpdated}</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-400" />
                      <span>{template.downloads}</span>
                    </div>
                  </div>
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
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              placeholder="Search agreement templates..."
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

        {/* All Templates Grid */}
        <div>
          <h2 className="text-xl font-semibold mb-4">All Templates</h2>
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

export default AgreementTemplates;
