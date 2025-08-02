
import React from 'react';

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

// Template data with content - matches the templates in LicensingTemplates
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

This Brand Licensing Agreement ("Agreement") is entered into as of [DATE], between [LICENSOR NAME], a [STATE] corporation ("Licensor"), and [LICENSEE NAME], a [STATE] corporation ("Licensee").

WHEREAS, Licensor owns and controls certain trademarks, trade names, and brand assets;
WHEREAS, Licensee desires to use such brand assets for commercial purposes;

NOW, THEREFORE, the parties agree as follows:

1. GRANT OF RIGHTS
Licensor grants Licensee a non-exclusive license to use the Licensed Marks in connection with the manufacture, marketing, and sale of Licensed Products.

2. TERRITORY
The territory for this license shall be [TERRITORY].

3. TERM
This Agreement shall commence on [START DATE] and continue for [TERM LENGTH].

4. ROYALTIES
Licensee shall pay Licensor a royalty of [PERCENTAGE]% of Net Sales.

5. QUALITY CONTROL
All Licensed Products must meet Licensor's quality standards.

6. TERMINATION
This Agreement may be terminated by either party with [NOTICE PERIOD] written notice.

7. GOVERNING LAW
This Agreement shall be governed by the laws of [STATE/JURISDICTION].

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.

[SIGNATURE BLOCKS]`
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

This Digital Content Distribution Agreement is entered into between [CONTENT OWNER] ("Owner") and [DISTRIBUTOR] ("Distributor").

1. CONTENT LICENSE
Owner grants Distributor the right to distribute the Content across digital platforms including streaming services, download stores, and mobile applications.

2. DISTRIBUTION CHANNELS
Content may be distributed through the following channels:
- Music streaming platforms (Spotify, Apple Music, etc.)
- Digital download stores
- Mobile applications and games
- Social media platforms

3. REVENUE SHARING
Net revenues shall be split [PERCENTAGE]% to Owner and [PERCENTAGE]% to Distributor after deduction of platform fees and taxes.

4. REPORTING AND PAYMENTS
Distributor shall provide detailed monthly reports including:
- Usage metrics and analytics
- Revenue breakdowns by platform
- Geographic performance data

5. CONTENT DELIVERY
Owner shall deliver content in specified technical formats meeting industry standards.

6. MARKETING AND PROMOTION
Both parties will collaborate on marketing efforts to maximize distribution success.`
  },
  // Add more templates with full content as needed
];

export const getTemplateById = (templateId: string): Template | null => {
  const template = templateData.find(t => t.id === templateId);
  
  // If template not found in static data, create a basic template
  if (!template) {
    return {
      id: templateId,
      name: 'Custom Template',
      category: 'General',
      description: 'Custom agreement template',
      lastUpdated: new Date().toLocaleDateString(),
      usageCount: 0,
      starred: false,
      tags: ['custom'],
      content: `AGREEMENT

This Agreement is entered into as of [DATE], between [PARTY A] and [PARTY B].

WHEREAS, the parties wish to enter into this agreement for [PURPOSE];

NOW, THEREFORE, the parties agree as follows:

1. [CLAUSE TITLE]
[Clause content]

2. [CLAUSE TITLE]
[Clause content]

3. TERM
This Agreement shall commence on [START DATE] and continue for [DURATION].

4. GOVERNING LAW
This Agreement shall be governed by the laws of [JURISDICTION].

IN WITNESS WHEREOF, the parties have executed this Agreement.`
    };
  }
  
  return template;
};

// Export the template data for use in other components
export { templateData };

// Default export for backwards compatibility
const AgreementTemplates = () => {
  return null;
};

export default AgreementTemplates;
