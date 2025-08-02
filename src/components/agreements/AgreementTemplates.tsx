import React from 'react';

export type TemplateCategory = 'licensing' | 'distribution' | 'partnership' | 'copyright' | 'co-branding' | 'services' | 'all';

export interface Template {
  id: string;
  name: string;
  category: TemplateCategory;
  description: string;
  tags: string[];
  content: string;
}

const templates: Template[] = [
  {
    id: 'licensing-1',
    name: 'Brand Licensing Agreement',
    category: 'licensing',
    description: 'Agreement for licensing brand assets and intellectual property',
    tags: ['brand', 'licensing', 'intellectual property'],
    content: `BRAND LICENSING AGREEMENT

This Brand Licensing Agreement ("Agreement") is made as of [DATE] by and between [LICENSOR NAME] ("Licensor") and [LICENSEE NAME] ("Licensee").

1. GRANT OF LICENSE
Licensor grants Licensee a non-exclusive, non-transferable license to use the Licensed Brand Assets as defined herein.

2. TERM
The term of this Agreement shall commence on [START DATE] and continue for [DURATION].

3. LICENSE FEE
Licensee shall pay Licensor a license fee of $[AMOUNT] payable as follows: [PAYMENT TERMS].

4. USE OF LICENSED MATERIALS
Licensee agrees to use the Licensed Brand Assets only in accordance with the guidelines provided by Licensor.

5. TERMINATION
Either party may terminate this Agreement upon [NOTICE PERIOD] written notice.

6. MISCELLANEOUS
This Agreement constitutes the entire agreement between the parties and supersedes all prior agreements.`
  },
  {
    id: 'licensing-2',
    name: 'Software Licensing Agreement',
    category: 'licensing',
    description: 'License agreement for software usage and distribution',
    tags: ['software', 'license', 'distribution'],
    content: `SOFTWARE LICENSING AGREEMENT

This Software Licensing Agreement ("Agreement") is entered into as of [DATE] by and between [LICENSOR NAME] ("Licensor") and [LICENSEE NAME] ("Licensee").

1. LICENSE GRANT
Licensor grants Licensee a [exclusive/non-exclusive], [perpetual/term-based] license to use the Software as defined herein.

2. RESTRICTIONS
Licensee shall not copy, modify, or distribute the Software except as expressly permitted.

3. PAYMENT
Licensee agrees to pay Licensor $[AMOUNT] as license fees according to the schedule.

4. SUPPORT AND MAINTENANCE
Licensor will provide support and maintenance services as described in Exhibit A.

5. TERM AND TERMINATION
This Agreement shall remain in effect until terminated by either party with [NOTICE PERIOD] notice.

6. WARRANTY DISCLAIMER
The Software is provided "as is" without warranties of any kind.`
  },
  {
    id: 'licensing-3',
    name: 'Trademark Licensing Agreement',
    category: 'licensing',
    description: 'Agreement for licensing trademark rights',
    tags: ['trademark', 'license', 'brand'],
    content: `TRADEMARK LICENSING AGREEMENT

This Trademark Licensing Agreement ("Agreement") is made effective as of [DATE] by and between [TRADEMARK OWNER] ("Licensor") and [LICENSEE] ("Licensee").

1. LICENSE GRANT
Licensor grants Licensee the right to use the Trademark in connection with the products/services described herein.

2. QUALITY CONTROL
Licensee agrees to maintain the quality standards set by Licensor.

3. ROYALTIES
Licensee shall pay Licensor royalties of [PERCENTAGE]% of net sales.

4. TERM
The term of this Agreement shall be [DURATION] unless terminated earlier.

5. TERMINATION
Licensor may terminate this Agreement upon breach by Licensee.

6. MISCELLANEOUS
This Agreement shall be governed by the laws of [JURISDICTION].`
  },
  {
    id: 'licensing-4',
    name: 'Music Licensing Agreement',
    category: 'licensing',
    description: 'License for music usage and distribution',
    tags: ['music', 'license', 'distribution'],
    content: `MUSIC LICENSING AGREEMENT

This Music Licensing Agreement ("Agreement") is entered into on [DATE] by and between [RIGHTS HOLDER] ("Licensor") and [LICENSEE] ("Licensee").

1. GRANT OF LICENSE
Licensor grants Licensee a license to use the musical works described herein.

2. USAGE
Licensee may use the music for [specified purposes].

3. FEES
Licensee shall pay Licensor $[AMOUNT] as license fees.

4. TERM
This Agreement is effective from [START DATE] to [END DATE].

5. TERMINATION
Either party may terminate with [NOTICE PERIOD] notice.

6. WARRANTIES
Licensor warrants that it has the rights to grant this license.`
  },
  {
    id: 'licensing-5',
    name: 'Patent Licensing Agreement',
    category: 'licensing',
    description: 'Agreement for licensing patent rights',
    tags: ['patent', 'license', 'technology'],
    content: `PATENT LICENSING AGREEMENT

This Patent Licensing Agreement ("Agreement") is made as of [DATE] by and between [PATENT OWNER] ("Licensor") and [LICENSEE] ("Licensee").

1. LICENSE GRANT
Licensor grants Licensee a license to make, use, and sell products covered by the patent(s).

2. ROYALTIES
Licensee shall pay royalties as specified in Exhibit A.

3. TERM
The term shall continue until the expiration of the patent(s) or termination.

4. CONFIDENTIALITY
Both parties agree to maintain confidentiality of proprietary information.

5. TERMINATION
This Agreement may be terminated upon breach or insolvency.

6. GOVERNING LAW
This Agreement shall be governed by the laws of [JURISDICTION].`
  },
  {
    id: 'licensing-6',
    name: 'Content Licensing Agreement',
    category: 'licensing',
    description: 'License agreement for digital content usage',
    tags: ['content', 'license', 'digital'],
    content: `CONTENT LICENSING AGREEMENT

This Content Licensing Agreement ("Agreement") is entered into on [DATE] by and between [CONTENT OWNER] ("Licensor") and [LICENSEE] ("Licensee").

1. LICENSE GRANT
Licensor grants Licensee a license to use the digital content described herein.

2. PERMITTED USES
Licensee may use the content for [specified purposes].

3. FEES AND PAYMENT
Licensee agrees to pay $[AMOUNT] as license fees.

4. TERM AND TERMINATION
This Agreement is effective for [DURATION] and may be terminated with notice.

5. WARRANTIES AND REPRESENTATIONS
Licensor represents it has the rights to license the content.

6. LIMITATION OF LIABILITY
Neither party shall be liable for indirect damages.`
  },

  // New Copyright Templates
  {
    id: 'copyright-14',
    name: 'Photography Copyright License',
    category: 'copyright',
    description: 'License agreement for photography usage rights',
    tags: ['photography', 'license', 'usage rights'],
    content: `PHOTOGRAPHY COPYRIGHT LICENSE AGREEMENT

This Photography Copyright License Agreement is entered into on [DATE], between [PHOTOGRAPHER NAME] ("Licensor") and [CLIENT NAME] ("Licensee").

WHEREAS, Licensor owns the copyright to certain photographic works described herein;

WHEREAS, Licensee desires to obtain a license to use such photographic works;

NOW, THEREFORE, the parties agree as follows:

1. GRANT OF LICENSE
Licensor hereby grants to Licensee a [exclusive/non-exclusive] license to use the photographic works for [commercial/editorial/personal] purposes.

2. USAGE RIGHTS
- Print media: [specify limitations]
- Digital media: [specify limitations]
- Duration: [specify term]
- Territory: [specify geographic scope]

3. COPYRIGHT NOTICE
All uses must include proper copyright attribution: "© [YEAR] [PHOTOGRAPHER NAME]"

4. COMPENSATION
License fee: $[AMOUNT]
Additional usage fees: [specify rates]

5. RESTRICTIONS
Licensee may not modify, alter, or create derivative works without written consent.`
  },
  {
    id: 'copyright-15',
    name: 'Software Copyright Assignment',
    category: 'copyright',
    description: 'Assignment of software copyright from developer to company',
    tags: ['software', 'copyright', 'assignment', 'developer'],
    content: `SOFTWARE COPYRIGHT ASSIGNMENT AGREEMENT

This Agreement is made between [DEVELOPER NAME] ("Assignor") and [COMPANY NAME] ("Assignee").

1. ASSIGNMENT OF RIGHTS
Assignor hereby assigns, transfers, and conveys to Assignee all right, title, and interest in and to the software program(s) described as: [SOFTWARE DESCRIPTION]

2. SCOPE OF ASSIGNMENT
This assignment includes:
- Source code and object code
- Documentation and specifications
- All derivative works and modifications
- All copyright, patent, and trade secret rights

3. REPRESENTATIONS
Assignor represents that:
- The software is original work
- No third-party rights are infringed
- Assignor has full authority to make this assignment

4. CONSIDERATION
In consideration for this assignment, Assignee agrees to pay $[AMOUNT].

5. MORAL RIGHTS
Assignor waives all moral rights in the software to the extent permitted by law.`
  },
  {
    id: 'copyright-16',
    name: 'Website Content Copyright License',
    category: 'copyright',
    description: 'License for website content usage and distribution',
    tags: ['website', 'content', 'digital rights'],
    content: `WEBSITE CONTENT COPYRIGHT LICENSE

This License Agreement governs the use of website content owned by [CONTENT OWNER] ("Licensor") and licensed to [LICENSEE NAME] ("Licensee").

1. LICENSED CONTENT
This license covers:
- Text content and articles
- Images and graphics
- Video and audio materials
- Interactive elements

2. PERMITTED USES
Licensee may:
- Display content on designated websites
- Modify content for formatting purposes
- Translate content with attribution

3. RESTRICTIONS
Licensee may not:
- Redistribute content to third parties
- Use content for competing websites
- Remove copyright notices

4. ATTRIBUTION REQUIREMENTS
All content must include: "Content licensed from [LICENSOR NAME]"

5. LICENSE TERM
This license is effective for [DURATION] beginning [START DATE].`
  },
  {
    id: 'copyright-17',
    name: 'Book Publishing Copyright Agreement',
    category: 'copyright',
    description: 'Copyright agreement between author and publisher',
    tags: ['book', 'publishing', 'author rights'],
    content: `BOOK PUBLISHING COPYRIGHT AGREEMENT

This Agreement is between [AUTHOR NAME] ("Author") and [PUBLISHER NAME] ("Publisher") regarding the book titled "[BOOK TITLE]".

1. GRANT OF RIGHTS
Author grants Publisher the exclusive right to publish, distribute, and sell the Work in the following formats:
- Print editions (hardcover/paperback)
- Digital editions (e-book)
- Audio editions

2. TERRITORY AND TERM
- Territory: [specify regions]
- Initial term: [duration]
- Renewal options: [specify conditions]

3. ROYALTIES
- Print editions: [percentage]% of net receipts
- Digital editions: [percentage]% of net receipts
- Audio editions: [percentage]% of net receipts

4. AUTHOR RESPONSIBILITIES
- Deliver completed manuscript by [DATE]
- Provide marketing support as reasonably requested
- Ensure work is original and non-infringing

5. REVERSION OF RIGHTS
Rights revert to Author if work goes out of print for [duration].`
  },
  {
    id: 'copyright-18',
    name: 'Artwork Copyright Commission',
    category: 'copyright',
    description: 'Commission agreement for custom artwork creation',
    tags: ['artwork', 'commission', 'custom work'],
    content: `ARTWORK COPYRIGHT COMMISSION AGREEMENT

This Commission Agreement is between [ARTIST NAME] ("Artist") and [CLIENT NAME] ("Client") for the creation of original artwork.

1. COMMISSIONED WORK
Artist agrees to create original artwork according to the following specifications:
- Medium: [specify medium]
- Size: [dimensions]
- Subject matter: [description]
- Completion date: [DATE]

2. COPYRIGHT OWNERSHIP
Upon full payment, copyright ownership transfers to Client, including:
- Right to reproduce and display
- Right to create derivative works
- Right to distribute and sell

3. ARTIST'S RIGHTS
Artist retains the right to:
- Display work in portfolio
- Use for promotional purposes
- Attribution credit

4. PAYMENT TERMS
- Total fee: $[AMOUNT]
- Payment schedule: [specify schedule]
- Additional costs: [materials, shipping, etc.]

5. REVISIONS
Up to [NUMBER] revisions included; additional revisions at $[RATE] per hour.`
  },
  {
    id: 'copyright-19',
    name: 'Video Content Copyright License',
    category: 'copyright',
    description: 'License agreement for video content usage rights',
    tags: ['video', 'content', 'broadcast rights'],
    content: `VIDEO CONTENT COPYRIGHT LICENSE AGREEMENT

This Agreement is between [CONTENT OWNER] ("Licensor") and [LICENSEE NAME] ("Licensee") regarding video content titled "[VIDEO TITLE]".

1. LICENSED CONTENT
This license covers the video content including:
- Video footage and audio
- Graphics and titles
- Music and sound effects (if owned by Licensor)

2. USAGE RIGHTS GRANTED
Licensee may:
- Broadcast on specified channels/platforms
- Stream online within territory
- Edit for time constraints (with approval)

3. TERRITORY AND EXCLUSIVITY
- Territory: [specify regions]
- Exclusivity: [exclusive/non-exclusive]
- Competing content restrictions: [specify]

4. LICENSE TERM
- Initial term: [duration]
- Renewal options: [specify terms]
- Termination conditions: [specify]

5. LICENSE FEE
- Initial license fee: $[AMOUNT]
- Renewal fees: [specify rates]
- Revenue sharing: [if applicable]

6. TECHNICAL SPECIFICATIONS
Content delivered in format: [specify technical requirements]`
  },

  // New Co-Branding Templates
  {
    id: 'co-branding-7',
    name: 'Product Co-Branding Partnership',
    category: 'co-branding',
    description: 'Joint product development and branding agreement',
    tags: ['product', 'joint venture', 'development'],
    content: `PRODUCT CO-BRANDING PARTNERSHIP AGREEMENT

This Agreement is between [COMPANY A] and [COMPANY B] for joint product development and co-branding.

1. PARTNERSHIP SCOPE
The parties agree to jointly develop and market the product described as: [PRODUCT DESCRIPTION]

2. BRAND INTEGRATION
- Both company logos will be displayed with equal prominence
- Product name: [CO-BRANDED PRODUCT NAME]
- Branding guidelines: [specify requirements]

3. DEVELOPMENT RESPONSIBILITIES
Company A responsibilities:
- [list specific contributions]

Company B responsibilities:
- [list specific contributions]

4. REVENUE SHARING
- Manufacturing costs: [split arrangement]
- Marketing costs: [split arrangement]
- Net revenue split: [percentage for each party]

5. INTELLECTUAL PROPERTY
- Joint ownership of co-developed IP
- Individual companies retain existing IP
- New joint IP ownership: [specify arrangement]

6. MARKETING AND DISTRIBUTION
- Joint marketing campaigns required
- Distribution channels: [specify arrangements]
- Sales territory allocation: [specify regions]`
  },
  {
    id: 'co-branding-8',
    name: 'Event Co-Sponsorship Agreement',
    category: 'co-branding',
    description: 'Co-branding agreement for event sponsorship',
    tags: ['event', 'sponsorship', 'marketing'],
    content: `EVENT CO-SPONSORSHIP AGREEMENT

This Agreement is between [SPONSOR A] and [SPONSOR B] for co-sponsorship of [EVENT NAME].

1. EVENT DETAILS
- Event: [EVENT NAME]
- Date(s): [EVENT DATES]
- Location: [VENUE]
- Expected attendance: [NUMBER]

2. CO-SPONSORSHIP BENEFITS
Both sponsors receive:
- Equal logo placement on all materials
- Speaking opportunities at event
- Booth space allocation
- Attendee contact information

3. FINANCIAL OBLIGATIONS
- Total sponsorship cost: $[AMOUNT]
- Sponsor A contribution: $[AMOUNT] ([PERCENTAGE]%)
- Sponsor B contribution: $[AMOUNT] ([PERCENTAGE]%)

4. MARKETING RIGHTS
- Joint press releases
- Social media co-promotion
- Cross-promotional opportunities
- Use of event footage and photos

5. EXCLUSIVITY
Neither sponsor may participate in competing events within [TIME PERIOD] in the same market.

6. PERFORMANCE METRICS
Success will be measured by:
- Attendance numbers
- Lead generation
- Brand awareness metrics`
  },
  {
    id: 'co-branding-9',
    name: 'Restaurant Co-Branding Menu',
    category: 'co-branding',
    description: 'Co-branding agreement for restaurant menu items',
    tags: ['restaurant', 'food', 'menu collaboration'],
    content: `RESTAURANT CO-BRANDING MENU AGREEMENT

This Agreement is between [RESTAURANT NAME] ("Restaurant") and [BRAND NAME] ("Brand Partner") for co-branded menu items.

1. CO-BRANDED MENU ITEMS
The parties agree to create and offer:
- [list specific menu items]
- Featuring Brand Partner's products/flavors
- Co-branded naming and presentation

2. BRANDING REQUIREMENTS
- Menu items clearly identify both brands
- Point-of-sale materials feature both logos
- Staff training on brand story and ingredients

3. SUPPLY AND QUALITY
Brand Partner agrees to:
- Provide ingredients/products at agreed pricing
- Maintain consistent quality standards
- Ensure reliable supply chain

4. REVENUE ARRANGEMENT
- Menu pricing: [specify pricing strategy]
- Revenue split: [percentage arrangement]
- Minimum volume commitments: [specify targets]

5. MARKETING SUPPORT
- Joint promotional campaigns
- Social media cross-promotion
- Special launch events
- Customer sampling programs

6. EXCLUSIVITY
Restaurant agrees not to partner with competing brands in the same category during the term.

7. TERM AND PERFORMANCE
- Initial term: [duration]
- Performance metrics: [sales targets, customer feedback]
- Renewal conditions: [specify requirements]`
  },
  {
    id: 'co-branding-10',
    name: 'Technology Integration Co-Brand',
    category: 'co-branding',
    description: 'Co-branding for integrated technology solutions',
    tags: ['technology', 'integration', 'software'],
    content: `TECHNOLOGY INTEGRATION CO-BRANDING AGREEMENT

This Agreement is between [TECH COMPANY A] and [TECH COMPANY B] for integrated technology solutions.

1. INTEGRATION SCOPE
The parties will integrate their technologies to create:
- [describe integrated solution]
- Combined functionality and features
- Unified user experience

2. CO-BRANDING ELEMENTS
- Joint product naming convention
- Shared marketing materials
- Combined technical documentation
- Dual-branded user interface elements

3. TECHNICAL RESPONSIBILITIES
Company A provides:
- [list technical contributions]
- API access and documentation
- Technical support for integration

Company B provides:
- [list technical contributions]
- Integration development resources
- Quality assurance testing

4. GO-TO-MARKET STRATEGY
- Joint sales approach
- Combined pricing model
- Shared customer support
- Coordinated product launches

5. INTELLECTUAL PROPERTY
- Each party retains ownership of existing IP
- Joint ownership of integration-specific developments
- License grants for necessary underlying technology

6. REVENUE MODEL
- Customer acquisition: [responsibility split]
- Revenue sharing: [percentage breakdown]
- Support costs: [allocation method]`
  },
  {
    id: 'co-branding-11',
    name: 'Fashion Brand Collaboration',
    category: 'co-branding',
    description: 'Limited edition fashion collaboration agreement',
    tags: ['fashion', 'collaboration', 'limited edition'],
    content: `FASHION BRAND COLLABORATION AGREEMENT

This Agreement is between [BRAND A] and [BRAND B] for a limited edition fashion collaboration.

1. COLLABORATION OVERVIEW
The parties agree to create a limited edition collection featuring:
- [number] pieces combining both brand aesthetics
- Exclusive designs unavailable elsewhere
- Limited production run of [quantity] units

2. DESIGN AND DEVELOPMENT
- Joint design sessions and approval process
- Brand A contributes: [specific expertise/materials]
- Brand B contributes: [specific expertise/materials]
- Final design approval required from both parties

3. PRODUCTION AND QUALITY
- Manufacturing location: [specify]
- Quality control standards: [both brands' standards apply]
- Production timeline: [specify key dates]
- Packaging and presentation requirements

4. BRANDING AND MARKETING
- Co-branded labels and packaging
- Joint marketing campaign launch
- Shared social media promotion
- Celebrity/influencer endorsements: [specify arrangement]

5. DISTRIBUTION AND SALES
- Exclusive retail partners: [list approved retailers]
- Online sales channels: [specify platforms]
- Geographic distribution: [territory allocation]
- Pricing strategy: [retail price points]

6. FINANCIAL TERMS
- Development costs: [split arrangement]
- Manufacturing costs: [allocation method]
- Marketing investment: [budget and split]
- Revenue sharing: [percentage after costs]

7. LIMITED EDITION NATURE
- No reproduction or extension without mutual consent
- Archive samples retained by each brand
- Future collaboration options: [specify terms]`
  },
  {
    id: 'co-branding-12',
    name: 'Hotel and Brand Partnership',
    category: 'co-branding',
    description: 'Hospitality co-branding and guest experience agreement',
    tags: ['hospitality', 'hotel', 'guest experience'],
    content: `HOTEL AND BRAND PARTNERSHIP AGREEMENT

This Agreement is between [HOTEL NAME] ("Hotel") and [BRAND NAME] ("Brand Partner") for enhanced guest experiences.

1. PARTNERSHIP OVERVIEW
Brand Partner will provide products/services to enhance the Hotel's guest experience through:
- Branded amenities in guest rooms
- Exclusive services for hotel guests
- Co-branded marketing initiatives

2. BRAND INTEGRATION
- Guest room amenities featuring Brand Partner products
- Lobby and common area branding elements
- Staff uniforms and training incorporating brand elements
- Menu items or spa services branded with Partner brand

3. GUEST EXPERIENCE ENHANCEMENTS
Brand Partner provides:
- [list specific products/services]
- Training for hotel staff on brand story
- Marketing materials for guest information
- Special offers exclusive to hotel guests

4. MARKETING AND PROMOTION
- Joint advertising campaigns
- Social media cross-promotion
- Travel blogger and influencer partnerships
- Loyalty program integration opportunities

5. QUALITY STANDARDS
- All branded elements must meet both parties' quality standards
- Regular quality audits and assessments
- Guest feedback monitoring and response protocols
- Brand compliance requirements

6. FINANCIAL ARRANGEMENT
- Brand Partner investment: $[AMOUNT] for setup and ongoing support
- Revenue sharing from incremental bookings: [percentage]
- Cost of branded amenities: [allocation method]
- Marketing co-investment: [budget split]

7. EXCLUSIVITY
Hotel agrees not to partner with competing brands in the same category during the partnership term.

8. PERFORMANCE METRICS
Success measured by:
- Guest satisfaction scores
- Brand awareness metrics
- Revenue per available room (RevPAR) improvement
- Repeat guest percentages`
  },

  // New Services Templates
  {
    id: 'services-13',
    name: 'Digital Marketing Services Agreement',
    category: 'services',
    description: 'Comprehensive digital marketing services contract',
    tags: ['digital marketing', 'SEO', 'social media', 'advertising'],
    content: `DIGITAL MARKETING SERVICES AGREEMENT

This Agreement is between [AGENCY NAME] ("Agency") and [CLIENT NAME] ("Client") for digital marketing services.

1. SERVICES PROVIDED
Agency will provide the following digital marketing services:
- Search Engine Optimization (SEO)
- Pay-per-click (PPC) advertising management
- Social media marketing and management
- Content creation and marketing
- Email marketing campaigns
- Analytics and reporting

2. SCOPE OF WORK
SEO Services:
- Keyword research and optimization
- On-page and technical SEO
- Link building and outreach
- Monthly SEO reports

PPC Management:
- Campaign setup and optimization
- Ad copy creation and testing
- Bid management and budget optimization
- Monthly PPC performance reports

Social Media:
- Content calendar development
- Daily posting and engagement
- Community management
- Monthly social media analytics

3. PERFORMANCE METRICS
- Website traffic increase: [target percentage]
- Lead generation goals: [number per month]
- Social media growth: [follower targets]
- Return on ad spend (ROAS): [target ratio]

4. CLIENT RESPONSIBILITIES
- Provide necessary access to accounts and platforms
- Approve content and campaigns in timely manner
- Provide brand guidelines and assets
- Monthly budget allocation: $[AMOUNT]

5. REPORTING AND COMMUNICATION
- Monthly comprehensive reports delivered by [date]
- Bi-weekly strategy calls
- Quarterly strategy reviews and optimization

6. TERMS AND PRICING
- Monthly retainer: $[AMOUNT]
- Ad spend budget: $[AMOUNT] (separate from retainer)
- Additional services: [hourly rate or project fees]
- Contract term: [duration] with [notice period] for termination`
  },
  {
    id: 'services-14',
    name: 'IT Support Services Contract',
    category: 'services',
    description: 'Managed IT support and maintenance services agreement',
    tags: ['IT support', 'managed services', 'technical support'],
    content: `MANAGED IT SUPPORT SERVICES AGREEMENT

This Agreement is between [IT SERVICE PROVIDER] ("Provider") and [CLIENT COMPANY] ("Client") for managed IT support services.

1. SERVICES OVERVIEW
Provider will deliver comprehensive IT support including:
- Help desk and technical support
- Network monitoring and maintenance
- Server management and backup services
- Cybersecurity monitoring and updates
- Hardware and software procurement assistance

2. SERVICE LEVEL COMMITMENTS
Help Desk Support:
- Response time: [X] hours for critical issues
- Response time: [X] hours for standard issues
- Availability: [hours] Monday through Friday

Network Monitoring:
- 24/7 automated monitoring
- Proactive issue identification and resolution
- Monthly network performance reports

Backup Services:
- Daily automated backups
- Monthly backup restoration testing
- [retention period] data retention policy

3. SUPPORT TIERS
Tier 1 - Critical Issues:
- System outages affecting business operations
- Security breaches or threats
- Data loss or corruption
- Target resolution: [timeframe]

Tier 2 - Standard Issues:
- Software problems and errors
- Hardware troubleshooting
- User access and permission issues
- Target resolution: [timeframe]

Tier 3 - General Support:
- User training and guidance
- Software installations and updates
- General IT consultation
- Target resolution: [timeframe]

4. CYBERSECURITY SERVICES
- Antivirus and anti-malware management
- Firewall configuration and monitoring
- Security patch management
- Monthly security assessment reports
- Incident response procedures

5. PRICING STRUCTURE
- Monthly base fee: $[AMOUNT] for up to [number] users
- Additional users: $[RATE] per user per month
- On-site support: $[HOURLY RATE] when required
- After-hours emergency support: $[PREMIUM RATE]

6. CLIENT RESPONSIBILITIES
- Provide necessary access to systems and facilities
- Notify Provider of any changes to IT environment
- Follow security policies and procedures
- Maintain current licensing for software`
  },
  {
    id: 'services-15',
    name: 'Accounting and Bookkeeping Services',
    category: 'services',
    description: 'Professional accounting and financial services agreement',
    tags: ['accounting', 'bookkeeping', 'financial services', 'tax'],
    content: `ACCOUNTING AND BOOKKEEPING SERVICES AGREEMENT

This Agreement is between [ACCOUNTING FIRM] ("Accountant") and [CLIENT NAME] ("Client") for professional accounting services.

1. SERVICES PROVIDED
Monthly Bookkeeping:
- Transaction recording and categorization
- Bank and credit card reconciliations
- Accounts payable and receivable management
- Monthly financial statement preparation
- Sales tax return preparation and filing

Quarterly Services:
- Quarterly financial review and analysis
- Estimated tax payment calculations
- Payroll tax return filings
- Financial performance reporting

Annual Services:
- Annual tax return preparation and filing
- Year-end financial statement preparation
- Tax planning and consultation
- Annual business review and analysis

2. DELIVERABLES AND TIMELINE
Monthly Deliverables (due by [date] of following month):
- Profit & Loss Statement
- Balance Sheet
- Cash Flow Statement
- Accounts Aging Reports

Quarterly Deliverables (due by [date] of following month):
- Quarterly business review report
- Tax estimates and planning recommendations

Annual Deliverables:
- Complete tax returns by [date]
- Annual financial statements by [date]

3. CLIENT RESPONSIBILITIES
- Provide all necessary financial documents and records
- Maintain organized record-keeping system
- Respond promptly to requests for information
- Review and approve financial statements
- Provide access to bank accounts and financial systems

4. PRICING STRUCTURE
- Monthly bookkeeping: $[AMOUNT] per month
- Quarterly services: $[AMOUNT] per quarter
- Annual tax preparation: $[AMOUNT]
- Additional consulting: $[HOURLY RATE] per hour

5. CONFIDENTIALITY
Accountant agrees to maintain strict confidentiality of all Client financial information and will not disclose any information without written consent.

6. PROFESSIONAL STANDARDS
All services will be performed in accordance with generally accepted accounting principles (GAAP) and applicable professional standards.`
  },
  {
    id: 'services-16',
    name: 'Legal Services Retainer Agreement',
    category: 'services',
    description: 'Retainer agreement for ongoing legal services',
    tags: ['legal services', 'retainer', 'law firm', 'legal counsel'],
    content: `LEGAL SERVICES RETAINER AGREEMENT

This Agreement is between [LAW FIRM NAME] ("Firm") and [CLIENT NAME] ("Client") for ongoing legal services.

1. SCOPE OF LEGAL SERVICES
The Firm agrees to provide legal services including:
- General legal counsel and advice
- Contract review and negotiation
- Employment law matters
- Business formation and corporate governance
- Intellectual property protection
- Dispute resolution and litigation support

2. RETAINER ARRANGEMENT
- Monthly retainer fee: $[AMOUNT]
- Hourly rate for partners: $[RATE]
- Hourly rate for associates: $[RATE]
- Hourly rate for paralegals: $[RATE]
- Retainer credits applied against monthly billable hours

3. SERVICE DELIVERY
Response Time Commitments:
- Urgent matters: Same business day response
- Standard inquiries: Within 24 hours
- Document review: Within [timeframe] based on complexity
- Contract negotiations: Prompt turnaround based on deal timeline

4. COMMUNICATION AND REPORTING
- Monthly billing statements with detailed time entries
- Quarterly legal updates on relevant law changes
- Annual legal audit and compliance review
- Regular check-ins to discuss ongoing legal needs

5. ADDITIONAL SERVICES
Services not covered by retainer (billed separately):
- Litigation and court appearances
- Complex transactions requiring extensive time
- Regulatory filings and applications
- Due diligence for acquisitions

6. CLIENT COOPERATION
Client agrees to:
- Provide complete and accurate information
- Respond promptly to requests for documents and information
- Keep Firm informed of material business developments
- Follow legal advice and recommendations

7. CONFIDENTIALITY AND PRIVILEGE
All communications between Client and Firm are protected by attorney-client privilege and will be kept strictly confidential.

8. TERMINATION
Either party may terminate this agreement with [notice period] written notice. Client remains responsible for all fees incurred prior to termination.`
  },
  {
    id: 'services-17',
    name: 'Construction Services Contract',
    category: 'services',
    description: 'General construction services agreement',
    tags: ['construction', 'contractor', 'building services', 'project management'],
    content: `CONSTRUCTION SERVICES AGREEMENT

This Agreement is between [CONTRACTOR NAME] ("Contractor") and [CLIENT NAME] ("Client") for construction services.

1. PROJECT DESCRIPTION
Contractor agrees to provide construction services for the project described as:
- Project location: [ADDRESS]
- Scope of work: [DETAILED DESCRIPTION]
- Project specifications: [REFERENCE TO PLANS/SPECS]
- Estimated completion date: [DATE]

2. CONTRACTOR SERVICES
Contractor will provide:
- All labor, materials, and equipment necessary for project completion
- Project management and supervision
- Coordination with subcontractors and suppliers
- Compliance with all applicable building codes and regulations
- Daily cleanup and site maintenance

3. CONTRACT PRICE AND PAYMENT SCHEDULE
- Total contract price: $[AMOUNT]
- Payment schedule:
  * Down payment: $[AMOUNT] upon signing
  * Progress payments: [percentage]% upon completion of each phase
  * Final payment: [percentage]% upon project completion and approval

4. CHANGE ORDERS
- All changes to the original scope must be documented in writing
- Change order pricing: Cost plus [percentage]% markup
- Client approval required before proceeding with changes
- Time extensions granted for approved change orders

5. PROJECT TIMELINE
- Start date: [DATE]
- Substantial completion: [DATE]
- Final completion: [DATE]
- Liquidated damages: $[AMOUNT] per day for delays (if applicable)

6. WARRANTIES AND GUARANTEES
- One-year warranty on all workmanship
- Material warranties as provided by manufacturers
- Contractor responsible for correcting defects during warranty period

7. INSURANCE AND BONDING
Contractor maintains:
- General liability insurance: $[AMOUNT]
- Workers' compensation insurance
- Performance bond: [if required]
- Payment bond: [if required]

8. PERMITS AND INSPECTIONS
- Contractor responsible for obtaining all necessary permits
- Client responsible for permit fees
- Contractor coordinates all required inspections
- Work performed in accordance with approved plans`
  },
  {
    id: 'services-18',
    name: 'Consulting Services Agreement',
    category: 'services',
    description: 'Professional consulting services contract',
    tags: ['consulting', 'advisory', 'professional services', 'strategy'],
    content: `PROFESSIONAL CONSULTING SERVICES AGREEMENT

This Agreement is between [CONSULTANT NAME] ("Consultant") and [CLIENT NAME] ("Client") for professional consulting services.

1. CONSULTING SERVICES
Consultant agrees to provide the following services:
- Strategic planning and business development
- Process improvement and optimization
- Market research and competitive analysis
- Project management and implementation support
- Training and knowledge transfer

2. PROJECT SCOPE
Phase 1: Assessment and Analysis ([duration])
- Current state analysis
- Stakeholder interviews
- Process mapping and documentation
- Gap analysis and recommendations

Phase 2: Strategy Development ([duration])
- Strategic planning workshops
- Action plan development
- Resource requirement analysis
- Implementation timeline creation

Phase 3: Implementation Support ([duration])
- Change management support
- Training program delivery
- Progress monitoring and adjustment
- Knowledge transfer to internal team

3. DELIVERABLES
- Current state assessment report
- Strategic plan document
- Implementation roadmap
- Training materials and documentation
- Monthly progress reports

4. PROJECT MANAGEMENT
- Weekly status calls with key stakeholders
- Monthly steering committee presentations
- Quarterly executive briefings
- Project completion report and recommendations

5. PRICING AND PAYMENT TERMS
- Total project fee: $[AMOUNT]
- Payment structure: [milestone-based/monthly/hourly]
- Expense reimbursement: Actual costs with receipts
- Additional work: $[HOURLY RATE] for scope changes

6. CONSULTANT OBLIGATIONS
- Dedicate necessary time and resources to project success
- Maintain professional standards and confidentiality
- Provide expert advice based on industry best practices
- Transfer knowledge to Client team members

7. CLIENT OBLIGATIONS
- Provide access to necessary personnel and information
- Dedicate internal resources to support project activities
- Make timely decisions on recommendations
- Facilitate access to stakeholders and data

8. INTELLECTUAL PROPERTY
- Pre-existing IP remains with respective owners
- Custom methodologies and frameworks developed remain with Consultant
- Final deliverables and recommendations become Client property
- Client receives license to use methodologies for internal purposes`
  }
];

