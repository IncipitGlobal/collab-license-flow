import React, { useState } from 'react';
import MainLayout from '@/components/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Star, 
  Clock, 
  Users, 
  Search,
  Eye,
  Plus,
  TrendingUp,
  Building,
  UserCheck,
  Shield,
  Handshake,
  CreditCard,
  Briefcase
} from 'lucide-react';
import { ContractPreviewModal } from '@/components/contracts/ContractPreviewModal';

// Enhanced contract template data with comprehensive content
const contractTemplateData = [
  {
    id: 'CONT-001',
    name: 'Employment Contract',
    category: 'employment',
    description: 'Comprehensive employment agreement with terms, conditions, and benefits',
    lastUpdated: 'May 18, 2025',
    usageCount: 45,
    starred: true,
    tags: ['employment', 'HR', 'benefits'],
    content: `EMPLOYMENT AGREEMENT

This Employment Agreement ("Agreement") is entered into on [DATE] between [COMPANY NAME], a [STATE] corporation ("Company"), and [EMPLOYEE NAME] ("Employee").

ARTICLE 1. POSITION AND DUTIES
1.1 Position: Employee shall serve as [POSITION TITLE] and shall perform duties typically associated with such position.
1.2 Primary Responsibilities:
    • Strategic planning and implementation of departmental objectives
    • Management and supervision of direct reports
    • Collaboration with cross-functional teams to achieve company goals
    • Regular reporting to senior management on performance metrics
    • Compliance with all company policies and industry regulations

1.3 Full-Time Commitment: Employee agrees to devote their full business time, attention, and energies to the performance of their duties.

ARTICLE 2. COMPENSATION AND BENEFITS
2.1 Base Salary: $[AMOUNT] per year, payable bi-weekly in accordance with Company's standard payroll practices.
2.2 Performance Bonus: Employee may be eligible for an annual performance bonus based on achievement of mutually agreed objectives.
2.3 Benefits Package:
    • Health, dental, and vision insurance
    • 401(k) retirement plan with company matching
    • Paid time off: [NUMBER] days annually
    • Professional development allowance: $[AMOUNT] annually
    • Flexible work arrangements as approved by management

ARTICLE 3. EMPLOYMENT TERM
3.1 At-Will Employment: This Agreement creates an at-will employment relationship.
3.2 Probationary Period: The first [90/180] days shall constitute a probationary period.

ARTICLE 4. CONFIDENTIALITY AND NON-DISCLOSURE
Employee acknowledges access to confidential information including trade secrets, customer lists, business strategies, and proprietary information, and agrees to maintain strict confidentiality during and after employment.

ARTICLE 5. NON-COMPETE AND NON-SOLICITATION
5.1 Non-Compete: For [TIME PERIOD] following termination, Employee shall not engage in competing business within [GEOGRAPHIC AREA].
5.2 Non-Solicitation: Employee shall not solicit company employees or customers for [TIME PERIOD] following termination.

ARTICLE 6. TERMINATION
6.1 Termination by Company: With or without cause, with [NOTICE PERIOD] written notice.
6.2 Termination by Employee: With [NOTICE PERIOD] written notice.
6.3 Severance: [SEVERANCE TERMS IF APPLICABLE]

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.

Company: ___________________    Employee: ___________________
[SIGNATURE]                      [SIGNATURE]
[PRINT NAME]                     [PRINT NAME]
[TITLE]                          [DATE]
[DATE]`
  },
  {
    id: 'CONT-002',
    name: 'Non-Disclosure Agreement',
    category: 'confidentiality',
    description: 'Standard NDA for protecting confidential business information',
    lastUpdated: 'May 16, 2025',
    usageCount: 78,
    starred: true,
    tags: ['NDA', 'confidentiality', 'protection'],
    content: `MUTUAL NON-DISCLOSURE AGREEMENT

This Mutual Non-Disclosure Agreement ("Agreement") is entered into on [DATE] between [PARTY A] ("Disclosing Party A") and [PARTY B] ("Disclosing Party B").

ARTICLE 1. PURPOSE
The parties wish to explore potential business opportunities and may disclose confidential information to each other.

ARTICLE 2. DEFINITION OF CONFIDENTIAL INFORMATION
"Confidential Information" includes all written, oral, or visual information disclosed by either party, including but not limited to:
• Technical data, formulas, patterns, programs, devices, methods, techniques, processes
• Business plans, financial information, revenue, costs, profits, markets, customers
• Customer lists, supplier information, marketing strategies
• Personnel information, organizational charts, compensation structures
• Any information marked as "Confidential" or that would reasonably be considered confidential

ARTICLE 3. OBLIGATIONS OF RECEIVING PARTY
Each party agrees to:
3.1 Hold all Confidential Information in strict confidence
3.2 Not disclose Confidential Information to third parties without prior written consent
3.3 Use Confidential Information solely for evaluation of potential business relationship
3.4 Limit access to Confidential Information to employees with a legitimate need to know
3.5 Return or destroy all materials containing Confidential Information upon request

ARTICLE 4. EXCEPTIONS
Confidential Information does not include information that:
• Is publicly available through no breach of this Agreement
• Was known prior to disclosure
• Is independently developed without use of Confidential Information
• Is rightfully received from a third party

ARTICLE 5. TERM AND TERMINATION
This Agreement shall remain in effect for [3-5] years from execution or until terminated by mutual consent.

ARTICLE 6. REMEDIES
Any breach may cause irreparable harm, and the disclosing party shall be entitled to injunctive relief and monetary damages.

ARTICLE 7. GOVERNING LAW
This Agreement shall be governed by the laws of [STATE/JURISDICTION].

Party A: ___________________    Party B: ___________________
[SIGNATURE]                     [SIGNATURE]
[PRINT NAME]                    [PRINT NAME]
[TITLE]                         [TITLE]
[DATE]                          [DATE]`
  },
  {
    id: 'CONT-003',
    name: 'Consulting Service Agreement',
    category: 'service',
    description: 'Professional services contract template for consulting work',
    lastUpdated: 'May 14, 2025',
    usageCount: 32,
    starred: false,
    tags: ['services', 'consulting', 'professional'],
    content: `CONSULTING SERVICE AGREEMENT

This Service Agreement ("Agreement") is entered into on [DATE] between [CLIENT NAME] ("Client") and [CONSULTANT NAME] ("Consultant").

ARTICLE 1. SERVICES AND DELIVERABLES
1.1 Scope of Services:
    • Strategic consulting in [AREA OF EXPERTISE]
    • Analysis and recommendations for business improvement
    • Development of implementation roadmaps
    • Ongoing support and guidance throughout project lifecycle
    • Training and knowledge transfer to client personnel

1.2 Deliverables:
    • Initial assessment report within [TIMEFRAME]
    • Strategic recommendations document
    • Implementation plan with timelines and milestones
    • Monthly progress reports
    • Final project summary and lessons learned

ARTICLE 2. COMPENSATION AND PAYMENT TERMS
2.1 Fee Structure: $[HOURLY RATE] per hour or $[FIXED AMOUNT] for the complete project
2.2 Payment Schedule: [PAYMENT TERMS - e.g., 50% upfront, 50% upon completion]
2.3 Expenses: Client shall reimburse reasonable business expenses with prior approval
2.4 Late Payment: 1.5% monthly service charge on overdue amounts

ARTICLE 3. PROJECT TIMELINE
3.1 Commencement Date: [START DATE]
3.2 Expected Completion: [END DATE]
3.3 Milestones: As defined in attached Project Schedule (Exhibit A)

ARTICLE 4. INDEPENDENT CONTRACTOR RELATIONSHIP
Consultant is an independent contractor and not an employee, agent, or partner of Client. Consultant shall be responsible for own taxes, benefits, and business expenses.

ARTICLE 5. INTELLECTUAL PROPERTY
5.1 Pre-existing IP: Each party retains ownership of pre-existing intellectual property
5.2 Work Product: All work product created specifically for this project shall be owned by [CLIENT/CONSULTANT as specified]
5.3 License: Consultant grants Client perpetual license to use deliverables for business purposes

ARTICLE 6. CONFIDENTIALITY
Both parties agree to maintain confidentiality of proprietary information and trade secrets disclosed during the engagement.

ARTICLE 7. WARRANTIES AND LIMITATIONS
7.1 Professional Standards: Services performed in accordance with industry standards
7.2 Limitation of Liability: Total liability limited to fees paid under this Agreement
7.3 No Warranties: No guarantees regarding specific business outcomes

ARTICLE 8. TERMINATION
8.1 Either party may terminate with [NOTICE PERIOD] written notice
8.2 Client shall pay for services performed through termination date
8.3 Surviving Provisions: Confidentiality and IP provisions survive termination

Client: ___________________    Consultant: ___________________
[SIGNATURE]                    [SIGNATURE]
[PRINT NAME]                   [PRINT NAME]  
[TITLE]                        [DATE]
[DATE]`
  },
  {
    id: 'CONT-004',
    name: 'Supply Agreement',
    category: 'supply',
    description: 'Contract template for supplier relationships and procurement',
    lastUpdated: 'May 12, 2025',
    usageCount: 28,
    starred: false,
    tags: ['supply', 'procurement', 'vendor'],
    content: `SUPPLY AGREEMENT

This Supply Agreement ("Agreement") is entered into between [BUYER COMPANY] ("Buyer") and [SUPPLIER COMPANY] ("Supplier").

ARTICLE 1. PRODUCTS AND SPECIFICATIONS
1.1 Product Description: [DETAILED PRODUCT SPECIFICATIONS]
1.2 Quality Standards: Products must meet or exceed industry standards and specifications outlined in Exhibit A
1.3 Testing and Inspection: Buyer reserves right to inspect products before acceptance
1.4 Packaging Requirements: Products shall be packaged according to Buyer's specifications

ARTICLE 2. PRICING AND PAYMENT TERMS
2.1 Unit Prices: As specified in attached Price Schedule (Exhibit B)
2.2 Payment Terms: Net [30/60] days from invoice date
2.3 Price Adjustments: Annual price reviews based on market conditions and cost factors
2.4 Volume Discounts: Tiered pricing structure based on order quantities

ARTICLE 3. DELIVERY AND PERFORMANCE
3.1 Delivery Schedule: Products delivered according to agreed timeline
3.2 Delivery Location: [FOB/CIF/DDP] terms as specified
3.3 Force Majeure: Neither party liable for delays due to circumstances beyond reasonable control
3.4 Performance Metrics: On-time delivery rate of 95% or higher required

ARTICLE 4. QUALITY CONTROL AND WARRANTIES
4.1 Quality Assurance: Supplier maintains comprehensive quality control program
4.2 Warranty Period: [TIME PERIOD] warranty against defects in materials and workmanship
4.3 Non-Conforming Products: Supplier shall replace or refund non-conforming products at no cost
4.4 Recall Procedures: Supplier responsible for costs associated with product recalls due to defects

ARTICLE 5. INTELLECTUAL PROPERTY
5.1 Ownership: Buyer retains ownership of all product designs and specifications
5.2 Confidentiality: Supplier shall not disclose proprietary information to third parties
5.3 Patent Indemnification: Supplier indemnifies Buyer against patent infringement claims

ARTICLE 6. TERM AND TERMINATION
6.1 Initial Term: [TIME PERIOD] with automatic renewal for additional periods
6.2 Termination for Convenience: Either party may terminate with [NOTICE PERIOD] written notice
6.3 Termination for Cause: Immediate termination for material breach, bankruptcy, or quality failures

ARTICLE 7. RISK ALLOCATION
7.1 Insurance: Supplier maintains adequate commercial general liability insurance
7.2 Indemnification: Supplier indemnifies Buyer against claims arising from product defects
7.3 Limitation of Liability: Damages limited to replacement cost or purchase price

Buyer: ___________________    Supplier: ___________________
[SIGNATURE]                   [SIGNATURE]
[PRINT NAME]                  [PRINT NAME]
[TITLE]                       [TITLE]  
[DATE]                        [DATE]`
  },
  {
    id: 'CONT-005',
    name: 'Partnership Agreement',
    category: 'partnership',
    description: 'Business partnership contract with profit sharing and responsibilities',
    lastUpdated: 'May 10, 2025',
    usageCount: 19,
    starred: true,
    tags: ['partnership', 'business', 'profit-sharing'],
    content: `GENERAL PARTNERSHIP AGREEMENT

This Partnership Agreement is entered into between [PARTNER 1 NAME] and [PARTNER 2 NAME] to form [PARTNERSHIP NAME].

ARTICLE 1. FORMATION AND PURPOSE
1.1 Partnership Name: [PARTNERSHIP NAME]
1.2 Business Purpose: The partnership shall engage in [DETAILED BUSINESS DESCRIPTION]
1.3 Principal Place of Business: [ADDRESS]
1.4 Term: Partnership shall continue until dissolved by mutual agreement or as provided herein

ARTICLE 2. CAPITAL CONTRIBUTIONS
2.1 Initial Contributions:
    • Partner 1: $[AMOUNT] cash and [OTHER ASSETS] (valued at $[VALUE]) = [PERCENTAGE]%
    • Partner 2: $[AMOUNT] cash and [OTHER ASSETS] (valued at $[VALUE]) = [PERCENTAGE]%
2.2 Additional Capital: Future capital requirements determined by mutual agreement
2.3 Capital Accounts: Separate capital accounts maintained for each partner

ARTICLE 3. PROFIT AND LOSS DISTRIBUTION
3.1 Profit Sharing: Net profits distributed according to ownership percentages
3.2 Loss Allocation: Net losses allocated according to ownership percentages  
3.3 Distributions: Quarterly distributions unless retained for business operations
3.4 Tax Allocations: Items of income, loss, deduction allocated per ownership interests

ARTICLE 4. MANAGEMENT AND OPERATIONS
4.1 Management Authority: Partners have equal management rights unless otherwise specified
4.2 Decision Making: Major decisions require unanimous consent; day-to-day operations by majority
4.3 Time Commitment: Each partner shall devote [FULL-TIME/PART-TIME] efforts to partnership business
4.4 Compensation: Partners may receive reasonable compensation for services rendered

ARTICLE 5. BANKING AND RECORDS
5.1 Bank Accounts: All partnership funds deposited in accounts requiring signatures of [NUMBER] partners
5.2 Accounting Records: Partnership books maintained according to generally accepted accounting principles
5.3 Annual Reports: Annual financial statements prepared by qualified accountant

ARTICLE 6. RESTRICTIONS ON PARTNERS
6.1 Competing Business: Partners shall not engage in competing business without consent
6.2 Partnership Property: Partnership property used solely for partnership purposes
6.3 Borrowing Limits: Individual partners cannot borrow against partnership credit beyond $[AMOUNT]

ARTICLE 7. TRANSFER OF INTERESTS
7.1 Right of First Refusal: Partners have right of first refusal on transfer of interests
7.2 Valuation: Partnership interests valued by independent appraisal
7.3 Transfer Restrictions: No transfer without written consent of other partners

ARTICLE 8. DISSOLUTION AND WINDING UP
8.1 Dissolution Events: Death, withdrawal, bankruptcy, or mutual agreement
8.2 Winding Up: Partnership assets liquidated and proceeds distributed per capital accounts
8.3 Continuation: Surviving partners may continue business by purchasing departing partner's interest

Partner 1: ___________________    Partner 2: ___________________
[SIGNATURE]                      [SIGNATURE]
[PRINT NAME]                     [PRINT NAME]
[DATE]                           [DATE]`
  },
  {
    id: 'CONT-006',
    name: 'Software License Agreement',
    category: 'licensing',
    description: 'End-user license agreement for software products',
    lastUpdated: 'May 8, 2025',
    usageCount: 67,
    starred: false,
    tags: ['software', 'licensing', 'EULA'],
    content: `SOFTWARE LICENSE AGREEMENT

This Software License Agreement ("Agreement") governs the use of [SOFTWARE NAME] ("Software") between [LICENSOR COMPANY] ("Licensor") and [LICENSEE COMPANY] ("Licensee").

ARTICLE 1. GRANT OF LICENSE
1.1 License Grant: Licensor grants Licensee a [EXCLUSIVE/NON-EXCLUSIVE], non-transferable license to use the Software
1.2 Scope of Use: Software may be installed and used on [NUMBER] computers/servers
1.3 Users: License permits use by [NUMBER] concurrent users
1.4 Territory: License valid within [GEOGRAPHIC TERRITORY]

ARTICLE 2. RESTRICTIONS AND LIMITATIONS
2.1 Prohibited Actions: Licensee may not:
    • Copy, modify, or create derivative works of the Software
    • Reverse engineer, disassemble, or decompile the Software
    • Distribute, sublicense, rent, or lease the Software
    • Remove or alter proprietary notices or labels
2.2 Third Party Components: Software may contain third-party components subject to separate licenses
2.3 Open Source: Any open source components governed by their respective licenses

ARTICLE 3. SUPPORT AND MAINTENANCE
3.1 Support Services: Licensor shall provide technical support as specified in Support Schedule
3.2 Updates and Upgrades: Licensee entitled to minor updates; major upgrades may require additional fees
3.3 Response Times: Support requests responded to within [TIME PERIOD] during business hours
3.4 Support Limitations: Support limited to current version and standard configurations

ARTICLE 4. WARRANTIES AND DISCLAIMERS
4.1 Limited Warranty: Software will perform substantially in accordance with documentation for [WARRANTY PERIOD]
4.2 Warranty Remedies: Licensor's sole obligation is to repair or replace non-conforming Software
4.3 DISCLAIMER: EXCEPT AS EXPRESSLY PROVIDED, SOFTWARE PROVIDED "AS IS" WITHOUT WARRANTIES
4.4 Third Party Software: Licensor disclaims warranties for third-party components

ARTICLE 5. INTELLECTUAL PROPERTY
5.1 Ownership: Licensor retains all right, title, and interest in Software and documentation
5.2 Trademarks: No right to use Licensor's trademarks except as necessary for permitted use
5.3 Feedback: Licensee grants Licensor rights to use any feedback or suggestions provided

ARTICLE 6. FEES AND PAYMENT
6.1 License Fees: As specified in attached Fee Schedule
6.2 Payment Terms: Fees due [PAYMENT TERMS]
6.3 Late Payments: Interest charged on overdue amounts at rate of [PERCENTAGE]% per month
6.4 Taxes: Each party responsible for own taxes

ARTICLE 7. TERM AND TERMINATION
7.1 Term: Agreement effective until terminated
7.2 Termination for Breach: Either party may terminate for material uncured breach
7.3 Effect of Termination: License rights cease; Licensee must destroy all copies
7.4 Survival: Confidentiality, warranty disclaimers, and limitation of liability survive termination

ARTICLE 8. LIMITATION OF LIABILITY
LICENSOR'S LIABILITY LIMITED TO FEES PAID; NO LIABILITY FOR CONSEQUENTIAL DAMAGES.

Licensor: ___________________    Licensee: ___________________
[SIGNATURE]                     [SIGNATURE]
[PRINT NAME]                    [PRINT NAME]
[TITLE]                         [TITLE]
[DATE]                          [DATE]`
  },
  {
    id: 'CONT-007',
    name: 'Financial Services Agreement',
    category: 'finance',
    description: 'Comprehensive financial services contract with investment terms',
    lastUpdated: 'May 6, 2025',
    usageCount: 23,
    starred: false,
    tags: ['finance', 'investment', 'advisory'],
    content: `FINANCIAL SERVICES AGREEMENT

This Financial Services Agreement is entered into between [SERVICE PROVIDER] ("Advisor") and [CLIENT] ("Client") for the provision of comprehensive financial advisory services.

ARTICLE 1. SCOPE OF SERVICES
1.1 Investment Advisory Services:
    • Portfolio analysis and asset allocation recommendations
    • Investment research and due diligence
    • Risk assessment and management strategies
    • Performance monitoring and reporting
1.2 Financial Planning Services:
    • Retirement planning and analysis
    • Tax planning strategies
    • Estate planning coordination
    • Insurance needs analysis
1.3 Wealth Management:
    • Cash flow planning and budgeting
    • Debt management strategies
    • Education funding planning
    • Business succession planning

ARTICLE 2. FEES AND COMPENSATION STRUCTURE
2.1 Management Fee: [PERCENTAGE]% annually of assets under management, calculated quarterly
2.2 Performance Fee: [PERCENTAGE]% of returns exceeding agreed benchmark (high water mark applies)
2.3 Financial Planning Fee: $[AMOUNT] per comprehensive plan or $[HOURLY RATE] per hour
2.4 Transaction Fees: As disclosed in fee schedule for specific transactions

ARTICLE 3. INVESTMENT OBJECTIVES AND GUIDELINES
3.1 Investment Policy Statement: Client's investment objectives, risk tolerance, and constraints as specified in attached IPS
3.2 Asset Allocation: Target allocations across asset classes based on risk profile
3.3 Risk Management: Diversification requirements and concentration limits
3.4 Rebalancing: Portfolio rebalanced [FREQUENCY] or when allocations deviate by [PERCENTAGE]%

ARTICLE 4. FIDUCIARY RESPONSIBILITY
4.1 Fiduciary Standard: Advisor acknowledges fiduciary duty to act in Client's best interests at all times
4.2 Conflicts of Interest: Full disclosure of any conflicts or potential conflicts of interest
4.3 Best Execution: Advisor shall seek best execution for all client transactions
4.4 Custody: Client assets held by qualified independent custodian

ARTICLE 5. REPORTING AND COMMUNICATION
5.1 Performance Reports: Quarterly reports showing portfolio performance, holdings, and transactions
5.2 Meeting Schedule: [FREQUENCY] meetings to review portfolio and financial planning matters
5.3 Market Updates: Regular market commentary and economic outlook as appropriate
5.4 Access: Client portal providing 24/7 access to account information

ARTICLE 6. REGULATORY COMPLIANCE
6.1 Registration: Advisor registered with appropriate regulatory authorities
6.2 Compliance Program: Advisor maintains comprehensive compliance program
6.3 Privacy Policy: Client information protected according to privacy regulations
6.4 Anti-Money Laundering: Advisor complies with AML requirements and reporting

Service Provider: _____________    Client: _____________
[SIGNATURE]                       [SIGNATURE]
[PRINT NAME]                      [PRINT NAME]
[TITLE]                          [DATE]
[DATE]`
  },
  {
    id: 'CONT-008',
    name: 'Marketing Services Contract',
    category: 'service',
    description: 'Digital marketing and advertising services agreement',
    lastUpdated: 'May 4, 2025',
    usageCount: 41,
    starred: true,
    tags: ['marketing', 'digital', 'advertising'],
    content: `MARKETING SERVICES CONTRACT

This Marketing Services Contract is between [AGENCY NAME] ("Agency") and [CLIENT COMPANY] ("Client") for comprehensive marketing services.

ARTICLE 1. SCOPE OF MARKETING SERVICES
1.1 Digital Marketing Strategy:
    • Market research and competitive analysis
    • Target audience identification and persona development
    • Multi-channel marketing strategy development
    • Brand positioning and messaging framework
1.2 Content Creation and Management:
    • Website content development and optimization
    • Blog writing and content calendar management
    • Social media content creation and curation
    • Email marketing campaigns and newsletters
1.3 Advertising and Promotion:
    • Pay-per-click advertising (Google Ads, social media ads)
    • Search engine optimization (SEO) and local SEO
    • Social media advertising and influencer partnerships
    • Traditional advertising coordination as requested

ARTICLE 2. DELIVERABLES AND TIMELINE
2.1 Monthly Deliverables:
    • Comprehensive marketing performance report
    • [NUMBER] blog posts and social media content pieces
    • Campaign performance analysis and optimization recommendations
    • Competitive landscape updates and trend analysis
2.2 Quarterly Deliverables:
    • Strategic marketing plan updates
    • Website performance audit and recommendations
    • Lead generation and conversion analysis
    • Brand awareness measurement and reporting

ARTICLE 3. PAYMENT TERMS AND BUDGET
3.1 Monthly Retainer: $[AMOUNT] payable in advance on the first of each month
3.2 Project-Based Work: Additional services billed at $[HOURLY RATE] per hour with prior approval
3.3 Advertising Budget: Client provides separate budget of $[AMOUNT] monthly for paid advertising
3.4 Expense Reimbursement: Pre-approved expenses for tools, software, and third-party services

ARTICLE 4. PERFORMANCE METRICS AND KPIs
4.1 Traffic Metrics: Website traffic growth, organic search visibility, and referral traffic
4.2 Engagement Metrics: Social media engagement, email open rates, and click-through rates
4.3 Conversion Metrics: Lead generation, conversion rates, and cost per acquisition
4.4 Brand Metrics: Brand awareness, sentiment analysis, and share of voice measurements

ARTICLE 5. INTELLECTUAL PROPERTY AND OWNERSHIP
5.1 Creative Assets: Client owns all creative assets developed specifically for their campaigns
5.2 Agency IP: Agency retains ownership of proprietary methodologies, tools, and frameworks
5.3 Third-Party Content: Both parties respect third-party intellectual property rights
5.4 Usage Rights: Client grants Agency right to use work samples for portfolio and marketing purposes

ARTICLE 6. CONFIDENTIALITY AND NON-DISCLOSURE
Both parties agree to maintain confidentiality of proprietary business information, customer data, marketing strategies, and competitive intelligence shared during the engagement.

ARTICLE 7. TERM AND TERMINATION
7.1 Initial Term: [TIME PERIOD] with automatic renewal for successive periods
7.2 Termination Notice: Either party may terminate with [NOTICE PERIOD] written notice
7.3 Final Deliverables: Agency provides final reports and transfers assets upon termination
7.4 Post-Termination: Non-solicitation period of [TIME PERIOD] for client employees/customers

Agency: ___________________    Client: ___________________
[SIGNATURE]                    [SIGNATURE]
[PRINT NAME]                   [PRINT NAME]
[TITLE]                        [TITLE]
[DATE]                         [DATE]`
  },
  {
    id: 'CONT-009',
    name: 'Technology Licensing Agreement',
    category: 'licensing',
    description: 'Patent and technology licensing contract with royalty terms',
    lastUpdated: 'May 2, 2025',
    usageCount: 35,
    starred: false,
    tags: ['technology', 'patent', 'royalty'],
    content: `TECHNOLOGY LICENSING AGREEMENT

This Technology Licensing Agreement is between [LICENSOR COMPANY] ("Licensor") and [LICENSEE COMPANY] ("Licensee") for the licensing of patented technology and know-how.

ARTICLE 1. LICENSED TECHNOLOGY AND INTELLECTUAL PROPERTY
1.1 Licensed Patents:
    • Patent Numbers: [LIST OF PATENT NUMBERS]
    • Patent Applications: [LIST OF PENDING APPLICATIONS]
    • Countries/Territories: [GEOGRAPHIC SCOPE]
1.2 Know-How and Trade Secrets:
    • Technical documentation and specifications
    • Manufacturing processes and procedures
    • Quality control methods and testing protocols
    • Research data and experimental results
1.3 Improvements: Future improvements and modifications included with appropriate compensation

ARTICLE 2. SCOPE AND FIELD OF USE
2.1 Field of Use: License limited to [SPECIFIC FIELD/INDUSTRY/APPLICATION]
2.2 Territory: [GEOGRAPHIC TERRITORY - worldwide, specific countries, or regions]
2.3 Exclusivity: [EXCLUSIVE/NON-EXCLUSIVE/SOLE LICENSE] within the specified field and territory
2.4 Sublicensing Rights: [PERMITTED/NOT PERMITTED] with prior written consent

ARTICLE 3. ROYALTY TERMS AND PAYMENT STRUCTURE
3.1 Running Royalty: [PERCENTAGE]% of Net Sales of Licensed Products
3.2 Minimum Annual Royalty: $[AMOUNT] beginning in year [NUMBER]
3.3 Upfront License Fee: $[AMOUNT] payable upon execution
3.4 Milestone Payments: Additional payments upon achievement of development/sales milestones
3.5 Net Sales Definition: Gross sales less returns, allowances, taxes, and shipping costs

ARTICLE 4. MANUFACTURING AND QUALITY STANDARDS
4.1 Manufacturing Requirements:
    • Products manufactured according to Licensor's specifications
    • Quality control procedures implemented and maintained
    • Regular quality audits and inspections permitted
4.2 Product Standards: All Licensed Products meet industry standards and regulatory requirements
4.3 Samples and Testing: Licensee provides samples for quality verification
4.4 Recalls: Licensee responsible for product recalls due to manufacturing defects

ARTICLE 5. REPORTING AND RECORD KEEPING
5.1 Quarterly Reports: Sales reports due within 30 days of quarter end including:
    • Unit sales and gross revenues
    • Calculation of royalties due
    • Inventory levels and production forecasts
5.2 Annual Reports: Comprehensive business review including market analysis and future plans
5.3 Record Keeping: Detailed records maintained for [TIME PERIOD] years
5.4 Audit Rights: Licensor may audit records with reasonable notice

ARTICLE 6. TECHNICAL SUPPORT AND TRAINING
6.1 Technology Transfer: Licensor provides complete technical documentation and know-how
6.2 Training Program: Initial training for Licensee's technical personnel
6.3 Ongoing Support: Reasonable technical support during license term
6.4 Updates: Access to improvements and modifications developed by Licensor

ARTICLE 7. REPRESENTATIONS AND WARRANTIES
7.1 Licensor Warranties:
    • Ownership of licensed technology
    • Authority to grant license
    • No known infringement of third-party rights
7.2 Licensee Warranties:
    • Authority to enter agreement
    • Compliance with laws and regulations
    • Proper use of licensed technology

ARTICLE 8. PATENT ENFORCEMENT AND INFRINGEMENT
8.1 Enforcement: Licensor controls patent enforcement; Licensee may participate
8.2 Infringement Notice: Parties notify each other of suspected infringement
8.3 Defense: Licensor defends against invalidity challenges
8.4 Recovery: Litigation proceeds shared according to contribution and involvement

Licensor: _________________    Licensee: _________________
[SIGNATURE]                    [SIGNATURE]
[PRINT NAME]                   [PRINT NAME]
[TITLE]                        [TITLE]
[DATE]                         [DATE]`
  },
  {
    id: 'CONT-010',
    name: 'Joint Venture Agreement',
    category: 'partnership',
    description: 'Strategic partnership agreement for joint business ventures',
    lastUpdated: 'April 30, 2025',
    usageCount: 18,
    starred: true,
    tags: ['joint-venture', 'partnership', 'collaboration'],
    content: `JOINT VENTURE AGREEMENT

This Joint Venture Agreement establishes a strategic partnership between [COMPANY A] ("Party A") and [COMPANY B] ("Party B") for [PROJECT/VENTURE DESCRIPTION].

ARTICLE 1. PURPOSE AND BUSINESS OBJECTIVES
1.1 Venture Purpose: Joint development and commercialization of [PRODUCT/SERVICE/TECHNOLOGY]
1.2 Business Objectives:
    • Market entry and expansion in [TARGET MARKETS]
    • Technology development and innovation
    • Cost sharing and risk mitigation
    • Leveraging complementary strengths and capabilities
1.3 Success Metrics: [SPECIFIC MEASURABLE OBJECTIVES AND MILESTONES]

ARTICLE 2. STRUCTURE AND ORGANIZATION
2.1 Legal Structure: [PARTNERSHIP/SEPARATE ENTITY/CONTRACTUAL JV]
2.2 Governance Structure:
    • Joint Management Committee with equal representation
    • Steering Committee for strategic decisions
    • Working groups for operational matters
2.3 Decision Making: Unanimous consent required for major decisions; majority vote for operational matters

ARTICLE 3. CONTRIBUTIONS AND RESPONSIBILITIES
3.1 Party A Contributions:
    • Financial: $[AMOUNT] or [PERCENTAGE]% of total investment
    • Resources: [FACILITIES, EQUIPMENT, TECHNOLOGY, PERSONNEL]
    • Expertise: [SPECIFIC SKILLS, KNOWLEDGE, MARKET ACCESS]
3.2 Party B Contributions:
    • Financial: $[AMOUNT] or [PERCENTAGE]% of total investment  
    • Resources: [FACILITIES, EQUIPMENT, TECHNOLOGY, PERSONNEL]
    • Expertise: [SPECIFIC SKILLS, KNOWLEDGE, MARKET ACCESS]
3.3 Ongoing Responsibilities: Each party's role in operations, marketing, and support

ARTICLE 4. FINANCIAL ARRANGEMENTS
4.1 Initial Investment: Total venture capital requirement of $[AMOUNT]
4.2 Cost Sharing: Operating expenses shared according to ownership percentages
4.3 Additional Funding: Future capital needs addressed through mutual agreement
4.4 Financial Management: Joint oversight of budgets and financial controls

ARTICLE 5. REVENUE SHARING AND PROFIT DISTRIBUTION
5.1 Revenue Allocation: Net revenues distributed according to agreed formula
5.2 Profit Sharing: After covering costs and reserves, profits shared [PERCENTAGE/FORMULA]
5.3 Loss Sharing: Losses allocated according to contribution percentages
5.4 Distribution Schedule: [QUARTERLY/ANNUAL] distributions unless retained for operations

ARTICLE 6. INTELLECTUAL PROPERTY MANAGEMENT
6.1 Background IP: Each party retains ownership of pre-existing intellectual property
6.2 Joint IP: Jointly developed IP owned according to contribution and usage rights
6.3 Licensing: Cross-licensing arrangements for venture-related IP use
6.4 Patent Strategy: Joint patent prosecution and enforcement strategy

ARTICLE 7. CONFIDENTIALITY AND NON-COMPETE
7.1 Confidentiality: Protection of venture information and trade secrets
7.2 Non-Compete: Limited restrictions on competing activities during venture term
7.3 Non-Solicitation: Restrictions on soliciting each other's employees and customers
7.4 Information Sharing: Protocols for sharing sensitive business information

ARTICLE 8. TERM AND EXIT PROVISIONS
8.1 Initial Term: [TIME PERIOD] with extension options
8.2 Termination Events: Mutual consent, material breach, or achievement of objectives
8.3 Exit Procedures: Asset valuation, distribution, and ongoing obligations
8.4 Non-Compete Period: [TIME PERIOD] restrictions following termination

Party A: __________________    Party B: __________________
[SIGNATURE]                    [SIGNATURE]
[PRINT NAME]                   [PRINT NAME]
[TITLE]                        [TITLE]
[DATE]                         [DATE]`
  },
  {
    id: 'CONT-011',
    name: 'Loan Agreement',
    category: 'finance',
    description: 'Personal or business loan contract with repayment terms',
    lastUpdated: 'April 28, 2025',
    usageCount: 52,
    starred: false,
    tags: ['loan', 'finance', 'credit'],
    content: `LOAN AGREEMENT

This Loan Agreement is between [LENDER NAME] ("Lender") and [BORROWER NAME] ("Borrower") for a loan of $[PRINCIPAL AMOUNT].

ARTICLE 1. LOAN TERMS AND CONDITIONS
1.1 Principal Amount: $[AMOUNT] 
1.2 Interest Rate: [FIXED/VARIABLE] rate of [PERCENTAGE]% per annum
1.3 Term: [NUMBER] months/years from the date of first disbursement
1.4 Payment Schedule: [MONTHLY/QUARTERLY] payments of $[AMOUNT] beginning on [DATE]
1.5 Prepayment: Borrower may prepay without penalty [WITH/WITHOUT RESTRICTIONS]

ARTICLE 2. DISBURSEMENT AND USE OF FUNDS
2.1 Disbursement: Loan proceeds disbursed upon satisfaction of conditions precedent
2.2 Use of Funds: Loan proceeds used solely for [SPECIFIED PURPOSES]
2.3 Documentation: Borrower provides evidence of proper use of funds as requested
2.4 Unused Funds: Any unused portion may be canceled by Lender

ARTICLE 3. INTEREST AND FEES
3.1 Interest Calculation: Interest calculated on outstanding principal balance
3.2 Default Rate: Upon default, interest rate increases to [PERCENTAGE]% per annum
3.3 Late Fees: $[AMOUNT] late fee for payments more than [NUMBER] days overdue
3.4 Other Fees: Origination fee of [AMOUNT/PERCENTAGE], processing fees as applicable

ARTICLE 4. SECURITY AND COLLATERAL
4.1 Collateral: Loan secured by [DESCRIPTION OF COLLATERAL]
4.2 Security Interest: Lender holds first priority security interest in collateral
4.3 Insurance: Borrower maintains adequate insurance on collateral
4.4 Additional Security: Lender may require additional collateral if loan-to-value ratios deteriorate

ARTICLE 5. REPRESENTATIONS AND WARRANTIES
5.1 Borrower Representations:
    • Financial statements are accurate and complete
    • No material adverse changes since application
    • Authorization to enter into agreement
    • Compliance with applicable laws
5.2 Continuing Representations: Representations deemed repeated throughout loan term

ARTICLE 6. COVENANTS AND RESTRICTIONS
6.1 Affirmative Covenants:
    • Maintain books and records
    • Provide financial statements [FREQUENCY]
    • Maintain insurance coverage
    • Comply with laws and regulations
6.2 Negative Covenants:
    • No additional debt without consent
    • No major changes to business without approval
    • Maintain minimum financial ratios

ARTICLE 7. EVENTS OF DEFAULT
7.1 Payment Default: Failure to make payment when due after [GRACE PERIOD]
7.2 Covenant Default: Breach of any covenant or representation
7.3 Cross-Default: Default under other material agreements
7.4 Insolvency: Bankruptcy, insolvency, or inability to pay debts

ARTICLE 8. REMEDIES AND ENFORCEMENT
8.1 Acceleration: Upon default, entire balance becomes immediately due
8.2 Collection Rights: Lender may pursue all available legal remedies
8.3 Foreclosure: Right to foreclose on and sell collateral
8.4 Costs and Fees: Borrower pays collection costs and attorney fees

Lender: ___________________    Borrower: ___________________
[SIGNATURE]                    [SIGNATURE]
[PRINT NAME]                   [PRINT NAME]
[TITLE]                        [DATE]
[DATE]`
  },
  {
    id: 'CONT-012',
    name: 'Franchise Agreement',
    category: 'licensing',
    description: 'Franchise licensing contract with operational requirements',
    lastUpdated: 'April 26, 2025',
    usageCount: 29,
    starred: false,
    tags: ['franchise', 'licensing', 'business'],
    content: `FRANCHISE AGREEMENT

This Franchise Agreement grants [FRANCHISEE NAME] ("Franchisee") the right to operate a [FRANCHISE BRAND] franchise location.

ARTICLE 1. FRANCHISE GRANT AND TERRITORY
1.1 Franchise Rights: Franchisor grants [EXCLUSIVE/NON-EXCLUSIVE] rights to operate franchise
1.2 Territory: Protected territory of [DESCRIPTION/RADIUS] around franchise location
1.3 Location: Franchisee operates at approved location: [ADDRESS]
1.4 Additional Locations: Rights and procedures for opening additional units

ARTICLE 2. FEES AND FINANCIAL OBLIGATIONS
2.1 Initial Franchise Fee: $[AMOUNT] due upon signing
2.2 Ongoing Royalty: [PERCENTAGE]% of gross sales payable [FREQUENCY]
2.3 Marketing/Advertising Fee: [PERCENTAGE]% of gross sales for national/regional advertising
2.4 Technology Fee: $[AMOUNT] monthly for POS systems and software

ARTICLE 3. OPERATIONAL REQUIREMENTS
3.1 Operating Manual: Franchisee operates according to current Operating Manual
3.2 Quality Standards: Maintain franchisor's quality and service standards
3.3 Approved Products: Use only approved products, suppliers, and vendors
3.4 Hours of Operation: Minimum operating hours as specified by franchisor
3.5 Staffing: Adequate staffing levels to maintain service standards

ARTICLE 4. TRAINING AND SUPPORT
4.1 Initial Training: Mandatory training program for franchisee and key personnel
4.2 Ongoing Training: Continued education and training requirements
4.3 Operations Support: Field support, consultation, and guidance
4.4 Marketing Support: National advertising, promotional materials, and campaigns

ARTICLE 5. INTELLECTUAL PROPERTY USAGE
5.1 Trademark License: Limited license to use franchisor's trademarks and trade names
5.2 Usage Guidelines: Strict compliance with trademark usage standards
5.3 Quality Control: Franchisor maintains control over trademark usage
5.4 Enforcement: Franchisor's responsibility for trademark protection and enforcement

ARTICLE 6. REPORTING AND RECORD KEEPING
6.1 Sales Reporting: Daily/weekly sales reports through approved POS system
6.2 Financial Statements: Annual financial statements and tax returns
6.3 Record Keeping: Maintain books and records for [NUMBER] years
6.4 Inspection Rights: Franchisor may inspect records and operations

ARTICLE 7. INSURANCE AND LIABILITY
7.1 Required Insurance: General liability, property, workers compensation
7.2 Coverage Limits: Minimum insurance coverage amounts specified
7.3 Additional Insured: Franchisor named as additional insured
7.4 Indemnification: Franchisee indemnifies franchisor against claims

ARTICLE 8. TERM AND RENEWAL
8.1 Initial Term: [NUMBER] years from commencement date
8.2 Renewal Options: [NUMBER] renewal terms of [LENGTH] each
8.3 Renewal Conditions: Good standing, updated agreements, renewal fee
8.4 Non-Renewal: Notice requirements and procedures

ARTICLE 9. TERMINATION AND POST-TERMINATION
9.1 Termination for Cause: Material breach, bankruptcy, criminal activity
9.2 Termination Notice: [NOTICE PERIOD] for curable breaches
9.3 Post-Termination: Non-compete period of [TIME PERIOD]
9.4 Asset Purchase: Franchisor option to purchase franchisee assets

Franchisor: _______________    Franchisee: _______________
[SIGNATURE]                    [SIGNATURE]
[PRINT NAME]                   [PRINT NAME]
[TITLE]                        [TITLE]
[DATE]                         [DATE]`
  },
  {
    id: 'CONT-013',
    name: 'Investment Agreement',
    category: 'finance',
    description: 'Equity investment contract with investor rights and protections',
    lastUpdated: 'April 24, 2025',
    usageCount: 33,
    starred: true,
    tags: ['investment', 'equity', 'venture'],
    content: `INVESTMENT AGREEMENT

This Investment Agreement is between [COMPANY NAME] ("Company") and [INVESTOR NAME] ("Investor") for an equity investment in the Company.

ARTICLE 1. INVESTMENT DETAILS
1.1 Investment Amount: $[AMOUNT] for [NUMBER] shares of [PREFERRED/COMMON] stock
1.2 Ownership Percentage: [PERCENTAGE]% of the Company on a fully diluted basis  
1.3 Valuation: Pre-money valuation of $[AMOUNT], post-money valuation of $[AMOUNT]
1.4 Closing Date: Investment closing on [DATE] or upon satisfaction of conditions

ARTICLE 2. USE OF INVESTMENT PROCEEDS
2.1 Authorized Uses:
    • Product development and R&D: [PERCENTAGE/AMOUNT]
    • Sales and marketing expansion: [PERCENTAGE/AMOUNT]  
    • Working capital and operations: [PERCENTAGE/AMOUNT]
    • General corporate purposes: [PERCENTAGE/AMOUNT]
2.2 Prohibited Uses: Investment funds not used for executive compensation increases or distributions
2.3 Reporting: Company provides quarterly reports on use of proceeds

ARTICLE 3. INVESTOR RIGHTS AND PROTECTIONS
3.1 Board Representation: Investor entitled to appoint [NUMBER] director(s) to Board
3.2 Information Rights:
    • Monthly financial statements and metrics
    • Annual audited financial statements
    • Annual budget and strategic plans
    • Material agreement copies and legal matters
3.3 Consent Rights: Investor approval required for:
    • Major strategic decisions and business changes
    • Additional debt or equity financing
    • Executive compensation above specified thresholds
    • Sale of major assets or acquisition transactions

ARTICLE 4. LIQUIDATION PREFERENCES
4.1 Liquidation Preference: [1X/MULTIPLE] non-participating/participating preference
4.2 Participation Rights: [FULL/CAPPED] participation in proceeds after preference
4.3 Deemed Liquidation: Asset sale, merger, or control change treated as liquidation
4.4 Distribution Waterfall: Order of distributions upon liquidation event

ARTICLE 5. ANTI-DILUTION PROVISIONS
5.1 Anti-Dilution Protection: [WEIGHTED AVERAGE/RATCHET] anti-dilution adjustment
5.2 Price Protection: Adjustment for future down rounds or stock sales
5.3 Exceptions: Exempt transactions including employee option pools and strategic partnerships
5.4 Conversion Rights: Voluntary conversion to common stock at any time

ARTICLE 6. DRAG-ALONG AND TAG-ALONG RIGHTS
6.1 Drag-Along: Majority shareholders may require minority to participate in sale
6.2 Tag-Along: Minority shareholders may participate in founder share sales
6.3 Notice Requirements: Advance notice and terms disclosure
6.4 Exceptions: Certain transfers excluded from tag-along rights

ARTICLE 7. REPRESENTATIONS AND WARRANTIES
7.1 Company Representations:
    • Corporate authorization and valid issuance
    • No material adverse changes
    • Compliance with laws and regulations
    • Accuracy of financial statements and projections
7.2 Investor Representations:
    • Investment authority and accreditation
    • Understanding of risks and restrictions
    • Investment for own account

ARTICLE 8. CONDITIONS PRECEDENT
8.1 Corporate Actions: Board and shareholder approvals obtained
8.2 Legal Documentation: All transaction documents executed
8.3 Due Diligence: Satisfactory completion of legal and financial due diligence
8.4 Regulatory Approvals: All required regulatory consents and approvals

Company: _________________    Investor: _________________
[SIGNATURE]                    [SIGNATURE]
[PRINT NAME]                   [PRINT NAME]
[TITLE]                        [TITLE]
[DATE]                         [DATE]`
  },
  {
    id: 'CONT-014',
    name: 'Professional Services Agreement',
    category: 'service',
    description: 'Legal, accounting, or professional service provider contract',
    lastUpdated: 'April 22, 2025',
    usageCount: 44,
    starred: false,
    tags: ['professional', 'services', 'legal'],
    content: `PROFESSIONAL SERVICES AGREEMENT

This Agreement is between [SERVICE PROVIDER] ("Professional") and [CLIENT COMPANY] ("Client") for the provision of professional [LEGAL/ACCOUNTING/CONSULTING] services.

ARTICLE 1. SCOPE OF PROFESSIONAL SERVICES
1.1 Service Categories:
    • [PRIMARY SERVICE TYPE] - ongoing advisory and support
    • [SECONDARY SERVICES] - project-based engagements
    • Compliance and regulatory matters
    • Strategic planning and risk management
1.2 Specific Services:
    • [DETAILED LIST OF SPECIFIC SERVICES]
    • Emergency and urgent matters as needed
    • Training and education for client personnel
    • Third-party coordination and management

ARTICLE 2. PROFESSIONAL STANDARDS AND QUALITY
2.1 Professional Standards: Services performed in accordance with applicable professional standards
2.2 Competence: Professional maintains necessary qualifications, licenses, and certifications
2.3 Continuing Education: Professional stays current with industry developments and regulations
2.4 Quality Assurance: Internal quality control procedures and peer review processes

ARTICLE 3. FEES AND BILLING ARRANGEMENTS
3.1 Hourly Rates: 
    • Senior Professional: $[RATE] per hour
    • Associate Professional: $[RATE] per hour
    • Paralegal/Support: $[RATE] per hour
3.2 Retainer Agreement: $[AMOUNT] monthly retainer covering [SCOPE OF INCLUDED SERVICES]
3.3 Project-Based Fees: Fixed fees for specific projects as mutually agreed
3.4 Expense Reimbursement: Reasonable expenses reimbursed at cost with documentation

ARTICLE 4. BILLING AND PAYMENT TERMS
4.1 Billing Schedule: Monthly statements detailing time, services, and expenses
4.2 Payment Terms: Net [30/60] days from invoice date
4.3 Late Payment: [PERCENTAGE]% monthly service charge on overdue amounts
4.4 Disputed Charges: Good faith resolution of billing disputes

ARTICLE 5. CLIENT RESPONSIBILITIES
5.1 Information Provision: Timely provision of accurate and complete information
5.2 Access and Cooperation: Reasonable access to personnel, records, and facilities
5.3 Decision Making: Timely decisions and approvals when required
5.4 Communication: Designated client contact person and communication protocols

ARTICLE 6. CONFIDENTIALITY AND PRIVILEGE
6.1 Professional Confidentiality: Strict confidentiality maintained per professional ethics rules
6.2 Attorney-Client Privilege: [IF APPLICABLE] Communications protected by privilege
6.3 Work Product: Professional work product protected from disclosure
6.4 Conflicts of Interest: Professional screens for and avoids conflicts of interest

ARTICLE 7. LIMITATION OF LIABILITY AND INSURANCE
7.1 Limitation of Liability: Professional liability limited to [AMOUNT/FEE MULTIPLE]
7.2 Professional Insurance: Professional maintains errors and omissions insurance
7.3 Indemnification: Client indemnifies Professional against claims arising from client's actions
7.4 Excluded Damages: No liability for consequential or punitive damages

ARTICLE 8. ENGAGEMENT MANAGEMENT
8.1 Engagement Letters: Specific projects documented in separate engagement letters
8.2 Scope Changes: Written approval required for material scope changes
8.3 Team Assignments: Professional assigns appropriate personnel to matters
8.4 Communication: Regular status updates and progress reports

ARTICLE 9. TERMINATION AND TRANSITION
9.1 Termination Rights: Either party may terminate with [NOTICE PERIOD] written notice
9.2 Outstanding Matters: Professional completes urgent matters and provides orderly transition
9.3 File Transfer: Client files and materials returned upon payment of outstanding fees
9.4 Post-Termination: Professional available for reasonable consultation during transition

Service Provider: ___________    Client: ___________
[SIGNATURE]                     [SIGNATURE]
[PRINT NAME]                    [PRINT NAME]
[TITLE]                         [TITLE]
[DATE]                          [DATE]`
  },
  {
    id: 'CONT-015',
    name: 'Strategic Partnership Agreement',
    category: 'partnership',
    description: 'Long-term strategic business partnership with shared objectives',
    lastUpdated: 'April 20, 2025',
    usageCount: 21,
    starred: false,
    tags: ['strategic', 'partnership', 'collaboration'],
    content: `STRATEGIC PARTNERSHIP AGREEMENT

This Strategic Partnership Agreement establishes a long-term strategic partnership between [PARTNER COMPANY A] ("Partner A") and [PARTNER COMPANY B] ("Partner B").

ARTICLE 1. PARTNERSHIP VISION AND OBJECTIVES
1.1 Partnership Vision: Create synergistic relationship to achieve mutual business growth and market leadership
1.2 Strategic Objectives:
    • Market expansion into new geographic regions and customer segments
    • Technology sharing and joint innovation initiatives
    • Resource optimization and cost synergies
    • Enhanced competitive positioning and market differentiation
1.3 Success Metrics: Quantifiable goals including revenue targets, market share, and customer satisfaction

ARTICLE 2. AREAS OF COLLABORATION
2.1 Business Development:
    • Joint marketing initiatives and co-branded campaigns
    • Cross-selling and referral programs
    • Shared trade show participation and industry events
    • Joint proposal development for large opportunities
2.2 Technology and Innovation:
    • Shared research and development projects
    • Technology licensing and knowledge transfer
    • Joint patent applications and IP development
    • Integration of complementary technologies and platforms
2.3 Operations and Supply Chain:
    • Preferred vendor relationships and volume discounts
    • Shared logistics and distribution networks
    • Joint procurement initiatives and cost savings
    • Quality assurance and process improvement collaboration

ARTICLE 3. GOVERNANCE AND MANAGEMENT STRUCTURE
3.1 Partnership Steering Committee:
    • Senior executives from both companies
    • Quarterly meetings to review progress and strategy
    • Authority to approve major initiatives and resolve disputes
3.2 Working Groups: Functional teams for specific collaboration areas
3.3 Program Management: Dedicated project managers to coordinate activities
3.4 Communication Protocols: Regular reporting and information sharing procedures

ARTICLE 4. FINANCIAL ARRANGEMENTS
4.1 Cost Sharing: Joint project costs shared according to agreed formulas
4.2 Revenue Sharing: Shared revenue from joint initiatives allocated per contribution
4.3 Investment Requirements: Capital investments for joint projects funded proportionally
4.4 Financial Reporting: Regular financial reporting on partnership activities and results

ARTICLE 5. INTELLECTUAL PROPERTY MANAGEMENT
5.1 Background IP: Each party retains ownership of pre-existing intellectual property
5.2 Joint IP: Jointly developed IP owned according to contribution and usage agreements
5.3 License Grants: Cross-licensing of relevant IP for partnership purposes
5.4 Patent Strategy: Coordinated patent prosecution and enforcement where appropriate

ARTICLE 6. EXCLUSIVITY AND COMPETITIVE RESTRICTIONS
6.1 Exclusivity: [EXCLUSIVE/NON-EXCLUSIVE] partnership in specified market segments
6.2 Competitive Activities: Limited restrictions on competing partnerships during term
6.3 Customer Conflicts: Procedures for handling overlapping customer relationships
6.4 Non-Solicitation: Restrictions on soliciting each other's key personnel

ARTICLE 7. CONFIDENTIALITY AND DATA PROTECTION
7.1 Confidential Information: Protection of trade secrets and proprietary information
7.2 Data Sharing: Protocols for sharing customer data and business information
7.3 Security Standards: Cybersecurity and data protection requirements
7.4 Regulatory Compliance: Compliance with privacy laws and industry regulations

ARTICLE 8. PERFORMANCE MONITORING AND EVALUATION
8.1 Key Performance Indicators: Metrics for measuring partnership success
8.2 Regular Reviews: Quarterly business reviews and annual strategic assessments
8.3 Benchmarking: Performance comparison against industry standards
8.4 Improvement Plans: Continuous improvement and optimization initiatives

ARTICLE 9. TERM, RENEWAL, AND TERMINATION
9.1 Initial Term: [TIME PERIOD] with automatic renewal provisions
9.2 Renewal Conditions: Performance standards and mutual agreement requirements
9.3 Termination Rights: Termination for cause or with advance notice
9.4 Wind-Down: Orderly conclusion of joint activities and asset distribution

Partner A: ________________    Partner B: ________________
[SIGNATURE]                    [SIGNATURE]
[PRINT NAME]                   [PRINT NAME]
[TITLE]                        [TITLE]
[DATE]                         [DATE]`
  }
];

