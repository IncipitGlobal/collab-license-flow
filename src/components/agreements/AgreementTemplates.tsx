
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText, Eye, ChevronRight, Tag, Calendar } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export type TemplateCategory = 'licensing' | 'distribution' | 'partnership' | 'services' | 'misc';

export interface Template {
  id: string;
  name: string;
  description: string;
  content: string;
  category: TemplateCategory;
  lastUpdated: string;
  tags: string[];
  popularityScore: number;
}

interface AgreementTemplatesProps {
  onSelectTemplate?: (template: Template) => void;
  showPreviewButtons?: boolean;
  showUseButtons?: boolean;
}

// Define template categories with colors
const categories = [
  { id: 'licensing', name: 'Licensing Agreements', color: 'blue' },
  { id: 'distribution', name: 'Distribution Agreements', color: 'green' },
  { id: 'partnership', name: 'Partnership Agreements', color: 'purple' },
  { id: 'services', name: 'Service Agreements', color: 'amber' },
  { id: 'misc', name: 'Miscellaneous', color: 'gray' },
];

// Sample templates
const sampleTemplates: Template[] = [
  {
    id: 'template-brand-licensing',
    name: 'Brand Licensing Agreement',
    category: 'licensing',
    description: 'Standard template for licensing brand assets, logos, and trademarks to third parties.',
    content: `BRAND LICENSING AGREEMENT

THIS BRAND LICENSING AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [LICENSOR NAME] ("Licensor"), and [LICENSEE NAME] ("Licensee").

WHEREAS, Licensor is the owner of certain intellectual property related to the [BRAND NAME] brand, including but not limited to trademarks, logos, designs, and brand identity assets (collectively, the "Licensed Property");

WHEREAS, Licensee desires to use the Licensed Property in connection with the manufacture, marketing, and sale of [PRODUCT CATEGORY];

NOW, THEREFORE, in consideration of the mutual covenants and agreements set forth herein, the parties agree as follows:

1. GRANT OF LICENSE

1.1 Grant. Subject to the terms and conditions of this Agreement, Licensor hereby grants to Licensee a non-exclusive license to use the Licensed Property solely in connection with the manufacture, marketing, promotion, and sale of the Licensed Products in the Territory during the Term.

1.2 Territory. The territory for this license shall be [TERRITORY DESCRIPTION].

1.3 Term. The term of this Agreement shall be for [TERM YEARS] years, commencing on [START DATE] and ending on [END DATE], unless earlier terminated pursuant to the provisions of this Agreement.

2. QUALITY CONTROL

2.1 Quality Standards. Licensee shall ensure that all Licensed Products bearing the Licensed Property shall be of high quality, and shall comply with all applicable laws and regulations.

2.2 Approval of Products. Prior to any use, sale, or distribution of Licensed Products, Licensee shall submit to Licensor for approval representative samples of the Licensed Products and all packaging, labeling, advertising, and promotional materials.

3. ROYALTIES AND REPORTING

3.1 Royalty Rate. Licensee shall pay Licensor royalties equal to [PERCENTAGE]% of Net Sales of the Licensed Products.

3.2 Minimum Guaranteed Royalty. Licensee shall pay Licensor a non-refundable minimum guaranteed royalty of [AMOUNT], payable as follows: [PAYMENT SCHEDULE].

4. INTELLECTUAL PROPERTY OWNERSHIP

4.1 Ownership. Licensee acknowledges Licensor's exclusive right, title, and interest in and to the Licensed Property and agrees not to contest or challenge Licensor's rights.

5. TERMINATION

5.1 Termination for Breach. Either party may terminate this Agreement upon written notice if the other party breaches any material term of this Agreement and fails to cure such breach within thirty (30) days after receipt of written notice.

6. GENERAL PROVISIONS

6.1 Entire Agreement. This Agreement constitutes the entire understanding between the parties concerning the subject matter hereof.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[LICENSOR NAME]                              [LICENSEE NAME]
By: __________________________              By: __________________________
Name:                                       Name:
Title:                                      Title:
Date:                                       Date:`,
    lastUpdated: '2025-05-15',
    tags: ['brand', 'licensing', 'trademark', 'logo'],
    popularityScore: 95
  },
  {
    id: 'template-content-distribution',
    name: 'Content Distribution Agreement',
    category: 'distribution',
    description: 'Template for digital content distribution across various platforms and territories.',
    content: `CONTENT DISTRIBUTION AGREEMENT

THIS CONTENT DISTRIBUTION AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [CONTENT OWNER NAME] ("Content Owner"), and [DISTRIBUTOR NAME] ("Distributor").

WHEREAS, Content Owner owns or controls certain content as described in Exhibit A (the "Content");

WHEREAS, Distributor desires to distribute such Content through various distribution channels;

NOW, THEREFORE, in consideration of the mutual covenants and agreements set forth herein, the parties agree as follows:

1. GRANT OF RIGHTS

1.1 Distribution Rights. Content Owner hereby grants to Distributor the non-exclusive right to market, promote, distribute, and sell the Content through the Distribution Channels listed in Exhibit B during the Term in the Territory.

1.2 Territory. The territory for this Agreement shall be [TERRITORY DESCRIPTION].

1.3 Term. The term of this Agreement shall be for [TERM YEARS] years, commencing on [START DATE], unless earlier terminated pursuant to the provisions of this Agreement.

2. DISTRIBUTION OBLIGATIONS

2.1 Marketing and Promotion. Distributor shall use commercially reasonable efforts to market and promote the Content through the Distribution Channels.

2.2 Content Delivery. Content Owner shall deliver the Content to Distributor in the format and according to the specifications set forth in Exhibit C.

3. FINANCIAL TERMS

3.1 Revenue Share. Distributor shall pay Content Owner [PERCENTAGE]% of Net Revenue derived from the distribution and sale of the Content.

3.2 "Net Revenue" shall mean all revenue actually received by Distributor from the exploitation of the Content, less any applicable taxes, distribution fees, and third-party payment processing fees.

3.3 Reporting and Payment. Distributor shall provide Content Owner with monthly reports detailing all sales and revenue of the Content, and shall make payments to Content Owner within thirty (30) days of the end of each month.

4. INTELLECTUAL PROPERTY

4.1 Ownership. Content Owner retains all right, title, and interest in and to the Content, including all intellectual property rights therein.

5. TERMINATION

5.1 Termination for Breach. Either party may terminate this Agreement upon written notice if the other party breaches any material term of this Agreement and fails to cure such breach within thirty (30) days after receipt of written notice.

6. GENERAL PROVISIONS

6.1 Entire Agreement. This Agreement constitutes the entire understanding between the parties concerning the subject matter hereof.

EXHIBIT A: CONTENT DESCRIPTION
[CONTENT DESCRIPTION]

EXHIBIT B: DISTRIBUTION CHANNELS
[DISTRIBUTION CHANNELS]

EXHIBIT C: TECHNICAL SPECIFICATIONS
[TECHNICAL SPECIFICATIONS]

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[CONTENT OWNER NAME]                         [DISTRIBUTOR NAME]
By: __________________________              By: __________________________
Name:                                       Name:
Title:                                      Title:
Date:                                       Date:`,
    lastUpdated: '2025-06-01',
    tags: ['content', 'distribution', 'digital', 'media'],
    popularityScore: 87
  },
  {
    id: 'template-co-creation',
    name: 'Co-Creation Partnership Agreement',
    category: 'partnership',
    description: 'Framework for collaborative content creation and IP sharing between partners.',
    content: `CO-CREATION PARTNERSHIP AGREEMENT

THIS CO-CREATION PARTNERSHIP AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [PARTY A NAME] ("Party A"), and [PARTY B NAME] ("Party B") (collectively, the "Parties").

WHEREAS, the Parties wish to collaborate on the creation and development of [PROJECT DESCRIPTION] (the "Project");

WHEREAS, each Party brings unique contributions, resources, and expertise to the Project;

NOW, THEREFORE, in consideration of the mutual covenants and agreements set forth herein, the parties agree as follows:

1. PROJECT SCOPE AND CONTRIBUTIONS

1.1 Project Description. The Parties agree to collaborate on the development and creation of the Project as described in Exhibit A.

1.2 Party A Contributions. Party A shall contribute the following to the Project: [PARTY A CONTRIBUTIONS].

1.3 Party B Contributions. Party B shall contribute the following to the Project: [PARTY B CONTRIBUTIONS].

1.4 Timeline. The Parties shall work according to the timeline set forth in Exhibit B.

2. INTELLECTUAL PROPERTY OWNERSHIP AND RIGHTS

2.1 Pre-Existing IP. Each Party shall retain all right, title, and interest in and to its pre-existing intellectual property.

2.2 Project IP. Unless otherwise specified in Exhibit C, all intellectual property created specifically for the Project ("Project IP") shall be jointly owned by the Parties.

2.3 License to Pre-Existing IP. Each Party hereby grants to the other Party a non-exclusive license to use its pre-existing intellectual property solely as necessary for the development and exploitation of the Project.

3. REVENUE SHARING

3.1 Revenue Share. Unless otherwise specified in Exhibit D, all revenue derived from the exploitation of the Project shall be shared equally between the Parties.

3.2 Expenses. Each Party shall bear its own costs and expenses related to its contributions to the Project, unless otherwise agreed upon in writing.

4. DECISION MAKING AND GOVERNANCE

4.1 Project Managers. Each Party shall designate a primary contact person who shall be responsible for coordination and communication regarding the Project.

4.2 Approval Process. All major decisions related to the Project shall require mutual agreement of both Parties.

5. TERM AND TERMINATION

5.1 Term. This Agreement shall commence on the date first written above and shall continue until the completion of the Project, unless earlier terminated.

5.2 Termination for Breach. Either Party may terminate this Agreement upon written notice if the other Party breaches any material term of this Agreement and fails to cure such breach within thirty (30) days after receipt of written notice.

6. CONFIDENTIALITY

6.1 Confidential Information. Each Party agrees to maintain the confidentiality of all non-public information disclosed by the other Party in connection with the Project.

7. GENERAL PROVISIONS

7.1 Entire Agreement. This Agreement constitutes the entire understanding between the parties concerning the subject matter hereof.

EXHIBIT A: PROJECT DESCRIPTION
[PROJECT DESCRIPTION]

EXHIBIT B: PROJECT TIMELINE
[PROJECT TIMELINE]

EXHIBIT C: INTELLECTUAL PROPERTY OWNERSHIP SPECIFICS
[IP OWNERSHIP DETAILS]

EXHIBIT D: REVENUE SHARING SPECIFICS
[REVENUE SHARING DETAILS]

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[PARTY A NAME]                               [PARTY B NAME]
By: __________________________              By: __________________________
Name:                                       Name:
Title:                                      Title:
Date:                                       Date:`,
    lastUpdated: '2025-05-28',
    tags: ['co-creation', 'partnership', 'collaboration', 'joint-venture'],
    popularityScore: 90
  }
];