// Export the getTemplateById function separately to avoid conflicts
export function getTemplateById(id: string): Template | null {
  return templates.find(template => template.id === id) || null;
}

interface AgreementTemplatesProps {
  showUseButtons?: boolean;
  showPreviewButtons?: boolean;
  onSelectTemplate?: (template: Template) => void;
  searchQuery?: string;
  filterCategory?: TemplateCategory;
}

const AgreementTemplates: React.FC<AgreementTemplatesProps> = ({
  showUseButtons = true,
  showPreviewButtons = true,
  onSelectTemplate,
  searchQuery = '',
  filterCategory = 'all',
}) => {
  const filteredTemplates = templates.filter(template => {
    const matchesCategory = filterCategory === 'all' || template.category === filterCategory;
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {filteredTemplates.map(template => (
        <div key={template.id} className="border rounded-md p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <h3 className="text-lg font-semibold mb-1">{template.name}</h3>
          <p className="text-sm text-gray-600 mb-2">{template.description}</p>
          <div className="flex flex-wrap gap-1 mb-3">
            {template.tags.map(tag => (
              <span key={tag} className="text-xs bg-gray-200 rounded px-2 py-0.5">{tag}</span>
            ))}
          </div>
          <div className="flex gap-2">
            {showPreviewButtons && (
              <button
                className="text-sm text-brand-purple hover:underline"
                onClick={() => onSelectTemplate && onSelectTemplate(template)}
                type="button"
              >
                Preview
              </button>
            )}
            {showUseButtons && (
              <button
                className="text-sm bg-brand-purple text-white px-3 py-1 rounded hover:bg-brand-dark-purple"
                onClick={() => onSelectTemplate && onSelectTemplate(template)}
                type="button"
              >
                Use Template
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AgreementTemplates;
