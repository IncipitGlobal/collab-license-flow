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
import { Link, useNavigate } from 'react-router-dom';
import { TemplatePreviewModal } from './TemplatePreviewModal';
import { useToast } from '@/hooks/use-toast';

const LicensingTemplates = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [previewTemplate, setPreviewTemplate] = useState<any>(null);
  const [showPreview, setShowPreview] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Enhanced template data with comprehensive content
  const templates = [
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
    {
      id: 'TMPL-003',
      name: 'Merchandise Licensing',
      category: 'Retail',
      description: 'Template for licensing intellectual property for merchandise and retail products',
      lastUpdated: 'May 5, 2025',
      usageCount: 22,
      starred: true,
      tags: ['merchandise', 'retail', 'products'],
      content: `MERCHANDISE LICENSING AGREEMENT

This Merchandise Licensing Agreement governs the use of intellectual property for retail merchandise.

1. LICENSED PRODUCTS
The following products are covered: apparel, accessories, home goods, and collectibles.

2. MANUFACTURING STANDARDS
All products must meet specified quality and safety standards.

3. ROYALTY STRUCTURE
Licensee pays [PERCENTAGE]% royalty on wholesale price of all Licensed Products.

4. MINIMUM GUARANTEES
Licensee guarantees minimum annual royalty of $[AMOUNT].

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

LICENSOR:                           LICENSEE:

[LICENSOR NAME]                     [LICENSEE NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
    },
    {
      id: 'TMPL-004',
      name: 'Exclusive Rights Agreement',
      category: 'Partnership',
      description: 'Exclusive licensing agreement template for strategic partnerships',
      lastUpdated: 'April 28, 2025',
      usageCount: 8,
      starred: false,
      tags: ['exclusive', 'partnership', 'rights'],
      content: `EXCLUSIVE RIGHTS AGREEMENT

This Exclusive Rights Agreement establishes an exclusive partnership between the parties.

1. EXCLUSIVE GRANT
Licensor grants Licensee exclusive rights in the specified territory and field of use.

2. PERFORMANCE REQUIREMENTS
Licensee must achieve minimum performance metrics to maintain exclusivity.

3. TERM AND RENEWAL
Initial term of [YEARS] with automatic renewal options.

4. STRATEGIC PARTNERSHIP
Parties will collaborate on marketing and business development initiatives.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

LICENSOR:                           LICENSEE:

[LICENSOR NAME]                     [LICENSEE NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
    },
    {
      id: 'TMPL-005',
      name: 'Trademark Licensing',
      category: 'Copyright',
      description: 'Comprehensive trademark licensing agreement with usage guidelines',
      lastUpdated: 'April 25, 2025',
      usageCount: 17,
      starred: false,
      tags: ['trademark', 'copyright', 'usage'],
      content: `TRADEMARK LICENSING AGREEMENT

This Agreement governs the licensing of registered trademarks.

1. TRADEMARK GRANT
Licensor grants rights to use the following trademarks: [LIST MARKS].

2. USAGE GUIDELINES
All trademark usage must comply with brand guidelines and quality standards.

3. QUALITY CONTROL
Licensor reserves the right to inspect and approve all uses of the trademarks.

4. PROTECTION
Both parties will cooperate in protecting the trademarks from infringement.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

LICENSOR:                           LICENSEE:

[LICENSOR NAME]                     [LICENSEE NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
    },
    {
      id: 'TMPL-006',
      name: 'Global Distribution Rights',
      category: 'Distribution',
      description: 'International distribution and licensing rights agreement template',
      lastUpdated: 'April 22, 2025',
      usageCount: 12,
      starred: true,
      tags: ['global', 'international', 'distribution'],
      content: `GLOBAL DISTRIBUTION RIGHTS AGREEMENT

This Agreement establishes worldwide distribution rights.

1. TERRITORIAL SCOPE
Rights granted for distribution in all territories worldwide, excluding [EXCLUDED TERRITORIES].

2. LOCALIZATION
Distributor may adapt content for local markets subject to approval.

3. CURRENCY AND PAYMENTS
All payments in USD, with local tax obligations as specified.

4. COMPLIANCE
Must comply with local laws and regulations in each territory.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

LICENSOR:                           LICENSEE:

[LICENSOR NAME]                     [LICENSEE NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
    },
    {
      id: 'TMPL-007',
      name: 'Software Licensing Agreement',
      category: 'Services',
      description: 'Template for software usage and distribution licensing',
      lastUpdated: 'April 20, 2025',
      usageCount: 19,
      starred: true,
      tags: ['software', 'technology', 'license'],
      content: `SOFTWARE LICENSING AGREEMENT

This Software Licensing Agreement governs the use of proprietary software.

1. LICENSE GRANT
Licensor grants a non-exclusive license to use the Software.

2. PERMITTED USES
Software may be used for [SPECIFIED PURPOSES] only.

3. RESTRICTIONS
No reverse engineering, copying, or distribution without permission.

4. SUPPORT AND UPDATES
Licensor will provide updates and support as specified in Schedule A.

5. WARRANTY DISCLAIMER
Software provided "as is" without warranties.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

LICENSOR:                           LICENSEE:

[LICENSOR NAME]                     [LICENSEE NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
    },
    {
      id: 'TMPL-008',
      name: 'Music Licensing Agreement',
      category: 'Copyright',
      description: 'Agreement for music usage and distribution rights',
      lastUpdated: 'April 18, 2025',
      usageCount: 14,
      starred: false,
      tags: ['music', 'audio', 'media'],
      content: `MUSIC LICENSING AGREEMENT

This Agreement covers the licensing of musical compositions and recordings.

1. MUSICAL WORKS
Rights granted for the following compositions: [LIST WORKS].

2. USAGE RIGHTS
Permitted uses include: synchronization, mechanical reproduction, and public performance.

3. ROYALTY STRUCTURE
Performance royalties: [RATE]
Mechanical royalties: [RATE]
Sync fees: [AMOUNT]

4. COLLECTION SOCIETIES
Parties acknowledge relevant performing rights organizations.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

LICENSOR:                           LICENSEE:

[LICENSOR NAME]                     [LICENSEE NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
    },
    {
      id: 'TMPL-009',
      name: 'Co-Branding Partnership',
      category: 'Co-Branding',
      description: 'Joint venture agreement for co-branding initiatives',
      lastUpdated: 'April 15, 2025',
      usageCount: 25,
      starred: true,
      tags: ['co-branding', 'joint venture', 'partnership'],
      content: `CO-BRANDING PARTNERSHIP AGREEMENT

This Co-Branding Agreement establishes a strategic partnership between the brands.

1. JOINT BRANDING
Parties will jointly market products/services under combined branding.

2. BRAND USAGE RIGHTS
Each party grants the other rights to use their respective trademarks.

3. MARKETING RESPONSIBILITIES
Marketing costs and activities to be shared equally.

4. REVENUE SHARING
Joint venture profits split [PERCENTAGE]% / [PERCENTAGE]%.

5. IP OWNERSHIP
Each party retains ownership of their respective intellectual property.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

LICENSOR:                           LICENSEE:

[LICENSOR NAME]                     [LICENSEE NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
    },
    {
      id: 'TMPL-010',
      name: 'Copyright Assignment Agreement',
      category: 'Copyright',
      description: 'Complete transfer of copyright ownership for creative works',
      lastUpdated: 'April 12, 2025',
      usageCount: 31,
      starred: true,
      tags: ['copyright', 'assignment', 'transfer'],
      content: `COPYRIGHT ASSIGNMENT AGREEMENT

This Copyright Assignment Agreement ("Agreement") is entered into as of _____________, 20__, between [CREATOR NAME], an individual ("Creator"), and [ASSIGNEE NAME], a [STATE] corporation ("Assignee").

RECITALS

WHEREAS, Creator has created certain original works of authorship as described herein;
WHEREAS, Assignee desires to acquire all right, title, and interest in such works;
WHEREAS, Creator is willing to assign all copyright interest in consideration of the payment described herein;

NOW, THEREFORE, the parties agree as follows:

ARTICLE 1 - ASSIGNMENT OF RIGHTS
1.1 Complete Assignment. Creator hereby assigns, transfers, and conveys to Assignee all right, title, and interest in and to the Work, including all copyrights and related rights.

1.2 Work Description. The copyrighted work includes:
- Title: [WORK TITLE]
- Description: [DETAILED DESCRIPTION]
- Medium: [MEDIUM/FORMAT]
- Creation Date: [DATE]

1.3 Scope of Rights. The assignment includes all rights of reproduction, distribution, public display, public performance, and the right to create derivative works.

ARTICLE 2 - CONSIDERATION
2.1 Payment. In consideration for this assignment, Assignee shall pay Creator the sum of $[AMOUNT].

2.2 Payment Terms. Payment shall be made [PAYMENT SCHEDULE].

2.3 Additional Consideration. [ANY ADDITIONAL BENEFITS OR ROYALTIES]

ARTICLE 3 - WARRANTIES AND REPRESENTATIONS
3.1 Creator Warranties. Creator represents and warrants that:
- Creator is the sole author and owner of the Work
- The Work is original and does not infringe any third-party rights
- Creator has the full right and authority to make this assignment
- No other assignments or licenses have been granted

3.2 Title Guarantee. Creator guarantees good and marketable title to the Work.

ARTICLE 4 - MORAL RIGHTS
4.1 Waiver. To the extent permitted by law, Creator waives all moral rights in the Work.

4.2 Attribution. [SPECIFY ANY ATTRIBUTION REQUIREMENTS]

ARTICLE 5 - FURTHER ASSURANCES
5.1 Additional Documents. Creator agrees to execute any additional documents necessary to perfect Assignee's rights.

5.2 Cooperation. Creator shall cooperate in any legal proceedings to protect the Work.

ARTICLE 6 - INDEMNIFICATION
6.1 Creator Indemnification. Creator shall indemnify Assignee against any claims challenging Creator's ownership of the Work.

ARTICLE 7 - GENERAL PROVISIONS
7.1 Governing Law. This Agreement shall be governed by [STATE/JURISDICTION] law.

7.2 Entire Agreement. This Agreement constitutes the entire agreement between the parties.

7.3 Binding Effect. This Agreement shall be binding upon heirs, successors, and assigns.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

CREATOR:                            ASSIGNEE:

[CREATOR NAME]                      [ASSIGNEE NAME]


_____________________________      By: _________________________
Creator Signature                   Name: [NAME]
Date: _______________________      Title: [TITLE]
                                   Date: _______________________


WITNESS:                            WITNESS:

_____________________________      _____________________________
Print Name: [NAME]                  Print Name: [NAME]
Date: _______________________      Date: _______________________`
    },
    {
      id: 'TMPL-011',
      name: 'Work for Hire Agreement',
      category: 'Copyright',
      description: 'Agreement ensuring copyright ownership for commissioned works',
      lastUpdated: 'April 10, 2025',
      usageCount: 18,
      starred: false,
      tags: ['work-for-hire', 'copyright', 'commission'],
      content: `WORK FOR HIRE AGREEMENT

This Agreement establishes work-for-hire relationship for copyright purposes.

1. WORK FOR HIRE
All work performed shall be considered "work made for hire."

2. SCOPE OF WORK
Contractor will create: [DETAILED SCOPE].

3. COPYRIGHT OWNERSHIP
Company shall own all copyright in the work from creation.

4. PAYMENT TERMS
Payment of $[AMOUNT] upon completion and delivery.

5. CONTRACTOR WARRANTIES
Contractor warrants work is original and does not infringe third-party rights.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

COMPANY:                            CONTRACTOR:

[COMPANY NAME]                     [CONTRACTOR NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
    },
    {
      id: 'TMPL-012',
      name: 'Copyright License for Educational Use',
      category: 'Copyright',
      description: 'Licensing copyrighted materials for educational institutions',
      lastUpdated: 'April 8, 2025',
      usageCount: 9,
      starred: false,
      tags: ['copyright', 'education', 'academic'],
      content: `EDUCATIONAL USE COPYRIGHT LICENSE

This Agreement permits educational use of copyrighted materials.

1. EDUCATIONAL LICENSE
Rights granted for non-commercial educational purposes only.

2. PERMITTED USES
Classroom instruction, research, and academic coursework.

3. RESTRICTIONS
No commercial use or distribution outside educational context.

4. ATTRIBUTION
Proper attribution required for all uses.

5. TERM
License valid for academic year [YEAR] with renewal options.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

LICENSOR:                           LICENSEE:

[LICENSOR NAME]                     [LICENSEE NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
    },
    {
      id: 'TMPL-013',
      name: 'Joint Marketing Agreement',
      category: 'Co-Branding',
      description: 'Collaborative marketing and promotional partnership agreement',
      lastUpdated: 'April 6, 2025',
      usageCount: 23,
      starred: true,
      tags: ['joint-marketing', 'promotion', 'collaboration'],
      content: `JOINT MARKETING AGREEMENT

This Agreement establishes a collaborative marketing partnership.

1. MARKETING COLLABORATION
Parties will jointly develop and execute marketing campaigns.

2. SHARED RESOURCES
Marketing budgets, creative assets, and customer lists to be shared.

3. CO-BRANDED MATERIALS
All marketing materials will feature both brands prominently.

4. COST ALLOCATION
Marketing expenses split [PERCENTAGE]% / [PERCENTAGE]%.

5. PERFORMANCE METRICS
Success measured by agreed KPIs including reach, engagement, and conversions.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

PARTY A:                            PARTY B:

[PARTY A NAME]                      [PARTY B NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
    },
    {
      id: 'TMPL-014',
      name: 'Product Co-Development Agreement',
      category: 'Co-Branding',
      description: 'Joint development of co-branded products and services',
      lastUpdated: 'April 4, 2025',
      usageCount: 16,
      starred: false,
      tags: ['co-development', 'product', 'innovation'],
      content: `PRODUCT CO-DEVELOPMENT AGREEMENT

This Agreement governs joint product development and co-branding.

1. DEVELOPMENT COLLABORATION
Parties will jointly develop [PRODUCT/SERVICE DESCRIPTION].

2. RESOURCE CONTRIBUTION
Each party contributes expertise, resources, and funding as specified.

3. IP OWNERSHIP
Jointly developed IP owned equally; existing IP remains with respective owners.

4. GO-TO-MARKET STRATEGY
Joint launch and marketing strategy with shared distribution channels.

5. REVENUE SHARING
Product revenues split according to contribution percentages.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

PARTY A:                            PARTY B:

[PARTY A NAME]                      [PARTY B NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
    },
    {
      id: 'TMPL-015',
      name: 'Cross-Promotional Partnership',
      category: 'Co-Branding',
      description: 'Mutual promotional activities and customer base sharing',
      lastUpdated: 'April 2, 2025',
      usageCount: 11,
      starred: false,
      tags: ['cross-promotion', 'customer-sharing', 'mutual-benefit'],
      content: `CROSS-PROMOTIONAL PARTNERSHIP AGREEMENT

This Agreement establishes mutual promotional activities.

1. PROMOTIONAL ACTIVITIES
Each party will promote the other's products/services to their customers.

2. CUSTOMER ACCESS
Limited access to customer databases for promotional purposes.

3. PROMOTIONAL MATERIALS
Exchange of marketing materials and product information.

4. PERFORMANCE TRACKING
Track referrals and conversions from cross-promotional activities.

5. EXCLUSIVITY
Non-exclusive arrangement allowing similar partnerships with competitors.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

PARTY A:                            PARTY B:

[PARTY A NAME]                      [PARTY B NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
    },
    {
      id: 'TMPL-016',
      name: 'Professional Services Agreement',
      category: 'Services',
      description: 'Comprehensive agreement for professional service providers',
      lastUpdated: 'March 30, 2025',
      usageCount: 27,
      starred: true,
      tags: ['professional-services', 'consulting', 'SOW'],
      content: `PROFESSIONAL SERVICES AGREEMENT

This Agreement governs the provision of professional services.

1. SERVICES DESCRIPTION
Service Provider will provide [DETAILED SERVICE DESCRIPTION].

2. STATEMENT OF WORK
Specific deliverables and timelines detailed in attached SOW.

3. COMPENSATION
Fees: $[AMOUNT] [hourly/fixed/milestone-based]
Payment terms: [PAYMENT SCHEDULE]

4. INTELLECTUAL PROPERTY
Work product ownership and licensing arrangements.

5. CONFIDENTIALITY
Mutual non-disclosure of confidential information.

6. PERFORMANCE STANDARDS
Quality metrics and service level agreements.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

SERVICE PROVIDER:                  CLIENT:

[SERVICE PROVIDER NAME]           [CLIENT NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
    },
    {
      id: 'TMPL-017',
      name: 'SaaS Service Agreement',
      category: 'Services',
      description: 'Software as a Service licensing and usage agreement',
      lastUpdated: 'March 28, 2025',
      usageCount: 34,
      starred: true,
      tags: ['saas', 'software', 'subscription'],
      content: `SOFTWARE AS A SERVICE AGREEMENT

This Agreement governs the use of SaaS platform and services.

1. SERVICE PROVISION
Provider grants access to [SOFTWARE PLATFORM NAME].

2. SUBSCRIPTION TERMS
Subscription level: [TIER]
Monthly/Annual fee: $[AMOUNT]
User licenses: [NUMBER]

3. SERVICE LEVELS
Uptime guarantee: [PERCENTAGE]%
Support response times specified in SLA

4. DATA OWNERSHIP
Customer retains ownership of all data entered into the system.

5. SECURITY AND PRIVACY
Data protection measures and compliance with privacy laws.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

PROVIDER:                            CLIENT:

[PROVIDER NAME]                     [CLIENT NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
    },
    {
      id: 'TMPL-018',
      name: 'Maintenance and Support Services',
      category: 'Services',
      description: 'Ongoing maintenance and technical support service agreement',
      lastUpdated: 'March 26, 2025',
      usageCount: 19,
      starred: false,
      tags: ['maintenance', 'support', 'technical-services'],
      content: `MAINTENANCE AND SUPPORT SERVICES AGREEMENT

This Agreement covers ongoing maintenance and support services.

1. SUPPORT SERVICES
Technical support, bug fixes, and system maintenance.

2. RESPONSE TIMES
Critical issues: [TIME FRAME]
Standard issues: [TIME FRAME]
Enhancement requests: [TIME FRAME]

3. MAINTENANCE WINDOWS
Scheduled maintenance during [SPECIFIED HOURS].

4. SERVICE FEES
Annual maintenance fee: [PERCENTAGE]% of license cost
Additional support: $[HOURLY RATE] per hour

5. SOFTWARE UPDATES
Regular updates and patches included in maintenance fee.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

PROVIDER:                            CLIENT:

[PROVIDER NAME]                     [CLIENT NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
    }
  ];

  // Updated categories with new counts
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

  const handlePreviewTemplate = (template: any) => {
    setPreviewTemplate(template);
    setShowPreview(true);
    toast({
      title: "Template Preview",
      description: `Viewing ${template.name}`,
    });
  };

  const handleUseTemplate = (templateId: string) => {
    navigate(`/agreements/editor?template=${templateId}`);
  };

  const handleCopyTemplate = (template: any) => {
    navigator.clipboard.writeText(template.content).then(() => {
      toast({
        title: "Template Copied",
        description: `${template.name} content has been copied to your clipboard.`,
      });
    }).catch(() => {
      toast({
        title: "Copy Failed",
        description: "Unable to copy template content.",
        variant: "destructive",
      });
    });
  };

  const handleDownloadTemplate = (template: any) => {
    const content = `${template.name}\n\nCategory: ${template.category}\nDescription: ${template.description}\nLast Updated: ${template.lastUpdated}\n\n${template.content}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${template.name.replace(/\s+/g, '_')}_Template.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Template Downloaded",
      description: `${template.name} has been downloaded successfully.`,
    });
  };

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
                  <Button 
                    variant="default" 
                    size="sm" 
                    className="flex-1 bg-brand-purple hover:bg-brand-dark-purple"
                    onClick={() => handleUseTemplate(template.id)}
                  >
                    Use Template
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="px-3"
                    title="Preview template"
                    onClick={() => handlePreviewTemplate(template)}
                  >
                    <Eye size={16} />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="px-3"
                    title="Copy template"
                    onClick={() => handleCopyTemplate(template)}
                  >
                    <Copy size={16} />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="px-3"
                    title="Download template"
                    onClick={() => handleDownloadTemplate(template)}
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

      {/* Template Preview Modal */}
      <TemplatePreviewModal
        template={previewTemplate}
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
        onUseTemplate={handleUseTemplate}
        onCopyTemplate={handleCopyTemplate}
        onDownloadTemplate={handleDownloadTemplate}
      />
    </div>
  );
};

export default LicensingTemplates;