// Helper function to get category color
const getCategoryColor = (categoryId: TemplateCategory) => {
  const category = categories.find(c => c.id === categoryId);
  return category ? category.color : 'gray';
};

// Helper function to get category name
const getCategoryName = (categoryId: TemplateCategory) => {
  const category = categories.find(c => c.id === categoryId);
  return category ? category.name : 'Uncategorized';
};

// Helper function to get color class based on category color
const getColorClass = (color: string) => {
  switch (color) {
    case 'blue': return 'bg-blue-100 text-blue-800';
    case 'green': return 'bg-green-100 text-green-800';
    case 'purple': return 'bg-purple-100 text-purple-800';
    case 'amber': return 'bg-amber-100 text-amber-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export const AgreementTemplates: React.FC<AgreementTemplatesProps> = ({ 
  onSelectTemplate,
  showPreviewButtons = true,
  showUseButtons = true
}) => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handlePreview = (template: Template) => {
    // In a real application, this would show a preview modal
    toast({
      title: "Template Preview",
      description: `Previewing ${template.name}`,
    });
  };

  const handleUseTemplate = (template: Template) => {
    if (onSelectTemplate) {
      onSelectTemplate(template);
    } else {
      // Navigate to editor with template
      navigate(`/agreements/editor?template=${template.id}`);
      
      toast({
        title: "Template Applied",
        description: `${template.name} has been loaded in the editor`,
      });
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {sampleTemplates.map(template => (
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
              {showPreviewButtons && (
                <Button size="sm" variant="outline" onClick={() => handlePreview(template)}>
                  <Eye size={14} className="mr-1" />
                  Preview
                </Button>
              )}
              {showUseButtons && (
                <Button 
                  size="sm" 
                  className="bg-brand-purple hover:bg-brand-dark-purple"
                  onClick={() => handleUseTemplate(template)}
                >
                  Use Template
                </Button>
              )}
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};

// Export templates for reuse
export const getTemplateById = (templateId: string): Template | undefined => {
  return sampleTemplates.find(template => template.id === templateId);
};

export default AgreementTemplates;
