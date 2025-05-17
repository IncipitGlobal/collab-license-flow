
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { FileText, Plus, Search, Filter, Clock, Tag } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

const AgreementTemplates = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Sample template categories and templates
  const categories = [
    { id: 'licensing', name: 'Licensing Agreements', color: 'blue' },
    { id: 'distribution', name: 'Distribution Agreements', color: 'green' },
    { id: 'production', name: 'Production Agreements', color: 'purple' },
    { id: 'employment', name: 'Employment Contracts', color: 'amber' },
    { id: 'services', name: 'Service Agreements', color: 'teal' },
    { id: 'misc', name: 'Miscellaneous', color: 'gray' },
  ];
  
  const templates = [
    {
      id: 'template-1',
      name: 'Standard Merchandise Licensing Agreement',
      category: 'licensing',
      description: 'A comprehensive licensing agreement for merchandise products.',
      lastUpdated: '2025-05-15',
      tags: ['merchandise', 'licensing', 'retail'],
      popularityScore: 95
    },
    {
      id: 'template-2',
      name: 'Music Distribution Agreement',
      category: 'distribution',
      description: 'Template for digital music distribution rights and royalties.',
      lastUpdated: '2025-06-01',
      tags: ['music', 'distribution', 'digital', 'royalties'],
      popularityScore: 87
    },
    {
      id: 'template-3',
      name: 'Film Production Agreement',
      category: 'production',
      description: 'Standard agreement for film production collaborations.',
      lastUpdated: '2025-04-20',
      tags: ['film', 'production', 'media'],
      popularityScore: 82
    },
    {
      id: 'template-4',
      name: 'Character Licensing Agreement',
      category: 'licensing',
      description: 'For licensing character intellectual property across multiple products.',
      lastUpdated: '2025-05-28',
      tags: ['character', 'IP', 'licensing'],
      popularityScore: 90
    },
    {
      id: 'template-5',
      name: 'Book Publishing Agreement',
      category: 'distribution',
      description: 'Publishing rights agreement for authors and publishers.',
      lastUpdated: '2025-04-10',
      tags: ['books', 'publishing', 'rights'],
      popularityScore: 75
    },
    {
      id: 'template-6',
      name: 'Mobile App Licensing Agreement',
      category: 'licensing',
      description: 'Template for licensing mobile applications and related technology.',
      lastUpdated: '2025-06-05',
      tags: ['mobile', 'app', 'technology', 'licensing'],
      popularityScore: 88
    }
  ];
  
  // Filter templates based on search query
  const filteredTemplates = templates.filter(template =>
    template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );
  
  const getCategoryColor = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.color : 'gray';
  };
  
  const getCategoryName = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.name : 'Uncategorized';
  };
  
  const getColorClass = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-100 text-blue-800';
      case 'green': return 'bg-green-100 text-green-800';
      case 'purple': return 'bg-purple-100 text-purple-800';
      case 'amber': return 'bg-amber-100 text-amber-800';
      case 'teal': return 'bg-teal-100 text-teal-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Agreement Templates</h1>
        <Button className="bg-brand-purple hover:bg-brand-dark-purple">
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
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map(template => (
          <Card key={template.id} className="overflow-hidden">
            <div className={`h-1.5 ${getColorClass(getCategoryColor(template.category))}`}></div>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <Badge variant="outline" className={getColorClass(getCategoryColor(template.category))}>
                  {getCategoryName(template.category)}
                </Badge>
                <div className="flex items-center gap-1">
                  <Clock size={12} className="text-gray-500" />
                  <span className="text-xs text-gray-500">{template.lastUpdated}</span>
                </div>
              </div>
              <CardTitle className="text-lg mt-2 flex items-start gap-2">
                <FileText size={18} className="mt-1 text-gray-500" />
                <span>{template.name}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-2">
              <p className="text-sm text-gray-600 mb-3">{template.description}</p>
              <div className="flex flex-wrap gap-2">
                {template.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between pt-2">
              <div className="flex items-center gap-1">
                <div className="bg-gray-100 text-gray-800 text-xs px-2 py-0.5 rounded-full">
                  {template.popularityScore}% popularity
                </div>
              </div>
              <Button size="sm" variant="outline">
                Use Template
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </Layout>
  );
};

export default AgreementTemplates;
