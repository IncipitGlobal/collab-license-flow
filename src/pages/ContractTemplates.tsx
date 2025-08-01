
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Search, 
  Filter, 
  Star,
  Clock,
  Users,
  ArrowLeft,
  Plus,
  Download,
  Eye,
  Copy,
  Building,
  Music,
  Palette,
  Gamepad2,
  Film,
  Shirt,
  Globe,
  Shield,
  Handshake,
  Briefcase,
  BookOpen,
  Zap
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

interface Template {
  id: string;
  name: string;
  description: string;
  category: 'licensing' | 'distribution' | 'partnership' | 'employment' | 'service';
  industry: string;
  complexity: 'simple' | 'intermediate' | 'advanced';
  estimatedTime: string;
  lastUpdated: string;
  usageCount: number;
  rating: number;
  icon: React.ReactNode;
  tags: string[];
  content?: string;
}

const contractTemplates: Template[] = [
  {
    id: 'music-licensing',
    name: 'Music Licensing Agreement',
    description: 'Comprehensive template for music licensing deals including royalty structures',
    category: 'licensing',
    industry: 'Music & Entertainment',
    complexity: 'advanced',
    estimatedTime: '45 min',
    lastUpdated: '2 days ago',
    usageCount: 342,
    rating: 4.9,
    icon: <Music className="h-5 w-5" />,
    tags: ['Music', 'Royalties', 'Performance Rights']
  },
  {
    id: 'brand-licensing',
    name: 'Brand Licensing Contract',
    description: 'Template for licensing brand assets and trademarks to third parties',
    category: 'licensing',
    industry: 'Retail & Consumer',
    complexity: 'intermediate',
    estimatedTime: '30 min',
    lastUpdated: '1 week ago',
    usageCount: 156,
    rating: 4.7,
    icon: <Palette className="h-5 w-5" />,
    tags: ['Branding', 'Trademarks', 'Retail']
  },
  {
    id: 'software-licensing',
    name: 'Software Licensing Agreement',
    description: 'End-user license agreement template for software products',
    category: 'licensing',
    industry: 'Technology',
    complexity: 'intermediate',
    estimatedTime: '25 min',
    lastUpdated: '3 days ago',
    usageCount: 289,
    rating: 4.8,
    icon: <Zap className="h-5 w-5" />,
    tags: ['Software', 'SaaS', 'Technology']
  },
  {
    id: 'game-licensing',
    name: 'Gaming IP License',
    description: 'Specialized contract for gaming intellectual property licensing',
    category: 'licensing',
    industry: 'Gaming & Interactive',
    complexity: 'advanced',
    estimatedTime: '40 min',
    lastUpdated: '5 days ago',
    usageCount: 98,
    rating: 4.6,
    icon: <Gamepad2 className="h-5 w-5" />,
    tags: ['Gaming', 'Interactive Media', 'Digital Rights']
  },
  {
    id: 'film-distribution',
    name: 'Film Distribution Agreement',
    description: 'Template for film and video content distribution contracts',
    category: 'distribution',
    industry: 'Film & Media',
    complexity: 'advanced',
    estimatedTime: '50 min',
    lastUpdated: '1 week ago',
    usageCount: 67,
    rating: 4.5,
    icon: <Film className="h-5 w-5" />,
    tags: ['Film', 'Distribution', 'Media Rights']
  },
  {
    id: 'fashion-licensing',
    name: 'Fashion Design License',
    description: 'Contract template for fashion and apparel design licensing',
    category: 'licensing',
    industry: 'Fashion & Apparel',
    complexity: 'intermediate',
    estimatedTime: '35 min',
    lastUpdated: '4 days ago',
    usageCount: 134,
    rating: 4.4,
    icon: <Shirt className="h-5 w-5" />,
    tags: ['Fashion', 'Design', 'Apparel']
  },
  {
    id: 'international-distribution',
    name: 'International Distribution',
    description: 'Template for cross-border distribution and licensing agreements',
    category: 'distribution',
    industry: 'International Trade',
    complexity: 'advanced',
    estimatedTime: '60 min',
    lastUpdated: '6 days ago',
    usageCount: 45,
    rating: 4.7,
    icon: <Globe className="h-5 w-5" />,
    tags: ['International', 'Cross-border', 'Trade']
  },
  {
    id: 'nda-template',
    name: 'Non-Disclosure Agreement',
    description: 'Comprehensive NDA template for protecting confidential information',
    category: 'employment',
    industry: 'General Business',
    complexity: 'simple',
    estimatedTime: '15 min',
    lastUpdated: '1 day ago',
    usageCount: 567,
    rating: 4.9,
    icon: <Shield className="h-5 w-5" />,
    tags: ['Confidentiality', 'NDA', 'Protection']
  },
  {
    id: 'partnership-agreement',
    name: 'Strategic Partnership',
    description: 'Template for forming strategic business partnerships and alliances',
    category: 'partnership',
    industry: 'General Business',
    complexity: 'intermediate',
    estimatedTime: '40 min',
    lastUpdated: '3 days ago',
    usageCount: 213,
    rating: 4.6,
    icon: <Handshake className="h-5 w-5" />,
    tags: ['Partnership', 'Alliance', 'Collaboration']
  },
  {
    id: 'service-agreement',
    name: 'Professional Services',
    description: 'Contract template for professional service providers and consultants',
    category: 'service',
    industry: 'Professional Services',
    complexity: 'intermediate',
    estimatedTime: '30 min',
    lastUpdated: '2 days ago',
    usageCount: 445,
    rating: 4.8,
    icon: <Briefcase className="h-5 w-5" />,
    tags: ['Services', 'Consulting', 'Professional']
  },
  {
    id: 'employment-contract',
    name: 'Employment Agreement',
    description: 'Comprehensive employment contract with IP and non-compete clauses',
    category: 'employment',
    industry: 'Human Resources',
    complexity: 'intermediate',
    estimatedTime: '35 min',
    lastUpdated: '1 week ago',
    usageCount: 678,
    rating: 4.7,
    icon: <Users className="h-5 w-5" />,
    tags: ['Employment', 'HR', 'Non-compete']
  },
  {
    id: 'publishing-contract',
    name: 'Publishing Agreement',
    description: 'Template for book and content publishing contracts',
    category: 'licensing',
    industry: 'Publishing & Media',
    complexity: 'advanced',
    estimatedTime: '45 min',
    lastUpdated: '4 days ago',
    usageCount: 89,
    rating: 4.5,
    icon: <BookOpen className="h-5 w-5" />,
    tags: ['Publishing', 'Content', 'Media']
  }
];

