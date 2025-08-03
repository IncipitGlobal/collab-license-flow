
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
  // New Licensing Templates
  {
    id: 'TMPL-003',
    name: 'Software Licensing Agreement',
    category: 'licensing',
    description: 'Comprehensive software licensing agreement with usage restrictions and support terms',
    lastUpdated: 'May 20, 2025',
    usageCount: 34,
    starred: true,
    tags: ['software', 'licensing', 'technology'],
    content: `SOFTWARE LICENSING AGREEMENT

This Software Licensing Agreement ("Agreement") is entered into as of _____________, 20__, between [LICENSOR NAME], a [STATE] corporation ("Licensor"), and [LICENSEE NAME], a [STATE] corporation ("Licensee").

RECITALS

WHEREAS, Licensor has developed and owns certain software products and associated documentation;
WHEREAS, Licensee desires to obtain a license to use such software products;
WHEREAS, both parties wish to establish the terms governing such license;

NOW, THEREFORE, the parties agree as follows:

ARTICLE 1 - GRANT OF LICENSE
1.1 License Grant. Subject to the terms and conditions of this Agreement, Licensor grants to Licensee a non-exclusive, non-transferable license to use the Licensed Software.

1.2 Licensed Software. The software products covered under this license include:
- [SOFTWARE NAME AND VERSION]
- All related documentation and user manuals
- Updates and patches as made available

1.3 Permitted Uses. Licensee may:
- Install and use the software on [NUMBER] designated computers
- Make one backup copy for archival purposes
- Use the software for internal business operations only

1.4 Restrictions. Licensee shall not:
- Distribute, sublicense, or transfer the software
- Reverse engineer, decompile, or disassemble the software
- Remove or alter any proprietary notices
- Use the software for commercial redistribution

ARTICLE 2 - TERM AND TERMINATION
2.1 Term. This Agreement shall commence on [START DATE] and continue for [TERM LENGTH] unless earlier terminated.

2.2 Termination for Breach. Either party may terminate immediately upon material breach by the other party.

2.3 Effect of Termination. Upon termination, Licensee shall cease all use and return or destroy all copies of the software.

ARTICLE 3 - FEES AND PAYMENT
3.1 License Fee. Licensee shall pay Licensor a license fee of $[AMOUNT] payable [PAYMENT TERMS].

3.2 Maintenance Fee. Annual maintenance fee of $[AMOUNT] for support and updates.

3.3 Late Payment. Late payments shall incur interest at [RATE]% per month.

ARTICLE 4 - SUPPORT AND MAINTENANCE
4.1 Support Services. Licensor shall provide technical support during business hours via email and telephone.

4.2 Updates. Licensor will provide software updates and bug fixes as they become available.

4.3 Upgrades. Major version upgrades may require additional licensing fees.

ARTICLE 5 - WARRANTIES AND DISCLAIMERS
5.1 Limited Warranty. Licensor warrants that the software will perform substantially in accordance with documentation for 90 days.

5.2 Disclaimer. EXCEPT AS EXPRESSLY SET FORTH HEREIN, SOFTWARE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND.

ARTICLE 6 - LIMITATION OF LIABILITY
6.1 Limitation. IN NO EVENT SHALL LICENSOR BE LIABLE FOR INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES.

6.2 Cap on Liability. Licensor's total liability shall not exceed the license fees paid by Licensee.

ARTICLE 7 - CONFIDENTIALITY
7.1 Confidential Information. Both parties acknowledge receipt of confidential information and agree to maintain confidentiality.

7.2 Non-Disclosure. Confidential information shall not be disclosed to third parties without written consent.

ARTICLE 8 - INTELLECTUAL PROPERTY
8.1 Ownership. Licensor retains all right, title, and interest in the software and related intellectual property.

8.2 No Transfer. No title to or ownership of the software is transferred to Licensee.

ARTICLE 9 - GENERAL PROVISIONS
9.1 Governing Law. This Agreement shall be governed by [STATE/JURISDICTION] law.

9.2 Entire Agreement. This Agreement constitutes the entire agreement between the parties.

9.3 Amendment. This Agreement may only be amended in writing signed by both parties.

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
    name: 'Franchise Licensing Agreement',
    category: 'licensing',
    description: 'Comprehensive franchise licensing agreement with operational guidelines and territorial rights',
    lastUpdated: 'May 18, 2025',
    usageCount: 19,
    starred: false,
    tags: ['franchise', 'licensing', 'business'],
    content: `FRANCHISE LICENSING AGREEMENT

This Franchise Licensing Agreement ("Agreement") is entered into as of _____________, 20__, between [FRANCHISOR NAME], a [STATE] corporation ("Franchisor"), and [FRANCHISEE NAME], a [STATE] corporation ("Franchisee").

RECITALS

WHEREAS, Franchisor has developed a successful business system and trademark;
WHEREAS, Franchisee desires to operate a franchised business using Franchisor's system;
WHEREAS, both parties wish to establish the terms governing the franchise relationship;

NOW, THEREFORE, the parties agree as follows:

ARTICLE 1 - GRANT OF FRANCHISE
1.1 Franchise Grant. Franchisor grants Franchisee the right to operate a franchised business using Franchisor's system, trademarks, and business methods.

1.2 Territory. Franchisee's exclusive territory shall be defined as: [TERRITORY DESCRIPTION]

1.3 Protected Radius. Franchisor agrees not to establish competing locations within [RADIUS] miles of Franchisee's location.

ARTICLE 2 - TERM AND RENEWAL
2.1 Initial Term. The initial term shall be [NUMBER] years commencing on [START DATE].

2.2 Renewal Options. Franchisee may renew for additional [NUMBER] year terms upon satisfaction of renewal conditions.

2.3 Renewal Conditions. Renewal requires:
- Current on all payments
- Compliance with system standards
- Execution of then-current franchise agreement

ARTICLE 3 - FEES
3.1 Initial Franchise Fee. Franchisee shall pay an initial franchise fee of $[AMOUNT] upon execution.

3.2 Royalty Fee. Ongoing royalty fee of [PERCENTAGE]% of gross revenues, payable monthly.

3.3 Marketing Fee. Marketing fund contribution of [PERCENTAGE]% of gross revenues, payable monthly.

3.4 Additional Fees. Technology fee of $[AMOUNT] per month for system support.

ARTICLE 4 - FRANCHISOR OBLIGATIONS
4.1 Training. Franchisor shall provide initial training program for Franchisee and key personnel.

4.2 Operations Manual. Franchisor shall provide comprehensive operations manual and ongoing updates.

4.3 Marketing Support. Franchisor shall develop and implement regional and national marketing programs.

4.4 Ongoing Support. Franchisor shall provide ongoing operational support and consultation.

ARTICLE 5 - FRANCHISEE OBLIGATIONS
5.1 Operation Standards. Franchisee shall operate in accordance with Franchisor's standards and specifications.

5.2 Staffing. Franchisee shall maintain adequate staffing levels and ensure proper training.

5.3 Insurance. Franchisee shall maintain comprehensive insurance coverage as specified.

5.4 Reporting. Franchisee shall provide monthly financial and operational reports.

ARTICLE 6 - TRADEMARKS AND TRADE NAMES
6.1 License to Use. Franchisor grants license to use designated trademarks and trade names.

6.2 Standards of Use. All trademark usage must comply with Franchisor's standards and guidelines.

6.3 Protection. Franchisee shall not challenge Franchisor's ownership of trademarks.

ARTICLE 7 - CONFIDENTIALITY
7.1 Trade Secrets. Franchisee acknowledges receipt of confidential business information and trade secrets.

7.2 Non-Disclosure. Franchisee shall not disclose confidential information during or after termination.

ARTICLE 8 - TERMINATION
8.1 Termination for Cause. Either party may terminate for material breach with notice and opportunity to cure.

8.2 Immediate Termination. Franchisor may terminate immediately for specified violations.

8.3 Post-Termination. Upon termination, Franchisee shall cease all use of trademarks and return confidential materials.

ARTICLE 9 - NON-COMPETE
9.1 During Term. Franchisee shall not engage in competing business during franchise term.

9.2 Post-Termination. Non-compete restriction for [NUMBER] years within [RADIUS] miles.

ARTICLE 10 - GENERAL PROVISIONS
10.1 Governing Law. This Agreement shall be governed by [STATE] law.

10.2 Dispute Resolution. Disputes shall be resolved through binding arbitration.

10.3 Entire Agreement. This Agreement constitutes the complete agreement between parties.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

FRANCHISOR:                         FRANCHISEE:

[FRANCHISOR NAME]                   [FRANCHISEE NAME]

By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
  },
  {
    id: 'TMPL-005',
    name: 'Music Licensing Agreement',
    category: 'licensing',
    description: 'Comprehensive music licensing agreement for performance, synchronization, and mechanical rights',
    lastUpdated: 'May 16, 2025',
    usageCount: 27,
    starred: true,
    tags: ['music', 'licensing', 'entertainment'],
    content: `MUSIC LICENSING AGREEMENT

This Music Licensing Agreement ("Agreement") is entered into as of _____________, 20__, between [LICENSOR NAME], an individual/entity ("Licensor"), and [LICENSEE NAME], a [STATE] corporation ("Licensee").

RECITALS

WHEREAS, Licensor owns or controls certain musical compositions and sound recordings;
WHEREAS, Licensee desires to obtain rights to use such musical works;
WHEREAS, both parties wish to establish the terms governing such license;

NOW, THEREFORE, the parties agree as follows:

ARTICLE 1 - MUSICAL WORKS LICENSED
1.1 Licensed Works. The musical compositions subject to this license include:
- Title: [SONG TITLE]
- Composer(s): [COMPOSER NAMES]
- Publisher: [PUBLISHER NAME]
- Copyright Registration: [REGISTRATION NUMBER]

1.2 Sound Recordings. The sound recordings include:
- Artist: [ARTIST NAME]
- Album: [ALBUM TITLE]
- Recording Date: [DATE]
- Master Recording Owner: [OWNER NAME]

ARTICLE 2 - GRANT OF RIGHTS
2.1 Performance Rights. License to publicly perform the Licensed Works in [SPECIFIED VENUES/MEDIA].

2.2 Synchronization Rights. Right to synchronize music with visual content including:
- Film and television productions
- Commercials and advertisements
- Online video content
- Video games and interactive media

2.3 Mechanical Rights. Right to reproduce and distribute the Licensed Works in physical and digital formats.

2.4 Broadcast Rights. Right to broadcast via radio, television, and streaming platforms.

ARTICLE 3 - TERRITORY AND MEDIA
3.1 Territory. License extends to [SPECIFY TERRITORIES/COUNTRIES].

3.2 Media. Licensed for use in the following media:
- Television broadcasts
- Streaming platforms
- Radio stations
- Live performances
- Digital downloads
- Physical media (CD, vinyl)

ARTICLE 4 - TERM AND EXCLUSIVITY
4.1 Term. This Agreement shall be effective for [TERM LENGTH] commencing on [START DATE].

4.2 Exclusivity. This license is granted on a [EXCLUSIVE/NON-EXCLUSIVE] basis.

4.3 Renewal. Agreement may be extended by mutual written consent.

ARTICLE 5 - COMPENSATION
5.1 License Fee. One-time license fee of $[AMOUNT] payable upon execution.

5.2 Royalties. [PERCENTAGE]% of net revenues from exploitation of Licensed Works.

5.3 Performance Royalties. Separate performance royalties as collected by performing rights organizations.

5.4 Minimum Guarantee. Minimum annual royalty of $[AMOUNT] beginning in year two.

ARTICLE 6 - USAGE RESTRICTIONS
6.1 Content Restrictions. Licensed Works shall not be used in connection with:
- Pornographic or obscene content
- Political campaigns or causes
- Illegal activities
- Content that damages the reputation of the work or artist

6.2 Modification Restrictions. No alterations to lyrics or musical arrangement without written consent.

6.3 Credit Requirements. Proper credit must be given in the following format: [CREDIT FORMAT]

ARTICLE 7 - MECHANICAL RIGHTS
7.1 Distribution Rights. Right to manufacture and distribute copies in various formats.

7.2 Digital Distribution. Right to distribute via digital platforms and streaming services.

7.3 Statutory Rates. Mechanical royalties at current statutory rates or as negotiated.

ARTICLE 8 - PERFORMANCE REPORTING
8.1 Cue Sheets. Licensee shall provide detailed cue sheets for all broadcast usage.

8.2 Performance Data. Regular reporting of performance data to performing rights organizations.

8.3 Sales Reports. Quarterly reports of sales and distribution activities.

ARTICLE 9 - WARRANTIES
9.1 Licensor Warranties. Licensor warrants ownership of rights and authority to grant license.

9.2 Clearances. Licensor warrants all necessary clearances have been obtained.

9.3 Non-Infringement. Licensor warrants Licensed Works do not infringe third-party rights.

ARTICLE 10 - INDEMNIFICATION
10.1 Mutual Indemnification. Each party shall indemnify the other for breaches of this Agreement.

10.2 Third-Party Claims. Licensor shall defend against claims of copyright infringement.

ARTICLE 11 - TERMINATION
11.1 Termination Rights. Either party may terminate for material breach with 30 days notice.

11.2 Post-Termination Rights. Existing uses may continue for [NUMBER] days after termination.

ARTICLE 12 - GENERAL PROVISIONS
12.1 Governing Law. This Agreement shall be governed by [STATE] law.

12.2 Assignment. Rights may not be assigned without written consent.

12.3 Entire Agreement. This Agreement constitutes the complete understanding between parties.

SIGNATURES

IN WITNESS WHEREOF, the parties have executed this Agreement.

LICENSOR:                           LICENSEE:

[LICENSOR NAME]                     [LICENSEE NAME]

By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
  },
  // Copyright Templates
  {
    id: 'TMPL-006',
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
    id: 'TMPL-007',
    name: 'Literary Copyright Agreement',
    category: 'copyrights',
    description: 'Copyright agreement for books, articles, and written content',
    lastUpdated: 'May 12, 2025',
    usageCount: 18,
    starred: false,
    tags: ['copyright', 'literary', 'publishing'],
    content: `LITERARY COPYRIGHT AGREEMENT

This Literary Copyright Agreement ("Agreement") is entered into as of _____________, 20__, between [AUTHOR NAME], an individual ("Author"), and [PUBLISHER NAME], a [STATE] corporation ("Publisher").

RECITALS

WHEREAS, Author has created certain literary works as described herein;
WHEREAS, Publisher desires to obtain rights to publish and distribute such works;
WHEREAS, the parties wish to establish the terms governing such rights;

NOW, THEREFORE, the parties agree as follows:

ARTICLE 1 - LITERARY WORKS
1.1 Work Description. The literary work subject to this Agreement is: [TITLE AND DESCRIPTION]

1.2 Work Content. The work includes:
- Manuscript text
- Related illustrations or photographs
- Appendices and supplementary materials
- Index and bibliography

1.3 Completion. Author shall deliver the completed work by [DELIVERY DATE].

ARTICLE 2 - GRANT OF RIGHTS
2.1 Rights Granted. Author grants Publisher the following rights:
  (a) Exclusive right to publish in print format
  (b) Right to create electronic/digital editions
  (c) Right to create audiobook versions
  (d) Right to translate into other languages
  (e) Right to create derivative works

2.2 Territory. Rights are granted for [TERRITORY/WORLDWIDE].

2.3 Term. Rights are granted for the life of copyright or [SPECIFIC TERM].

ARTICLE 3 - PUBLICATION OBLIGATIONS
3.1 Publication Timeline. Publisher shall publish the work within [TIMEFRAME] of acceptance.

3.2 Publication Format. Work shall be published in [FORMAT SPECIFICATIONS].

3.3 Marketing. Publisher shall use reasonable efforts to market and promote the work.

3.4 Distribution. Publisher shall make the work available through standard distribution channels.

ARTICLE 4 - FINANCIAL TERMS
4.1 Advance. Publisher shall pay Author an advance of $[AMOUNT] against future royalties.

4.2 Royalties. Author shall receive the following royalties:
- Print editions: [PERCENTAGE]% of net receipts
- Digital editions: [PERCENTAGE]% of net receipts
- Audiobook editions: [PERCENTAGE]% of net receipts

4.3 Accounting. Publisher shall provide royalty statements twice yearly.

4.4 Payment. Royalty payments shall be made within 60 days of statement date.

ARTICLE 5 - AUTHOR OBLIGATIONS
5.1 Originality. Author warrants that the work is original and does not infringe third-party rights.

5.2 Accuracy. Author warrants that factual content is accurate to the best of their knowledge.

5.3 Permissions. Author shall obtain necessary permissions for quoted material.

5.4 Editing Cooperation. Author shall cooperate in good faith with editorial process.

ARTICLE 6 - PUBLISHER OBLIGATIONS
6.1 Editorial Services. Publisher shall provide professional editing services.

6.2 Production Quality. Publisher shall produce the work to industry standards.

6.3 Copyright Registration. Publisher shall register copyright in Author's name.

6.4 Promotion. Publisher shall undertake reasonable promotional activities.

ARTICLE 7 - MORAL RIGHTS
7.1 Attribution. Author's name shall appear prominently on all copies.

7.2 Integrity. Publisher shall not make changes that harm Author's reputation.

7.3 Withdrawal. Author may not withdraw the work except for breach by Publisher.

ARTICLE 8 - REVERSION OF RIGHTS
8.1 Out of Print. If work goes out of print, rights may revert to Author upon written notice.

8.2 Reversion Process. Publisher has 12 months to bring work back into print.

8.3 Digital Availability. Work is considered in print if available digitally.

ARTICLE 9 - TERMINATION
9.1 Breach. Either party may terminate for material uncured breach.

9.2 Effect of Termination. Upon termination, unsold inventory may be sold for additional 6 months.

ARTICLE 10 - GENERAL PROVISIONS
10.1 Governing Law. This Agreement is governed by [STATE] law.

10.2 Assignment. Publisher may assign rights with Author's consent.

SIGNATURES

IN WITNESS WHEREOF, the parties execute this Agreement.

AUTHOR:                             PUBLISHER:

[AUTHOR NAME]                       [PUBLISHER NAME]

By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
  },
  {
    id: 'TMPL-008',
    name: 'Artistic Copyright License',
    category: 'copyrights',
    description: 'Copyright licensing for visual arts, photography, and creative works',
    lastUpdated: 'May 14, 2025',
    usageCount: 31,
    starred: true,
    tags: ['copyright', 'art', 'visual', 'photography'],
    content: `ARTISTIC COPYRIGHT LICENSE

This Artistic Copyright License ("Agreement") is entered into as of _____________, 20__, between [ARTIST NAME], an individual ("Artist"), and [LICENSEE NAME], a [STATE] corporation ("Licensee").

RECITALS

WHEREAS, Artist is the creator and copyright owner of certain artistic works;
WHEREAS, Licensee desires to obtain license to use such artistic works;
WHEREAS, the parties wish to establish terms governing such license;

NOW, THEREFORE, the parties agree as follows:

ARTICLE 1 - ARTISTIC WORKS
1.1 Licensed Artwork. The artistic works subject to this license include:
- Title: [ARTWORK TITLE]
- Medium: [MEDIUM/TECHNIQUE]
- Dimensions: [SIZE]
- Creation Date: [DATE]
- Copyright Registration: [REGISTRATION NUMBER]

1.2 Reproduction Rights. License includes right to reproduce artwork in various media and formats.

1.3 Quality Standards. All reproductions must meet professional quality standards.

ARTICLE 2 - SCOPE OF LICENSE
2.1 Permitted Uses. Licensee may use the artwork for:
- Commercial advertising and marketing
- Product packaging and labeling
- Website and digital media
- Print publications and materials
- Merchandise and promotional items

2.2 Prohibited Uses. Artwork may not be used for:
- Political campaigns or endorsements
- Adult or inappropriate content
- Competing artistic works
- Any use that damages Artist's reputation

2.3 Modifications. Licensee may not alter, modify, or create derivative works without written consent.

ARTICLE 3 - TERRITORY AND MEDIA
3.1 Geographic Scope. License extends to [SPECIFY TERRITORIES].

3.2 Media Formats. Licensed for use in:
- Print media (brochures, posters, magazines)
- Digital media (websites, social media, apps)
- Broadcast media (television, streaming)
- Merchandise (clothing, accessories, products)

3.3 Size Limitations. Reproductions may not exceed [SIZE SPECIFICATIONS] without additional approval.

ARTICLE 4 - TERM AND EXCLUSIVITY
4.1 License Term. This license shall be effective for [TERM LENGTH] from the effective date.

4.2 Exclusivity. This license is granted on a [EXCLUSIVE/NON-EXCLUSIVE] basis.

4.3 Renewal Options. License may be renewed by mutual written agreement.

ARTICLE 5 - COMPENSATION
5.1 License Fee. Licensee shall pay a one-time license fee of $[AMOUNT].

5.2 Royalties. For commercial use, Licensee shall pay Artist [PERCENTAGE]% of net revenues.

5.3 Usage Fee. Additional fees may apply for usage beyond original scope.

5.4 Payment Terms. All payments due within [PAYMENT TERMS] of invoice date.

ARTICLE 6 - ATTRIBUTION AND CREDIT
6.1 Credit Requirements. Artist must receive credit in the following format: [CREDIT FORMAT]

6.2 Copyright Notice. All uses must include appropriate copyright notice.

6.3 Prominent Display. Credit must be prominently displayed where reasonably possible.

ARTICLE 7 - QUALITY CONTROL
7.1 Approval Rights. Artist has right to approve all proposed uses and reproductions.

7.2 Quality Standards. All reproductions must maintain artistic integrity and quality.

7.3 Context Approval. Artist may review and approve context in which artwork appears.

ARTICLE 8 - ARTIST'S WARRANTIES
8.1 Ownership. Artist warrants sole ownership of copyright in the artwork.

8.2 Originality. Artist warrants the artwork is original and does not infringe third-party rights.

8.3 Authority. Artist has full authority to grant the rights contained herein.

ARTICLE 9 - INDEMNIFICATION
9.1 Artist's Indemnification. Artist shall indemnify Licensee against copyright infringement claims.

9.2 Licensee's Indemnification. Licensee shall indemnify Artist against claims arising from unauthorized use.

ARTICLE 10 - MORAL RIGHTS
10.1 Integrity Right. Licensee shall not use artwork in manner prejudicial to Artist's honor or reputation.

10.2 Attribution Right. Artist retains right to be identified as creator of the work.

ARTICLE 11 - TERMINATION
11.1 Termination Rights. Either party may terminate for breach with 30 days written notice.

11.2 Post-Termination. Upon termination, Licensee shall cease all use and destroy unauthorized copies.

ARTICLE 12 - GENERAL PROVISIONS
12.1 Governing Law. This Agreement is governed by [STATE] law.

12.2 Entire Agreement. This Agreement constitutes the complete understanding between parties.

SIGNATURES

IN WITNESS WHEREOF, the parties execute this Agreement.

ARTIST:                             LICENSEE:

[ARTIST NAME]                       [LICENSEE NAME]

By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
  },
  // Co-branding Templates
  {
    id: 'TMPL-009',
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
    id: 'TMPL-010',
    name: 'Joint Marketing Co-Branding Agreement',
    category: 'co-branding',
    description: 'Agreement for collaborative marketing and cross-promotion activities',
    lastUpdated: 'May 7, 2025',
    usageCount: 24,
    starred: true,
    tags: ['co-branding', 'marketing', 'promotion'],
    content: `JOINT MARKETING CO-BRANDING AGREEMENT

This Joint Marketing Co-Branding Agreement ("Agreement") is entered into as of _____________, 20__, between [BRAND A NAME], a [STATE] corporation ("Brand A"), and [BRAND B NAME], a [STATE] corporation ("Brand B").

RECITALS

WHEREAS, both brands desire to engage in joint marketing activities;
WHEREAS, cross-promotion will benefit both brands' market presence;
WHEREAS, the parties wish to establish terms for their collaborative marketing efforts;

NOW, THEREFORE, the parties agree as follows:

ARTICLE 1 - MARKETING COLLABORATION
1.1 Joint Campaigns. The parties will collaborate on joint marketing campaigns targeting [TARGET AUDIENCE].

1.2 Cross-Promotion. Each party agrees to promote the other's products/services to their customer base.

1.3 Shared Content. Parties will create and share marketing content featuring both brands.

1.4 Campaign Duration. Initial campaign period shall be [DURATION] with option to extend.

ARTICLE 2 - MARKETING ACTIVITIES
2.1 Advertising Campaigns. Joint advertising in:
- Print media (magazines, newspapers)
- Digital platforms (social media, websites)
- Broadcast media (radio, television)
- Outdoor advertising (billboards, transit)

2.2 Event Marketing. Collaborative participation in:
- Trade shows and exhibitions
- Industry conferences
- Product launch events
- Sponsorship opportunities

2.3 Content Marketing. Joint creation of:
- Blog posts and articles
- Video content and webinars
- Podcasts and interviews
- Social media content

ARTICLE 3 - BRAND REPRESENTATION
3.1 Equal Branding. Both brands shall receive equal prominence in all joint materials.

3.2 Brand Guidelines. All marketing materials must comply with both parties' brand guidelines.

3.3 Approval Process. All marketing materials require approval from both parties before publication.

3.4 Brand Protection. Neither party shall use the other's brand in a manner that could damage reputation.

ARTICLE 4 - FINANCIAL ARRANGEMENTS
4.1 Cost Sharing. Marketing costs shall be shared [EQUALLY/PROPORTIONALLY] between the parties.

4.2 Budget Allocation. Total marketing budget of $[AMOUNT] shall be allocated as follows:
- Brand A contribution: [PERCENTAGE]%
- Brand B contribution: [PERCENTAGE]%

4.3 Expense Approval. Expenses over $[AMOUNT] require approval from both parties.

4.4 Accounting. Detailed records of all shared expenses shall be maintained.

ARTICLE 5 - PERFORMANCE METRICS
5.1 Success Metrics. Campaign success shall be measured by:
- Brand awareness increases
- Lead generation numbers
- Sales conversion rates
- Social media engagement
- Website traffic growth

5.2 Reporting. Monthly reports shall detail campaign performance and metrics.

5.3 Data Sharing. Parties agree to share relevant performance data and insights.

ARTICLE 6 - INTELLECTUAL PROPERTY
6.1 Joint Content. Content created jointly shall be owned equally by both parties.

6.2 Individual IP. Each party retains ownership of their pre-existing intellectual property.

6.3 Usage Rights. Each party grants the other limited rights to use their IP for campaign purposes.

6.4 Post-Campaign Rights. Usage rights continue for [DURATION] after campaign end.

ARTICLE 7 - CONFIDENTIALITY
7.1 Marketing Intelligence. Both parties may share confidential marketing strategies and data.

7.2 Non-Disclosure. Confidential information shall not be disclosed to third parties.

7.3 Customer Data. Customer information shall be handled according to applicable privacy laws.

ARTICLE 8 - EXCLUSIVITY
8.1 Category Exclusivity. During the term, neither party shall engage in similar co-branding with direct competitors.

8.2 Non-Compete. Limited non-compete applies only to joint marketing activities in the specified category.

ARTICLE 9 - QUALITY STANDARDS
9.1 Marketing Quality. All marketing materials must meet professional industry standards.

9.2 Content Review. Both parties have right to review and approve all content before publication.

9.3 Brand Consistency. Marketing must be consistent with both brands' values and messaging.

ARTICLE 10 - TERM AND TERMINATION
10.1 Initial Term. This Agreement shall be effective for [TERM LENGTH].

10.2 Renewal. Agreement may be renewed by mutual written consent.

10.3 Early Termination. Either party may terminate with [NOTICE PERIOD] written notice.

10.4 Campaign Completion. Ongoing campaigns may continue for up to [PERIOD] after termination.

ARTICLE 11 - DISPUTE RESOLUTION
11.1 Collaboration. Disputes shall first be addressed through collaborative problem-solving.

11.2 Mediation. Unresolved issues shall be submitted to mediation.

ARTICLE 12 - GENERAL PROVISIONS
12.1 Governing Law. This Agreement is governed by [STATE] law.

12.2 Independent Contractors. The parties are independent contractors, not partners or joint venturers.

SIGNATURES

IN WITNESS WHEREOF, the parties execute this Agreement.

BRAND A:                            BRAND B:

[BRAND A NAME]                      [BRAND B NAME]

By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
  },
  {
    id: 'TMPL-011',
    name: 'Product Co-Development Agreement',
    category: 'co-branding',
    description: 'Agreement for joint product development and co-branding initiatives',
    lastUpdated: 'May 9, 2025',
    usageCount: 16,
    starred: false,
    tags: ['co-branding', 'product-development', 'collaboration'],
    content: `PRODUCT CO-DEVELOPMENT AGREEMENT

This Product Co-Development Agreement ("Agreement") is entered into as of _____________, 20__, between [COMPANY A NAME], a [STATE] corporation ("Company A"), and [COMPANY B NAME], a [STATE] corporation ("Company B").

RECITALS

WHEREAS, both companies desire to jointly develop new products;
WHEREAS, combining expertise will create superior market offerings;
WHEREAS, the parties wish to establish terms for their collaborative product development;

NOW, THEREFORE, the parties agree as follows:

ARTICLE 1 - PRODUCT DEVELOPMENT
1.1 Product Description. The parties will jointly develop: [DETAILED PRODUCT DESCRIPTION]

1.2 Development Timeline. Product development shall follow the timeline set forth in Exhibit A.

1.3 Milestone Deliverables. Key development milestones include:
- Concept design completion
- Prototype development
- Testing and validation
- Market launch preparation

1.4 Quality Standards. All products must meet or exceed industry quality standards.

ARTICLE 2 - ROLES AND RESPONSIBILITIES
2.1 Company A Responsibilities:
- [SPECIFIC TECHNICAL CONTRIBUTIONS]
- Research and development activities
- Quality assurance and testing
- Regulatory compliance

2.2 Company B Responsibilities:
- [SPECIFIC BUSINESS CONTRIBUTIONS]
- Market research and analysis
- Manufacturing coordination
- Distribution and sales

2.3 Joint Responsibilities:
- Product design and specifications
- Marketing strategy development
- Brand positioning and messaging
- Launch planning and execution

ARTICLE 3 - FINANCIAL TERMS
3.1 Development Costs. Total development budget of $[AMOUNT] shall be shared:
- Company A: [PERCENTAGE]%
- Company B: [PERCENTAGE]%

3.2 Revenue Sharing. Net product revenues shall be distributed as follows:
- Company A: [PERCENTAGE]%
- Company B: [PERCENTAGE]%

3.3 Cost Recovery. Development costs shall be recovered before profit distribution.

3.4 Additional Investment. Additional funding requirements must be approved by both parties.

ARTICLE 4 - INTELLECTUAL PROPERTY
4.1 Joint Ownership. Intellectual property developed jointly shall be owned equally.

4.2 Background IP. Each party retains ownership of their pre-existing intellectual property.

4.3 Patent Applications. Patent applications for joint inventions shall be filed jointly.

4.4 Licensing Rights. Each party grants the other rights to use their background IP for product development.

ARTICLE 5 - PRODUCT BRANDING
5.1 Co-Branding. Products shall feature both companies' brands prominently.

5.2 Brand Guidelines. Product branding must comply with both parties' brand standards.

5.3 Packaging Design. Product packaging shall reflect both brands equally.

5.4 Marketing Materials. All promotional materials shall feature both brands appropriately.

ARTICLE 6 - MANUFACTURING AND DISTRIBUTION
6.1 Manufacturing. Products shall be manufactured by [DESIGNATED MANUFACTURER].

6.2 Quality Control. Both parties shall participate in quality control processes.

6.3 Distribution Channels. Products shall be distributed through:
- Company A's distribution network
- Company B's distribution network
- Joint distribution partnerships

6.4 Inventory Management. Inventory levels and management shall be jointly coordinated.

ARTICLE 7 - MARKETING AND SALES
7.1 Joint Marketing Plan. Comprehensive marketing strategy shall be developed jointly.

7.2 Marketing Budget. Marketing expenses shall be shared according to revenue sharing percentages.

7.3 Sales Training. Both parties shall provide sales training to their respective teams.

7.4 Customer Support. Customer support responsibilities shall be divided based on distribution channels.

ARTICLE 8 - CONFIDENTIALITY
8.1 Technical Information. Both parties may share confidential technical information.

8.2 Business Information. Confidential business information shall be protected.

8.3 Non-Disclosure. Confidential information shall not be disclosed to third parties.

ARTICLE 9 - WARRANTIES AND REPRESENTATIONS
9.1 Company A Warranties. Company A warrants:
- Authority to enter this Agreement
- Ownership of contributed intellectual property
- Compliance with applicable laws and regulations

9.2 Company B Warranties. Company B warrants:
- Authority to enter this Agreement
- Ownership of contributed intellectual property
- Compliance with applicable laws and regulations

ARTICLE 10 - PRODUCT LIABILITY
10.1 Joint Liability. Both parties shall be jointly liable for product defects and related claims.

10.2 Insurance. Both parties shall maintain adequate product liability insurance.

10.3 Indemnification. Each party shall indemnify the other for claims arising from their respective contributions.

ARTICLE 11 - TERM AND TERMINATION
11.1 Development Phase. Agreement remains in effect until product launch or termination.

11.2 Commercialization Phase. Upon successful launch, agreement continues for [TERM LENGTH].

11.3 Termination Rights. Either party may terminate for material breach with proper notice.

11.4 Effect of Termination. Upon termination, parties shall complete ongoing development activities.

ARTICLE 12 - GENERAL PROVISIONS
12.1 Governing Law. This Agreement is governed by [STATE] law.

12.2 Dispute Resolution. Disputes shall be resolved through binding arbitration.

12.3 Force Majeure. Neither party liable for delays due to circumstances beyond control.

SIGNATURES

IN WITNESS WHEREOF, the parties execute this Agreement.

COMPANY A:                          COMPANY B:

[COMPANY A NAME]                    [COMPANY B NAME]

By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
  },
  // Trademark Templates
  {
    id: 'TMPL-012',
    name: 'Trademark License Agreement',
    category: 'trademarks',
    description: 'Comprehensive trademark licensing agreement with usage guidelines and quality control',
    lastUpdated: 'May 11, 2025',
    usageCount: 29,
    starred: true,
    tags: ['trademark', 'licensing', 'branding'],
    content: `TRADEMARK LICENSE AGREEMENT

This Trademark License Agreement ("Agreement") is entered into as of _____________, 20__, between [TRADEMARK OWNER NAME], a [STATE] corporation ("Licensor"), and [LICENSEE NAME], a [STATE] corporation ("Licensee").

RECITALS

WHEREAS, Licensor owns certain registered and unregistered trademarks;
WHEREAS, Licensee desires to obtain a license to use such trademarks;
WHEREAS, the parties wish to establish terms governing such trademark license;

NOW, THEREFORE, the parties agree as follows:

ARTICLE 1 - LICENSED TRADEMARKS
1.1 Licensed Marks. The trademarks subject to this license include:
- Trademark: [TRADEMARK NAME]
- Registration Number: [REGISTRATION NUMBER]
- Registration Date: [DATE]
- International Class: [CLASS NUMBER]
- Description: [GOODS/SERVICES DESCRIPTION]

1.2 Trademark Variations. License includes authorized variations and versions of the Licensed Marks.

1.3 Associated Elements. License includes logos, designs, and trade dress associated with the Licensed Marks.

ARTICLE 2 - SCOPE OF LICENSE
2.1 Licensed Products/Services. Licensee may use the Licensed Marks in connection with:
[DETAILED DESCRIPTION OF LICENSED PRODUCTS/SERVICES]

2.2 Geographic Territory. License extends to [SPECIFY TERRITORY/COUNTRIES].

2.3 Distribution Channels. Licensed Marks may be used in:
- Retail sales
- Online commerce
- Wholesale distribution
- Direct-to-consumer sales

2.4 Marketing Activities. Use permitted in advertising, promotion, and marketing materials.

ARTICLE 3 - EXCLUSIVITY AND LIMITATIONS
3.1 Exclusivity. This license is granted on a [EXCLUSIVE/NON-EXCLUSIVE] basis.

3.2 Restrictions. Licensee shall not:
- Use Licensed Marks for unauthorized products/services
- Register similar marks in any jurisdiction
- Challenge Licensor's ownership of Licensed Marks
- Use marks in manner that damages their value

3.3 Sublicensing. Licensee may not sublicense rights without written consent.

ARTICLE 4 - QUALITY CONTROL
4.1 Quality Standards. All products/services must meet Licensor's quality standards.

4.2 Approval Process. Licensee shall submit samples for approval before first use.

4.3 Ongoing Monitoring. Licensor may inspect facilities and review quality procedures.

4.4 Quality Maintenance. Licensee must maintain consistent quality throughout the term.

4.5 Corrective Action. Licensor may require corrective action for quality deficiencies.

ARTICLE 5 - TRADEMARK USAGE GUIDELINES
5.1 Proper Usage. Licensed Marks must be used according to Licensor's trademark guidelines.

5.2 Trademark Notice. All uses must include appropriate trademark notices (® or ™).

5.3 Dominant Branding. Licensed Marks must be prominently displayed on licensed products.

5.4 Style Standards. Usage must conform to specified fonts, colors, and design standards.

5.5 Co-Branding. Any co-branding requires prior written approval.

ARTICLE 6 - FINANCIAL TERMS
6.1 Initial License Fee. Licensee shall pay an initial fee of $[AMOUNT] upon execution.

6.2 Royalty Rate. Ongoing royalty of [PERCENTAGE]% of Net Sales of licensed products/services.

6.3 Minimum Royalty. Annual minimum royalty of $[AMOUNT] beginning in year two.

6.4 Payment Terms. Royalties payable quarterly within 30 days of quarter end.

6.5 Records and Audit. Licensee shall maintain records and permit audits upon reasonable notice.

ARTICLE 7 - MARKETING AND PROMOTION
7.1 Marketing Obligations. Licensee shall use reasonable efforts to promote licensed products/services.

7.2 Advertising Approval. All advertising materials require Licensor's prior approval.

7.3 Marketing Standards. All marketing must meet Licensor's brand standards.

7.4 Cooperative Advertising. Parties may engage in joint advertising initiatives.

ARTICLE 8 - TRADEMARK PROTECTION
8.1 Enforcement. Licensor retains right to enforce trademark rights against infringers.

8.2 Notification. Licensee shall promptly notify Licensor of any potential infringement.

8.3 Cooperation. Licensee shall cooperate in enforcement actions as reasonably requested.

8.4 Legal Costs. Licensor shall bear costs of enforcement actions unless otherwise agreed.

ARTICLE 9 - REPRESENTATIONS AND WARRANTIES
9.1 Licensor's Representations. Licensor represents that:
- It owns or controls the Licensed Marks
- Licensed Marks are valid and enforceable
- It has authority to grant this license

9.2 Licensee's Representations. Licensee represents that:
- It has authority to enter this Agreement
- It will use Licensed Marks only as authorized
- It will comply with all applicable laws

ARTICLE 10 - INDEMNIFICATION
10.1 Licensor's Indemnification. Licensor shall indemnify Licensee against claims that Licensed Marks infringe third-party rights.

10.2 Licensee's Indemnification. Licensee shall indemnify Licensor against claims arising from:
- Licensee's use of Licensed Marks
- Quality or safety of licensed products/services
- Breach of this Agreement

ARTICLE 11 - TERM AND TERMINATION
11.1 Term. This Agreement shall be effective for [TERM LENGTH] commencing on [START DATE].

11.2 Renewal. Agreement may be renewed by mutual written consent.

11.3 Termination for Cause. Either party may terminate for material breach with 30 days notice.

11.4 Effect of Termination. Upon termination:
- All rights granted shall cease immediately
- Licensee shall cease all use of Licensed Marks
- Licensee shall destroy all materials containing Licensed Marks

11.5 Sell-Off Period. Licensee may sell existing inventory for 90 days after termination.

ARTICLE 12 - GENERAL PROVISIONS
12.1 Governing Law. This Agreement is governed by [STATE] law.

12.2 Trademark Registration. Licensor shall maintain trademark registrations during the term.

12.3 Assignment. This Agreement may not be assigned without written consent.

12.4 Entire Agreement. This Agreement constitutes the complete understanding between parties.

SIGNATURES

IN WITNESS WHEREOF, the parties execute this Agreement.

LICENSOR:                           LICENSEE:

[LICENSOR NAME]                     [LICENSEE NAME]

By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
  },
  {
    id: 'TMPL-013',
    name: 'Trademark Coexistence Agreement',
    category: 'trademarks',
    description: 'Agreement allowing peaceful coexistence of similar trademarks',
    lastUpdated: 'May 13, 2025',
    usageCount: 8,
    starred: false,
    tags: ['trademark', 'coexistence', 'conflict-resolution'],
    content: `TRADEMARK COEXISTENCE AGREEMENT

This Trademark Coexistence Agreement ("Agreement") is entered into as of _____________, 20__, between [FIRST PARTY NAME], a [STATE] corporation ("First Party"), and [SECOND PARTY NAME], a [STATE] corporation ("Second Party").

RECITALS

WHEREAS, First Party owns or uses trademark [FIRST TRADEMARK] in connection with [GOODS/SERVICES];
WHEREAS, Second Party owns or uses trademark [SECOND TRADEMARK] in connection with [GOODS/SERVICES];
WHEREAS, the parties wish to avoid confusion and establish peaceful coexistence;

NOW, THEREFORE, the parties agree as follows:

ARTICLE 1 - TRADEMARK IDENTIFICATION
1.1 First Party's Marks. First Party owns/uses the following trademarks:
- Mark: [TRADEMARK NAME]
- Registration: [NUMBER/STATUS]
- Goods/Services: [DESCRIPTION]
- Territory: [GEOGRAPHIC SCOPE]

1.2 Second Party's Marks. Second Party owns/uses the following trademarks:
- Mark: [TRADEMARK NAME]
- Registration: [NUMBER/STATUS]
- Goods/Services: [DESCRIPTION]
- Territory: [GEOGRAPHIC SCOPE]

ARTICLE 2 - COEXISTENCE TERMS
2.1 Mutual Recognition. Each party recognizes the other's right to use their respective trademarks.

2.2 Non-Opposition. Neither party will oppose the other's trademark applications or registrations.

2.3 Non-Interference. Neither party will interfere with the other's trademark rights.

2.4 Peaceful Use. Both parties agree to use their marks in a manner that minimizes consumer confusion.

ARTICLE 3 - USAGE LIMITATIONS
3.1 Geographic Limitations. 
- First Party limited to: [GEOGRAPHIC AREAS]
- Second Party limited to: [GEOGRAPHIC AREAS]

3.2 Product/Service Limitations.
- First Party limited to: [SPECIFIC GOODS/SERVICES]
- Second Party limited to: [SPECIFIC GOODS/SERVICES]

3.3 Channel Limitations. Each party shall use distinct:
- Distribution channels
- Marketing approaches
- Customer bases
- Trade dress and packaging

ARTICLE 4 - DIFFERENTIATION REQUIREMENTS
4.1 Trade Dress. Each party shall use distinctive trade dress and packaging.

4.2 Marketing Materials. Marketing materials must clearly identify the source.

4.3 Domain Names. Each party shall use distinct domain names and web presence.

4.4 Customer Communication. Clear identification in all customer communications.

ARTICLE 5 - QUALITY STANDARDS
5.1 Reputation Protection. Both parties shall maintain high quality standards.

5.2 Brand Integrity. Neither party shall act in manner that damages the other's reputation.

5.3 Professional Standards. All business operations must meet professional industry standards.

ARTICLE 6 - DISPUTE RESOLUTION
6.1 Direct Communication. Disputes shall first be addressed through direct communication.

6.2 Mediation. Unresolved disputes shall be submitted to mediation.

6.3 Arbitration. Final disputes shall be resolved through binding arbitration.

6.4 Interim Relief. Either party may seek interim relief to prevent irreparable harm.

ARTICLE 7 - MONITORING AND COMPLIANCE
7.1 Monitoring Rights. Each party may monitor the other's trademark use.

7.2 Notification. Parties shall notify each other of any potentially problematic use.

7.3 Corrective Action. Parties agree to take corrective action when requested.

7.4 Good Faith. All monitoring and requests shall be made in good faith.

ARTICLE 8 - EXPANSION RIGHTS
8.1 Geographic Expansion. Geographic expansion requires consent from the other party.

8.2 Product Expansion. Expansion into new product categories requires notification and potential consent.

8.3 First Right of Refusal. Each party has first right of refusal for expansion opportunities.

ARTICLE 9 - TRANSFER AND ASSIGNMENT
9.1 Assignment Notification. Any assignment or transfer must be disclosed to the other party.

9.2 Successor Obligations. Assignees must agree to be bound by this Agreement.

9.3 Due Diligence. Parties must disclose this Agreement in due diligence processes.

ARTICLE 10 - ENFORCEMENT COOPERATION
10.1 Third-Party Infringement. Parties may cooperate against third-party infringers.

10.2 Information Sharing. Sharing of relevant enforcement information as appropriate.

10.3 Joint Actions. Potential for joint enforcement actions against clear infringers.

ARTICLE 11 - TERM AND TERMINATION
11.1 Perpetual Term. This Agreement shall remain in effect perpetually unless terminated.

11.2 Termination Rights. Either party may terminate with [NOTICE PERIOD] written notice.

11.3 Breach Termination. Immediate termination rights for material breach.

11.4 Post-Termination. Rights and obligations survive termination as appropriate.

ARTICLE 12 - GENERAL PROVISIONS
12.1 Governing Law. This Agreement is governed by [STATE] law.

12.2 Modification. Modifications must be in writing and signed by both parties.

12.3 Severability. Invalid provisions shall not affect the remainder of the Agreement.

12.4 Entire Agreement. This Agreement constitutes the complete understanding between parties.

SIGNATURES

IN WITNESS WHEREOF, the parties execute this Agreement.

FIRST PARTY:                        SECOND PARTY:

[FIRST PARTY NAME]                  [SECOND PARTY NAME]

By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
  },
  {
    id: 'TMPL-014',
    name: 'Trademark Assignment Agreement',
    category: 'trademarks',
    description: 'Agreement for transferring ownership of trademark rights',
    lastUpdated: 'May 15, 2025',
    usageCount: 14,
    starred: false,
    tags: ['trademark', 'assignment', 'transfer'],
    content: `TRADEMARK ASSIGNMENT AGREEMENT

This Trademark Assignment Agreement ("Agreement") is entered into as of _____________, 20__, between [ASSIGNOR NAME], a [STATE] corporation ("Assignor"), and [ASSIGNEE NAME], a [STATE] corporation ("Assignee").

RECITALS

WHEREAS, Assignor owns certain trademark rights as described herein;
WHEREAS, Assignee desires to acquire such trademark rights;
WHEREAS, Assignor wishes to transfer such rights to Assignee;

NOW, THEREFORE, the parties agree as follows:

ARTICLE 1 - ASSIGNED TRADEMARKS
1.1 Trademark Description. The trademarks being assigned include:
- Trademark: [TRADEMARK NAME]
- Registration Number: [REGISTRATION NUMBER]
- Registration Date: [DATE]
- International Class: [CLASS NUMBERS]
- Goods/Services: [DETAILED DESCRIPTION]

1.2 Trademark Applications. Pending applications include:
- Application Number: [APPLICATION NUMBER]
- Filing Date: [DATE]
- Status: [CURRENT STATUS]

1.3 Common Law Rights. All common law trademark rights in [TRADEMARK NAME].

1.4 Related Rights. Assignment includes:
- Domain names incorporating the trademark
- Social media accounts
- Trademark registrations in foreign countries
- Trade dress and packaging designs

ARTICLE 2 - ASSIGNMENT AND TRANSFER
2.1 Complete Assignment. Assignor hereby assigns, transfers, and conveys to Assignee all right, title, and interest in the Assigned Trademarks.

2.2 Goodwill Transfer. Assignment includes all goodwill associated with the trademarks.

2.3 Priority Rights. All priority rights and filing dates transfer to Assignee.

2.4 Enforcement Rights. All rights to enforce and defend the trademarks transfer to Assignee.

ARTICLE 3 - PURCHASE PRICE
3.1 Total Consideration. Total purchase price for the assignment is $[AMOUNT].

3.2 Payment Terms. Payment shall be made as follows:
- [PAYMENT SCHEDULE AND TERMS]

3.3 Additional Consideration. [ANY ADDITIONAL CONSIDERATION OR ROYALTIES]

3.4 Allocation. Purchase price allocation among assets:
- Trademark rights: $[AMOUNT]
- Goodwill: $[AMOUNT]
- Other assets: $[AMOUNT]

ARTICLE 4 - ASSIGNOR'S REPRESENTATIONS
4.1 Ownership. Assignor represents that it is the sole owner of the Assigned Trademarks.

4.2 Validity. The trademarks are valid, enforceable, and in good standing.

4.3 No Encumbrances. The trademarks are free from liens, security interests, and encumbrances.

4.4 No Conflicts. Assignment will not violate any agreements or obligations.

4.5 Authority. Assignor has full authority to execute this assignment.

ARTICLE 5 - ASSIGNEE'S REPRESENTATIONS
5.1 Authority. Assignee has full authority to enter into this Agreement.

5.2 Business Purpose. Assignment is for legitimate business purposes.

5.3 Compliance. Assignee will comply with all applicable laws and regulations.

ARTICLE 6 - BUSINESS TRANSFER
6.1 Associated Business. [IF APPLICABLE] The business associated with the trademarks is also being transferred.

6.2 Assets Transfer. Related business assets include:
- Customer lists and relationships
- Supplier agreements
- Manufacturing rights
- Distribution agreements

6.3 Employee Transfer. [IF APPLICABLE] Certain employees may transfer with the business.

ARTICLE 7 - POST-ASSIGNMENT OBLIGATIONS
7.1 Maintenance. Assignee shall maintain trademark registrations and pay renewal fees.

7.2 Quality Standards. Assignee shall maintain quality standards associated with the trademarks.

7.3 Enforcement. Assignee assumes responsibility for trademark enforcement.

7.4 Cooperation. Assignor shall cooperate in transfer of trademark records.

ARTICLE 8 - RECORDATION
8.1 USPTO Recordation. Assignee shall record this assignment with the USPTO.

8.2 Foreign Recordation. Assignment shall be recorded in all relevant foreign jurisdictions.

8.3 Documentation. Assignor shall provide all necessary documentation for recordation.

8.4 Costs. Assignee shall bear all costs of recordation and transfer.

ARTICLE 9 - TRANSITIONAL ARRANGEMENTS
9.1 Transition Period. [IF APPLICABLE] Transition period of [DURATION] for business transfer.

9.2 Non-Compete. Assignor agrees not to compete using similar marks for [DURATION].

9.3 Consultation. Assignor may provide consultation services during transition.

9.4 Training. Assignor shall provide necessary training and knowledge transfer.

ARTICLE 10 - WARRANTIES AND DISCLAIMERS
10.1 Limited Warranty. Assignor warrants clear title and right to assign.

10.2 Disclaimer. EXCEPT AS EXPRESSLY SET FORTH, TRADEMARKS ARE ASSIGNED "AS IS".

10.3 No Future Performance. No warranties regarding future trademark performance or value.

ARTICLE 11 - INDEMNIFICATION
11.1 Assignor's Indemnification. Assignor shall indemnify Assignee against:
- Claims challenging Assignor's ownership
- Pre-assignment trademark infringement claims
- Breaches of Assignor's representations

11.2 Assignee's Indemnification. Assignee shall indemnify Assignor against post-assignment claims.

ARTICLE 12 - CLOSING CONDITIONS
12.1 Assignor Conditions. Assignment conditioned on:
- Receipt of purchase price
- Assignee's representations being true
- No material adverse changes

12.2 Assignee Conditions. Assignment conditioned on:
- Satisfactory due diligence
- Assignor's representations being true
- Delivery of required documents

ARTICLE 13 - GENERAL PROVISIONS
13.1 Governing Law. This Agreement is governed by [STATE] law.

13.2 Binding Effect. Agreement binds successors and assigns.

13.3 Integration. This Agreement constitutes the complete understanding between parties.

13.4 Recordation Authority. This document may be recorded with trademark offices.

SIGNATURES

IN WITNESS WHEREOF, the parties execute this Agreement.

ASSIGNOR:                           ASSIGNEE:

[ASSIGNOR NAME]                     [ASSIGNEE NAME]

By: _________________________      By: _________________________
Name: [NAME]                        Name: [NAME]
Title: [TITLE]                      Title: [TITLE]
Date: _______________________      Date: _______________________`
  },
  {
    id: 'TMPL-015',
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
