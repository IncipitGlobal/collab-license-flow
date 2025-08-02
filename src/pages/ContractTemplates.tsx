
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Search, 
  Eye, 
  Copy, 
  Download,
  Star,
  Clock,
  Users,
  Play,
  BarChart3
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Template {
  id: string;
  name: string;
  category: string;
  description: string;
  lastUpdated: string;
  usageCount: number;
  starred: boolean;
  tags: string[];
  content: string;
}

const contractTemplates: Template[] = [
  {
    id: 'CONT-001',
    name: 'Service Agreement Template',
    category: 'Service Contracts',
    description: 'Professional service agreement for consulting and professional services',
    lastUpdated: 'May 20, 2025',
    usageCount: 45,
    starred: true,
    tags: ['service', 'consulting', 'professional'],
    content: 'SERVICE AGREEMENT\n\nThis Service Agreement is entered into...'
  },
  {
    id: 'CONT-002',
    name: 'Employment Contract',
    category: 'Employment',
    description: 'Standard employment contract with comprehensive terms',
    lastUpdated: 'May 18, 2025',
    usageCount: 32,
    starred: false,
    tags: ['employment', 'HR', 'salary'],
    content: 'EMPLOYMENT AGREEMENT\n\nThis Employment Agreement is made...'
  },
  {
    id: 'CONT-003',
    name: 'Non-Disclosure Agreement',
    category: 'Confidentiality',
    description: 'Mutual NDA for protecting confidential information',
    lastUpdated: 'May 16, 2025',
    usageCount: 67,
    starred: true,
    tags: ['NDA', 'confidentiality', 'mutual'],
    content: 'NON-DISCLOSURE AGREEMENT\n\nThis Non-Disclosure Agreement...'
  },
  {
    id: 'CONT-004',
    name: 'Supply Agreement',
    category: 'Supply Chain',
    description: 'Agreement for supply of goods and materials',
    lastUpdated: 'May 14, 2025',
    usageCount: 23,
    starred: false,
    tags: ['supply', 'goods', 'materials'],
    content: 'SUPPLY AGREEMENT\n\nThis Supply Agreement is entered into...'
  },
  {
    id: 'CONT-005',
    name: 'Partnership Agreement',
    category: 'Business Partnership',
    description: 'Business partnership agreement for joint ventures',
    lastUpdated: 'May 12, 2025',
    usageCount: 18,
    starred: false,
    tags: ['partnership', 'joint venture', 'business'],
    content: 'PARTNERSHIP AGREEMENT\n\nThis Partnership Agreement...'
  },
  {
    id: 'CONT-006',
    name: 'Lease Agreement',
    category: 'Real Estate',
    description: 'Commercial and residential lease agreement template',
    lastUpdated: 'May 10, 2025',
    usageCount: 41,
    starred: true,
    tags: ['lease', 'rental', 'property'],
    content: 'LEASE AGREEMENT\n\nThis Lease Agreement is made...'
  }
];

const ContractTemplates = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { toast } = useToast();
  const navigate = useNavigate();

  const categories = ['All', ...new Set(contractTemplates.map(t => t.category))];
  
  const filteredTemplates = contractTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Get template counts by category
  const getTemplateCounts = () => {
    const counts: { [key: string]: number } = {};
    contractTemplates.forEach(template => {
      counts[template.category] = (counts[template.category] || 0) + 1;
    });
    return counts;
  };

  const templateCounts = getTemplateCounts();
  const totalTemplates = contractTemplates.length;

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'service contracts':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'employment':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'confidentiality':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'supply chain':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'business partnership':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'real estate':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleUseTemplate = (template: Template) => {
    navigate('/contracts/editor', {
      state: {
        templateContent: template.content,
        templateName: template.name,
        templateId: template.id
      }
    });
    
    toast({
      title: "Template Applied",
      description: `${template.name} has been loaded in the editor`,
    });
  };

  const handleCopy = (template: Template) => {
    navigator.clipboard.writeText(template.content);
    toast({
      title: "Template Copied",
      description: "Template content has been copied to your clipboard",
    });
  };

  const handleDownload = (template: Template) => {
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
      description: `${template.name} has been downloaded`,
    });
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header with Statistics */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Contract Templates</h1>
            <p className="text-muted-foreground">
              {totalTemplates} professionally crafted contract templates available
            </p>
          </div>
          <Card className="p-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="text-brand-purple" size={20} />
              <div>
                <p className="text-sm font-medium">Total Templates</p>
                <p className="text-2xl font-bold text-brand-purple">{totalTemplates}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Template Counts by Category */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Object.entries(templateCounts).map(([category, count]) => (
            <Card key={category} className="p-3">
              <div className="text-center">
                <p className="text-sm font-medium text-muted-foreground">{category}</p>
                <p className="text-xl font-bold text-brand-purple">{count}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Search Bar */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
            <Input
              placeholder="Search contract templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? "bg-brand-purple hover:bg-brand-dark-purple" : ""}
            >
              {category}
              {category !== 'All' && (
                <Badge variant="secondary" className="ml-2 h-5">
                  {templateCounts[category]}
                </Badge>
              )}
            </Button>
          ))}
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <Card key={template.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">{template.name}</CardTitle>
                    <CardDescription className="text-sm">
                      {template.description}
                    </CardDescription>
                  </div>
                  {template.starred && (
                    <Star className="text-yellow-500 fill-current" size={16} />
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Category and Tags */}
                <div className="flex flex-wrap gap-2">
                  <Badge 
                    variant="secondary" 
                    className={`text-xs font-medium border ${getCategoryColor(template.category)}`}
                  >
                    {template.category}
                  </Badge>
                  {template.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users size={14} />
                    <span>{template.usageCount}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{template.lastUpdated}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 bg-brand-purple hover:bg-brand-dark-purple"
                    onClick={() => handleUseTemplate(template)}
                  >
                    <Play size={14} className="mr-1" />
                    Use Template
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCopy(template)}
                  >
                    <Copy size={14} />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDownload(template)}
                  >
                    <Download size={14} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No templates found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ContractTemplates;