const ContractTemplates = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedComplexity, setSelectedComplexity] = useState('all');

  const filteredTemplates = contractTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    const matchesComplexity = selectedComplexity === 'all' || template.complexity === selectedComplexity;
    
    return matchesSearch && matchesCategory && matchesComplexity;
  });

  const handleUseTemplate = (template: Template) => {
    navigate(`/contracts/editor?template=${template.id}&type=contract`);
    toast({
      title: "Template loaded",
      description: `${template.name} has been loaded in the contract editor`,
    });
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'simple':
        return 'bg-green-100 text-green-700';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-700';
      case 'advanced':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigate('/contracts/repository')}
                className="gap-2 text-gray-500"
              >
                <ArrowLeft size={16} />
                Back to Contracts
              </Button>
            </div>
            <h1 className="text-3xl font-bold">Contract Templates</h1>
            <p className="text-muted-foreground">
              Professional contract templates to accelerate your legal document creation
            </p>
          </div>
          <Button onClick={() => navigate('/contracts/editor?type=contract')}>
            <Plus className="mr-2 h-4 w-4" />
            Create Blank Contract
          </Button>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search templates, tags, or industries..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border rounded-md bg-background"
                >
                  <option value="all">All Categories</option>
                  <option value="licensing">Licensing</option>
                  <option value="distribution">Distribution</option>
                  <option value="partnership">Partnership</option>
                  <option value="employment">Employment</option>
                  <option value="service">Service</option>
                </select>
                <select
                  value={selectedComplexity}
                  onChange={(e) => setSelectedComplexity(e.target.value)}
                  className="px-3 py-2 border rounded-md bg-background"
                >
                  <option value="all">All Levels</option>
                  <option value="simple">Simple</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <Card key={template.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    {template.icon}
                    <Badge variant="outline" className="text-xs">
                      {template.category}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs text-muted-foreground">{template.rating}</span>
                  </div>
                </div>
                <CardTitle className="text-lg">{template.name}</CardTitle>
                <CardDescription className="text-sm">
                  {template.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-1">
                  {template.tags.slice(0, 3).map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Industry:</span>
                    <span className="font-medium">{template.industry}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Complexity:</span>
                    <Badge className={`text-xs ${getComplexityColor(template.complexity)}`}>
                      {template.complexity}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Est. Time:</span>
                    <span className="font-medium">{template.estimatedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Usage:</span>
                    <span className="font-medium">{template.usageCount} times</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleUseTemplate(template)}
                  >
                    Use Template
                  </Button>
                  <Button variant="outline" size="sm">
                    <Eye className="h-3 w-3" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No templates found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or create a custom contract
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ContractTemplates;
