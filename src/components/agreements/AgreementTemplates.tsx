import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Eye, Calendar } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export type AgreementCategory = 'licensing' | 'partnership' | 'employment' | 'service' | 'distribution' | 'technology';
export type TemplateCategory = 'licensing' | 'distribution' | 'partnership' | 'copyright' | 'co-branding' | 'services';

export interface AgreementTemplate {
  id: string;
  name: string;
  description: string;
  content: string;
  category: AgreementCategory;
  lastUpdated: string;
  tags: string[];
  popularityScore: number;
}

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
  showUseButtons?: boolean;
  showPreviewButtons?: boolean;
  onSelectTemplate?: (template: Template) => void;
  searchQuery?: string;
  filterCategory?: string | TemplateCategory;
}

const agreementTemplates: AgreementTemplate[] = [
  {
    id: 'licensing-music-publishing',
    name: 'Music Publishing Agreement',
    category: 'licensing',
    description: 'Comprehensive agreement for music publishing rights and royalty distribution.',
    content: `MUSIC PUBLISHING AGREEMENT

This Music Publishing Agreement ("Agreement") is entered into on [DATE] between [PUBLISHER NAME] ("Publisher") and [SONGWRITER/COMPOSER NAME] ("Writer").

1. GRANT OF RIGHTS
Writer hereby grants to Publisher the exclusive right to publish, administer, and exploit the musical compositions listed in Schedule A ("Compositions").

2. TERRITORY
This Agreement covers worldwide rights unless otherwise specified.

3. TERM
This Agreement shall commence on [START DATE] and continue for a period of [TERM] years.

4. ROYALTY SPLITS
- Mechanical royalties: Writer [%] / Publisher [%]
- Performance royalties: Writer [%] / Publisher [%]
- Synchronization fees: Writer [%] / Publisher [%]

5. ADVANCE
Publisher shall pay Writer an advance of $[AMOUNT] upon execution of this Agreement.

6. ACCOUNTING
Publisher shall provide quarterly statements and payments within 60 days after each calendar quarter.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[PUBLISHER NAME]                    [WRITER NAME]
_____________________              _____________________`,
    lastUpdated: '2024-01-15',
    tags: ['music', 'publishing', 'royalties', 'exclusive'],
    popularityScore: 88
  },
  {
    id: 'partnership-joint-venture',
    name: 'Joint Venture Partnership Agreement',
    category: 'partnership',
    description: 'Strategic partnership agreement for joint business ventures and shared resources.',
    content: `JOINT VENTURE PARTNERSHIP AGREEMENT

This Joint Venture Partnership Agreement ("Agreement") is made between [COMPANY A NAME] and [COMPANY B NAME] on [DATE].

1. PURPOSE
The parties agree to form a joint venture for the purpose of [VENTURE PURPOSE].

2. CONTRIBUTIONS
Each party shall contribute the following:
Company A: [LIST CONTRIBUTIONS]
Company B: [LIST CONTRIBUTIONS]

3. MANAGEMENT STRUCTURE
- Joint management committee with equal representation
- All major decisions require unanimous consent
- Day-to-day operations managed by [DESIGNATED PARTY]

4. PROFIT AND LOSS SHARING
Profits and losses shall be shared equally (50/50) unless otherwise agreed.

5. INTELLECTUAL PROPERTY
All IP developed jointly shall be owned equally by both parties.

6. TERM AND TERMINATION
This Agreement shall continue for [TERM] years or until the venture objectives are achieved.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[COMPANY A]                        [COMPANY B]
_____________________             _____________________`,
    lastUpdated: '2024-01-12',
    tags: ['joint-venture', 'partnership', 'shared-resources', 'collaboration'],
    popularityScore: 85
  },
  {
    id: 'employment-executive-contract',
    name: 'Executive Employment Contract',
    category: 'employment',
    description: 'Comprehensive executive-level employment agreement with performance incentives.',
    content: `EXECUTIVE EMPLOYMENT CONTRACT

This Executive Employment Contract ("Agreement") is between [COMPANY NAME] ("Company") and [EXECUTIVE NAME] ("Executive").

1. POSITION AND DUTIES
Executive is appointed as [TITLE] with the following responsibilities:
[LIST DUTIES AND RESPONSIBILITIES]

2. COMPENSATION PACKAGE
- Base Salary: $[AMOUNT] annually
- Performance Bonus: Up to [%] of base salary
- Stock Options: [NUMBER] shares vesting over [PERIOD]
- Benefits: Health, dental, vision, 401(k) matching

3. PERFORMANCE METRICS
Executive's performance will be evaluated based on:
[LIST PERFORMANCE CRITERIA]

4. CONFIDENTIALITY AND NON-COMPETE
Executive agrees to maintain confidentiality and not compete for [PERIOD] after termination.

5. TERMINATION CONDITIONS
- With Cause: Immediate termination without severance
- Without Cause: [NOTICE PERIOD] notice and [SEVERANCE AMOUNT] severance

6. EQUITY AND INCENTIVES
[DETAILED EQUITY STRUCTURE AND VESTING SCHEDULE]

IN WITNESS WHEREOF, the parties have executed this Agreement.

[COMPANY NAME]                     [EXECUTIVE NAME]
_____________________             _____________________`,
    lastUpdated: '2024-01-10',
    tags: ['executive', 'employment', 'compensation', 'equity'],
    popularityScore: 82
  },
  {
    id: 'service-consulting-retainer',
    name: 'Consulting Retainer Agreement',
    category: 'service',
    description: 'Ongoing consulting services agreement with monthly retainer structure.',
    content: `CONSULTING RETAINER AGREEMENT

This Consulting Retainer Agreement ("Agreement") is between [CLIENT NAME] ("Client") and [CONSULTANT NAME] ("Consultant").

1. SERVICES
Consultant shall provide the following services:
[DETAILED SERVICE DESCRIPTION]

2. RETAINER STRUCTURE
- Monthly Retainer: $[AMOUNT]
- Included Hours: [NUMBER] hours per month
- Overage Rate: $[RATE] per hour
- Payment Terms: Monthly in advance

3. DELIVERABLES
Consultant shall provide:
[LIST OF DELIVERABLES AND TIMELINES]

4. INTELLECTUAL PROPERTY
All work product shall be owned by Client upon full payment.

5. CONFIDENTIALITY
Consultant shall maintain strict confidentiality of Client information.

6. TERM
This Agreement shall continue on a month-to-month basis until terminated by either party with [NOTICE PERIOD] notice.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[CLIENT NAME]                      [CONSULTANT NAME]
_____________________             _____________________`,
    lastUpdated: '2024-01-08',
    tags: ['consulting', 'retainer', 'monthly', 'professional-services'],
    popularityScore: 89
  },
  {
    id: 'distribution-exclusive-territory',
    name: 'Exclusive Territory Distribution Agreement',
    category: 'distribution',
    description: 'Exclusive distribution rights agreement for specific territories and products.',
    content: `EXCLUSIVE TERRITORY DISTRIBUTION AGREEMENT

This Distribution Agreement ("Agreement") is between [MANUFACTURER NAME] ("Manufacturer") and [DISTRIBUTOR NAME] ("Distributor").

1. APPOINTMENT
Manufacturer appoints Distributor as exclusive distributor for [PRODUCTS] in [TERRITORY].

2. PRODUCTS AND TERRITORY
- Products: [DETAILED PRODUCT LIST]
- Territory: [SPECIFIC GEOGRAPHIC BOUNDARIES]
- Exclusivity: Full territorial exclusivity

3. DISTRIBUTOR OBLIGATIONS
- Minimum purchase commitments: $[AMOUNT] annually
- Marketing and promotion requirements
- Customer service and support obligations

4. PRICING AND TERMS
- Wholesale pricing as per Schedule A
- Payment terms: [NET TERMS]
- Volume discounts: [DISCOUNT STRUCTURE]

5. MARKETING SUPPORT
Manufacturer shall provide:
[LIST MARKETING SUPPORT AND MATERIALS]

6. PERFORMANCE STANDARDS
Distributor must achieve minimum sales targets of $[AMOUNT] annually.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[MANUFACTURER NAME]               [DISTRIBUTOR NAME]
_____________________            _____________________`,
    lastUpdated: '2024-01-05',
    tags: ['distribution', 'exclusive', 'territory', 'sales-targets'],
    popularityScore: 86
  },
  {
    id: 'technology-saas-license',
    name: 'SaaS Software License Agreement',
    category: 'technology',
    description: 'Software-as-a-Service licensing agreement with subscription terms.',
    content: `SAAS SOFTWARE LICENSE AGREEMENT

This SaaS License Agreement ("Agreement") is between [SOFTWARE COMPANY] ("Provider") and [CUSTOMER NAME] ("Customer").

1. SOFTWARE LICENSE
Provider grants Customer a non-exclusive license to use [SOFTWARE NAME] during the subscription term.

2. SUBSCRIPTION TERMS
- Subscription Type: [PLAN NAME]
- Monthly Fee: $[AMOUNT]
- User Limit: [NUMBER] users
- Storage Limit: [AMOUNT] GB

3. SERVICE LEVELS
- Uptime Guarantee: 99.9%
- Support Response: [TIME FRAME]
- Data Backup: Daily automated backups

4. DATA SECURITY
Provider shall maintain industry-standard security measures including:
[LIST SECURITY MEASURES]

5. CUSTOMER RESPONSIBILITIES
- Proper use of software
- Data backup (customer responsibility)
- User access management

6. TERMINATION
Either party may terminate with [NOTICE PERIOD] notice. Customer data will be available for [PERIOD] after termination.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[PROVIDER NAME]                   [CUSTOMER NAME]
_____________________            _____________________`,
    lastUpdated: '2024-01-03',
    tags: ['saas', 'software', 'subscription', 'cloud'],
    popularityScore: 91
  },
  {
    id: 'licensing-trademark-license',
    name: 'Trademark License Agreement',
    category: 'licensing',
    description: 'Agreement for licensing trademark rights with quality control provisions.',
    content: `TRADEMARK LICENSE AGREEMENT

This Trademark License Agreement ("Agreement") is entered into between [LICENSOR NAME] ("Licensor") and [LICENSEE NAME] ("Licensee").

1. GRANT OF LICENSE
Licensor grants Licensee a non-exclusive license to use the trademark "[TRADEMARK NAME]" in connection with [PRODUCTS/SERVICES].

2. QUALITY STANDARDS
Licensee shall maintain quality standards equivalent to Licensor's own products and submit samples for approval.

3. ROYALTY PAYMENTS
Licensee shall pay Licensor [%] of net sales as royalty, with minimum annual payments of $[AMOUNT].

4. TERRITORIAL RESTRICTIONS
License is limited to [TERRITORY] and may not be sublicensed without written consent.

5. MARKETING AND ADVERTISING
All advertising materials must be approved by Licensor prior to use.

6. TERMINATION
Agreement terminates automatically upon breach of quality standards or non-payment of royalties.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[LICENSOR NAME]                    [LICENSEE NAME]
_____________________             _____________________`,
    lastUpdated: '2024-01-20',
    tags: ['trademark', 'licensing', 'quality-control', 'royalties'],
    popularityScore: 84
  },
  {
    id: 'partnership-strategic-alliance',
    name: 'Strategic Alliance Partnership',
    category: 'partnership',
    description: 'Long-term strategic partnership for market development and resource sharing.',
    content: `STRATEGIC ALLIANCE PARTNERSHIP AGREEMENT

This Strategic Alliance Agreement ("Agreement") is between [PARTNER A] and [PARTNER B] effective [DATE].

1. ALLIANCE PURPOSE
The parties agree to collaborate on [SPECIFIC OBJECTIVES] to enhance market position and operational efficiency.

2. RESOURCE COMMITMENT
Each party commits the following resources:
- Financial contribution: $[AMOUNT]
- Personnel allocation: [NUMBER] FTEs
- Technology/IP sharing: [DETAILS]

3. GOVERNANCE STRUCTURE
- Alliance Steering Committee with equal representation
- Quarterly business reviews
- Annual strategy planning sessions

4. REVENUE SHARING
Net revenues from alliance activities shall be split [%] / [%] based on contribution levels.

5. INTELLECTUAL PROPERTY
Joint IP developed shall be co-owned with shared exploitation rights.

6. PERFORMANCE METRICS
Success measured by [SPECIFIC KPIs] with quarterly assessments.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[PARTNER A]                       [PARTNER B]
_____________________            _____________________`,
    lastUpdated: '2024-01-18',
    tags: ['strategic-alliance', 'collaboration', 'market-development', 'co-ownership'],
    popularityScore: 87
  },
  {
    id: 'employment-contractor-agreement',
    name: 'Independent Contractor Agreement',
    category: 'employment',
    description: 'Comprehensive agreement for independent contractor relationships.',
    content: `INDEPENDENT CONTRACTOR AGREEMENT

This Independent Contractor Agreement ("Agreement") is between [COMPANY NAME] ("Company") and [CONTRACTOR NAME] ("Contractor").

1. SERVICES
Contractor shall provide [DESCRIPTION OF SERVICES] as an independent contractor, not an employee.

2. COMPENSATION
- Project Fee: $[AMOUNT] or
- Hourly Rate: $[RATE] per hour
- Payment Schedule: [TERMS]

3. DELIVERABLES
Contractor shall deliver:
[LIST OF SPECIFIC DELIVERABLES AND DEADLINES]

4. INTELLECTUAL PROPERTY
All work product shall be considered "work for hire" and owned by Company.

5. CONFIDENTIALITY
Contractor shall maintain confidentiality of all proprietary information.

6. TERMINATION
Either party may terminate with [NOTICE PERIOD] written notice.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[COMPANY NAME]                    [CONTRACTOR NAME]
_____________________            _____________________`,
    lastUpdated: '2024-01-16',
    tags: ['independent-contractor', 'work-for-hire', 'project-based', 'confidentiality'],
    popularityScore: 90
  },
  {
    id: 'service-maintenance-agreement',
    name: 'Equipment Maintenance Service Agreement',
    category: 'service',
    description: 'Comprehensive maintenance service agreement with SLA provisions.',
    content: `EQUIPMENT MAINTENANCE SERVICE AGREEMENT

This Maintenance Service Agreement ("Agreement") is between [SERVICE PROVIDER] and [CLIENT NAME].

1. EQUIPMENT COVERED
This agreement covers maintenance of [EQUIPMENT LIST] located at [CLIENT LOCATION].

2. SERVICE LEVELS
- Response Time: [TIME] for critical issues
- Resolution Time: [TIME] for standard maintenance
- Scheduled Maintenance: [FREQUENCY]

3. SERVICE FEES
- Monthly Service Fee: $[AMOUNT]
- Emergency Call-out Fee: $[AMOUNT]
- Parts and Materials: At cost plus [%] markup

4. WARRANTIES
Service Provider warrants all work for [PERIOD] and guarantees parts for [PERIOD].

5. LIABILITY
Service Provider's liability is limited to the monthly service fee amount.

6. TERM
Agreement term is [DURATION] with automatic renewal unless terminated with [NOTICE] notice.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[SERVICE PROVIDER]                [CLIENT NAME]
_____________________            _____________________`,
    lastUpdated: '2024-01-14',
    tags: ['maintenance', 'service-level', 'equipment', 'warranty'],
    popularityScore: 83
  },
  {
    id: 'distribution-online-marketplace',
    name: 'Online Marketplace Distribution Agreement',
    category: 'distribution',
    description: 'Agreement for distributing products through online marketplace platforms.',
    content: `ONLINE MARKETPLACE DISTRIBUTION AGREEMENT

This Distribution Agreement ("Agreement") is between [SUPPLIER NAME] ("Supplier") and [MARKETPLACE OPERATOR] ("Operator").

1. DISTRIBUTION RIGHTS
Operator is granted non-exclusive rights to distribute Supplier's products through [MARKETPLACE NAME].

2. PRODUCT SPECIFICATIONS
Products must meet marketplace standards including:
- Quality requirements
- Packaging specifications  
- Documentation requirements

3. PRICING AND FEES
- Commission Rate: [%] of gross sales
- Listing Fees: $[AMOUNT] per product
- Transaction Fees: [%] of each sale

4. INVENTORY MANAGEMENT
- Supplier maintains inventory levels
- Operator provides sales forecasting
- Return/refund policies as per marketplace terms

5. MARKETING SUPPORT
Operator provides:
- Product listing optimization
- Promotional opportunities
- Customer analytics

6. PERFORMANCE STANDARDS
Minimum performance requirements:
- Order fulfillment rate: [%]
- Customer satisfaction score: [RATING]

IN WITNESS WHEREOF, the parties have executed this Agreement.

[SUPPLIER NAME]                   [MARKETPLACE OPERATOR]
_____________________            _____________________`,
    lastUpdated: '2024-01-11',
    tags: ['online-marketplace', 'e-commerce', 'commission', 'fulfillment'],
    popularityScore: 88
  },
  {
    id: 'technology-api-license',
    name: 'API License and Integration Agreement',
    category: 'technology',
    description: 'Agreement for licensing API access with integration and usage terms.',
    content: `API LICENSE AND INTEGRATION AGREEMENT

This API License Agreement ("Agreement") is between [API PROVIDER] ("Provider") and [INTEGRATOR NAME] ("Integrator").

1. API LICENSE GRANT
Provider grants Integrator a non-exclusive license to access and use [API NAME] for [INTENDED USE].

2. USAGE LIMITATIONS
- API calls per month: [NUMBER]
- Rate limiting: [CALLS] per second
- Data retention: [PERIOD] maximum

3. INTEGRATION REQUIREMENTS
- Authentication via [METHOD]
- Compliance with API documentation
- Error handling and retry logic

4. FEES AND PAYMENT
- Setup Fee: $[AMOUNT]
- Monthly Usage Fee: $[AMOUNT] per [UNIT]
- Overage Charges: $[RATE] per additional [UNIT]

5. DATA SECURITY
- Encryption in transit and at rest
- Compliance with [SECURITY STANDARDS]
- Regular security assessments

6. SERVICE LEVELS
- API Availability: 99.9% uptime
- Response Time: [TIME] average
- Support Response: [TIME] for issues

IN WITNESS WHEREOF, the parties have executed this Agreement.

[API PROVIDER]                    [INTEGRATOR NAME]
_____________________            _____________________`,
    lastUpdated: '2024-01-09',
    tags: ['api', 'integration', 'usage-limits', 'security'],
    popularityScore: 86
  },
  {
    id: 'licensing-film-production',
    name: 'Film Production License Agreement',
    category: 'licensing',
    description: 'Comprehensive licensing agreement for film and media production rights.',
    content: `FILM PRODUCTION LICENSE AGREEMENT

This Film Production License Agreement ("Agreement") is between [RIGHTS HOLDER] ("Licensor") and [PRODUCTION COMPANY] ("Licensee").

1. GRANT OF RIGHTS
Licensor grants Licensee the exclusive right to produce, distribute, and exploit a film based on [SOURCE MATERIAL].

2. LICENSED RIGHTS
- Motion picture rights
- Television rights
- Streaming and digital distribution rights
- Merchandising rights (limited to [SCOPE])

3. TERRITORY AND TERM
- Territory: [GEOGRAPHIC SCOPE]
- Term: [YEARS] from first commercial release
- Option period: [MONTHS] to commence production

4. FINANCIAL TERMS
- Option payment: $[AMOUNT]
- Purchase price: $[AMOUNT]
- Producer's share: [%] of net profits
- Minimum guarantee: $[AMOUNT]

5. CREATIVE CONTROL
- Director approval required for major changes
- Licensor consultation rights on casting
- Final cut approval process

6. DELIVERY REQUIREMENTS
- Principal photography must commence by [DATE]
- First cut delivery within [MONTHS]
- Final delivery specifications as per Schedule A

IN WITNESS WHEREOF, the parties have executed this Agreement.

[LICENSOR NAME]                   [LICENSEE NAME]
_____________________            _____________________`,
    lastUpdated: '2024-01-25',
    tags: ['film', 'media', 'production', 'entertainment', 'exclusive'],
    popularityScore: 87
  },
  {
    id: 'partnership-research-development',
    name: 'Research & Development Partnership',
    category: 'partnership',
    description: 'Collaborative R&D agreement for joint research initiatives and IP development.',
    content: `RESEARCH & DEVELOPMENT PARTNERSHIP AGREEMENT

This R&D Partnership Agreement ("Agreement") is between [RESEARCH PARTNER A] and [RESEARCH PARTNER B].

1. RESEARCH OBJECTIVES
The parties agree to collaborate on research and development of [RESEARCH SCOPE].

2. RESOURCE CONTRIBUTIONS
Partner A Contributions:
- Funding: $[AMOUNT]
- Personnel: [NUMBER] researchers
- Equipment/Facilities: [LIST]

Partner B Contributions:
- Funding: $[AMOUNT]
- Personnel: [NUMBER] researchers
- Proprietary technology: [LIST]

3. GOVERNANCE STRUCTURE
- Joint Steering Committee
- Technical working groups
- Quarterly progress reviews
- Annual budget planning

4. INTELLECTUAL PROPERTY
- Joint ownership of developed IP
- Background IP remains with originating party
- Patent filing and maintenance cost sharing
- Licensing rights for commercialization

5. CONFIDENTIALITY
Strict confidentiality of all research data and findings for [PERIOD] years.

6. PUBLICATION RIGHTS
Joint approval required for academic publications and conference presentations.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[PARTNER A]                       [PARTNER B]
_____________________            _____________________`,
    lastUpdated: '2024-01-23',
    tags: ['research', 'development', 'collaboration', 'ip-sharing', 'innovation'],
    popularityScore: 84
  },
  {
    id: 'employment-non-disclosure',
    name: 'Employee Non-Disclosure Agreement',
    category: 'employment',
    description: 'Comprehensive NDA for employees with trade secrets and confidentiality provisions.',
    content: `EMPLOYEE NON-DISCLOSURE AGREEMENT

This Non-Disclosure Agreement ("Agreement") is between [COMPANY NAME] ("Company") and [EMPLOYEE NAME] ("Employee").

1. CONFIDENTIAL INFORMATION
Employee acknowledges access to confidential information including:
- Trade secrets and proprietary processes
- Customer lists and business relationships
- Financial information and pricing data
- Marketing strategies and business plans
- Technical specifications and designs

2. NON-DISCLOSURE OBLIGATIONS
Employee agrees to:
- Maintain strict confidentiality of all information
- Not disclose to third parties without written consent
- Use information solely for company business
- Return all materials upon termination

3. NON-COMPETE PROVISIONS
For [PERIOD] after termination, Employee agrees not to:
- Work for direct competitors in [TERRITORY]
- Solicit company customers or clients
- Recruit other employees

4. NON-SOLICITATION
Employee shall not solicit company customers for [PERIOD] after termination.

5. REMEDIES
Breach may result in injunctive relief and monetary damages.

6. SURVIVAL
These obligations survive termination of employment.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[COMPANY NAME]                    [EMPLOYEE NAME]
_____________________            _____________________`,
    lastUpdated: '2024-01-21',
    tags: ['nda', 'confidentiality', 'non-compete', 'trade-secrets', 'employment'],
    popularityScore: 92
  },
  {
    id: 'service-digital-marketing',
    name: 'Digital Marketing Services Agreement',
    category: 'service',
    description: 'Comprehensive digital marketing services agreement with performance metrics.',
    content: `DIGITAL MARKETING SERVICES AGREEMENT

This Digital Marketing Services Agreement ("Agreement") is between [MARKETING AGENCY] ("Agency") and [CLIENT NAME] ("Client").

1. SERVICES PROVIDED
Agency shall provide the following services:
- Search Engine Optimization (SEO)
- Pay-Per-Click (PPC) advertising management
- Social media marketing and management
- Content creation and strategy
- Analytics and reporting

2. PERFORMANCE METRICS
- Website traffic increase: [%] within [TIMEFRAME]
- Lead generation: [NUMBER] qualified leads monthly
- Social media engagement: [%] increase
- Return on ad spend (ROAS): minimum [RATIO]

3. COMPENSATION STRUCTURE
- Monthly retainer: $[AMOUNT]
- Performance bonuses based on KPI achievement
- Ad spend budget: $[AMOUNT] monthly
- Additional services: [RATE] per hour

4. CLIENT RESPONSIBILITIES
- Provide necessary access to platforms and accounts
- Approve marketing materials within [TIMEFRAME]
- Maintain brand guidelines compliance
- Provide product/service information

5. REPORTING AND ANALYTICS
Monthly reports including:
- Traffic and conversion metrics
- Campaign performance analysis
- Recommendations for optimization
- Budget utilization summary

6. TERM AND TERMINATION
Initial term of [MONTHS] with [NOTICE PERIOD] termination clause.

IN WITNESS WHEREOF, the parties have executed this Agreement.

[AGENCY NAME]                     [CLIENT NAME]
_____________________            _____________________`,
    lastUpdated: '2024-01-19',
    tags: ['digital-marketing', 'seo', 'ppc', 'social-media', 'performance'],
    popularityScore: 89
  },
  {
    id: 'distribution-retail-partnership',
    name: 'Retail Distribution Partnership',
    category: 'distribution',
    description: 'Partnership agreement for retail distribution with merchandising and support terms.',
    content: `RETAIL DISTRIBUTION PARTNERSHIP AGREEMENT

This Retail Distribution Agreement ("Agreement") is between [MANUFACTURER] ("Supplier") and [RETAIL CHAIN] ("Retailer").

1. PRODUCT DISTRIBUTION
Retailer agrees to carry and promote Supplier's products across [NUMBER] store locations.

2. PRODUCT CATEGORIES
- Primary product lines: [LIST]
- Seasonal products: [LIST]
- New product introduction process
- SKU management and optimization

3. PRICING AND MARGINS
- Wholesale pricing: [DISCOUNT %] off MSRP
- Volume incentives: [TIER STRUCTURE]
- Promotional pricing agreements
- Price protection policies

4. MERCHANDISING SUPPORT
Supplier shall provide:
- Point-of-sale materials
- Product training for staff
- In-store demonstrations
- Seasonal promotional campaigns

5. INVENTORY MANAGEMENT
- Minimum stock levels by location
- Automated replenishment system
- Return policy for unsold merchandise
- Damaged goods handling procedures

6. PERFORMANCE REQUIREMENTS
- Minimum annual purchase commitment: $[AMOUNT]
- Market share targets by category
- Customer satisfaction standards
- Promotional compliance requirements

IN WITNESS WHEREOF, the parties have executed this Agreement.

[SUPPLIER NAME]                   [RETAILER NAME]
_____________________            _____________________`,
    lastUpdated: '2024-01-17',
    tags: ['retail', 'distribution', 'merchandising', 'inventory', 'partnership'],
    popularityScore: 86
  },
  {
    id: 'technology-cloud-hosting',
    name: 'Cloud Hosting Service Agreement',
    category: 'technology',
    description: 'Comprehensive cloud hosting agreement with SLA and security provisions.',
    content: `CLOUD HOSTING SERVICE AGREEMENT

This Cloud Hosting Agreement ("Agreement") is between [HOSTING PROVIDER] ("Provider") and [CUSTOMER NAME] ("Customer").

1. HOSTING SERVICES
Provider shall provide cloud hosting services including:
- Virtual server instances
- Data storage and backup
- Network connectivity and bandwidth
- Security monitoring and protection
- Technical support and maintenance

2. SERVICE LEVEL AGREEMENT
- Uptime guarantee: 99.9% monthly
- Network availability: 99.95%
- Support response times:
  * Critical issues: [TIME]
  * Standard issues: [TIME]
- Data backup frequency: Daily

3. RESOURCE ALLOCATION
- CPU allocation: [CORES/VCPUS]
- RAM allocation: [AMOUNT] GB
- Storage space: [AMOUNT] GB
- Monthly bandwidth: [AMOUNT] GB
- Scaling options available

4. SECURITY MEASURES
- SSL certificate included
- DDoS protection and mitigation
- Regular security updates and patches
- Firewall configuration and management
- Compliance with [STANDARDS]

5. DATA PROTECTION
- Customer data remains customer property
- Regular automated backups
- Data portability upon termination
- GDPR/privacy law compliance

6. FEES AND BILLING
- Monthly hosting fee: $[AMOUNT]
- Overage charges for excess usage
- Setup and migration fees: $[AMOUNT]
- Payment terms: [NET TERMS]

IN WITNESS WHEREOF, the parties have executed this Agreement.

[PROVIDER NAME]                   [CUSTOMER NAME]
_____________________            _____________________`,
    lastUpdated: '2024-01-13',
    tags: ['cloud-hosting', 'sla', 'security', 'uptime', 'data-protection'],
    popularityScore: 88
  },
  {
    id: 'licensing-software-reseller',
    name: 'Software Reseller License Agreement',
    category: 'licensing',
    description: 'Agreement for authorized resellers of software products with support obligations.',
    content: `SOFTWARE RESELLER LICENSE AGREEMENT

This Software Reseller Agreement ("Agreement") is between [SOFTWARE COMPANY] ("Licensor") and [RESELLER NAME] ("Reseller").

1. APPOINTMENT
Licensor appoints Reseller as an authorized reseller of [SOFTWARE PRODUCTS] in [TERRITORY].

2. LICENSE GRANT
- Non-exclusive right to market and sell licensed software
- Right to use trademarks and marketing materials
- Access to reseller portal and resources
- Technical documentation and training materials

3. RESELLER OBLIGATIONS
- Maintain certified sales and technical staff
- Meet minimum annual sales targets: $[AMOUNT]
- Provide first-level customer support
- Comply with software licensing terms
- Maintain adequate insurance coverage

4. PRICING AND COMMISSIONS
- Reseller discount: [%] off list price
- Volume discounts available per tier structure
- Special promotional pricing programs
- Commission structure for referrals

5. MARKETING SUPPORT
Licensor shall provide:
- Marketing development funds: $[AMOUNT] annually
- Lead sharing and referral program
- Joint marketing campaign opportunities
- Trade show and event support

6. SUPPORT AND TRAINING
- Technical training programs
- Sales certification requirements
- Access to support resources
- Regular product update briefings

IN WITNESS WHEREOF, the parties have executed this Agreement.

[LICENSOR NAME]                   [RESELLER NAME]
_____________________            _____________________`,
    lastUpdated: '2024-01-07',
    tags: ['software', 'reseller', 'licensing', 'support', 'training'],
    popularityScore: 85
  },
  {
    id: 'partnership-co-marketing',
    name: 'Co-Marketing Partnership Agreement',
    category: 'partnership',
    description: 'Strategic co-marketing agreement for joint promotional activities and brand collaboration.',
    content: `CO-MARKETING PARTNERSHIP AGREEMENT

This Co-Marketing Partnership Agreement ("Agreement") is between [PARTNER COMPANY A] and [PARTNER COMPANY B].

1. PARTNERSHIP OBJECTIVES
The parties agree to collaborate on marketing initiatives to:
- Expand market reach and customer base
- Share marketing costs and resources
- Cross-promote complementary products/services
- Enhance brand visibility and recognition

2. MARKETING ACTIVITIES
Joint marketing efforts shall include:
- Co-branded advertising campaigns
- Joint trade show participation
- Shared content creation and distribution
- Cross-promotional email marketing
- Social media collaboration
- Webinar and event partnerships

3. FINANCIAL ARRANGEMENTS
- Marketing budget contribution: 50/50 split
- Lead sharing and attribution model
- Revenue sharing for joint sales: [%]/[%]
- Cost allocation for specific campaigns

4. BRAND GUIDELINES
- Approval process for co-branded materials
- Logo usage and placement requirements
- Message consistency and brand alignment
- Quality standards and approval workflows

5. PERFORMANCE METRICS
Success measured by:
- Lead generation and qualification
- Brand awareness metrics
- Website traffic and engagement
- Sales attribution and conversion rates
- Social media reach and engagement

6. INTELLECTUAL PROPERTY
- Joint ownership of co-created content
- License to use partner's brand elements
- Protection of confidential information
- Rights to marketing materials post-termination

IN WITNESS WHEREOF, the parties have executed this Agreement.

[PARTNER A]                       [PARTNER B]
_____________________            _____________________`,
    lastUpdated: '2024-01-01',
    tags: ['co-marketing', 'joint-promotion', 'brand-collaboration', 'lead-sharing'],
    popularityScore: 83
  }
];

