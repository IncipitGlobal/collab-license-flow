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
  {
    id: 'copyright-20',
    name: 'Film Distribution Rights Agreement',
    category: 'copyright',
    description: 'Distribution agreement for film content rights',
    tags: ['film', 'distribution', 'entertainment', 'media'],
    content: `FILM DISTRIBUTION RIGHTS AGREEMENT

This Agreement is entered into between [PRODUCER/RIGHTS HOLDER] ("Licensor") and [DISTRIBUTOR] ("Licensee") for the film titled "[FILM TITLE]".

1. GRANT OF DISTRIBUTION RIGHTS
Licensor grants Licensee the exclusive/non-exclusive right to distribute the Film in the following territories: [SPECIFY TERRITORIES]

2. DISTRIBUTION METHODS
- Theatrical release
- Video on demand (VOD)
- Streaming platforms
- Physical media (DVD/Blu-ray)
- Television broadcast

3. TERM AND TERRITORY
- Distribution term: [DURATION]
- Territory: [GEOGRAPHIC SCOPE]
- Language versions: [SPECIFY LANGUAGES]

4. REVENUE SHARING
- Theatrical: [PERCENTAGE]% to Licensor, [PERCENTAGE]% to Licensee
- Digital/VOD: [PERCENTAGE]% to Licensor, [PERCENTAGE]% to Licensee
- Television: [PERCENTAGE]% to Licensor, [PERCENTAGE]% to Licensee

5. MARKETING AND PROMOTION
Licensee agrees to:
- Invest minimum $[AMOUNT] in marketing
- Obtain Licensor approval for key artwork
- Coordinate promotional activities

6. DELIVERY REQUIREMENTS
Licensor will deliver:
- Master files in specified formats
- Closed captions and subtitles
- Marketing materials and artwork`
  },
  {
    id: 'copyright-21',
    name: 'Podcast Content Licensing',
    category: 'copyright',
    description: 'Licensing agreement for podcast content and episodes',
    tags: ['podcast', 'audio', 'content licensing', 'media'],
    content: `PODCAST CONTENT LICENSING AGREEMENT

This Agreement is between [PODCAST CREATOR] ("Licensor") and [PLATFORM/LICENSEE] ("Licensee") regarding podcast content.

1. LICENSED CONTENT
This agreement covers:
- Podcast episodes and series
- Associated artwork and graphics
- Show notes and descriptions
- Promotional materials

2. USAGE RIGHTS
Licensee may:
- Distribute via podcast platforms
- Create promotional clips (up to 2 minutes)
- Translate episodes with approval
- Include in podcast directories

3. EXCLUSIVITY AND TERRITORY
- Exclusivity: [Exclusive/Non-exclusive/Platform exclusive]
- Territory: [Geographic limitations]
- Distribution window: [Specify timing]

4. REVENUE MODEL
- Advertising revenue split: [PERCENTAGE]% to each party
- Subscription revenue: [PERCENTAGE]% to each party
- Sponsorship opportunities: [Specify arrangement]

5. CONTENT STANDARDS
All content must:
- Meet platform community guidelines
- Include proper content warnings
- Maintain quality standards
- Respect intellectual property rights

6. REPORTING AND ANALYTICS
Licensee will provide:
- Monthly download/stream reports
- Audience demographics data
- Revenue reports by episode
- Performance analytics dashboard`
  },
  {
    id: 'copyright-22',
    name: 'E-book Publishing Rights',
    category: 'copyright',
    description: 'Digital publishing rights agreement for e-books',
    tags: ['e-book', 'digital publishing', 'author rights', 'royalties'],
    content: `E-BOOK PUBLISHING RIGHTS AGREEMENT

This Agreement is between [AUTHOR] ("Author") and [PUBLISHER] ("Publisher") for digital publication of the work titled "[BOOK TITLE]".

1. GRANT OF RIGHTS
Author grants Publisher the right to:
- Publish and distribute the work in e-book format
- Market and promote the digital edition
- Set pricing within agreed parameters
- Create marketing materials using the work

2. DIGITAL FORMATS
Publisher may distribute the work in:
- EPUB format
- PDF format
- Kindle/MOBI format
- Other emerging digital formats (with author consent)

3. ROYALTY STRUCTURE
- Net receipts from sales: [PERCENTAGE]% to Author, [PERCENTAGE]% to Publisher
- Subscription service revenue: [PERCENTAGE]% to Author
- Promotional/free distribution: [Specify terms]

4. PRICING AND DISTRIBUTION
- Minimum price: $[AMOUNT]
- Maximum price: $[AMOUNT]
- Promotional pricing approval required for discounts over [PERCENTAGE]%
- Distribution channels: [List approved platforms]

5. AUTHOR OBLIGATIONS
- Provide manuscript in agreed format
- Participate in reasonable promotional activities
- Ensure work is original and non-infringing
- Provide updated contact information

6. REVERSION OF RIGHTS
Rights revert to Author if:
- Annual sales fall below [NUMBER] copies for [DURATION]
- Publisher ceases digital publication for [TIME PERIOD]
- Publisher fails to keep work available for purchase`
  },
  {
    id: 'copyright-23',
    name: 'Stock Photo Licensing Agreement',
    category: 'copyright',
    description: 'Licensing agreement for stock photography usage',
    tags: ['stock photography', 'image licensing', 'commercial use', 'royalty-free'],
    content: `STOCK PHOTO LICENSING AGREEMENT

This Agreement governs the licensing of stock photographs from [PHOTOGRAPHER/AGENCY] ("Licensor") to [CLIENT] ("Licensee").

1. LICENSE TYPES AVAILABLE
Standard License:
- Commercial and editorial use
- Print run up to [NUMBER] copies
- Digital use with [RESOLUTION] maximum
- Valid for [DURATION] from purchase

Extended License:
- Unlimited print runs
- High-resolution usage
- Merchandise and product use
- Template and resale rights (limited)

2. PERMITTED USES
Licensee may use the images for:
- Marketing and advertising materials
- Website and social media content
- Editorial publications
- Corporate presentations and reports

3. PROHIBITED USES
Licensee may NOT:
- Resell or redistribute the images as stock
- Use images in defamatory or adult content
- Register images as trademarks
- Use recognizable persons without model releases

4. PRICING STRUCTURE
- Standard license: $[AMOUNT] per image
- Extended license: $[AMOUNT] per image
- Volume discounts: [Specify tiers and discounts]
- Subscription plans: [Monthly/annual options]

5. DELIVERY AND FORMATS
Images delivered in:
- JPEG format (standard and high resolution)
- RAW format (extended license only)
- Metadata included for attribution
- Download tracking for license compliance

6. WARRANTY AND INDEMNIFICATION
Licensor warrants:
- Legal right to license the images
- Images are original or properly licensed
- Model and property releases obtained where needed
- No third-party intellectual property infringement`
  },
  {
    id: 'copyright-24',
    name: 'Music Streaming Platform Agreement',
    category: 'copyright',
    description: 'Agreement for music distribution on streaming platforms',
    tags: ['music streaming', 'digital distribution', 'royalties', 'platform agreement'],
    content: `MUSIC STREAMING PLATFORM AGREEMENT

This Agreement is between [ARTIST/LABEL] ("Content Provider") and [STREAMING PLATFORM] ("Platform") for music distribution and streaming.

1. CONTENT LICENSING
Content Provider grants Platform the right to:
- Stream musical recordings on-demand
- Include tracks in algorithmic playlists
- Create promotional clips and previews
- Provide offline listening capabilities to subscribers

2. TERRITORY AND TERM
- Geographic scope: [Specify territories]
- Agreement term: [Duration] with auto-renewal
- Content availability: [Specify release windows]
- Exclusivity: [Exclusive/Non-exclusive/Windowed exclusivity]

3. REVENUE SHARING MODEL
- Subscription revenue: [PERCENTAGE]% to Content Provider
- Advertising revenue: [PERCENTAGE]% to Content Provider
- Premium tier bonuses: [Additional percentage for high-engagement]
- Minimum per-stream rate: $[AMOUNT]

4. CONTENT DELIVERY
Content Provider will deliver:
- High-quality audio files (minimum [BITRATE])
- Metadata (artist, album, genre, etc.)
- Album artwork (minimum [RESOLUTION])
- ISRC codes and rights information

5. REPORTING AND PAYMENTS
Platform will provide:
- Monthly streaming reports by track
- Detailed revenue breakdowns
- Geographic performance data
- Payments within [NUMBER] days of month end

6. PROMOTIONAL ACTIVITIES
Platform may:
- Feature content in editorial playlists
- Include in marketing campaigns
- Offer as free promotional streams (limited)
- Use in social media and advertising

7. CONTENT STANDARDS
All content must:
- Meet platform quality standards
- Include proper rights clearances
- Comply with content policies
- Not infringe third-party rights`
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
  {
    id: 'co-branding-13',
    name: 'Automotive Brand Partnership',
    category: 'co-branding',
    description: 'Co-branding agreement for automotive industry collaboration',
    tags: ['automotive', 'vehicle', 'manufacturing', 'partnership'],
    content: `AUTOMOTIVE BRAND PARTNERSHIP AGREEMENT

This Agreement is between [AUTOMOTIVE MANUFACTURER] ("Vehicle Partner") and [BRAND PARTNER] ("Brand Partner") for co-branded automotive products.

1. PARTNERSHIP SCOPE
The parties agree to collaborate on:
- Co-branded vehicle models or special editions
- Integrated brand elements in vehicle design
- Joint marketing and promotional campaigns
- Shared dealership experiences

2. VEHICLE INTEGRATION
Brand Partner elements to be incorporated:
- Interior design elements and materials
- Technology integration and interfaces
- Special edition badging and exterior styling
- Exclusive color schemes and finishes

3. PRODUCTION SPECIFICATIONS
- Limited production run: [NUMBER] vehicles
- Manufacturing timeline: [DURATION]
- Quality standards: Both parties' specifications apply
- Certification and testing requirements: [SPECIFY STANDARDS]

4. MARKETING AND LAUNCH
- Joint product launch event
- Coordinated advertising campaigns across all media
- Shared social media and digital marketing
- Dealer training and promotional materials

5. DISTRIBUTION AND SALES
- Exclusive dealership network: [SPECIFY LOCATIONS]
- Pricing strategy: [MSRP AND DEALER MARGINS]
- Sales targets: [UNITS PER QUARTER/YEAR]
- Customer financing options: [SPECIAL PROGRAMS]

6. FINANCIAL ARRANGEMENT
- Development costs: [SPLIT PERCENTAGE]
- Marketing investment: $[AMOUNT] shared equally
- Revenue sharing: [PERCENTAGE] to each party after costs
- Minimum volume commitments: [UNITS]

7. INTELLECTUAL PROPERTY
- Vehicle design IP: Retained by Vehicle Partner
- Brand elements IP: Retained by Brand Partner
- Joint branding IP: Shared ownership
- Usage rights for future marketing: [SPECIFY TERMS]

8. PERFORMANCE METRICS
Success measured by:
- Unit sales targets
- Customer satisfaction scores
- Brand awareness lift
- Dealer feedback and training completion`
  },
  {
    id: 'co-branding-14',
    name: 'Retail Store Partnership',
    category: 'co-branding',
    description: 'Store-within-store co-branding retail partnership',
    tags: ['retail', 'store partnership', 'merchandising', 'customer experience'],
    content: `RETAIL STORE PARTNERSHIP AGREEMENT

This Agreement is between [HOST RETAILER] ("Host Store") and [BRAND PARTNER] ("Partner Brand") for in-store brand partnership.

1. PARTNERSHIP MODEL
Partner Brand will establish:
- Dedicated branded space within Host Store
- Co-branded customer experience areas
- Joint merchandising and display opportunities
- Shared promotional and marketing activities

2. SPACE ALLOCATION
- Floor space: [SQUARE FEET] in [STORE LOCATIONS]
- Display fixtures: [SPECIFY REQUIREMENTS]
- Signage and branding: [SIZE AND PLACEMENT SPECIFICATIONS]
- Storage and back-of-house: [ALLOCATION DETAILS]

3. MERCHANDISING STANDARDS
- Product selection: [CATEGORIES AND REQUIREMENTS]
- Pricing strategy: [COORDINATION WITH HOST STORE PRICING]
- Inventory management: [RESPONSIBILITY AND PROCEDURES]
- Visual merchandising: [BRAND GUIDELINES AND STANDARDS]

4. STAFFING AND OPERATIONS
- Dedicated brand specialists: [NUMBER] per location
- Training requirements: Host Store procedures and Partner Brand knowledge
- Operational hours: Match Host Store schedule
- Customer service standards: [UNIFIED APPROACH]

5. FINANCIAL TERMS
- Space rental: $[AMOUNT] per square foot per month
- Revenue sharing: [PERCENTAGE] of Partner Brand sales to Host Store
- Marketing co-investment: [BUDGET AND ALLOCATION]
- Setup and fixture costs: [RESPONSIBILITY ALLOCATION]

6. CUSTOMER EXPERIENCE
- Joint loyalty programs and rewards
- Coordinated promotional events and sales
- Cross-merchandising opportunities
- Unified checkout and payment processing

7. MARKETING AND PROMOTION
- In-store promotional campaigns
- Joint advertising in local markets
- Social media cross-promotion
- Email marketing coordination
- Special events and product launches

8. PERFORMANCE REQUIREMENTS
- Monthly sales targets: $[AMOUNT] per location
- Customer traffic goals: [METRICS]
- Inventory turnover requirements: [TIMES PER YEAR]
- Brand compliance audits: [FREQUENCY]`
  },
  {
    id: 'co-branding-15',
    name: 'Sports Team Sponsorship',
    category: 'co-branding',
    description: 'Co-branding agreement for sports team partnership',
    tags: ['sports', 'team sponsorship', 'athletics', 'brand visibility'],
    content: `SPORTS TEAM SPONSORSHIP AGREEMENT

This Agreement is between [SPORTS TEAM] ("Team") and [SPONSOR BRAND] ("Sponsor") for team sponsorship and co-branding.

1. SPONSORSHIP LEVEL
Sponsor Brand will serve as:
- [Title/Presenting/Official/etc.] Sponsor
- Category exclusivity: [SPECIFY PRODUCT/SERVICE CATEGORY]
- Sponsorship tier: [PRIMARY/SECONDARY/SUPPORTING]
- Geographic exclusivity: [TERRITORY LIMITATIONS]

2. BRANDING AND VISIBILITY
Sponsor receives:
- Logo placement on team uniforms: [SIZE AND LOCATION]
- Stadium/venue signage: [LOCATIONS AND SPECIFICATIONS]
- Digital and broadcast visibility: [REQUIREMENTS]
- Website and social media presence: [PLACEMENT TERMS]

3. MARKETING RIGHTS
Sponsor may:
- Use team logo and player likenesses (within guidelines)
- Create co-branded merchandise and promotional items
- Host sponsor activation events at venue
- Access player appearances: [NUMBER] per season

4. GAME DAY BENEFITS
- Premium seating: [NUMBER OF TICKETS] per game
- VIP hospitality access: [SPECIFY AREAS AND SERVICES]
- Pre-game and halftime promotional opportunities
- Public address announcements: [FREQUENCY]
- Scoreboard and video board features: [DURATION AND FREQUENCY]

5. DIGITAL AND SOCIAL MEDIA
- Team website banner advertising: [SIZE AND PLACEMENT]
- Social media mentions: [MINIMUM FREQUENCY]
- Email newsletter inclusion: [PLACEMENT AND FREQUENCY]
- Mobile app integration: [FEATURES AND PLACEMENT]

6. FINANCIAL COMMITMENT
- Annual sponsorship fee: $[AMOUNT]
- Payment schedule: [QUARTERLY/ANNUALLY]
- Additional activation budget: $[MINIMUM REQUIRED]
- Performance bonuses: [PLAYOFF/CHAMPIONSHIP BONUSES]

7. COMMUNITY INVOLVEMENT
- Joint community outreach programs
- Youth sports initiatives: [SPECIFY PROGRAMS]
- Charity and fundraising events
- Player community appearances: [NUMBER AND TYPE]

8. PERFORMANCE METRICS
- Brand awareness measurement: [METHODOLOGY]
- Fan engagement tracking: [METRICS]
- Media value assessment: [REPORTING REQUIREMENTS]
- Community impact measurement: [KPIs]`
  },
  {
    id: 'co-branding-16',
    name: 'Entertainment Venue Partnership',
    category: 'co-branding',
    description: 'Co-branding agreement for entertainment and venue partnerships',
    tags: ['entertainment', 'venue', 'events', 'customer experience'],
    content: `ENTERTAINMENT VENUE PARTNERSHIP AGREEMENT

This Agreement is between [VENUE NAME] ("Venue") and [BRAND PARTNER] ("Brand Partner") for entertainment venue co-branding.

1. VENUE INTEGRATION
Brand Partner will integrate into venue through:
- Named spaces and areas: [SPECIFY LOCATIONS]
- Branded concession and retail areas
- VIP and hospitality suite branding
- Entrance and lobby brand presence

2. EVENT PROGRAMMING
- Co-branded special events: [MINIMUM NUMBER] per year
- Artist and performer partnerships: [COLLABORATION OPPORTUNITIES]
- Exclusive content and experiences for Brand Partner customers
- Priority booking for Brand Partner corporate events

3. CUSTOMER EXPERIENCE ENHANCEMENTS
Brand Partner provides:
- Premium products and services for venue guests
- Exclusive merchandise and memorabilia
- Enhanced VIP experiences and packages
- Customer loyalty program integration

4. MARKETING AND PROMOTION
- Joint advertising campaigns for events and shows
- Social media cross-promotion and content creation
- Email marketing to combined customer databases
- Influencer and celebrity partnership opportunities

5. REVENUE OPPORTUNITIES
- Concession and retail revenue sharing: [PERCENTAGE SPLIT]
- VIP package and experience pricing: [REVENUE ALLOCATION]
- Corporate event rental income: [SHARING ARRANGEMENT]
- Merchandise sales: [COMMISSION STRUCTURE]

6. OPERATIONAL REQUIREMENTS
- Brand Partner staff presence at major events
- Customer service training for venue staff
- Brand compliance and quality standards maintenance
- Event setup and breakdown responsibilities

7. EXCLUSIVITY AND COMPETITION
- Category exclusivity: [SPECIFY COMPETING BRANDS RESTRICTIONS]
- Venue exclusivity in market: [GEOGRAPHIC LIMITATIONS]
- Event exclusivity: [RESTRICTIONS ON SIMILAR PARTNERSHIPS]
- Term length: [DURATION] with renewal options

8. PERFORMANCE STANDARDS
- Customer satisfaction scores: [MINIMUM REQUIREMENTS]
- Event attendance targets: [METRICS]
- Revenue performance goals: [TARGETS]
- Brand awareness measurement: [METHODOLOGIES]`
  },
  {
    id: 'co-branding-17',
    name: 'Health and Wellness Partnership',
    category: 'co-branding',
    description: 'Co-branding agreement for health and wellness industry collaboration',
    tags: ['health', 'wellness', 'fitness', 'lifestyle partnership'],
    content: `HEALTH AND WELLNESS PARTNERSHIP AGREEMENT

This Agreement is between [WELLNESS PROVIDER] ("Wellness Partner") and [BRAND PARTNER] ("Brand Partner") for health and wellness co-branding.

1. PARTNERSHIP OBJECTIVES
The parties will collaborate to:
- Promote healthy lifestyle choices and wellness awareness
- Create co-branded health and wellness programs
- Develop integrated product and service offerings
- Share expertise and resources for customer benefit

2. PROGRAM DEVELOPMENT
Joint programs will include:
- Fitness and wellness challenges: [SPECIFY PROGRAMS]
- Educational content and workshops: [TOPICS AND FREQUENCY]
- Nutritional guidance and meal planning services
- Mental health and mindfulness initiatives

3. PRODUCT AND SERVICE INTEGRATION
- Co-branded wellness products: [CATEGORIES]
- Integrated service packages: [DESCRIPTIONS]
- Cross-referral programs between businesses
- Bundled pricing for combined offerings

4. FACILITY AND LOCATION SHARING
- Brand Partner presence in Wellness Partner locations
- Co-branded spaces and equipment: [SPECIFICATIONS]
- Shared use of facilities for events and programs
- Joint retail and product display areas

5. MARKETING AND EDUCATION
- Joint health awareness campaigns
- Social media content collaboration and sharing
- Wellness blog and newsletter contributions
- Expert speaker series and educational events

6. CUSTOMER DATA AND PRIVACY
- Shared customer program participation (with consent)
- Combined loyalty and rewards programs
- Privacy protection and data security protocols
- Customer communication preferences and opt-out procedures

7. PROFESSIONAL STANDARDS
- Maintenance of professional certifications and licenses
- Adherence to health and safety regulations
- Quality assurance and customer safety protocols
- Continuing education and training requirements

8. FINANCIAL ARRANGEMENTS
- Program development costs: [SHARING ARRANGEMENT]
- Revenue sharing from joint programs: [PERCENTAGE SPLIT]
- Marketing and advertising budget: [ALLOCATION]
- Equipment and facility investment: [RESPONSIBILITY DIVISION]`
  },
  {
    id: 'co-branding-18',
    name: 'Educational Institution Partnership',
    category: 'co-branding',
    description: 'Co-branding agreement between educational institution and corporate partner',
    tags: ['education', 'academic partnership', 'corporate collaboration', 'student programs'],
    content: `EDUCATIONAL INSTITUTION PARTNERSHIP AGREEMENT

This Agreement is between [EDUCATIONAL INSTITUTION] ("Institution") and [CORPORATE PARTNER] ("Corporate Partner") for educational co-branding and collaboration.

1. PARTNERSHIP MISSION
The parties will collaborate to:
- Enhance educational opportunities and student outcomes
- Provide real-world learning experiences and internships
- Develop industry-relevant curriculum and programs
- Foster innovation and research collaboration

2. ACADEMIC PROGRAMS
- Co-branded degree or certificate programs: [SPECIFY PROGRAMS]
- Industry-specific coursework and curriculum development
- Guest lecturer and expert speaker series
- Student project sponsorship and mentorship

3. RESEARCH AND INNOVATION
- Joint research initiatives: [AREAS OF FOCUS]
- Funding for student and faculty research projects
- Access to Corporate Partner facilities and resources
- Intellectual property sharing agreements for research outcomes

4. STUDENT OPPORTUNITIES
- Internship program: [NUMBER] positions per semester/year
- Scholarship funding: $[AMOUNT] annually
- Career placement and job opportunities
- Student competition sponsorship and judging

5. FACILITY AND RESOURCE SHARING
- Corporate Partner branded spaces on campus
- Equipment and technology donations or loans
- Library and database access sharing
- Event space usage for corporate training and meetings

6. MARKETING AND RECOGNITION
- Co-branded program materials and communications
- Corporate Partner logo on relevant Institution materials
- Joint press releases and media announcements
- Award and recognition ceremony participation

7. FACULTY AND STAFF EXCHANGE
- Corporate experts as adjunct faculty or guest instructors
- Faculty consulting opportunities with Corporate Partner
- Professional development and training exchanges
- Sabbatical and research leave opportunities

8. FINANCIAL COMMITMENTS
- Annual partnership contribution: $[AMOUNT]
- Program-specific funding: [BREAKDOWN BY INITIATIVE]
- Scholarship and research funding: [AMOUNTS AND CRITERIA]
- Event and facility sponsorship: [AMOUNTS AND FREQUENCY]

9. PERFORMANCE METRICS
- Student enrollment in co-branded programs: [TARGETS]
- Job placement rates for program graduates: [PERCENTAGE GOALS]
- Research publication and innovation outcomes: [METRICS]
- Student satisfaction and program evaluation scores: [REQUIREMENTS]`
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

// Utility function to get template by ID
export const getTemplateById = (id: string): Template | undefined => {
  return templates.find(template => template.id === id);
};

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
