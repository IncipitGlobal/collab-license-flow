
import React from 'react';

export interface Template {
  id: string;
  name: string;
  description: string;
  category: 'licensing' | 'copyrights' | 'co-branding' | 'trademarks' | 'service';
  tags: string[];
  content: string;
  lastUpdated: string;
  usageCount: number;
  starred?: boolean;
}

export const templateData: Template[] = [
  // Licensing Templates
  {
    id: 'lic-001',
    name: 'Brand Licensing Agreement',
    description: 'Comprehensive agreement for licensing brand assets and intellectual property rights',
    category: 'licensing',
    tags: ['licensing', 'brand', 'licensing', 'IP'],
    content: `BRAND LICENSING AGREEMENT

This Brand Licensing Agreement ("Agreement") is entered into as of __________, 20__, between [LICENSOR NAME], a [STATE] corporation ("Licensor"), and [LICENSEE NAME], a [STATE] corporation ("Licensee").

RECITALS

WHEREAS, Licensor owns and controls certain trademarks, trade names, logos, and brand assets described herein;
WHEREAS, Licensee desires to use such brand assets for commercial purposes under the terms set forth herein;
WHEREAS, both parties wish to establish the terms and conditions governing such use;

NOW, THEREFORE, in consideration of the mutual covenants contained herein, the parties agree as follows:

ARTICLE 1 - GRANT OF RIGHTS
1.1 License Grant. Licensor hereby grants to Licensee a non-exclusive license to use the Licensed Marks in connection with the manufacture, marketing, distribution, and sale of Licensed Products within the Territory.

1.2 Territory. The licensed territory shall be [TERRITORY DESCRIPTION].

1.3 Term. This Agreement shall commence on [START DATE] and continue for [DURATION] unless earlier terminated.

ARTICLE 2 - LICENSED PRODUCTS
2.1 Product Categories. Licensed Products shall include: [PRODUCT CATEGORIES].

2.2 Quality Standards. All Licensed Products must meet Licensor's quality standards and specifications.

ARTICLE 3 - FINANCIAL TERMS
3.1 Royalty Rate. Licensee shall pay Licensor a royalty of [PERCENTAGE]% of Net Sales.

3.2 Minimum Guarantee. Licensee guarantees minimum royalty payments of $[AMOUNT] per year.

3.3 Payment Terms. Royalty payments are due quarterly within 30 days after quarter end.

ARTICLE 4 - MARKETING AND PROMOTION
4.1 Marketing Commitment. Licensee shall spend minimum [PERCENTAGE]% of Net Sales on marketing.

4.2 Approval Rights. All marketing materials require Licensor's prior written approval.

ARTICLE 5 - QUALITY CONTROL
5.1 Standards Compliance. All products must comply with Licensor's brand guidelines.

5.2 Inspection Rights. Licensor may inspect facilities and products upon reasonable notice.

ARTICLE 6 - TERMINATION
6.1 Term Expiration. This Agreement expires on [END DATE] unless renewed.

6.2 Breach Termination. Either party may terminate for material uncured breach.

This Agreement constitutes the entire agreement between the parties and supersedes all prior negotiations, representations, or agreements relating to this subject matter.`,
    lastUpdated: 'May 15, 2025',
    usageCount: 28,
    starred: true
  },
  {
    id: 'lic-002',
    name: 'Software Licensing Agreement',
    description: 'Professional software licensing agreement for commercial software distribution',
    category: 'licensing',
    tags: ['software', 'technology', 'SaaS', 'distribution'],
    content: `SOFTWARE LICENSING AGREEMENT

This Software Licensing Agreement ("Agreement") is made between [LICENSOR NAME] ("Licensor") and [LICENSEE NAME] ("Licensee") as of [DATE].

1. GRANT OF LICENSE
Licensor grants Licensee a non-exclusive, non-transferable license to use the Software subject to the terms and conditions herein.

2. SCOPE OF USE
2.1 Permitted Use. Licensee may use the Software for internal business operations only.
2.2 User Limitations. License is limited to [NUMBER] concurrent users.
2.3 Geographic Limitations. Use is restricted to [TERRITORY].

3. RESTRICTIONS
3.1 No Modification. Licensee may not modify, adapt, or create derivative works.
3.2 No Reverse Engineering. Licensee may not reverse engineer or decompile the Software.
3.3 No Distribution. Licensee may not distribute or sublicense the Software.

4. PAYMENT TERMS
4.1 License Fee. Licensee shall pay an annual license fee of $[AMOUNT].
4.2 Payment Schedule. Fees are payable in advance on each anniversary date.

5. SUPPORT AND MAINTENANCE
5.1 Technical Support. Licensor will provide standard technical support during business hours.
5.2 Updates. Licensor will provide updates and bug fixes at no additional cost.

6. WARRANTY AND LIABILITY
6.1 Limited Warranty. Software is provided with a 90-day limited warranty.
6.2 Limitation of Liability. Licensor's liability is limited to the license fees paid.

7. TERM AND TERMINATION
7.1 Term. This Agreement is effective for one (1) year from the effective date.
7.2 Termination. Either party may terminate with 30 days written notice.

This Agreement is governed by the laws of [STATE/JURISDICTION].`,
    lastUpdated: 'May 12, 2025',
    usageCount: 42
  },
  {
    id: 'lic-003',
    name: 'Music Licensing Agreement',
    description: 'Comprehensive music licensing for synchronization and distribution rights',
    category: 'licensing',
    tags: ['music', 'entertainment', 'synchronization', 'royalties'],
    content: `MUSIC LICENSING AGREEMENT

This Music Licensing Agreement is entered into between [LICENSOR NAME] ("Licensor") and [LICENSEE NAME] ("Licensee") regarding the musical composition titled "[SONG TITLE]".

1. GRANT OF RIGHTS
1.1 Synchronization Rights. Licensor grants Licensee the right to synchronize the Composition with visual media.
1.2 Public Performance Rights. License includes public performance rights in connection with the licensed use.
1.3 Territory. Rights are granted for [TERRITORY].

2. LICENSED USES
2.1 Media Type. Licensed for use in [FILM/TV/COMMERCIAL/OTHER].
2.2 Duration. License permits use for [DURATION] in the final production.
2.3 Exclusivity. This is a [EXCLUSIVE/NON-EXCLUSIVE] license.

3. COMPENSATION
3.1 License Fee. Licensee shall pay $[AMOUNT] as an upfront license fee.
3.2 Backend Royalties. [PERCENTAGE]% of net revenues from exploitation.
3.3 Performance Royalties. Collected through performing rights organizations.

4. DELIVERY AND TECHNICAL SPECIFICATIONS
4.1 Master Recording. Licensor will provide high-quality master recording.
4.2 Metadata. Complete metadata and cue sheets will be provided.

5. CREDIT AND PROMOTION
5.1 Credit Requirements. Licensee must provide appropriate credit in end titles.
5.2 Promotional Materials. Credit required in promotional materials where music credits appear.

6. WARRANTY AND INDEMNIFICATION
6.1 Ownership Warranty. Licensor warrants ownership of all rights granted.
6.2 Clearance Warranty. All necessary clearances have been obtained.

7. TERM
7.1 License Period. License is effective for [TERM] from first use.
7.2 Renewal Options. [RENEWAL TERMS IF APPLICABLE].

This Agreement constitutes the complete understanding between the parties.`,
    lastUpdated: 'May 10, 2025',
    usageCount: 19
  },
  
  // Copyright Templates
  {
    id: 'copy-001',
    name: 'Copyright Assignment Agreement',
    description: 'Complete transfer of copyright ownership from creator to assignee',
    category: 'copyrights',
    tags: ['copyright', 'assignment', 'ownership', 'creative works'],
    content: `COPYRIGHT ASSIGNMENT AGREEMENT

This Copyright Assignment Agreement is made between [ASSIGNOR NAME] ("Assignor") and [ASSIGNEE NAME] ("Assignee") regarding [DESCRIPTION OF WORK].

1. WORK DESCRIPTION
The work subject to this assignment includes: [DETAILED DESCRIPTION OF COPYRIGHTED WORK].

2. ASSIGNMENT OF RIGHTS
2.1 Complete Assignment. Assignor hereby assigns all copyright interests to Assignee.
2.2 Exclusive Rights. Assignment includes all exclusive rights under copyright law.
2.3 Territory. Assignment is effective worldwide in perpetuity.

3. RESERVED RIGHTS
3.1 Moral Rights. [SPECIFY ANY RETAINED MORAL RIGHTS].
3.2 Attribution. Assignor retains right to attribution as original creator.

4. CONSIDERATION
4.1 Payment. Assignee shall pay Assignor $[AMOUNT] upon execution.
4.2 Additional Compensation. [ANY ONGOING ROYALTIES OR PAYMENTS].

5. WARRANTIES
5.1 Originality. Assignor warrants the work is original and doesn't infringe third-party rights.
5.2 Authority. Assignor has full authority to make this assignment.

6. REGISTRATION
6.1 Copyright Registration. Assignee may register copyright in their name.
6.2 Cooperation. Assignor will cooperate in registration process.

This Agreement transfers all copyright interests as of the execution date.`,
    lastUpdated: 'May 8, 2025',
    usageCount: 15
  },
  {
    id: 'copy-002',
    name: 'Copyright License Agreement',
    description: 'Non-exclusive licensing of copyrighted materials for specific uses',
    category: 'copyrights',
    tags: ['copyright', 'license', 'publishing', 'content'],
    content: `COPYRIGHT LICENSE AGREEMENT

This Copyright License Agreement is between [LICENSOR NAME] ("Licensor") and [LICENSEE NAME] ("Licensee") for the work titled "[WORK TITLE]".

1. LICENSED WORK
1.1 Description. The copyrighted work consists of: [DESCRIPTION].
1.2 Medium. Work exists in the following formats: [LIST FORMATS].

2. GRANT OF LICENSE
2.1 Rights Granted. Licensor grants non-exclusive rights to reproduce, distribute, and publicly display the Work.
2.2 Scope of Use. License is limited to [SPECIFIC USES].
2.3 Territory. Rights are granted for [GEOGRAPHIC TERRITORY].

3. TERM AND TERMINATION
3.1 License Term. This license is effective for [DURATION].
3.2 Termination Rights. Either party may terminate with [NOTICE PERIOD] written notice.

4. ROYALTIES AND PAYMENT
4.1 Royalty Rate. Licensee shall pay [PERCENTAGE]% of gross revenues.
4.2 Minimum Guarantee. Annual minimum payment of $[AMOUNT].
4.3 Reporting. Quarterly reports and payments due within 30 days of quarter end.

5. QUALITY AND STANDARDS
5.1 Quality Control. Licensee must maintain quality standards acceptable to Licensor.
5.2 Approval Rights. Licensor has right to approve uses and modifications.

6. COPYRIGHT NOTICE
6.1 Required Notice. All uses must include proper copyright notice.
6.2 Attribution. Credit must be given to original creator.

This Agreement preserves Licensor's copyright ownership while granting specified usage rights.`,
    lastUpdated: 'May 6, 2025',
    usageCount: 23
  },
  {
    id: 'copy-003',
    name: 'Work for Hire Agreement',
    description: 'Agreement establishing work-for-hire relationship for copyright ownership',
    category: 'copyrights',
    tags: ['work for hire', 'copyright', 'employment', 'contractor'],
    content: `WORK FOR HIRE AGREEMENT

This Work for Hire Agreement is between [COMPANY NAME] ("Company") and [CONTRACTOR NAME] ("Contractor") for creation of [WORK DESCRIPTION].

1. WORK DESCRIPTION
1.1 Scope of Work. Contractor will create: [DETAILED DESCRIPTION].
1.2 Deliverables. Work includes the following deliverables: [LIST DELIVERABLES].
1.3 Timeline. Work to be completed by [COMPLETION DATE].

2. WORK FOR HIRE STATUS
2.1 Copyright Ownership. All work created constitutes "work made for hire" under U.S. Copyright Law.
2.2 Company Ownership. Company shall own all copyright and other intellectual property rights.
2.3 Assignment Backup. If work doesn't qualify as work for hire, Contractor assigns all rights to Company.

3. COMPENSATION
3.1 Payment Amount. Company will pay Contractor $[AMOUNT] for the work.
3.2 Payment Schedule. [PAYMENT TERMS AND SCHEDULE].

4. CONTRACTOR OBLIGATIONS
4.1 Original Work. Contractor warrants work will be original and not infringe third-party rights.
4.2 No Conflicting Obligations. Contractor has no conflicting agreements.
4.3 Confidentiality. Contractor will maintain confidentiality of proprietary information.

5. DELIVERY AND ACCEPTANCE
5.1 Delivery Format. Work must be delivered in [SPECIFIED FORMATS].
5.2 Acceptance Criteria. [CRITERIA FOR ACCEPTANCE].

6. WARRANTIES AND INDEMNIFICATION
6.1 Quality Warranty. Work will be performed in professional manner.
6.2 Indemnification. Contractor indemnifies Company against third-party claims.

This Agreement ensures Company owns all rights to commissioned work.`,
    lastUpdated: 'May 4, 2025',
    usageCount: 31
  },

  // Co-branding Templates  
  {
    id: 'cobrand-001',
    name: 'Co-branding Partnership Agreement',
    description: 'Strategic partnership agreement for joint branding initiatives',
    category: 'co-branding',
    tags: ['co-branding', 'partnership', 'joint venture', 'marketing'],
    content: `CO-BRANDING PARTNERSHIP AGREEMENT

This Co-branding Partnership Agreement is between [PARTY A NAME] ("Party A") and [PARTY B NAME] ("Party B") for joint branding of [PRODUCT/SERVICE].

1. PARTNERSHIP OVERVIEW
1.1 Purpose. Parties will collaborate on co-branded [PRODUCT/SERVICE DESCRIPTION].
1.2 Brand Integration. Both parties' brands will be prominently featured.
1.3 Territory. Partnership covers [GEOGRAPHIC TERRITORY].

2. BRAND USAGE RIGHTS
2.1 Mutual License. Each party grants the other rights to use their trademarks and brand assets.
2.2 Usage Guidelines. All brand usage must comply with each party's brand guidelines.
2.3 Approval Process. All co-branded materials require both parties' approval.

3. PRODUCT/SERVICE DEVELOPMENT
3.1 Joint Development. Parties will jointly develop the co-branded offering.
3.2 Responsibilities. Party A responsible for: [LIST]. Party B responsible for: [LIST].
3.3 Quality Standards. All offerings must meet both parties' quality standards.

4. MARKETING AND PROMOTION
4.1 Joint Marketing. Parties will collaborate on marketing campaigns.
4.2 Marketing Budget. Each party contributes [PERCENTAGE]% of marketing costs.
4.3 Brand Positioning. Co-branded offering positioned as [POSITIONING STATEMENT].

5. FINANCIAL ARRANGEMENTS
5.1 Revenue Sharing. Net revenues split [PERCENTAGE A]% / [PERCENTAGE B]%.
5.2 Cost Sharing. Development and operational costs shared [RATIO].
5.3 Financial Reporting. Monthly financial reports provided by managing party.

6. INTELLECTUAL PROPERTY
6.1 Existing IP. Each party retains ownership of pre-existing intellectual property.
6.2 Joint IP. Jointly created IP owned according to [OWNERSHIP STRUCTURE].

7. TERM AND TERMINATION
7.1 Initial Term. Agreement effective for [DURATION].
7.2 Renewal. Automatic renewal unless either party gives [NOTICE PERIOD] notice.

This partnership leverages both brands' strengths for mutual benefit.`,
    lastUpdated: 'May 2, 2025',
    usageCount: 17
  },
  {
    id: 'cobrand-002',
    name: 'Joint Marketing Agreement',
    description: 'Collaborative marketing agreement between complementary brands',
    category: 'co-branding',
    tags: ['joint marketing', 'collaboration', 'advertising', 'promotion'],
    content: `JOINT MARKETING AGREEMENT

This Joint Marketing Agreement is between [COMPANY A] and [COMPANY B] for collaborative marketing of their respective products/services.

1. MARKETING COLLABORATION
1.1 Campaign Scope. Joint marketing campaign for [CAMPAIGN DESCRIPTION].
1.2 Target Audience. Primary target: [AUDIENCE DESCRIPTION].
1.3 Campaign Duration. Campaign runs from [START DATE] to [END DATE].

2. MARKETING ACTIVITIES
2.1 Shared Channels. Joint use of: [LIST MARKETING CHANNELS].
2.2 Content Creation. Collaborative content including: [CONTENT TYPES].
2.3 Event Marketing. Joint participation in [EVENTS/TRADE SHOWS].

3. BRAND REPRESENTATION
3.1 Equal Prominence. Both brands featured with equal prominence.
3.2 Brand Guidelines. All materials must comply with both companies' brand guidelines.
3.3 Message Consistency. Unified messaging strategy across all channels.

4. FINANCIAL OBLIGATIONS
4.1 Budget Allocation. Total campaign budget: $[AMOUNT].
4.2 Cost Sharing. Company A pays [PERCENTAGE]%, Company B pays [PERCENTAGE]%.
4.3 Additional Costs. Unexpected costs shared equally unless otherwise agreed.

5. PERFORMANCE METRICS
5.1 Success Metrics. Campaign success measured by: [KEY PERFORMANCE INDICATORS].
5.2 Reporting. Monthly performance reports shared between parties.
5.3 Attribution. Lead attribution methodology: [DESCRIPTION].

6. CONTENT AND CREATIVE
6.1 Creative Control. Both parties have approval rights over all creative materials.
6.2 Asset Sharing. Parties may share appropriate marketing assets.
6.3 Content Ownership. Joint ownership of co-created content.

This agreement enables both companies to expand reach through collaborative marketing.`,
    lastUpdated: 'April 30, 2025',
    usageCount: 25
  },
  {
    id: 'cobrand-003',
    name: 'Cross-Promotion Agreement',
    description: 'Agreement for mutual promotion and customer referral programs',
    category: 'co-branding',
    tags: ['cross-promotion', 'referrals', 'customer sharing', 'mutual promotion'],
    content: `CROSS-PROMOTION AGREEMENT

This Cross-Promotion Agreement between [COMPANY A NAME] ("Company A") and [COMPANY B NAME] ("Company B") establishes mutual promotion and referral terms.

1. PROMOTIONAL ACTIVITIES
1.1 Customer Referrals. Each party will refer appropriate customers to the other.
1.2 Newsletter Inclusion. Mutual mentions in newsletters and communications.
1.3 Website Features. Cross-promotion on websites and digital properties.

2. REFERRAL PROGRAM
2.1 Referral Process. Structured process for customer referrals: [PROCESS DESCRIPTION].
2.2 Referral Tracking. System for tracking referrals and conversions.
2.3 Qualified Referrals. Definition of qualified referrals: [CRITERIA].

3. COMPENSATION STRUCTURE
3.1 Referral Fees. Company A pays [PERCENTAGE]% for successful referrals from Company B.
3.2 Reciprocal Terms. Company B pays [PERCENTAGE]% for successful referrals from Company A.
3.3 Payment Terms. Referral fees paid within [DAYS] of conversion confirmation.

4. PROMOTIONAL GUIDELINES
4.1 Brand Usage. Guidelines for using each other's brands in promotional materials.
4.2 Message Approval. All promotional messages require prior approval.
4.3 Compliance. All activities must comply with applicable advertising laws.

5. CUSTOMER DATA
5.1 Data Protection. Customer data handled according to privacy policies.
5.2 Consent Required. Customer consent obtained before sharing contact information.
5.3 Data Usage. Referred customer data used only for agreed purposes.

6. PERFORMANCE MONITORING
6.1 Monthly Reports. Exchange of monthly performance and referral reports.
6.2 Review Meetings. Quarterly review meetings to optimize program performance.

This agreement creates mutually beneficial customer acquisition opportunities.`,
    lastUpdated: 'April 28, 2025',
    usageCount: 33
  },

  // Trademark Templates
  {
    id: 'tm-001',
    name: 'Trademark License Agreement',
    description: 'Comprehensive trademark licensing for brand usage rights',
    category: 'trademarks',
    tags: ['trademark', 'licensing', 'brand usage', 'IP rights'],
    content: `TRADEMARK LICENSE AGREEMENT

This Trademark License Agreement is between [LICENSOR NAME] ("Licensor") and [LICENSEE NAME] ("Licensee") regarding the trademark "[TRADEMARK NAME]".

1. TRADEMARK DESCRIPTION
1.1 Licensed Marks. The following trademarks are licensed: [LIST TRADEMARKS].
1.2 Registration Details. Trademark Registration Numbers: [REGISTRATION NUMBERS].
1.3 Trademark Classes. Licensed for use in classes: [TRADEMARK CLASSES].

2. GRANT OF LICENSE
2.1 License Scope. Licensor grants Licensee a [EXCLUSIVE/NON-EXCLUSIVE] license to use the Licensed Marks.
2.2 Permitted Uses. License limited to: [SPECIFIC USES].
2.3 Territory. License covers [GEOGRAPHIC TERRITORY].
2.4 Term. License effective from [START DATE] to [END DATE].

3. QUALITY CONTROL
3.1 Quality Standards. All products/services must meet Licensor's quality standards.
3.2 Approval Rights. Licensor has right to approve all uses of Licensed Marks.
3.3 Brand Guidelines. Licensee must comply with Licensor's brand usage guidelines.
3.4 Inspection Rights. Licensor may inspect Licensee's operations and products.

4. FINANCIAL TERMS
4.1 License Fee. Initial license fee of $[AMOUNT] due upon execution.
4.2 Royalty Rate. Ongoing royalty of [PERCENTAGE]% of Net Sales.
4.3 Minimum Royalties. Annual minimum royalty of $[AMOUNT].
4.4 Reporting. Quarterly sales reports and royalty payments due within 30 days.

5. TRADEMARK PROTECTION
5.1 Registration Maintenance. Licensor responsible for maintaining trademark registrations.
5.2 Enforcement. Licensor has primary responsibility for trademark enforcement.
5.3 Infringement Notification. Licensee must notify Licensor of any suspected infringement.

6. LICENSEE OBLIGATIONS
6.1 Proper Usage. Use trademarks only in approved manner and format.
6.2 Quality Maintenance. Maintain quality standards throughout license term.
6.3 No Challenge. Licensee may not challenge validity of Licensed Marks.

7. TERMINATION
7.1 Expiration. License expires on [END DATE] unless renewed.
7.2 Breach Termination. License may be terminated for material breach.
7.3 Post-Termination. All trademark use must cease upon termination.

This Agreement protects trademark rights while enabling authorized commercial use.`,
    lastUpdated: 'April 26, 2025',
    usageCount: 29
  },
  {
    id: 'tm-002',
    name: 'Trademark Coexistence Agreement',
    description: 'Agreement allowing peaceful coexistence of similar trademarks',
    category: 'trademarks',
    tags: ['trademark', 'coexistence', 'conflict resolution', 'brand protection'],
    content: `TRADEMARK COEXISTENCE AGREEMENT

This Trademark Coexistence Agreement is between [PARTY A NAME] ("Party A") and [PARTY B NAME] ("Party B") regarding their respective trademark rights.

1. BACKGROUND
1.1 Party A Marks. Party A owns/uses the following marks: [LIST PARTY A MARKS].
1.2 Party B Marks. Party B owns/uses the following marks: [LIST PARTY B MARKS].
1.3 Potential Conflict. Parties acknowledge potential trademark conflicts.

2. COEXISTENCE TERMS
2.1 Mutual Recognition. Each party recognizes the other's trademark rights.
2.2 Non-Interference. Neither party will interfere with the other's trademark use.
2.3 Geographic Division. Party A uses marks in [TERRITORY A], Party B in [TERRITORY B].

3. FIELD OF USE RESTRICTIONS
3.1 Party A Restrictions. Party A limited to [SPECIFIC INDUSTRIES/PRODUCTS].
3.2 Party B Restrictions. Party B limited to [SPECIFIC INDUSTRIES/PRODUCTS].
3.3 Prohibited Areas. Neither party may enter: [PROHIBITED FIELDS].

4. TRADEMARK APPLICATIONS
4.1 Prior Notice. 60 days advance notice required for new trademark applications.
4.2 Consultation Process. Good faith consultation on potentially conflicting applications.
4.3 Opposition Rights. Limited rights to oppose applications outside agreed scope.

5. MARKETING AND ADVERTISING
5.1 Confusion Avoidance. All marketing designed to avoid consumer confusion.
5.2 Style Guidelines. Different visual presentations and marketing approaches.
5.3 Channel Separation. Use of different distribution channels where possible.

6. DISPUTE RESOLUTION
6.1 Direct Negotiation. Disputes resolved through direct negotiation first.
6.2 Mediation. Binding mediation if negotiation unsuccessful.
6.3 Arbitration. Final arbitration for unresolved disputes.

7. ENFORCEMENT COOPERATION
7.1 Third-Party Infringement. Cooperation against third-party trademark infringers.
7.2 Information Sharing. Share information about potential trademark violations.

This Agreement enables both parties to maintain their trademark rights without conflict.`,
    lastUpdated: 'April 24, 2025',
    usageCount: 12
  },
  {
    id: 'tm-003',
    name: 'Trademark Assignment Agreement',
    description: 'Complete transfer of trademark ownership and registration',
    category: 'trademarks',
    tags: ['trademark', 'assignment', 'transfer', 'ownership'],
    content: `TRADEMARK ASSIGNMENT AGREEMENT

This Trademark Assignment Agreement transfers trademark ownership from [ASSIGNOR NAME] ("Assignor") to [ASSIGNEE NAME] ("Assignee").

1. ASSIGNED TRADEMARKS
1.1 Trademark Details. The following trademarks are assigned: [TRADEMARK NAMES].
1.2 Registration Numbers. Registration/Application Numbers: [NUMBERS].
1.3 Classes Covered. Trademarks registered/applied for in classes: [CLASSES].

2. ASSIGNMENT OF RIGHTS
2.1 Complete Transfer. Assignor transfers all right, title, and interest in the trademarks.
2.2 Registration Rights. Assignment includes all registration rights and applications.
2.3 Goodwill Transfer. Assignment includes associated goodwill and customer recognition.
2.4 Priority Rights. All priority dates and filing benefits transfer to Assignee.

3. CONSIDERATION
3.1 Purchase Price. Assignee pays Assignor $[AMOUNT] for the trademark assignment.
3.2 Payment Terms. Payment due: [PAYMENT SCHEDULE].
3.3 Escrow. Funds held in escrow until registration transfer completion.

4. ASSIGNOR WARRANTIES
4.1 Ownership. Assignor warrants full ownership of assigned trademarks.
4.2 Validity. Trademarks are valid and enforceable.
4.3 No Encumbrances. No liens, encumbrances, or conflicting rights exist.
4.4 Authorization. Assignor has authority to make this assignment.

5. ASSIGNEE OBLIGATIONS
5.1 Registration Transfer. Assignee will record assignment with trademark office.
5.2 Maintenance. Assignee responsible for maintaining trademark registrations.
5.3 Quality Control. Assignee will maintain trademark quality and distinctiveness.

6. TRANSFER PROCESS
6.1 Documentation. Assignor will provide all necessary assignment documents.
6.2 Office Filings. Parties will cooperate in filing assignment with trademark office.
6.3 Effective Date. Assignment effective upon: [EFFECTIVE DATE CONDITIONS].

7. POST-ASSIGNMENT
7.1 Assignor Restrictions. Assignor may not use assigned trademarks after transfer.
7.2 Cooperation. Assignor will cooperate in any future enforcement actions.
7.3 Records Transfer. All trademark-related records transferred to Assignee.

This Assignment completely transfers trademark ownership and all associated rights.`,
    lastUpdated: 'April 22, 2025',
    usageCount: 18
  },

  // Service Templates
  {
    id: 'serv-001',
    name: 'Professional Services Agreement',
    description: 'Comprehensive agreement for professional consulting and service delivery',
    category: 'service',
    tags: ['services', 'consulting', 'professional', 'agreement'],
    content: `PROFESSIONAL SERVICES AGREEMENT

This Professional Services Agreement is between [SERVICE PROVIDER NAME] ("Provider") and [CLIENT NAME] ("Client") for professional services.

1. SERVICES DESCRIPTION
1.1 Scope of Work. Provider will perform the following services: [DETAILED SERVICE DESCRIPTION].
1.2 Deliverables. The services include these deliverables: [LIST DELIVERABLES].
1.3 Performance Standards. Services will be performed according to: [QUALITY STANDARDS].

2. TERM AND SCHEDULE
2.1 Service Period. Services commence on [START DATE] and end on [END DATE].
2.2 Milestones. Key project milestones: [MILESTONE SCHEDULE].
2.3 Time Allocation. Provider will dedicate [HOURS/PERCENTAGE] to this project.

3. COMPENSATION
3.1 Service Fees. Total fee for services: $[AMOUNT].
3.2 Payment Schedule. Payment terms: [PAYMENT SCHEDULE].
3.3 Expenses. Client will reimburse reasonable expenses: [EXPENSE POLICY].
3.4 Late Payment. Late payments subject to [LATE FEE] penalty.

4. RESPONSIBILITIES
4.1 Provider Obligations. Provider responsible for: [PROVIDER DUTIES].
4.2 Client Obligations. Client responsible for: [CLIENT DUTIES].
4.3 Cooperation. Both parties will cooperate to ensure project success.

5. INTELLECTUAL PROPERTY
5.1 Work Product. All work product created belongs to: [OWNERSHIP TERMS].
5.2 Pre-existing IP. Each party retains rights to pre-existing intellectual property.
5.3 License Grants. [ANY NECESSARY LICENSE GRANTS].

6. CONFIDENTIALITY
6.1 Confidential Information. Both parties will protect confidential information.
6.2 Non-Disclosure. Confidential information may not be disclosed to third parties.
6.3 Duration. Confidentiality obligations survive for [TIME PERIOD].

7. WARRANTIES AND LIABILITY
7.1 Service Warranty. Provider warrants services will be performed professionally.
7.2 Limitation of Liability. Liability limited to fees paid under this Agreement.
7.3 Indemnification. [INDEMNIFICATION PROVISIONS].

This Agreement establishes professional service relationship and delivery expectations.`,
    lastUpdated: 'April 20, 2025',
    usageCount: 35
  },
  {
    id: 'serv-002',
    name: 'Service Level Agreement (SLA)',
    description: 'Detailed service level commitments and performance metrics',
    category: 'service',
    tags: ['SLA', 'service level', 'performance', 'metrics'],
    content: `SERVICE LEVEL AGREEMENT

This Service Level Agreement defines service standards between [SERVICE PROVIDER] ("Provider") and [CLIENT] ("Client").

1. SERVICE OVERVIEW
1.1 Service Description. Provider will deliver: [SERVICE DESCRIPTION].
1.2 Service Scope. Services include: [SCOPE DETAILS].
1.3 Service Hours. Services available: [OPERATING HOURS].

2. PERFORMANCE METRICS
2.1 Availability. Service availability target: [PERCENTAGE]% uptime.
2.2 Response Time. Initial response within: [TIME PERIOD].
2.3 Resolution Time. Issue resolution within: [TIME PERIOD].
2.4 Quality Standards. Service quality measured by: [QUALITY METRICS].

3. SERVICE LEVELS
3.1 Critical Issues. Response: [TIME], Resolution: [TIME].
3.2 High Priority. Response: [TIME], Resolution: [TIME].
3.3 Medium Priority. Response: [TIME], Resolution: [TIME].
3.4 Low Priority. Response: [TIME], Resolution: [TIME].

4. MONITORING AND REPORTING
4.1 Performance Monitoring. Continuous monitoring of service metrics.
4.2 Monthly Reports. Detailed performance reports provided monthly.
4.3 Service Reviews. Quarterly service review meetings.

5. SERVICE CREDITS
5.1 Availability Credits. Credits for availability below [PERCENTAGE]%.
5.2 Response Time Credits. Credits for response time failures.
5.3 Credit Calculation. Credits calculated as: [CALCULATION METHOD].
5.4 Credit Limits. Maximum credits: [LIMIT] per month.

6. ESCALATION PROCEDURES
6.1 Level 1 Support. Initial support contact: [CONTACT INFO].
6.2 Level 2 Escalation. Technical escalation: [ESCALATION PROCESS].
6.3 Management Escalation. Executive escalation: [MANAGEMENT CONTACT].

7. CHANGE MANAGEMENT
7.1 Service Changes. Changes require [NOTICE PERIOD] advance notice.
7.2 Emergency Changes. Emergency change procedures: [PROCESS].
7.3 Client Approval. Significant changes require client approval.

This SLA ensures measurable service delivery and performance accountability.`,
    lastUpdated: 'April 18, 2025',
    usageCount: 27
  }
];

export const getCategoryColor = (category: string) => {
  switch (category) {
    case 'licensing':
      return 'bg-info/10 text-info border-info/20';
    case 'copyrights':
      return 'bg-success/10 text-success border-success/20';
    case 'co-branding':
      return 'bg-primary/10 text-primary border-primary/20';
    case 'trademarks':
      return 'bg-warning/10 text-warning border-warning/20';
    case 'service':
      return 'bg-destructive/10 text-destructive border-destructive/20';
    default:
      return 'bg-muted/40 text-foreground border-border';
  }
};

export const getTemplateById = (id: string): Template | undefined => {
  return templateData.find(template => template.id === id);
};

export default function AgreementTemplates() {
  return <div>Agreement Templates Component</div>;
}