const categories = [
  { id: 'licensing', name: 'Licensing Agreements', color: 'blue' },
  { id: 'partnership', name: 'Partnership Agreements', color: 'green' },
  { id: 'employment', name: 'Employment Contracts', color: 'purple' },
  { id: 'service', name: 'Service Agreements', color: 'amber' },
  { id: 'distribution', name: 'Distribution Agreements', color: 'red' },
  { id: 'technology', name: 'Technology Agreements', color: 'indigo' },
];

const getColorClass = (color: string) => {
  switch (color) {
    case 'blue': return 'bg-blue-100 text-blue-800';
    case 'green': return 'bg-green-100 text-green-800';
    case 'purple': return 'bg-purple-100 text-purple-800';
    case 'amber': return 'bg-amber-100 text-amber-800';
    case 'red': return 'bg-red-100 text-red-800';
    case 'indigo': return 'bg-indigo-100 text-indigo-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getCategoryColor = (categoryId: AgreementCategory) => {
  const category = categories.find(c => c.id === categoryId);
  return category ? category.color : 'gray';
};

const getCategoryName = (categoryId: AgreementCategory) => {
  const category = categories.find(c => c.id === categoryId);
  return category ? category.name : 'Uncategorized';
};

export const getTemplateById = (id: string): AgreementTemplate | undefined => {
  return agreementTemplates.find(template => template.id === id);
};

const AgreementTemplates: React.FC<AgreementTemplatesProps> = ({
  showUseButtons = true,
  showPreviewButtons = false,
  onSelectTemplate,
  searchQuery = '',
  filterCategory = 'all'
}) => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const filteredTemplates = agreementTemplates.filter(template => {
    if (filterCategory !== 'all' && template.category !== filterCategory) {
      return false;
    }
    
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

  const handleUseTemplate = (template: AgreementTemplate) => {
    navigate(`/agreements/editor?template=${template.id}`);
    toast({
      title: "Template Applied",
      description: `${template.name} has been loaded in the editor`,
    });
  };

  const handlePreviewTemplate = (template: AgreementTemplate) => {
    if (onSelectTemplate) {
      onSelectTemplate(template as Template);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredTemplates.length === 0 ? (
        <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-12">
          <p className="text-gray-500">No agreement templates found matching your criteria</p>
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
                  <Button size="sm" variant="outline" onClick={() => handlePreviewTemplate(template)}>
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

export default AgreementTemplates;
