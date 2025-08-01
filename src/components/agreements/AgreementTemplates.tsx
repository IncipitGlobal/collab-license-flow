import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText, Plus, Search, Filter, Eye, Check, Calendar } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type AgreementCategory = 'licensing' | 'partnership' | 'employment' | 'service' | 'distribution' | 'technology';

interface AgreementTemplate {
  id: string;
  name: string;
  description: string;
  content: string;
  category: AgreementCategory;
  lastUpdated: string;
  tags: string[];
  popularityScore: number;
}

const agreementTemplates: AgreementTemplate[] = [
  {
    id: 'licensing-music-publishing',
    name: 'Music Publishing Agreement',
    category: 'licensing',
    description: 'Comprehensive agreement for music publishing rights and royalty distribution.',
    content: `MUSIC PUBLISHING AGREEMENT

This Music Publishing Agreement ("Agreement") is entered into on [DATE] between [PUBLISHER NAME] ("Publisher") and [SONGWRITER/COMPOSER NAME] ("Writer").

1. GRANT OF RIGHTS
Writer hereby grants to Publisher the exclusive right to publish, administer, and exploit the musical compositions listed in Schedule A ("Compositions").

2. TERRITORY
This Agreement covers worldwide rights unless otherwise specified.

3. TERM
This Agreement shall commence on [START DATE] and continue for a period of [TERM] years.

4. ROYALTY SPLITS
- Mechanical royalties: Writer [%] / Publisher [%]
- Performance royalties: Writer [%] / Publisher [%]
- Synchronization fees: Writer [%] / Publisher [%]

5. ADVANCE
Publisher shall pay Writer an advance of $[AMOUNT] upon execution of this Agreement.

6. ACCOUNTING
Publisher shall provide quarterly statements and payments within 60 days after each calendar quarter.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[PUBLISHER NAME]                    [WRITER NAME]
_____________________              _____________________`,
    lastUpdated: '2024-01-15',
    tags: ['music', 'publishing', 'royalties', 'exclusive'],
    popularityScore: 88
  },
  {
    id: 'partnership-joint-venture',
    name: 'Joint Venture Partnership Agreement',
    category: 'partnership',
    description: 'Strategic partnership agreement for joint business ventures and shared resources.',
    content: `JOINT VENTURE PARTNERSHIP AGREEMENT

This Joint Venture Partnership Agreement ("Agreement") is made between [COMPANY A NAME] and [COMPANY B NAME] on [DATE].

1. PURPOSE
The parties agree to form a joint venture for the purpose of [VENTURE PURPOSE].

2. CONTRIBUTIONS
Each party shall contribute the following:
Company A: [LIST CONTRIBUTIONS]
Company B: [LIST CONTRIBUTIONS]

3. MANAGEMENT STRUCTURE
- Joint management committee with equal representation
- All major decisions require unanimous consent
- Day-to-day operations managed by [DESIGNATED PARTY]

4. PROFIT AND LOSS SHARING
Profits and losses shall be shared equally (50/50) unless otherwise agreed.

5. INTELLECTUAL PROPERTY
All IP developed jointly shall be owned equally by both parties.

6. TERM AND TERMINATION
This Agreement shall continue for [TERM] years or until the venture objectives are achieved.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[COMPANY A]                        [COMPANY B]
_____________________             _____________________`,
    lastUpdated: '2024-01-12',
    tags: ['joint-venture', 'partnership', 'shared-resources', 'collaboration'],
    popularityScore: 85
  },
  {
    id: 'employment-executive-contract',
    name: 'Executive Employment Contract',
    category: 'employment',
    description: 'Comprehensive executive-level employment agreement with performance incentives.',
    content: `EXECUTIVE EMPLOYMENT CONTRACT

This Executive Employment Contract ("Agreement") is between [COMPANY NAME] ("Company") and [EXECUTIVE NAME] ("Executive").

1. POSITION AND DUTIES
Executive is appointed as [TITLE] with the following responsibilities:
[LIST DUTIES AND RESPONSIBILITIES]

2. COMPENSATION PACKAGE
- Base Salary: $[AMOUNT] annually
- Performance Bonus: Up to [%] of base salary
- Stock Options: [NUMBER] shares vesting over [PERIOD]
- Benefits: Health, dental, vision, 401(k) matching

3. PERFORMANCE METRICS
Executive's performance will be evaluated based on:
[LIST PERFORMANCE CRITERIA]

4. CONFIDENTIALITY AND NON-COMPETE
Executive agrees to maintain confidentiality and not compete for [PERIOD] after termination.

5. TERMINATION CONDITIONS
- With Cause: Immediate termination without severance
- Without Cause: [NOTICE PERIOD] notice and [SEVERANCE AMOUNT] severance

6. EQUITY AND INCENTIVES
[DETAILED EQUITY STRUCTURE AND VESTING SCHEDULE]

IN WITNESS WHEREOF, the parties have executed this Agreement.

[COMPANY NAME]                     [EXECUTIVE NAME]
_____________________             _____________________`,
    lastUpdated: '2024-01-10',
    tags: ['executive', 'employment', 'compensation', 'equity'],
    popularityScore: 82
  },
  {
    id: 'service-consulting-retainer',
    name: 'Consulting Retainer Agreement',
    category: 'service',
    description: 'Ongoing consulting services agreement with monthly retainer structure.',
    content: `CONSULTING RETAINER AGREEMENT

This Consulting Retainer Agreement ("Agreement") is between [CLIENT NAME] ("Client") and [CONSULTANT NAME] ("Consultant").

1. SERVICES
Consultant shall provide the following services:
[DETAILED SERVICE DESCRIPTION]

2. RETAINER STRUCTURE
- Monthly Retainer: $[AMOUNT]
- Included Hours: [NUMBER] hours per month
- Overage Rate: $[RATE] per hour
- Payment Terms: Monthly in advance

3. DELIVERABLES
Consultant shall provide:
[LIST OF DELIVERABLES AND TIMELINES]

4. INTELLECTUAL PROPERTY
All work product shall be owned by Client upon full payment.

5. CONFIDENTIALITY
Consultant shall maintain strict confidentiality of Client information.

6. TERM
This Agreement shall continue on a month-to-month basis until terminated by either party with [NOTICE PERIOD] notice.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[CLIENT NAME]                      [CONSULTANT NAME]
_____________________             _____________________`,
    lastUpdated: '2024-01-08',
    tags: ['consulting', 'retainer', 'monthly', 'professional-services'],
    popularityScore: 89
  },
  {
    id: 'distribution-exclusive-territory',
    name: 'Exclusive Territory Distribution Agreement',
    category: 'distribution',
    description: 'Exclusive distribution rights agreement for specific territories and products.',
    content: `EXCLUSIVE TERRITORY DISTRIBUTION AGREEMENT

This Distribution Agreement ("Agreement") is between [MANUFACTURER NAME] ("Manufacturer") and [DISTRIBUTOR NAME] ("Distributor").

1. APPOINTMENT
Manufacturer appoints Distributor as exclusive distributor for [PRODUCTS] in [TERRITORY].

2. PRODUCTS AND TERRITORY
- Products: [DETAILED PRODUCT LIST]
- Territory: [SPECIFIC GEOGRAPHIC BOUNDARIES]
- Exclusivity: Full territorial exclusivity

3. DISTRIBUTOR OBLIGATIONS
- Minimum purchase commitments: $[AMOUNT] annually
- Marketing and promotion requirements
- Customer service and support obligations

4. PRICING AND TERMS
- Wholesale pricing as per Schedule A
- Payment terms: [NET TERMS]
- Volume discounts: [DISCOUNT STRUCTURE]

5. MARKETING SUPPORT
Manufacturer shall provide:
[LIST MARKETING SUPPORT AND MATERIALS]

6. PERFORMANCE STANDARDS
Distributor must achieve minimum sales targets of $[AMOUNT] annually.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[MANUFACTURER NAME]               [DISTRIBUTOR NAME]
_____________________            _____________________`,
    lastUpdated: '2024-01-05',
    tags: ['distribution', 'exclusive', 'territory', 'sales-targets'],
    popularityScore: 86
  },
  {
    id: 'technology-saas-license',
    name: 'SaaS Software License Agreement',
    category: 'technology',
    description: 'Software-as-a-Service licensing agreement with subscription terms.',
    content: `SAAS SOFTWARE LICENSE AGREEMENT

This SaaS License Agreement ("Agreement") is between [SOFTWARE COMPANY] ("Provider") and [CUSTOMER NAME] ("Customer").

1. SOFTWARE LICENSE
Provider grants Customer a non-exclusive license to use [SOFTWARE NAME] during the subscription term.

2. SUBSCRIPTION TERMS
- Subscription Type: [PLAN NAME]
- Monthly Fee: $[AMOUNT]
- User Limit: [NUMBER] users
- Storage Limit: [AMOUNT] GB

3. SERVICE LEVELS
- Uptime Guarantee: 99.9%
- Support Response: [TIME FRAME]
- Data Backup: Daily automated backups

4. DATA SECURITY
Provider shall maintain industry-standard security measures including:
[LIST SECURITY MEASURES]

5. CUSTOMER RESPONSIBILITIES
- Proper use of software
- Data backup (customer responsibility)
- User access management

6. TERMINATION
Either party may terminate with [NOTICE PERIOD] notice. Customer data will be available for [PERIOD] after termination.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[PROVIDER NAME]                   [CUSTOMER NAME]
_____________________            _____________________`,
    lastUpdated: '2024-01-03',
    tags: ['saas', 'software', 'subscription', 'cloud'],
    popularityScore: 91
  }
];

