
import React, { useState } from 'react';
import { 
  Card, 
  CardHeader, 
  CardContent, 
  CardTitle, 
  CardFooter,
  CardDescription
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  Plus, 
  Check, 
  Star, 
  Download,
  Copy,
  Filter,
  Eye
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';

const LicensingTemplates = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Enhanced template data with proper card layout content
  const templates = [
    {
      id: 'TMPL-001',
      name: 'Brand Licensing Agreement',
      category: 'Licensing',
      description: 'Comprehensive agreement for licensing brand assets and intellectual property rights',
      lastUpdated: 'May 15, 2025',
      usageCount: 28,
      starred: true,
      tags: ['brand', 'licensing', 'IP']
    },
    {
      id: 'TMPL-002',
      name: 'Digital Content Distribution',
      category: 'Distribution',
      description: 'Agreement for digital content licensing and distribution across multiple platforms',
      lastUpdated: 'May 10, 2025',
      usageCount: 15,
      starred: false,
      tags: ['digital', 'content', 'distribution']
    },
    {
      id: 'TMPL-003',
      name: 'Merchandise Licensing',
      category: 'Retail',
      description: 'Template for licensing intellectual property for merchandise and retail products',
      lastUpdated: 'May 5, 2025',
      usageCount: 22,
      starred: true,
      tags: ['merchandise', 'retail', 'products']
    },
    {
      id: 'TMPL-004',
      name: 'Exclusive Rights Agreement',
      category: 'Partnership',
      description: 'Exclusive licensing agreement template for strategic partnerships',
      lastUpdated: 'April 28, 2025',
      usageCount: 8,
      starred: false,
      tags: ['exclusive', 'partnership', 'rights']
    },
    {
      id: 'TMPL-005',
      name: 'Trademark Licensing',
      category: 'Copyright',
      description: 'Comprehensive trademark licensing agreement with usage guidelines',
      lastUpdated: 'April 25, 2025',
      usageCount: 17,
      starred: false,
      tags: ['trademark', 'copyright', 'usage']
    },
    {
      id: 'TMPL-006',
      name: 'Global Distribution Rights',
      category: 'Distribution',
      description: 'International distribution and licensing rights agreement template',
      lastUpdated: 'April 22, 2025',
      usageCount: 12,
      starred: true,
      tags: ['global', 'international', 'distribution']
    },
    {
      id: 'TMPL-007',
      name: 'Software Licensing Agreement',
      category: 'Services',
      description: 'Template for software usage and distribution licensing',
      lastUpdated: 'April 20, 2025',
      usageCount: 19,
      starred: true,
      tags: ['software', 'technology', 'license']
    },
    {
      id: 'TMPL-008',
      name: 'Music Licensing Agreement',
      category: 'Licensing',
      description: 'Agreement for music usage and distribution rights',
      lastUpdated: 'April 18, 2025',
      usageCount: 14,
      starred: false,
      tags: ['music', 'audio', 'media']
    },
    {
      id: 'TMPL-009',
      name: 'Co-Branding Partnership',
      category: 'Co-Branding',
      description: 'Joint venture agreement for co-branding initiatives',
      lastUpdated: 'April 15, 2025',
      usageCount: 25,
      starred: true,
      tags: ['co-branding', 'joint venture', 'partnership']
    }
  ];

  // Categories with updated counts
  const categories = [
    { name: 'All', count: templates.length },
    { name: 'Licensing', count: templates.filter(t => t.category === 'Licensing').length },
    { name: 'Distribution', count: templates.filter(t => t.category === 'Distribution').length },
    { name: 'Partnership', count: templates.filter(t => t.category === 'Partnership').length },
    { name: 'Copyright', count: templates.filter(t => t.category === 'Copyright').length },
    { name: 'Co-Branding', count: templates.filter(t => t.category === 'Co-Branding').length },
    { name: 'Services', count: templates.filter(t => t.category === 'Services').length },
    { name: 'Retail', count: templates.filter(t => t.category === 'Retail').length }
  ];

  const filteredTemplates = templates.filter(template => {
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory;
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div>
              <CardTitle className="text-2xl">Agreement Templates</CardTitle>
              <CardDescription className="text-base">Pre-built templates to streamline your licensing workflow</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="hidden md:flex">
                <Filter size={16} className="mr-2" />
                Filter
              </Button>
              <Link to="/agreements/editor?template=new">
                <Button className="bg-brand-purple hover:bg-brand-dark-purple">
                  <Plus size={16} className="mr-2" />
                  Create Template
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Search and Categories */}
          <div className="space-y-4 mt-4">
            <Input 
              placeholder="Search templates..." 
              className="max-w-md"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button 
                  key={category.name} 
                  variant={category.name === selectedCategory ? 'default' : 'outline'} 
                  className="text-sm h-9 px-4"
                  onClick={() => setSelectedCategory(category.name)}
                >
                  {category.name} ({category.count})
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template) => (
              <Card key={template.id} className="border shadow-sm hover:shadow-lg transition-all duration-200 group">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-3">
                    <Badge 
                      variant="secondary" 
                      className="bg-blue-50 text-blue-700 font-medium"
                    >
                      {template.category}
                    </Badge>
                    <button 
                      className={`transition-colors ${
                        template.starred 
                          ? 'text-yellow-500 hover:text-yellow-600' 
                          : 'text-gray-400 hover:text-yellow-500'
                      }`}
                    >
                      <Star size={18} fill={template.starred ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                      <FileText size={24} className="text-blue-600" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <CardTitle className="text-lg font-semibold mb-1 line-clamp-2">
                        {template.name}
                      </CardTitle>
                      <p className="text-sm text-gray-500">
                        Updated {template.lastUpdated}
                      </p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-0 pb-4">
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {template.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {template.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Check size={14} className="text-green-600" />
                      <span>Used {template.usageCount} times</span>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="flex gap-2 border-t pt-4">
                  <Link to={`/agreements/editor?template=${template.id}`} className="flex-1">
                    <Button 
                      variant="default" 
                      size="sm" 
                      className="w-full bg-brand-purple hover:bg-brand-dark-purple"
                    >
                      Use Template
                    </Button>
                  </Link>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="px-3"
                    title="Preview template"
                  >
                    <Eye size={16} />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="px-3"
                    title="Copy template"
                  >
                    <Copy size={16} />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="px-3"
                    title="Download template"
                  >
                    <Download size={16} />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {filteredTemplates.length === 0 && (
            <div className="text-center py-12">
              <FileText size={48} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">No templates found</h3>
              <p className="text-gray-500 mb-4">
                {searchQuery ? 'Try adjusting your search terms' : 'No templates match the selected category'}
              </p>
              <Button variant="outline" onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}>
                Clear filters
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default LicensingTemplates;
