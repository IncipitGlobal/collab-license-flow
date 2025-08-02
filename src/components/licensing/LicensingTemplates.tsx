import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
  Play
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { TemplatePreviewModal } from './TemplatePreviewModal';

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

// Enhanced template data with comprehensive content including signature blocks
const templateData: Template[] = [
  {
    id: 'TMPL-001',
    name: 'Brand Licensing Agreement',
    category: 'Licensing',
    description: 'Comprehensive agreement for licensing brand assets and intellectual property rights',
    lastUpdated: 'May 15, 2025',
    usageCount: 28,
    starred: true,
    tags: ['brand', 'licensing', 'IP'],
    content: `BRAND LICENSING AGREEMENT

This Brand Licensing Agreement ("Agreement") is entered into as of _____________, 20__, between [LICENSOR NAME], a [STATE] corporation ("Licensor"), and [LICENSEE NAME], a [STATE] corporation ("Licensee").

RECITALS

WHEREAS, Licensor owns and controls certain trademarks, trade names, logos, and brand assets described herein;
WHEREAS, Licensee desires to use such brand assets for commercial purposes under the terms set forth herein;
WHEREAS, both parties wish to establish the terms and conditions governing such use;

NOW, THEREFORE, in consideration of the mutual covenants contained herein, the parties agree as follows:

ARTICLE 1 - GRANT OF RIGHTS
1.1 License Grant. Licensor hereby grants to Licensee a non-exclusive license to use the Licensed Marks in connection with the manufacture, marketing, distribution, and sale of Licensed Products within the Territory.

1.2 Licensed Marks. The licensed trademarks include: [LIST SPECIFIC MARKS]

1.3 Licensed Products. The products covered under this license include: [DETAILED PRODUCT DESCRIPTION]

ARTICLE 2 - TERRITORY AND TERM
2.1 Territory. The territorial scope of this license shall be limited to [SPECIFY TERRITORY/COUNTRIES].

2.2 Term. This Agreement shall commence on [START DATE] and continue for a period of [TERM LENGTH] years, unless earlier terminated in accordance with the provisions hereof.

2.3 Renewal. This Agreement may be renewed for additional terms upon mutual written consent of the parties.

ARTICLE 3 - ROYALTIES AND PAYMENTS
3.1 Royalty Rate. Licensee shall pay Licensor a royalty equal to [PERCENTAGE]% of Net Sales of Licensed Products.

3.2 Minimum Royalty. Licensee guarantees a minimum annual royalty of $[AMOUNT] beginning in the second year of this Agreement.

3.3 Payment Terms. Royalty payments shall be made quarterly within thirty (30) days after the end of each calendar quarter.

3.4 Records and Audit. Licensee shall maintain complete records of all sales and shall permit Licensor to audit such records upon reasonable notice.

ARTICLE 4 - QUALITY CONTROL
4.1 Quality Standards. All Licensed Products must meet or exceed Licensor's quality standards and specifications.

4.2 Approval Process. Licensee shall submit samples of all Licensed Products to Licensor for approval prior to manufacture or distribution.

4.3 Inspection Rights. Licensor reserves the right to inspect Licensee's facilities and quality control procedures.

ARTICLE 5 - MARKETING AND PROMOTION
5.1 Marketing Obligations. Licensee agrees to use commercially reasonable efforts to market and promote the Licensed Products.

5.2 Advertising Approval. All advertising and promotional materials must be approved by Licensor in advance.

5.3 Cooperative Marketing. Parties may engage in joint marketing activities as mutually agreed.

ARTICLE 6 - INTELLECTUAL PROPERTY
6.1 Ownership. Licensor retains all right, title, and interest in the Licensed Marks.

6.2 Improvements. Any improvements to Licensed Marks developed by Licensee shall belong to Licensor.

6.3 Protection. Both parties shall cooperate in protecting the Licensed Marks from infringement.

ARTICLE 7 - REPRESENTATIONS AND WARRANTIES
7.1 Licensor Representations. Licensor represents that it has the right to grant the licenses herein.

7.2 Licensee Representations. Licensee represents that it has the capacity and authority to enter into this Agreement.

ARTICLE 8 - INDEMNIFICATION
8.1 Mutual Indemnification. Each party shall indemnify the other against claims arising from breach of this Agreement.

ARTICLE 9 - TERMINATION
9.1 Termination for Cause. Either party may terminate this Agreement for material breach upon thirty (30) days written notice.

9.2 Effect of Termination. Upon termination, Licensee shall cease all use of Licensed Marks and destroy all materials containing such marks.

ARTICLE 10 - GENERAL PROVISIONS
10.1 Governing Law. This Agreement shall be governed by the laws of [STATE/JURISDICTION].

10.2 Entire Agreement. This Agreement constitutes the entire agreement between the parties.

10.3 Amendment. This Agreement may only be amended in writing signed by both parties.

10.4 Severability. If any provision is deemed invalid, the remainder shall remain in effect.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.

LICENSOR:                           LICENSEE:

[LICENSOR NAME]                     [LICENSEE NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________


WITNESS:                            WITNESS:

_____________________________      _____________________________
Print Name: [NAME]                  Print Name: [NAME]
Date: _______________________      Date: _______________________`
  },
  {
    id: 'TMPL-002',
    name: 'Digital Content Distribution',
    category: 'Distribution',
    description: 'Agreement for digital content licensing and distribution across multiple platforms',
    lastUpdated: 'May 10, 2025',
    usageCount: 15,
    starred: false,
    tags: ['digital', 'content', 'distribution'],
    content: `DIGITAL CONTENT DISTRIBUTION AGREEMENT

This Digital Content Distribution Agreement ("Agreement") is entered into as of _____________, 20__, between [CONTENT OWNER NAME], a [STATE] corporation ("Owner"), and [DISTRIBUTOR NAME], a [STATE] corporation ("Distributor").

RECITALS

WHEREAS, Owner owns and controls certain digital content as described herein;
WHEREAS, Distributor operates digital distribution platforms and has expertise in content distribution;
WHEREAS, Owner desires to distribute its content through Distributor's network;

NOW, THEREFORE, the parties agree as follows:

ARTICLE 1 - CONTENT LICENSE
1.1 License Grant. Owner grants Distributor the non-exclusive right to distribute the Content across digital platforms including streaming services, download stores, and mobile applications.

1.2 Content Description. The licensed content includes: [DETAILED CONTENT DESCRIPTION]

1.3 Content Delivery. Owner shall deliver content in the following formats: [TECHNICAL SPECIFICATIONS]

ARTICLE 2 - DISTRIBUTION CHANNELS
2.1 Authorized Platforms. Content may be distributed through:
- Music streaming platforms (Spotify, Apple Music, Amazon Music, etc.)
- Digital download stores (iTunes, Amazon Digital, etc.)
- Mobile applications and games
- Social media platforms
- Video streaming services
- Podcasting platforms

2.2 Geographic Distribution. Distribution rights extend to [SPECIFY TERRITORIES]

2.3 New Platforms. Distributor may add new distribution channels with Owner's written consent.

ARTICLE 3 - REVENUE SHARING
3.1 Revenue Split. Net revenues shall be distributed as follows:
- Owner: [PERCENTAGE]%
- Distributor: [PERCENTAGE]%

3.2 Deductions. Platform fees, taxes, and transaction costs shall be deducted before revenue split.

3.3 Currency Conversion. All revenues shall be converted to USD at prevailing exchange rates.

ARTICLE 4 - REPORTING AND PAYMENTS
4.1 Monthly Reports. Distributor shall provide detailed monthly reports including:
- Usage metrics and analytics by platform
- Revenue breakdowns by territory and platform
- Geographic performance data
- Demographic information where available

4.2 Payment Schedule. Payments shall be made monthly within 45 days of month-end.

4.3 Minimum Threshold. Payments require minimum balance of $50.

ARTICLE 5 - MARKETING AND PROMOTION
5.1 Marketing Collaboration. Both parties will collaborate on marketing efforts to maximize distribution success.

5.2 Promotional Materials. Distributor may use Owner's promotional materials for marketing purposes.

5.3 Marketing Budget. Parties may agree to shared marketing expenditures.

ARTICLE 6 - CONTENT PROTECTION
6.1 DRM and Security. Distributor shall implement appropriate digital rights management and security measures.

6.2 Anti-Piracy. Distributor will take reasonable steps to prevent unauthorized distribution.

6.3 Takedown Procedures. Distributor shall assist with takedown notices for unauthorized use.

ARTICLE 7 - TERM AND TERMINATION
7.1 Initial Term. This Agreement shall remain in effect for [NUMBER] years from the effective date.

7.2 Renewal. Agreement may be renewed by mutual written consent.

7.3 Termination Rights. Either party may terminate with 90 days written notice.

ARTICLE 8 - WARRANTIES AND REPRESENTATIONS
8.1 Owner Warranties. Owner warrants it has all rights necessary to grant the licenses herein.

8.2 Content Compliance. Owner warrants content complies with applicable laws and platform guidelines.

ARTICLE 9 - INDEMNIFICATION
9.1 Owner Indemnification. Owner shall indemnify Distributor against claims related to content ownership.

9.2 Distributor Indemnification. Distributor shall indemnify Owner against claims related to distribution practices.

ARTICLE 10 - GENERAL PROVISIONS
10.1 Governing Law. This Agreement shall be governed by [STATE/JURISDICTION] law.

10.2 Dispute Resolution. Disputes shall be resolved through binding arbitration.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

CONTENT OWNER:                      DISTRIBUTOR:

[OWNER NAME]                        [DISTRIBUTOR NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________


WITNESS:                            WITNESS:

_____________________________      _____________________________
Print Name: [NAME]                  Print Name: [NAME]
Date: _______________________      Date: _______________________`
  },
  // Add more comprehensive templates following the same structure...
];

const LicensingTemplates = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const categories = ['All', ...new Set(templateData.map(t => t.category))];
  
  const filteredTemplates = templateData.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Color mapping for different categories
  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'licensing':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'copyrights':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'co-branding':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'services':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'distribution':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleUseTemplate = (template: Template) => {
    // Navigate to agreements editor with template content
    navigate('/agreements/editor', {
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

  const handlePreview = (template: Template) => {
    setSelectedTemplate(template);
    setShowPreview(true);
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Agreement Templates</h1>
          <p className="text-muted-foreground">
            Choose from our collection of professionally crafted templates
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
          <Input
            placeholder="Search templates..."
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
                  onClick={() => handlePreview(template)}
                >
                  <Eye size={14} />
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
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}

      {/* Template Preview Modal */}
      <TemplatePreviewModal
        template={selectedTemplate}
        isOpen={showPreview}
        onClose={() => {
          setShowPreview(false);
          setSelectedTemplate(null);
        }}
        onUseTemplate={handleUseTemplate}
        onCopy={handleCopy}
        onDownload={handleDownload}
      />
    </div>
  );
};

export default LicensingTemplates;