const categories = [
  { id: 'licensing', name: 'Licensing Agreements', color: 'blue' },
  { id: 'partnership', name: 'Partnership Agreements', color: 'green' },
  { id: 'employment', name: 'Employment Contracts', color: 'purple' },
  { id: 'service', name: 'Service Agreements', color: 'amber' },
  { id: 'distribution', name: 'Distribution Agreements', color: 'red' },
  { id: 'technology', name: 'Technology Agreements', color: 'indigo' },
];

const getColorClass = (color: string) => {
  switch (color) {
    case 'blue': return 'bg-blue-100 text-blue-800';
    case 'green': return 'bg-green-100 text-green-800';
    case 'purple': return 'bg-purple-100 text-purple-800';
    case 'amber': return 'bg-amber-100 text-amber-800';
    case 'red': return 'bg-red-100 text-red-800';
    case 'indigo': return 'bg-indigo-100 text-indigo-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getCategoryColor = (categoryId: AgreementCategory) => {
  const category = categories.find(c => c.id === categoryId);
  return category ? category.color : 'gray';
};

const getCategoryName = (categoryId: AgreementCategory) => {
  const category = categories.find(c => c.id === categoryId);
  return category ? category.name : 'Uncategorized';
};

const AgreementTemplatesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<AgreementTemplate | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('all');
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const handleCreateTemplate = () => {
    navigate('/agreements/editor');
  };
  
  const handlePreviewTemplate = (template: AgreementTemplate) => {
    setSelectedTemplate(template);
    setPreviewOpen(true);
  };
  
  const handleUseTemplate = () => {
    if (!selectedTemplate) return;
    
    navigate(`/agreements/editor?template=${selectedTemplate.id}`);
    setPreviewOpen(false);
    
    toast({
      title: "Template Applied",
      description: `${selectedTemplate.name} has been loaded in the editor`,
    });
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  const filteredTemplates = agreementTemplates.filter(template => {
    if (activeTab !== 'all' && template.category !== activeTab) {
      return false;
    }
    
    if (searchQuery && searchQuery.trim() !== '') {
      const search = searchQuery.toLowerCase();
      return (
        template.name.toLowerCase().includes(search) ||
        template.description.toLowerCase().includes(search) ||
        template.tags.some(tag => tag.toLowerCase().includes(search)) ||
        getCategoryName(template.category).toLowerCase().includes(search)
      );
    }
    
    return true;
  });
  
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Agreement Templates</h1>
          <p className="text-gray-500">Professional agreement templates for your business needs</p>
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
                placeholder="Search agreement templates..." 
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
          <TabsTrigger value="partnership">Partnership</TabsTrigger>
          <TabsTrigger value="employment">Employment</TabsTrigger>
          <TabsTrigger value="service">Service</TabsTrigger>
          <TabsTrigger value="distribution">Distribution</TabsTrigger>
          <TabsTrigger value="technology">Technology</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.length === 0 ? (
              <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-12">
                <p className="text-gray-500">No agreement templates found matching your criteria</p>
              </div>
            ) : (
              filteredTemplates.map(template => (
                <Card key={template.id} className="overflow-hidden">
                  <div className={`h-1.5 ${getColorClass(getCategoryColor(template.category))}`}></div>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className={getColorClass(getCategoryColor(template.category))}>
                        {getCategoryName(template.category)}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Calendar size={12} className="text-gray-500" />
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
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handlePreviewTemplate(template)}>
                        <Eye size={14} className="mr-1" />
                        Preview
                      </Button>
                      <Button 
                        size="sm" 
                        className="bg-brand-purple hover:bg-brand-dark-purple"
                        onClick={() => {
                          navigate(`/agreements/editor?template=${template.id}`);
                          toast({
                            title: "Template Applied",
                            description: `${template.name} has been loaded in the editor`,
                          });
                        }}
                      >
                        Use Template
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))
            )}
          </div>
        </TabsContent>
        
        {categories.map((category) => (
          <TabsContent key={category.id} value={category.id} className="pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTemplates.filter(t => t.category === category.id).map(template => (
                <Card key={template.id} className="overflow-hidden">
                  <div className={`h-1.5 ${getColorClass(category.color)}`}></div>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className={getColorClass(category.color)}>
                        {category.name}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Calendar size={12} className="text-gray-500" />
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
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handlePreviewTemplate(template)}>
                        <Eye size={14} className="mr-1" />
                        Preview
                      </Button>
                      <Button 
                        size="sm" 
                        className="bg-brand-purple hover:bg-brand-dark-purple"
                        onClick={() => {
                          navigate(`/agreements/editor?template=${template.id}`);
                          toast({
                            title: "Template Applied",
                            description: `${template.name} has been loaded in the editor`,
                          });
                        }}
                      >
                        Use Template
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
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
                <CardTitle className="text-sm">Agreement Preview</CardTitle>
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

export default AgreementTemplatesPage;
