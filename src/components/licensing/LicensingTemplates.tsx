
import React from 'react';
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
  Filter
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';

const LicensingTemplates = () => {
  // Mock template data
  const templates = [
    {
      id: 'TMPL-001',
      name: 'Standard Licensing Agreement',
      category: 'General',
      lastUpdated: 'May 15, 2025',
      usageCount: 28,
      starred: true
    },
    {
      id: 'TMPL-002',
      name: 'Digital Content Distribution',
      category: 'Digital',
      lastUpdated: 'May 10, 2025',
      usageCount: 15,
      starred: false
    },
    {
      id: 'TMPL-003',
      name: 'Merchandise Licensing',
      category: 'Retail',
      lastUpdated: 'May 5, 2025',
      usageCount: 22,
      starred: true
    },
    {
      id: 'TMPL-004',
      name: 'Exclusive Rights Agreement',
      category: 'General',
      lastUpdated: 'April 28, 2025',
      usageCount: 8,
      starred: false
    },
    {
      id: 'TMPL-005',
      name: 'Trademark Licensing',
      category: 'Legal',
      lastUpdated: 'April 25, 2025',
      usageCount: 17,
      starred: false
    },
    {
      id: 'TMPL-006',
      name: 'Global Distribution Rights',
      category: 'International',
      lastUpdated: 'April 22, 2025',
      usageCount: 12,
      starred: true
    }
  ];

  // Mock categories data
  const categories = [
    { name: 'All', count: 24 },
    { name: 'General', count: 8 },
    { name: 'Digital', count: 5 },
    { name: 'Retail', count: 4 },
    { name: 'Legal', count: 3 },
    { name: 'International', count: 4 }
  ];

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div>
              <CardTitle>Agreement Templates</CardTitle>
              <CardDescription>Pre-built templates to streamline your licensing workflow</CardDescription>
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
          {/* Search and Filter */}
          <div className="flex gap-3 mt-2 flex-col md:flex-row">
            <Input placeholder="Search templates..." className="md:max-w-xs" />
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button 
                  key={category.name} 
                  variant={category.name === 'All' ? 'default' : 'outline'} 
                  className="text-xs h-8 px-3"
                >
                  {category.name} ({category.count})
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((template) => (
              <Card key={template.id} className="border shadow-sm hover:shadow-md transition-all">
                <CardHeader className="pb-2">
                  <div className="flex justify-between">
                    <Badge className="bg-gray-100 text-gray-800 font-normal mb-2">{template.category}</Badge>
                    <button className={`text-${template.starred ? 'yellow' : 'gray'}-500 hover:text-yellow-500`}>
                      <Star size={18} fill={template.starred ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <FileText size={24} className="text-blue-600" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-semibold">{template.name}</CardTitle>
                      <p className="text-xs text-gray-500 mt-1">Last updated: {template.lastUpdated}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-2 pb-4 text-sm">
                  <div className="flex items-center text-gray-500 mb-2">
                    <Check size={14} className="mr-1" /> Standard clauses
                  </div>
                  <div className="flex items-center text-gray-500">
                    <Check size={14} className="mr-1" /> Used {template.usageCount} times
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2 border-t pt-3">
                  <Link to={`/agreements/editor?template=${template.id}`} className="flex-1">
                    <Button variant="default" size="sm" className="w-full">
                      Use Template
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm" className="px-2">
                    <Copy size={16} />
                  </Button>
                  <Button variant="outline" size="sm" className="px-2">
                    <Download size={16} />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LicensingTemplates;