const ContractTemplates = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [previewTemplate, setPreviewTemplate] = useState<typeof contractTemplateData[0] | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const filteredTemplates = contractTemplateData.filter(template =>
    template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleUseTemplate = (template: typeof contractTemplateData[0]) => {
    // Navigate to contract editor with template content in state
    navigate('/contracts/editor', { 
      state: { 
        title: template.name,
        content: template.content
      }
    });
    toast({
      title: "Template Applied",
      description: `${template.name} has been loaded in the contract editor`,
    });
  };

  const handlePreviewTemplate = (template: typeof contractTemplateData[0]) => {
    setPreviewTemplate(template);
    setIsPreviewOpen(true);
  };

  const handleCreateNew = () => {
    navigate('/contracts/editor');
  };

  // Get category statistics
  const categoryStats = contractTemplateData.reduce((acc, template) => {
    acc[template.category] = (acc[template.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'employment':
        return 'bg-info/10 text-info border-info/20';
      case 'confidentiality':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'service':
        return 'bg-success/10 text-success border-success/20';
      case 'supply':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'partnership':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'licensing':
        return 'bg-info/10 text-info border-info/20';
      case 'finance':
        return 'bg-success/10 text-success border-success/20';
      default:
        return 'bg-muted/40 text-foreground border-border';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'employment':
        return <UserCheck size={20} className="text-info" />;
      case 'confidentiality':
        return <Shield size={20} className="text-destructive" />;
      case 'service':
        return <Building size={20} className="text-success" />;
      case 'supply':
        return <TrendingUp size={20} className="text-warning" />;
      case 'partnership':
        return <Handshake size={20} className="text-primary" />;
      case 'licensing':
        return <FileText size={20} className="text-info" />;
      case 'finance':
        return <CreditCard size={20} className="text-success" />;
      default:
        return <FileText size={20} className="text-foreground" />;
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Contract Templates</h1>
              <p className="text-foreground mt-2">
                Professional contract templates for various business needs
              </p>
            </div>
            <Button 
              className="bg-brand-purple hover:bg-brand-dark-purple gap-2"
              onClick={handleCreateNew}
            >
              <Plus size={16} />
              Create New Contract
            </Button>
          </div>

          {/* Statistics Overview */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Total Templates</p>
                    <p className="text-2xl font-bold text-foreground">{contractTemplateData.length}</p>
                  </div>
                  <FileText className="h-8 w-8 text-foreground" />
                </div>
              </CardContent>
            </Card>

            {Object.entries(categoryStats).map(([category, count]) => (
              <Card key={category}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground capitalize">
                        {category === 'confidentiality' ? 'NDAs' : category}
                      </p>
                      <p className="text-2xl font-bold">{count}</p>
                    </div>
                    <div className="w-8 h-8 flex items-center justify-center">
                      {getCategoryIcon(category)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Search */}
          <div className="flex gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search contract templates by name, description, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <Card key={template.id} className="hover:shadow-lg transition-shadow duration-300 border border-border">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-muted/40 p-3 rounded-lg">
                      {getCategoryIcon(template.category)}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg font-semibold text-foreground line-clamp-2">
                        {template.name}
                      </CardTitle>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge className={`text-xs px-2 py-1 ${getCategoryColor(template.category)}`}>
                          {template.category}
                        </Badge>
                        {template.starred && (
                          <Star size={16} className="text-warning fill-warning" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-foreground line-clamp-3">
                  {template.description}
                </p>

                <div className="flex flex-wrap gap-1">
                  {template.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {template.tags.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{template.tags.length - 3}
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs text-foreground pt-2 border-t">
                  <div className="flex items-center gap-1">
                    <Clock size={12} />
                    {template.lastUpdated}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={12} />
                    Used {template.usageCount} times
                  </div>
                </div>

                <div className="flex gap-2 pt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handlePreviewTemplate(template)}
                  >
                    <Eye size={16} className="mr-2" />
                    Preview
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 bg-brand-purple hover:bg-brand-dark-purple"
                    onClick={() => handleUseTemplate(template)}
                  >
                    <FileText size={16} className="mr-2" />
                    Use Template
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <FileText size={64} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No templates found</h3>
            <p className="text-foreground">
              Try adjusting your search terms or browse all available templates.
            </p>
          </div>
        )}
      </div>

      <ContractPreviewModal
        template={previewTemplate}
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onUseTemplate={handleUseTemplate}
      />
    </MainLayout>
  );
};

export default ContractTemplates;
