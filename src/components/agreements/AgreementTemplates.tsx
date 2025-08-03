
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

// Enhanced template data with comprehensive content including signature blocks
const templateData: Template[] = [
  {
    id: 'TMPL-001',
    name: 'Brand Licensing Agreement',
    category: 'licensing',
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

1.4 Reservation of Rights. All rights not specifically granted herein are reserved to Licensor.

ARTICLE 2 - TERRITORY AND TERM
2.1 Territory. The territorial scope of this license shall be limited to [SPECIFY TERRITORY/COUNTRIES].

2.2 Term. This Agreement shall commence on [START DATE] and continue for a period of [TERM LENGTH] years, unless earlier terminated in accordance with the provisions hereof.

2.3 Renewal. This Agreement may be renewed for additional terms upon mutual written consent of the parties at least ninety (90) days prior to expiration.

2.4 Exclusivity. This license is granted on a [EXCLUSIVE/NON-EXCLUSIVE] basis within the Territory.

ARTICLE 3 - ROYALTIES AND PAYMENTS
3.1 Royalty Rate. Licensee shall pay Licensor a royalty equal to [PERCENTAGE]% of Net Sales of Licensed Products.

3.2 Minimum Royalty. Licensee guarantees a minimum annual royalty of $[AMOUNT] beginning in the second year of this Agreement.

3.3 Payment Terms. Royalty payments shall be made quarterly within thirty (30) days after the end of each calendar quarter, accompanied by detailed sales reports.

3.4 Records and Audit. Licensee shall maintain complete records of all sales and shall permit Licensor to audit such records upon reasonable notice during normal business hours.

3.5 Late Payment. Late payments shall incur interest at the rate of [RATE]% per month or the maximum permitted by law, whichever is less.

ARTICLE 4 - QUALITY CONTROL
4.1 Quality Standards. All Licensed Products must meet or exceed Licensor's quality standards and specifications as provided in writing.

4.2 Approval Process. Licensee shall submit samples of all Licensed Products to Licensor for approval prior to manufacture or distribution. Approval shall not be unreasonably withheld.

4.3 Inspection Rights. Licensor reserves the right to inspect Licensee's facilities and quality control procedures upon reasonable notice.

4.4 Quality Maintenance. Licensee agrees to maintain consistent quality standards throughout the term of this Agreement.

ARTICLE 5 - MARKETING AND PROMOTION
5.1 Marketing Obligations. Licensee agrees to use commercially reasonable efforts to market and promote the Licensed Products in the Territory.

5.2 Advertising Approval. All advertising and promotional materials must be approved by Licensor in advance. Such approval shall not be unreasonably withheld or delayed.

5.3 Cooperative Marketing. Parties may engage in joint marketing activities as mutually agreed, with costs shared proportionally.

5.4 Minimum Marketing Spend. Licensee agrees to spend at least [AMOUNT] annually on marketing and promotion of Licensed Products.

5.5 Brand Guidelines. Licensee shall adhere to all brand guidelines and usage standards provided by Licensor.

ARTICLE 6 - INTELLECTUAL PROPERTY
6.1 Ownership. Licensor retains all right, title, and interest in the Licensed Marks and any related intellectual property.

6.2 Improvements. Any improvements to Licensed Marks developed by Licensee shall belong to Licensor and be deemed works made for hire.

6.3 Protection. Both parties shall cooperate in protecting the Licensed Marks from infringement and shall notify each other promptly of any potential violations.

6.4 Registration. Licensor shall maintain all trademark registrations and Licensee shall assist in such maintenance as reasonably requested.

ARTICLE 7 - REPRESENTATIONS AND WARRANTIES
7.1 Licensor Representations. Licensor represents and warrants that:
  (a) It has the right and authority to grant the licenses herein;
  (b) The Licensed Marks do not infringe any third-party rights;
  (c) It will maintain the validity of the Licensed Marks during the term.

7.2 Licensee Representations. Licensee represents and warrants that:
  (a) It has the capacity and authority to enter into this Agreement;
  (b) It will comply with all applicable laws and regulations;
  (c) It will not take any action that would harm the Licensed Marks.

7.3 Disclaimer. EXCEPT AS EXPRESSLY SET FORTH HEREIN, LICENSOR MAKES NO WARRANTIES, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY OR FITNESS FOR A PARTICULAR PURPOSE.

ARTICLE 8 - INDEMNIFICATION
8.1 Licensee Indemnification. Licensee shall indemnify and hold harmless Licensor from any claims arising from:
  (a) Licensee's use of the Licensed Marks;
  (b) The manufacture, sale, or distribution of Licensed Products;
  (c) Breach of this Agreement by Licensee.

8.2 Licensor Indemnification. Licensor shall indemnify Licensee against claims that the Licensed Marks infringe third-party intellectual property rights.

8.3 Indemnification Procedures. The indemnifying party shall have the right to control the defense of any claim subject to indemnification.

ARTICLE 9 - TERMINATION
9.1 Termination for Cause. Either party may terminate this Agreement for material breach upon thirty (30) days written notice if the breach is not cured within such period.

9.2 Termination for Insolvency. Either party may terminate immediately upon the other party's insolvency, bankruptcy, or assignment for benefit of creditors.

9.3 Effect of Termination. Upon termination:
  (a) All rights granted hereunder shall cease;
  (b) Licensee shall cease all use of Licensed Marks;
  (c) Licensee shall destroy all materials containing Licensed Marks;
  (d) All accrued obligations shall survive termination.

9.4 Sell-Off Period. Licensee may sell existing inventory for ninety (90) days after termination, subject to continued royalty payments.

ARTICLE 10 - CONFIDENTIALITY
10.1 Confidential Information. Each party acknowledges it may receive confidential information and agrees to maintain such information in confidence.

10.2 Non-Disclosure. Neither party shall disclose confidential information to third parties without prior written consent.

ARTICLE 11 - GENERAL PROVISIONS
11.1 Governing Law. This Agreement shall be governed by the laws of [STATE/JURISDICTION].

11.2 Dispute Resolution. Any disputes shall be resolved through binding arbitration in [LOCATION].

11.3 Entire Agreement. This Agreement constitutes the entire agreement between the parties and supersedes all prior negotiations.

11.4 Amendment. This Agreement may only be amended in writing signed by both parties.

11.5 Severability. If any provision is deemed invalid, the remainder shall remain in effect.

11.6 Force Majeure. Neither party shall be liable for delays caused by circumstances beyond their reasonable control.

11.7 Assignment. This Agreement may not be assigned without prior written consent of the other party.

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
Date: _______________________      Date: _______________________

NOTARY ACKNOWLEDGMENT

State of [STATE]
County of [COUNTY]

On this _____ day of ________, 20__, before me personally appeared [NAME], who proved to me on the basis of satisfactory evidence to be the person whose name is subscribed to the within instrument and acknowledged to me that he/she executed the same in his/her authorized capacity, and that by his/her signature on the instrument the person, or the entity upon behalf of which the person acted, executed the instrument.

_____________________________
Notary Public`
  },
  {
    id: 'TMPL-002',
    name: 'Digital Content Distribution',
    category: 'licensing',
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

1.4 Metadata. Owner shall provide complete and accurate metadata for all content.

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

2.4 Platform Requirements. Distributor shall ensure all platforms meet industry-standard technical and legal requirements.

ARTICLE 3 - REVENUE SHARING
3.1 Revenue Split. Net revenues shall be distributed as follows:
- Owner: [PERCENTAGE]%
- Distributor: [PERCENTAGE]%

3.2 Deductions. Platform fees, taxes, and transaction costs shall be deducted before revenue split.

3.3 Currency Conversion. All revenues shall be converted to USD at prevailing exchange rates.

3.4 Minimum Payout. Payments require minimum balance of $50.

ARTICLE 4 - REPORTING AND PAYMENTS
4.1 Monthly Reports. Distributor shall provide detailed monthly reports including:
- Usage metrics and analytics by platform
- Revenue breakdowns by territory and platform
- Geographic performance data
- Demographic information where available

4.2 Payment Schedule. Payments shall be made monthly within 45 days of month-end.

4.3 Audit Rights. Owner may audit Distributor's records upon reasonable notice.

ARTICLE 5 - MARKETING AND PROMOTION
5.1 Marketing Collaboration. Both parties will collaborate on marketing efforts to maximize distribution success.

5.2 Promotional Materials. Distributor may use Owner's promotional materials for marketing purposes.

5.3 Marketing Budget. Parties may agree to shared marketing expenditures.

5.4 Performance Analytics. Distributor shall provide detailed performance analytics and recommendations.

ARTICLE 6 - CONTENT PROTECTION
6.1 DRM and Security. Distributor shall implement appropriate digital rights management and security measures.

6.2 Anti-Piracy. Distributor will take reasonable steps to prevent unauthorized distribution.

6.3 Takedown Procedures. Distributor shall assist with takedown notices for unauthorized use.

6.4 Content Integrity. Distributor warrants that content will not be altered without Owner's consent.

ARTICLE 7 - REPRESENTATIONS AND WARRANTIES
7.1 Owner Warranties. Owner warrants it has all rights necessary to grant the licenses herein and that content complies with applicable laws.

7.2 Distributor Warranties. Distributor warrants it has the technical capability and legal authority to perform distribution services.

ARTICLE 8 - INDEMNIFICATION
8.1 Owner Indemnification. Owner shall indemnify Distributor against claims related to content ownership and compliance.

8.2 Distributor Indemnification. Distributor shall indemnify Owner against claims related to distribution practices.

ARTICLE 9 - TERM AND TERMINATION
9.1 Initial Term. This Agreement shall remain in effect for [NUMBER] years from the effective date.

9.2 Renewal. Agreement may be renewed by mutual written consent.

9.3 Termination Rights. Either party may terminate with 90 days written notice.

9.4 Post-Termination. Content shall be removed from distribution channels within 30 days of termination.

ARTICLE 10 - CONFIDENTIALITY
10.1 Confidential Information. Both parties shall maintain confidentiality of proprietary information.

10.2 Non-Disclosure. Confidential information shall not be disclosed to third parties.

ARTICLE 11 - GENERAL PROVISIONS
11.1 Governing Law. This Agreement shall be governed by [STATE/JURISDICTION] law.

11.2 Dispute Resolution. Disputes shall be resolved through binding arbitration.

11.3 Force Majeure. Neither party liable for delays due to circumstances beyond control.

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
    name: 'Copyright License Agreement',
    category: 'copyrights',
    description: 'Comprehensive copyright licensing agreement for creative works',
    lastUpdated: 'May 8, 2025',
    usageCount: 22,
    starred: true,
    tags: ['copyright', 'creative', 'licensing'],
    content: `COPYRIGHT LICENSE AGREEMENT

This Copyright License Agreement ("Agreement") is entered into as of _____________, 20__, between [COPYRIGHT OWNER NAME], an individual/corporation ("Owner"), and [LICENSEE NAME], a [STATE] corporation ("Licensee").

RECITALS

WHEREAS, Owner is the sole and exclusive owner of certain copyrighted works;
WHEREAS, Licensee desires to license such copyrighted works for commercial purposes;
WHEREAS, the parties wish to establish the terms governing such license;

NOW, THEREFORE, the parties agree as follows:

ARTICLE 1 - GRANT OF LICENSE
1.1 Licensed Works. The copyrighted works subject to this license include: [DETAILED DESCRIPTION OF WORKS]

1.2 Rights Granted. Owner grants Licensee the right to:
  (a) Reproduce the Licensed Works
  (b) Distribute copies of the Licensed Works
  (c) Display the Licensed Works publicly
  (d) Create derivative works based upon the Licensed Works
  (e) Perform the Licensed Works publicly

1.3 Scope of License. This license is [EXCLUSIVE/NON-EXCLUSIVE] within the Territory for the Term.

1.4 Medium and Format. Licensed Works may be used in the following media: [SPECIFY MEDIA/FORMATS]

ARTICLE 2 - TERRITORY AND TERM
2.1 Territory. The license extends to [SPECIFY GEOGRAPHIC TERRITORY]

2.2 Term. This Agreement shall be effective for [TERM LENGTH] commencing on [START DATE]

2.3 Extensions. The term may be extended by mutual written agreement.

ARTICLE 3 - FINANCIAL TERMS
3.1 License Fee. Licensee shall pay Owner a one-time license fee of $[AMOUNT] upon execution of this Agreement.

3.2 Royalties. In addition to the license fee, Licensee shall pay Owner [PERCENTAGE]% of Net Revenues derived from the Licensed Works.

3.3 Advance. Owner acknowledges receipt of an advance payment of $[AMOUNT] against future royalties.

3.4 Accounting. Licensee shall provide quarterly accounting statements within 30 days of each quarter end.

ARTICLE 4 - QUALITY STANDARDS
4.1 Production Quality. All reproductions must meet professional industry standards.

4.2 Credit Requirements. Owner must receive proper attribution in the following form: [COPYRIGHT NOTICE FORMAT]

4.3 Approval Rights. Owner has the right to approve any modifications to the Licensed Works.

ARTICLE 5 - MARKETING AND DISTRIBUTION
5.1 Marketing Efforts. Licensee agrees to use reasonable commercial efforts to market and distribute the Licensed Works.

5.2 Marketing Materials. Licensee may create promotional materials incorporating the Licensed Works subject to Owner's approval.

5.3 Distribution Channels. Licensed Works may be distributed through [SPECIFY CHANNELS]

ARTICLE 6 - INTELLECTUAL PROPERTY PROTECTION
6.1 Copyright Notice. All copies shall include proper copyright notice as specified by Owner.

6.2 Registration. Owner shall maintain copyright registrations for the Licensed Works.

6.3 Infringement. Both parties shall cooperate to protect against copyright infringement.

6.4 Enforcement. Owner retains the right to enforce copyright in the Licensed Works.

ARTICLE 7 - REPRESENTATIONS AND WARRANTIES
7.1 Owner's Representations. Owner represents that:
  (a) It is the sole owner of the Licensed Works
  (b) The Licensed Works do not infringe third-party rights
  (c) It has the authority to grant the rights herein

7.2 Licensee's Representations. Licensee represents that:
  (a) It has the authority to enter this Agreement
  (b) It will not use the Licensed Works in any unlawful manner
  (c) It will comply with all applicable laws

ARTICLE 8 - INDEMNIFICATION
8.1 Owner's Indemnification. Owner shall indemnify Licensee against claims that the Licensed Works infringe third-party copyrights.

8.2 Licensee's Indemnification. Licensee shall indemnify Owner against claims arising from Licensee's use of the Licensed Works.

ARTICLE 9 - MORAL RIGHTS
9.1 Moral Rights Waiver. To the extent permitted by law, Owner waives any moral rights in the Licensed Works.

9.2 Attribution. Licensee agrees to provide attribution to Owner as specified.

ARTICLE 10 - TERMINATION
10.1 Termination for Breach. Either party may terminate upon material uncured breach after 30 days notice.

10.2 Effect of Termination. Upon termination, Licensee shall cease use and destroy all copies of Licensed Works.

10.3 Survival. Certain provisions shall survive termination, including payment obligations and confidentiality.

ARTICLE 11 - GENERAL PROVISIONS
11.1 Governing Law. This Agreement is governed by [STATE/JURISDICTION] law.

11.2 Entire Agreement. This Agreement constitutes the entire understanding between the parties.

11.3 Amendment. Modifications must be in writing and signed by both parties.

SIGNATURES

IN WITNESS WHEREOF, the parties execute this Agreement.

COPYRIGHT OWNER:                    LICENSEE:

[OWNER NAME]                        [LICENSEE NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
  },
  {
    id: 'TMPL-004',
    name: 'Co-Branding Partnership Agreement',
    category: 'co-branding',
    description: 'Strategic partnership agreement for joint branding initiatives',
    lastUpdated: 'May 5, 2025',
    usageCount: 12,
    starred: false,
    tags: ['co-branding', 'partnership', 'joint-venture'],
    content: `CO-BRANDING PARTNERSHIP AGREEMENT

This Co-Branding Partnership Agreement ("Agreement") is entered into as of _____________, 20__, between [COMPANY A NAME], a [STATE] corporation ("Company A"), and [COMPANY B NAME], a [STATE] corporation ("Company B").

RECITALS

WHEREAS, both companies desire to enter into a strategic co-branding partnership;
WHEREAS, the partnership will leverage the strengths and brand recognition of both parties;
WHEREAS, the parties wish to establish terms for their collaborative efforts;

NOW, THEREFORE, the parties agree as follows:

ARTICLE 1 - PARTNERSHIP SCOPE
1.1 Co-Branding Products. The parties will jointly develop and market products bearing both brands: [PRODUCT DESCRIPTION]

1.2 Shared Branding. Both company names, logos, and trademarks will be prominently displayed on co-branded products.

1.3 Target Market. The co-branded products will target [MARKET DESCRIPTION]

1.4 Exclusivity. This partnership is [EXCLUSIVE/NON-EXCLUSIVE] within the defined product category.

ARTICLE 2 - RESPONSIBILITIES
2.1 Company A Responsibilities:
  (a) [SPECIFIC RESPONSIBILITIES]
  (b) Product development and manufacturing
  (c) Quality control implementation

2.2 Company B Responsibilities:
  (a) [SPECIFIC RESPONSIBILITIES]
  (b) Marketing and distribution
  (c) Customer service support

2.3 Joint Responsibilities:
  (a) Product design and development
  (b) Marketing strategy development
  (c) Brand guidelines compliance

ARTICLE 3 - FINANCIAL ARRANGEMENTS
3.1 Investment. Each party shall invest [AMOUNT/PERCENTAGE] in the partnership.

3.2 Revenue Sharing. Net revenues shall be shared as follows:
  - Company A: [PERCENTAGE]%
  - Company B: [PERCENTAGE]%

3.3 Cost Sharing. Partnership costs shall be shared proportionally based on revenue sharing percentages.

3.4 Accounting. Joint accounting records shall be maintained and accessible to both parties.

ARTICLE 4 - BRAND USAGE GUIDELINES
4.1 Brand Standards. Both parties shall adhere to established brand guidelines and usage standards.

4.2 Approval Process. All marketing materials must be approved by both parties before use.

4.3 Brand Protection. Both parties shall protect their respective brands and the co-branded identity.

4.4 Quality Maintenance. Products must meet the quality standards of both brands.

ARTICLE 5 - MARKETING AND PROMOTION
5.1 Joint Marketing Plan. Parties shall develop and implement a comprehensive marketing strategy.

5.2 Marketing Budget. Total marketing budget of $[AMOUNT] shall be shared equally/proportionally.

5.3 Advertising Rights. Both parties have rights to advertise the co-branded products.

5.4 Public Relations. All public announcements must be coordinated and approved by both parties.

ARTICLE 6 - INTELLECTUAL PROPERTY
6.1 Existing IP. Each party retains ownership of its pre-existing intellectual property.

6.2 Joint IP. Intellectual property developed jointly shall be owned equally by both parties.

6.3 License Grant. Each party grants the other a license to use their IP for partnership purposes.

6.4 IP Protection. Both parties shall cooperate in protecting partnership-related intellectual property.

ARTICLE 7 - QUALITY CONTROL
7.1 Quality Standards. All co-branded products must meet the quality standards of both companies.

7.2 Quality Assurance. Regular quality audits shall be conducted by both parties.

7.3 Product Recalls. Procedures for handling product recalls shall be jointly established.

ARTICLE 8 - CONFIDENTIALITY
8.1 Confidential Information. Both parties may receive confidential information during the partnership.

8.2 Non-Disclosure. Confidential information shall not be disclosed to third parties.

8.3 Return of Information. Upon termination, all confidential information shall be returned or destroyed.

ARTICLE 9 - TERM AND TERMINATION
9.1 Initial Term. This Agreement shall be effective for [TERM LENGTH] from the effective date.

9.2 Renewal. The Agreement may be renewed by mutual written consent.

9.3 Termination Rights. Either party may terminate with [NOTICE PERIOD] written notice.

9.4 Effect of Termination. Upon termination, parties shall wind down partnership activities in an orderly manner.

ARTICLE 10 - DISPUTE RESOLUTION
10.1 Negotiation. Disputes shall first be addressed through good faith negotiation.

10.2 Mediation. Unresolved disputes shall be submitted to mediation.

10.3 Arbitration. If mediation fails, disputes shall be resolved through binding arbitration.

ARTICLE 11 - GENERAL PROVISIONS
11.1 Governing Law. This Agreement is governed by [STATE/JURISDICTION] law.

11.2 Force Majeure. Neither party liable for delays due to circumstances beyond reasonable control.

11.3 Assignment. This Agreement may not be assigned without prior written consent.

SIGNATURES

IN WITNESS WHEREOF, the parties execute this Agreement.

COMPANY A:                          COMPANY B:

[COMPANY A NAME]                    [COMPANY B NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
  },
  {
    id: 'TMPL-005',
    name: 'Professional Services Agreement',
    category: 'services',
    description: 'Comprehensive agreement for professional service engagements',
    lastUpdated: 'May 3, 2025',
    usageCount: 35,
    starred: true,
    tags: ['services', 'consulting', 'professional'],
    content: `PROFESSIONAL SERVICES AGREEMENT

This Professional Services Agreement ("Agreement") is entered into as of _____________, 20__, between [CLIENT NAME], a [STATE] corporation ("Client"), and [SERVICE PROVIDER NAME], a [STATE] corporation ("Provider").

RECITALS

WHEREAS, Client requires professional services as described herein;
WHEREAS, Provider has the expertise and resources to provide such services;
WHEREAS, the parties wish to establish the terms of their professional relationship;

NOW, THEREFORE, the parties agree as follows:

ARTICLE 1 - SERVICES
1.1 Scope of Services. Provider shall provide the following services: [DETAILED SERVICE DESCRIPTION]

1.2 Service Standards. All services shall be performed in a professional manner according to industry standards.

1.3 Timeline. Services shall be completed according to the timeline set forth in Exhibit A.

1.4 Deliverables. Provider shall deliver the following: [LIST DELIVERABLES]

ARTICLE 2 - COMPENSATION
2.1 Service Fees. Client shall pay Provider [FEE STRUCTURE] for the services.

2.2 Expenses. Client shall reimburse Provider for reasonable out-of-pocket expenses.

2.3 Payment Terms. Invoices are due within [PAYMENT TERMS] days of receipt.

2.4 Late Payments. Late payments shall incur interest at [RATE]% per month.

ARTICLE 3 - PERFORMANCE OBLIGATIONS
3.1 Provider Obligations:
  (a) Perform services with professional competence
  (b) Meet all agreed-upon deadlines
  (c) Maintain confidentiality of Client information
  (d) Provide regular progress updates

3.2 Client Obligations:
  (a) Provide necessary information and access
  (b) Make timely decisions on matters requiring approval
  (c) Pay fees according to agreed terms
  (d) Cooperate in good faith

ARTICLE 4 - INTELLECTUAL PROPERTY
4.1 Work Product. All work product created specifically for Client shall be owned by Client.

4.2 Provider Tools. Provider retains ownership of its pre-existing tools and methodologies.

4.3 License Grant. Provider grants Client a perpetual license to use work product.

ARTICLE 5 - CONFIDENTIALITY
5.1 Confidential Information. Provider acknowledges it may receive Client's confidential information.

5.2 Non-Disclosure. Provider agrees to maintain confidentiality and not disclose information to third parties.

5.3 Return of Information. Upon completion, Provider shall return all confidential materials.

ARTICLE 6 - WARRANTIES AND REPRESENTATIONS
6.1 Provider Warranties. Provider warrants that:
  (a) It has the expertise to perform the services
  (b) Services will be performed in a workmanlike manner
  (c) Work product will not infringe third-party rights

6.2 Limitation of Warranties. EXCEPT AS EXPRESSLY SET FORTH, PROVIDER MAKES NO OTHER WARRANTIES.

ARTICLE 7 - INDEMNIFICATION
7.1 Provider Indemnification. Provider shall indemnify Client against claims arising from Provider's negligence or misconduct.

7.2 Client Indemnification. Client shall indemnify Provider against claims arising from Client's misuse of work product.

ARTICLE 8 - LIMITATION OF LIABILITY
8.1 Limitation. Provider's liability shall not exceed the fees paid under this Agreement.

8.2 Consequential Damages. Neither party shall be liable for consequential or indirect damages.

ARTICLE 9 - TERMINATION
9.1 Termination for Convenience. Either party may terminate with [NOTICE PERIOD] written notice.

9.2 Termination for Cause. Either party may terminate immediately for material breach.

9.3 Effect of Termination. Provider shall be paid for services performed up to termination date.

ARTICLE 10 - GENERAL PROVISIONS
10.1 Independent Contractor. Provider is an independent contractor, not an employee of Client.

10.2 Governing Law. This Agreement is governed by [STATE/JURISDICTION] law.

10.3 Entire Agreement. This Agreement constitutes the entire understanding between the parties.

SIGNATURES

IN WITNESS WHEREOF, the parties execute this Agreement.

CLIENT:                             SERVICE PROVIDER:

[CLIENT NAME]                       [PROVIDER NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
  }
];

// Helper function to get category color
const getCategoryColor = (category: string) => {
  switch (category) {
    case 'licensing':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'copyrights':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'co-branding':
      return 'bg-purple-100 text-purple-800 border-purple-200';
    case 'services':
      return 'bg-orange-100 text-orange-800 border-orange-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

export const getTemplateById = (templateId: string): Template | null => {
  const template = templateData.find(t => t.id === templateId);
  
  if (!template) {
    return {
      id: templateId,
      name: 'Custom Template',
      category: 'services',
      description: 'Custom agreement template',
      lastUpdated: new Date().toLocaleDateString(),
      usageCount: 0,
      starred: false,
      tags: ['custom'],
      content: `AGREEMENT

This Agreement is entered into as of _____________, 20__, between [PARTY A NAME] and [PARTY B NAME].

RECITALS

WHEREAS, the parties wish to enter into this agreement for [PURPOSE];

NOW, THEREFORE, the parties agree as follows:

ARTICLE 1 - [CLAUSE TITLE]
1.1 [Clause content]

ARTICLE 2 - [CLAUSE TITLE]
2.1 [Clause content]

ARTICLE 3 - TERM
3.1 This Agreement shall commence on [START DATE] and continue for [DURATION].

ARTICLE 4 - GENERAL PROVISIONS
4.1 Governing Law. This Agreement shall be governed by the laws of [JURISDICTION].
4.2 Entire Agreement. This Agreement constitutes the entire agreement between the parties.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

PARTY A:                            PARTY B:

[PARTY A NAME]                      [PARTY B NAME]


By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
    };
  }
  
  return template;
};

export { templateData, getCategoryColor };

const AgreementTemplates = () => {
  return null;
};

export default AgreementTemplates;
