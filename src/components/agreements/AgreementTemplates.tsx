
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText, Eye, ChevronRight, Tag, Calendar } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export type TemplateCategory = 'licensing' | 'distribution' | 'partnership' | 'services' | 'copyright' | 'co-branding' | 'misc';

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
  filterCategory?: TemplateCategory | 'all';
  searchQuery?: string;
}

// Define template categories with colors
const categories = [
  { id: 'licensing', name: 'Licensing Agreements', color: 'purple' },
  { id: 'distribution', name: 'Distribution Agreements', color: 'green' },
  { id: 'partnership', name: 'Partnership Agreements', color: 'blue' },
  { id: 'services', name: 'Service Agreements', color: 'amber' },
  { id: 'copyright', name: 'Copyright Agreements', color: 'red' },
  { id: 'co-branding', name: 'Co-Branding Agreements', color: 'pink' },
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
  },
  {
    id: 'template-copyright-license',
    name: 'Copyright License Agreement',
    category: 'copyright',
    description: 'Comprehensive template for licensing copyrighted works including text, images, and software.',
    content: `COPYRIGHT LICENSE AGREEMENT

THIS COPYRIGHT LICENSE AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [COPYRIGHT OWNER NAME] ("Licensor"), and [LICENSEE NAME] ("Licensee").

WHEREAS, Licensor is the owner of certain copyrighted works as described in Exhibit A (the "Licensed Works");

WHEREAS, Licensee desires to use the Licensed Works for the purposes described herein;

NOW, THEREFORE, in consideration of the mutual covenants and agreements set forth herein, the parties agree as follows:

1. GRANT OF LICENSE

1.1 License. Subject to the terms and conditions of this Agreement, Licensor hereby grants to Licensee a [EXCLUSIVE/NON-EXCLUSIVE] license to [REPRODUCE/DISTRIBUTE/DISPLAY/PERFORM/CREATE DERIVATIVE WORKS] the Licensed Works for the Purpose specified in Section 1.2.

1.2 Purpose. The license granted herein shall be used solely for the following purpose(s): [DESCRIBE PURPOSE].

1.3 Territory. The territory for this license shall be [TERRITORY DESCRIPTION].

1.4 Term. The term of this Agreement shall commence on the date first written above and shall continue for a period of [TERM], unless earlier terminated pursuant to the provisions of this Agreement.

2. LICENSE LIMITATIONS

2.1 No Sublicensing. Licensee shall not sublicense any rights granted herein without the prior written consent of Licensor.

2.2 No Modifications. Licensee shall not modify the Licensed Works without the prior written consent of Licensor.

3. COMPENSATION

3.1 License Fee. In consideration for the rights granted herein, Licensee shall pay Licensor a one-time fee of [AMOUNT] upon execution of this Agreement.

3.2 Royalties. Licensee shall pay Licensor royalties equal to [PERCENTAGE]% of Gross Revenue derived from the exploitation of the Licensed Works. "Gross Revenue" shall mean all revenue received by Licensee from the exploitation of the Licensed Works.

4. COPYRIGHT NOTICES AND ATTRIBUTION

4.1 Copyright Notices. Licensee shall ensure that all copies of the Licensed Works display the copyright notice: "© [YEAR] [COPYRIGHT OWNER NAME]. All rights reserved."

4.2 Attribution. Licensee shall provide attribution to Licensor as follows: [ATTRIBUTION REQUIREMENTS].

5. OWNERSHIP AND PROTECTION

5.1 Ownership. Licensee acknowledges that Licensor is the owner of all right, title, and interest in and to the Licensed Works. This Agreement does not transfer ownership of the Licensed Works to Licensee.

5.2 Protection. Licensee shall assist Licensor in protecting the Licensed Works from unauthorized use or infringement.

6. REPRESENTATIONS AND WARRANTIES

6.1 Licensor's Representations. Licensor represents and warrants that it is the owner of the Licensed Works and has the right to grant the license contemplated by this Agreement.

6.2 Licensee's Representations. Licensee represents and warrants that it shall use the Licensed Works only as permitted by this Agreement and in compliance with all applicable laws.

7. TERMINATION

7.1 Termination for Breach. Either party may terminate this Agreement upon written notice if the other party breaches any material term of this Agreement and fails to cure such breach within thirty (30) days after receipt of written notice.

7.2 Effect of Termination. Upon termination of this Agreement, Licensee shall immediately cease all use of the Licensed Works.

8. GENERAL PROVISIONS

8.1 Entire Agreement. This Agreement constitutes the entire understanding between the parties concerning the subject matter hereof.

EXHIBIT A: DESCRIPTION OF LICENSED WORKS
[DESCRIBE LICENSED WORKS]

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[COPYRIGHT OWNER NAME]                       [LICENSEE NAME]
By: __________________________              By: __________________________
Name:                                       Name:
Title:                                      Title:
Date:                                       Date:`,
    lastUpdated: '2025-05-20',
    tags: ['copyright', 'license', 'intellectual property', 'creative works'],
    popularityScore: 85
  },
  {
    id: 'template-co-branding',
    name: 'Co-Branding Agreement',
    category: 'co-branding',
    description: 'Framework for brand collaboration and joint marketing initiatives between two companies.',
    content: `CO-BRANDING AGREEMENT

THIS CO-BRANDING AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [COMPANY A NAME] ("Company A"), and [COMPANY B NAME] ("Company B") (collectively, the "Parties").

WHEREAS, Company A and Company B desire to collaborate on a co-branded marketing initiative to promote their respective products/services;

WHEREAS, each Party desires to use the other Party's trademarks, logos, and brand identifiers in connection with the Initiative;

NOW, THEREFORE, in consideration of the mutual covenants and agreements set forth herein, the parties agree as follows:

1. DEFINITIONS

1.1 "Initiative" means the co-branded marketing campaign described in Exhibit A.
1.2 "Company A Marks" means the trademarks, logos, and brand identifiers of Company A as set forth in Exhibit B.
1.3 "Company B Marks" means the trademarks, logos, and brand identifiers of Company B as set forth in Exhibit C.

2. GRANT OF LICENSE

2.1 Company A License. Company A hereby grants to Company B a non-exclusive, non-transferable license to use the Company A Marks solely in connection with the Initiative during the Term and in accordance with the Brand Guidelines.

2.2 Company B License. Company B hereby grants to Company A a non-exclusive, non-transferable license to use the Company B Marks solely in connection with the Initiative during the Term and in accordance with the Brand Guidelines.

2.3 Brand Guidelines. Each Party shall comply with the other Party's brand guidelines as set forth in Exhibit D (for Company A) and Exhibit E (for Company B).

3. INITIATIVE DEVELOPMENT AND IMPLEMENTATION

3.1 Development. The Parties shall collaborate on the development and implementation of the Initiative in accordance with the timeline and responsibilities set forth in Exhibit A.

3.2 Approval Process. All co-branded materials must be approved in writing by both Parties before public release or distribution.

3.3 Costs. Each Party shall bear its own costs related to the Initiative, except as specifically set forth in Exhibit F.

4. TERM AND TERMINATION

4.1 Term. This Agreement shall commence on the date first written above and shall continue for a period of [TERM], unless earlier terminated pursuant to the provisions of this Agreement.

4.2 Termination for Breach. Either Party may terminate this Agreement upon written notice if the other Party breaches any material term of this Agreement and fails to cure such breach within fifteen (15) days after receipt of written notice.

5. OWNERSHIP AND INTELLECTUAL PROPERTY

5.1 Ownership. Each Party retains all right, title, and interest in and to its intellectual property, including without limitation its trademarks, logos, and brand identifiers.

5.2 No Transfer. Nothing in this Agreement shall be construed to transfer ownership of either Party's intellectual property to the other Party.

6. CONFIDENTIALITY

6.1 Confidential Information. Each Party agrees to maintain the confidentiality of all non-public information disclosed by the other Party in connection with the Initiative.

7. GENERAL PROVISIONS

7.1 Entire Agreement. This Agreement constitutes the entire understanding between the parties concerning the subject matter hereof.

EXHIBIT A: INITIATIVE DESCRIPTION
[DESCRIBE INITIATIVE]

EXHIBIT B: COMPANY A MARKS
[LIST COMPANY A MARKS]

EXHIBIT C: COMPANY B MARKS
[LIST COMPANY B MARKS]

EXHIBIT D: COMPANY A BRAND GUIDELINES
[COMPANY A BRAND GUIDELINES]

EXHIBIT E: COMPANY B BRAND GUIDELINES
[COMPANY B BRAND GUIDELINES]

EXHIBIT F: COST ALLOCATION
[COST ALLOCATION]

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[COMPANY A NAME]                             [COMPANY B NAME]
By: __________________________              By: __________________________
Name:                                       Name:
Title:                                      Title:
Date:                                       Date:`,
    lastUpdated: '2025-04-28',
    tags: ['co-branding', 'marketing', 'brand collaboration', 'joint promotion'],
    popularityScore: 88
  },
  {
    id: 'template-services',
    name: 'Professional Services Agreement',
    category: 'services',
    description: 'Comprehensive contract for consulting and professional services engagements.',
    content: `PROFESSIONAL SERVICES AGREEMENT

THIS PROFESSIONAL SERVICES AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [CLIENT NAME] ("Client"), and [SERVICE PROVIDER NAME] ("Service Provider").

WHEREAS, Client desires to engage Service Provider to provide certain professional services;

WHEREAS, Service Provider desires to provide such services to Client;

NOW, THEREFORE, in consideration of the mutual covenants and agreements set forth herein, the parties agree as follows:

1. SERVICES

1.1 Services. Service Provider shall provide to Client the services described in Exhibit A (the "Services").

1.2 Statement of Work. The specific deliverables, timeline, and acceptance criteria for the Services shall be as set forth in the Statement of Work attached hereto as Exhibit B.

2. COMPENSATION AND PAYMENT

2.1 Fees. Client shall pay Service Provider the fees set forth in Exhibit C.

2.2 Expenses. Client shall reimburse Service Provider for reasonable out-of-pocket expenses incurred in connection with the Services, provided that such expenses are pre-approved by Client in writing.

2.3 Invoicing and Payment. Service Provider shall invoice Client [MONTHLY/BI-WEEKLY/UPON COMPLETION OF MILESTONES]. Client shall pay all undisputed amounts within thirty (30) days of receipt of invoice.

3. TERM AND TERMINATION

3.1 Term. This Agreement shall commence on the date first written above and shall continue until completion of the Services, unless earlier terminated pursuant to the provisions of this Agreement.

3.2 Termination for Convenience. Client may terminate this Agreement for convenience upon thirty (30) days' written notice to Service Provider. In such event, Client shall pay for all Services rendered and expenses incurred up to the effective date of termination.

3.3 Termination for Breach. Either party may terminate this Agreement upon written notice if the other party breaches any material term of this Agreement and fails to cure such breach within fifteen (15) days after receipt of written notice.

4. INTELLECTUAL PROPERTY

4.1 Work Product. All deliverables, designs, documentation, and other work product created by Service Provider specifically for Client under this Agreement ("Work Product") shall be considered "works made for hire" and shall be owned exclusively by Client.

4.2 Pre-Existing IP. Service Provider retains all right, title, and interest in and to any pre-existing intellectual property used in connection with the Services.

5. CONFIDENTIALITY

5.1 Confidential Information. Each party agrees to maintain the confidentiality of all non-public information disclosed by the other party in connection with this Agreement.

6. REPRESENTATIONS AND WARRANTIES

6.1 Service Provider represents and warrants that: (a) it has the right and authority to enter into and perform under this Agreement; (b) the Services will be performed in a professional and workmanlike manner; and (c) the Services and Work Product will not infringe or misappropriate any intellectual property rights of any third party.

7. LIMITATION OF LIABILITY

7.1 NEITHER PARTY SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, CONSEQUENTIAL, SPECIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATED TO THIS AGREEMENT.

7.2 SERVICE PROVIDER'S TOTAL CUMULATIVE LIABILITY ARISING OUT OF OR RELATED TO THIS AGREEMENT SHALL NOT EXCEED THE TOTAL AMOUNT PAID BY CLIENT UNDER THIS AGREEMENT.

8. GENERAL PROVISIONS

8.1 Independent Contractor. Service Provider is an independent contractor and not an employee of Client.

8.2 Entire Agreement. This Agreement constitutes the entire understanding between the parties concerning the subject matter hereof.

EXHIBIT A: SERVICES
[DESCRIBE SERVICES]

EXHIBIT B: STATEMENT OF WORK
[STATEMENT OF WORK]

EXHIBIT C: FEES
[FEE STRUCTURE]

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[CLIENT NAME]                                [SERVICE PROVIDER NAME]
By: __________________________              By: __________________________
Name:                                       Name:
Title:                                      Title:
Date:                                       Date:`,
    lastUpdated: '2025-04-15',
    tags: ['services', 'consulting', 'professional', 'contract'],
    popularityScore: 91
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
    case 'red': return 'bg-red-100 text-red-800';
    case 'pink': return 'bg-pink-100 text-pink-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export const AgreementTemplates: React.FC<AgreementTemplatesProps> = ({ 
  onSelectTemplate,
  showPreviewButtons = true,
  showUseButtons = true,
  filterCategory = 'all',
  searchQuery = ''
}) => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // Filter templates based on category and search query
  const filteredTemplates = sampleTemplates
    .filter(template => {
      // Filter by category if not 'all'
      if (filterCategory !== 'all' && template.category !== filterCategory) {
        return false;
      }
      
      // Filter by search query if provided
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

  const handlePreview = (template: Template) => {
    if (onSelectTemplate) {
      onSelectTemplate(template);
    } else {
      toast({
        title: "Template Preview",
        description: `Previewing ${template.name}`,
      });
    }
  };

  const handleUseTemplate = (template: Template) => {
    // Navigate to editor with template
    navigate(`/agreements/editor?template=${template.id}`);
    
    toast({
      title: "Template Applied",
      description: `${template.name} has been loaded in the editor`,
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredTemplates.length === 0 ? (
        <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-12">
          <p className="text-gray-500">No templates found matching your criteria</p>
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
        ))
      )}
    </div>
  );
};

// Export templates for reuse
export const getTemplateById = (templateId: string): Template | undefined => {
  return sampleTemplates.find(template => template.id === templateId);
};

export default AgreementTemplates;
