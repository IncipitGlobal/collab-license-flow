
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText, Plus, Search, Filter, Eye, Check, Calendar } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type ContractCategory = 'employment' | 'services' | 'sales' | 'partnership' | 'licensing' | 'real-estate' | 'technology' | 'finance';

interface ContractTemplate {
  id: string;
  name: string;
  description: string;
  content: string;
  category: ContractCategory;
  lastUpdated: string;
  tags: string[];
  popularityScore: number;
}

const contractTemplates: ContractTemplate[] = [
  {
    id: 'contract-employment-at-will',
    name: 'Employment At-Will Agreement',
    category: 'employment',
    description: 'Standard at-will employment contract with comprehensive terms and conditions.',
    content: `EMPLOYMENT AT-WILL AGREEMENT

THIS EMPLOYMENT AT-WILL AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [COMPANY NAME], a [STATE] corporation ("Company"), and [EMPLOYEE NAME] ("Employee").

WHEREAS, Company desires to employ Employee, and Employee desires to be employed by Company, subject to the terms and conditions set forth herein;

NOW, THEREFORE, in consideration of the mutual covenants and agreements contained herein, the parties agree as follows:

1. EMPLOYMENT

1.1 Position. Company hereby employs Employee as [POSITION TITLE], reporting to [SUPERVISOR TITLE].

1.2 Duties. Employee shall perform such duties and responsibilities as are customarily associated with the position and as may be assigned by Company from time to time.

1.3 At-Will Employment. Employee's employment with Company is at-will, meaning that either party may terminate the employment relationship at any time, with or without cause and with or without notice.

2. COMPENSATION AND BENEFITS

2.1 Base Salary. Company shall pay Employee an annual base salary of $[AMOUNT], payable in accordance with Company's standard payroll practices.

2.2 Benefits. Employee shall be eligible to participate in Company's benefit programs in accordance with the terms and conditions of such programs.

3. CONFIDENTIALITY

3.1 Confidential Information. Employee acknowledges that during employment, Employee may have access to confidential and proprietary information of Company.

3.2 Non-Disclosure. Employee agrees to maintain the confidentiality of all such information during and after employment.

4. INTELLECTUAL PROPERTY

4.1 Work Product. All work product, inventions, and intellectual property created by Employee during employment shall be the sole property of Company.

5. NON-COMPETE AND NON-SOLICITATION

5.1 Non-Compete. During employment and for [PERIOD] thereafter, Employee shall not engage in any business that competes with Company.

5.2 Non-Solicitation. Employee shall not solicit Company's employees or customers for [PERIOD] after termination.

6. TERMINATION

6.1 Effect of Termination. Upon termination, Employee shall return all Company property and materials.

7. GENERAL PROVISIONS

7.1 Entire Agreement. This Agreement constitutes the entire understanding between the parties.

7.2 Governing Law. This Agreement shall be governed by the laws of [STATE].

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[COMPANY NAME]                               [EMPLOYEE NAME]
By: __________________________              __________________________
Name: [NAME]                                [PRINT NAME]
Title: [TITLE]                              Date: ___________
Date: ___________`,
    lastUpdated: '2025-07-15',
    tags: ['employment', 'at-will', 'confidentiality', 'non-compete'],
    popularityScore: 92
  },
  {
    id: 'contract-service-level-agreement',
    name: 'Service Level Agreement (SLA)',
    category: 'services',
    description: 'Comprehensive SLA template defining service standards and performance metrics.',
    content: `SERVICE LEVEL AGREEMENT

THIS SERVICE LEVEL AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [SERVICE PROVIDER NAME] ("Service Provider"), and [CLIENT NAME] ("Client").

WHEREAS, Service Provider provides [DESCRIPTION OF SERVICES] to Client;

WHEREAS, the parties desire to establish service level standards and performance metrics;

NOW, THEREFORE, in consideration of the mutual covenants and agreements set forth herein, the parties agree as follows:

1. SERVICES

1.1 Service Description. Service Provider shall provide the services described in Exhibit A (the "Services").

1.2 Service Hours. Services shall be available [SERVICE HOURS] on [DAYS OF WEEK].

2. PERFORMANCE STANDARDS

2.1 Availability. Service Provider shall maintain [PERCENTAGE]% uptime for all Services.

2.2 Response Times. Service Provider shall respond to:
- Critical issues within [TIME]
- High priority issues within [TIME]
- Medium priority issues within [TIME]
- Low priority issues within [TIME]

2.3 Resolution Times. Service Provider shall resolve:
- Critical issues within [TIME]
- High priority issues within [TIME]
- Medium priority issues within [TIME]
- Low priority issues within [TIME]

3. MONITORING AND REPORTING

3.1 Performance Monitoring. Service Provider shall continuously monitor system performance and service levels.

3.2 Reporting. Service Provider shall provide monthly reports detailing performance against the service levels defined herein.

4. SERVICE CREDITS

4.1 Availability Credits. If availability falls below the specified threshold, Client shall receive service credits as follows:
- [THRESHOLD]% to [THRESHOLD]%: [CREDIT]% of monthly fees
- [THRESHOLD]% to [THRESHOLD]%: [CREDIT]% of monthly fees
- Below [THRESHOLD]%: [CREDIT]% of monthly fees

5. ESCALATION PROCEDURES

5.1 Issue Escalation. Issues shall be escalated according to the following process:
- Level 1: Technical Support
- Level 2: Senior Technical Support
- Level 3: Management

6. MAINTENANCE AND UPDATES

6.1 Scheduled Maintenance. Service Provider may perform scheduled maintenance during [MAINTENANCE WINDOW].

6.2 Emergency Maintenance. Service Provider may perform emergency maintenance as needed to maintain service integrity.

7. TERM AND TERMINATION

7.1 Term. This Agreement shall remain in effect for [TERM] unless earlier terminated.

7.2 Termination for Breach. Either party may terminate this Agreement for material breach upon [NOTICE PERIOD] written notice.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[SERVICE PROVIDER NAME]                      [CLIENT NAME]
By: __________________________              By: __________________________
Name:                                       Name:
Title:                                      Title:
Date:                                       Date:`,
    lastUpdated: '2025-07-12',
    tags: ['SLA', 'performance', 'monitoring', 'support'],
    popularityScore: 89
  },
  {
    id: 'contract-sales-purchase-agreement',
    name: 'Sales and Purchase Agreement',
    category: 'sales',
    description: 'Standard agreement for the sale and purchase of goods or assets.',
    content: `SALES AND PURCHASE AGREEMENT

THIS SALES AND PURCHASE AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [SELLER NAME] ("Seller"), and [BUYER NAME] ("Buyer").

WHEREAS, Seller desires to sell and Buyer desires to purchase the assets described herein;

NOW, THEREFORE, in consideration of the mutual covenants and agreements set forth herein, the parties agree as follows:

1. SALE AND PURCHASE

1.1 Assets. Seller hereby agrees to sell, transfer, and convey to Buyer, and Buyer hereby agrees to purchase from Seller, the following assets (the "Assets"): [DESCRIPTION OF ASSETS].

1.2 Purchase Price. The total purchase price for the Assets shall be $[AMOUNT] (the "Purchase Price").

2. PAYMENT TERMS

2.1 Payment Schedule. The Purchase Price shall be paid as follows:
- Down payment of $[AMOUNT] upon execution of this Agreement
- Balance of $[AMOUNT] at closing

2.2 Closing. The closing shall take place on [DATE] at [LOCATION].

3. REPRESENTATIONS AND WARRANTIES

3.1 Seller's Representations. Seller represents and warrants that:
- Seller has good and marketable title to the Assets
- The Assets are free and clear of all liens and encumbrances
- Seller has full authority to enter into this Agreement

3.2 Buyer's Representations. Buyer represents and warrants that:
- Buyer has the financial capacity to complete the purchase
- Buyer has full authority to enter into this Agreement

4. CONDITIONS TO CLOSING

4.1 Due Diligence. Buyer's obligation to close is subject to completion of satisfactory due diligence.

4.2 Financing. Buyer's obligation to close is subject to obtaining satisfactory financing (if applicable).

5. RISK OF LOSS

5.1 Risk Transfer. Risk of loss shall transfer to Buyer upon closing.

6. DEFAULT AND REMEDIES

6.1 Seller Default. If Seller defaults, Buyer may seek specific performance or damages.

6.2 Buyer Default. If Buyer defaults, Seller may retain all payments made and seek damages.

7. CLOSING COSTS

7.1 Allocation. Closing costs shall be allocated as follows: [ALLOCATION OF COSTS].

8. GENERAL PROVISIONS

8.1 Entire Agreement. This Agreement constitutes the entire understanding between the parties.

8.2 Governing Law. This Agreement shall be governed by the laws of [STATE].

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[SELLER NAME]                                [BUYER NAME]
By: __________________________              By: __________________________
Name:                                       Name:
Title:                                      Title:
Date:                                       Date:`,
    lastUpdated: '2025-07-10',
    tags: ['sales', 'purchase', 'assets', 'closing'],
    popularityScore: 85
  },
  {
    id: 'contract-joint-venture',
    name: 'Joint Venture Agreement',
    category: 'partnership',
    description: 'Framework for establishing a joint venture between two or more parties.',
    content: `JOINT VENTURE AGREEMENT

THIS JOINT VENTURE AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [PARTY A NAME] ("Party A"), and [PARTY B NAME] ("Party B") (collectively, the "Parties").

WHEREAS, the Parties desire to form a joint venture for the purpose of [PURPOSE];

NOW, THEREFORE, in consideration of the mutual covenants and agreements set forth herein, the parties agree as follows:

1. FORMATION OF JOINT VENTURE

1.1 Joint Venture. The Parties hereby form a joint venture (the "Joint Venture") for the purpose described in Exhibit A.

1.2 Name. The Joint Venture shall operate under the name [JOINT VENTURE NAME].

1.3 Principal Place of Business. The principal place of business shall be [ADDRESS].

2. CONTRIBUTIONS

2.1 Party A Contributions. Party A shall contribute: [LIST CONTRIBUTIONS].

2.2 Party B Contributions. Party B shall contribute: [LIST CONTRIBUTIONS].

2.3 Valuation. The total value of contributions shall be determined as set forth in Exhibit B.

3. MANAGEMENT AND CONTROL

3.1 Management Committee. The Joint Venture shall be managed by a Management Committee consisting of [NUMBER] representatives from each Party.

3.2 Decision Making. All major decisions require unanimous consent of the Management Committee.

3.3 Day-to-Day Operations. Day-to-day operations shall be managed by [DESIGNATED MANAGER].

4. PROFIT AND LOSS SHARING

4.1 Profit Sharing. Profits shall be shared as follows:
- Party A: [PERCENTAGE]%
- Party B: [PERCENTAGE]%

4.2 Loss Sharing. Losses shall be shared in the same proportions as profits.

5. FINANCIAL PROVISIONS

5.1 Capital Requirements. Additional capital requirements shall be funded pro rata based on ownership percentages.

5.2 Accounting. The Joint Venture shall maintain books and records in accordance with generally accepted accounting principles.

5.3 Banking. All funds shall be deposited in a joint bank account requiring signatures from both Parties.

6. INTELLECTUAL PROPERTY

6.1 Pre-Existing IP. Each Party retains ownership of its pre-existing intellectual property.

6.2 Joint IP. Intellectual property developed jointly shall be jointly owned.

6.3 Use Rights. Each Party grants the other necessary rights to use its IP for Joint Venture purposes.

7. CONFIDENTIALITY

7.1 Confidential Information. Each Party shall maintain the confidentiality of Joint Venture information.

8. TERM AND TERMINATION

8.1 Term. This Agreement shall commence on [DATE] and continue for [TERM] years.

8.2 Termination Events. This Agreement may be terminated upon:
- Mutual consent of the Parties
- Breach by either Party
- Completion of the Joint Venture purpose

8.3 Wind-Up. Upon termination, the Parties shall wind up the Joint Venture affairs and distribute assets according to ownership percentages.

9. DISPUTE RESOLUTION

9.1 Mediation. Disputes shall first be submitted to mediation.

9.2 Arbitration. If mediation fails, disputes shall be resolved by binding arbitration.

10. GENERAL PROVISIONS

10.1 Entire Agreement. This Agreement constitutes the entire understanding between the parties.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[PARTY A NAME]                               [PARTY B NAME]
By: __________________________              By: __________________________
Name:                                       Name:
Title:                                      Title:
Date:                                       Date:`,
    lastUpdated: '2025-07-08',
    tags: ['joint-venture', 'partnership', 'management', 'profit-sharing'],
    popularityScore: 87
  },
  {
    id: 'contract-software-license',
    name: 'Software License Agreement',
    category: 'licensing',
    description: 'Comprehensive software licensing agreement for commercial use.',
    content: `SOFTWARE LICENSE AGREEMENT

THIS SOFTWARE LICENSE AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [LICENSOR NAME] ("Licensor"), and [LICENSEE NAME] ("Licensee").

WHEREAS, Licensor owns certain proprietary software described herein;

WHEREAS, Licensee desires to license and use such software;

NOW, THEREFORE, in consideration of the mutual covenants and agreements set forth herein, the parties agree as follows:

1. DEFINITIONS

1.1 "Software" means the computer software program(s) described in Exhibit A, including all related documentation.

1.2 "Licensed Use" means use of the Software solely for Licensee's internal business purposes.

2. GRANT OF LICENSE

2.1 License Grant. Subject to the terms and conditions of this Agreement, Licensor hereby grants to Licensee a [EXCLUSIVE/NON-EXCLUSIVE], non-transferable license to use the Software for Licensed Use.

2.2 Scope of Use. Licensee may install and use the Software on [NUMBER] computers/devices.

2.3 Restrictions. Licensee shall not:
- Modify, adapt, or create derivative works of the Software
- Reverse engineer, decompile, or disassemble the Software
- Distribute, sublicense, or transfer the Software to third parties
- Remove or alter any proprietary notices

3. DELIVERY AND INSTALLATION

3.1 Delivery. Licensor shall deliver the Software via [DELIVERY METHOD].

3.2 Installation. [INSTALLATION RESPONSIBILITIES].

3.3 Acceptance. Licensee shall have [NUMBER] days to test and accept the Software.

4. SUPPORT AND MAINTENANCE

4.1 Support Services. Licensor shall provide technical support as described in Exhibit B.

4.2 Updates and Upgrades. Licensee shall be entitled to receive updates and upgrades during the term.

5. FEES AND PAYMENT

5.1 License Fee. Licensee shall pay a one-time license fee of $[AMOUNT].

5.2 Maintenance Fee. Licensee shall pay an annual maintenance fee of $[AMOUNT].

5.3 Payment Terms. All fees are payable within [DAYS] days of invoice.

6. WARRANTY AND DISCLAIMER

6.1 Limited Warranty. Licensor warrants that the Software will perform substantially in accordance with the documentation for [PERIOD].

6.2 DISCLAIMER. EXCEPT AS EXPRESSLY SET FORTH HEREIN, THE SOFTWARE IS PROVIDED "AS IS" WITHOUT WARRANTY OF ANY KIND.

7. INDEMNIFICATION

7.1 IP Indemnification. Licensor shall defend and indemnify Licensee against claims that the Software infringes third-party intellectual property rights.

8. LIMITATION OF LIABILITY

8.1 LIABILITY CAP. LICENSOR'S TOTAL LIABILITY SHALL NOT EXCEED THE FEES PAID BY LICENSEE UNDER THIS AGREEMENT.

8.2 CONSEQUENTIAL DAMAGES. NEITHER PARTY SHALL BE LIABLE FOR CONSEQUENTIAL OR INDIRECT DAMAGES.

9. CONFIDENTIALITY

9.1 Confidential Information. Each party shall maintain the confidentiality of the other party's confidential information.

10. TERM AND TERMINATION

10.1 Term. This Agreement shall commence on the date first written above and continue for [TERM].

10.2 Termination for Breach. Either party may terminate for material breach upon [NOTICE PERIOD] written notice.

10.3 Effect of Termination. Upon termination, Licensee shall cease all use of the Software and return all copies.

11. GENERAL PROVISIONS

11.1 Entire Agreement. This Agreement constitutes the entire understanding between the parties.

11.2 Governing Law. This Agreement shall be governed by the laws of [STATE/COUNTRY].

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[LICENSOR NAME]                              [LICENSEE NAME]
By: __________________________              By: __________________________
Name:                                       Name:
Title:                                      Title:
Date:                                       Date:`,
    lastUpdated: '2025-07-05',
    tags: ['software', 'license', 'IP', 'maintenance'],
    popularityScore: 90
  },
  {
    id: 'contract-real-estate-lease',
    name: 'Commercial Real Estate Lease',
    category: 'real-estate',
    description: 'Standard commercial lease agreement for office or retail space.',
    content: `COMMERCIAL REAL ESTATE LEASE AGREEMENT

THIS COMMERCIAL REAL ESTATE LEASE AGREEMENT (the "Lease") is made and entered into as of [DATE], by and between [LANDLORD NAME] ("Landlord"), and [TENANT NAME] ("Tenant").

WHEREAS, Landlord desires to lease to Tenant, and Tenant desires to lease from Landlord, the premises described herein;

NOW, THEREFORE, in consideration of the mutual covenants and agreements set forth herein, the parties agree as follows:

1. PREMISES

1.1 Leased Premises. Landlord hereby leases to Tenant the premises located at [ADDRESS] (the "Premises"), containing approximately [SQUARE FEET] square feet.

1.2 Use. The Premises may be used only for [PERMITTED USE] and for no other purpose.

2. TERM

2.1 Lease Term. The term of this Lease shall be [TERM] years, commencing on [START DATE] and ending on [END DATE].

2.2 Renewal Options. Tenant shall have the option to renew this Lease for [NUMBER] additional [TERM] year periods.

3. RENT

3.1 Base Rent. Tenant shall pay annual base rent of $[AMOUNT], payable in monthly installments of $[AMOUNT] in advance on the first day of each month.

3.2 Additional Rent. Tenant shall pay as additional rent its proportionate share of:
- Real estate taxes
- Insurance premiums
- Common area maintenance costs

3.3 Rent Increases. Base rent shall increase by [PERCENTAGE]% annually.

4. SECURITY DEPOSIT

4.1 Deposit Amount. Tenant shall deposit with Landlord the sum of $[AMOUNT] as security for performance of Tenant's obligations.

5. MAINTENANCE AND REPAIRS

5.1 Landlord's Obligations. Landlord shall maintain:
- Structural elements of the building
- HVAC systems serving the Premises
- Common areas

5.2 Tenant's Obligations. Tenant shall maintain:
- Interior of the Premises
- Equipment installed by Tenant

6. INSURANCE

6.1 Tenant's Insurance. Tenant shall maintain:
- General liability insurance with limits of $[AMOUNT]
- Property insurance covering Tenant's personal property

6.2 Landlord's Insurance. Landlord shall maintain insurance on the building structure.

7. ALTERATIONS

7.1 Tenant Improvements. Tenant may make alterations to the Premises with Landlord's prior written consent.

7.2 Removal. Upon lease termination, Tenant shall remove alterations if requested by Landlord.

8. ASSIGNMENT AND SUBLETTING

8.1 Restrictions. Tenant may not assign this Lease or sublet the Premises without Landlord's prior written consent.

9. DEFAULT AND REMEDIES

9.1 Events of Default. The following shall constitute events of default:
- Non-payment of rent for [DAYS] days after written notice
- Breach of any other lease provision

9.2 Landlord's Remedies. Upon default, Landlord may:
- Terminate this Lease
- Re-enter the Premises
- Collect damages

10. CASUALTY AND CONDEMNATION

10.1 Casualty. If the Premises are damaged, Landlord shall restore the Premises unless damage exceeds [PERCENTAGE]% of the building value.

10.2 Condemnation. If the Premises are condemned, this Lease shall terminate.

11. GENERAL PROVISIONS

11.1 Entire Agreement. This Lease constitutes the entire understanding between the parties.

11.2 Governing Law. This Lease shall be governed by the laws of [STATE].

IN WITNESS WHEREOF, the parties have executed this Lease as of the date first above written.

[LANDLORD NAME]                              [TENANT NAME]
By: __________________________              By: __________________________
Name:                                       Name:
Title:                                      Title:
Date:                                       Date:`,
    lastUpdated: '2025-07-03',
    tags: ['real-estate', 'lease', 'commercial', 'rent'],
    popularityScore: 83
  }
];

// Add 12 more contract templates
const additionalContractTemplates: ContractTemplate[] = [
  {
    id: 'contract-nda-mutual',
    name: 'Mutual Non-Disclosure Agreement',
    category: 'services',
    description: 'Mutual NDA for protecting confidential information shared between parties.',
    content: `MUTUAL NON-DISCLOSURE AGREEMENT

THIS MUTUAL NON-DISCLOSURE AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [PARTY A NAME] ("Party A"), and [PARTY B NAME] ("Party B").

WHEREAS, the parties desire to explore a potential business relationship and need to exchange confidential information;

NOW, THEREFORE, in consideration of the mutual covenants set forth herein, the parties agree as follows:

1. DEFINITION OF CONFIDENTIAL INFORMATION

1.1 "Confidential Information" means all non-public information disclosed by either party, including but not limited to:
- Technical data, designs, and specifications
- Business plans and financial information  
- Customer lists and pricing information
- Any information marked as confidential

2. OBLIGATIONS OF RECEIVING PARTY

2.1 Each party agrees to:
- Hold all Confidential Information in strict confidence
- Not disclose Confidential Information to third parties
- Use Confidential Information solely for evaluation purposes
- Protect Confidential Information with the same care used for its own confidential information

3. EXCEPTIONS

3.1 The obligations herein shall not apply to information that:
- Is or becomes publicly available through no breach of this Agreement
- Was known to the receiving party prior to disclosure
- Is independently developed without use of Confidential Information

4. TERM

4.1 This Agreement shall remain in effect for [TERM] years from the date of execution.

5. RETURN OF MATERIALS

5.1 Upon termination or upon request, each party shall return all materials containing Confidential Information.

6. REMEDIES

6.1 Each party acknowledges that breach of this Agreement would cause irreparable harm and agrees that equitable relief may be sought.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[PARTY A NAME]                               [PARTY B NAME]
By: __________________________              By: __________________________`,
    lastUpdated: '2025-07-01',
    tags: ['NDA', 'confidentiality', 'mutual', 'protection'],
    popularityScore: 94
  },
  {
    id: 'contract-consulting-agreement',
    name: 'Independent Contractor Agreement',
    category: 'services',
    description: 'Agreement for independent contractor services with deliverables and payment terms.',
    content: `INDEPENDENT CONTRACTOR AGREEMENT

THIS INDEPENDENT CONTRACTOR AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [CLIENT NAME] ("Client"), and [CONTRACTOR NAME] ("Contractor").

1. SERVICES

1.1 Contractor shall provide the services described in Exhibit A (the "Services").

1.2 Contractor shall complete the Services by [DEADLINE].

2. COMPENSATION

2.1 Client shall pay Contractor $[AMOUNT] for the Services.

2.2 Payment shall be made [PAYMENT TERMS].

3. INDEPENDENT CONTRACTOR STATUS

3.1 Contractor is an independent contractor and not an employee of Client.

3.2 Contractor shall be responsible for all taxes and benefits.

4. WORK PRODUCT

4.1 All work product created by Contractor shall be owned by Client.

5. CONFIDENTIALITY

5.1 Contractor shall maintain confidentiality of all Client information.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[CLIENT NAME]                                [CONTRACTOR NAME]
By: __________________________              By: __________________________`,
    lastUpdated: '2025-06-28',
    tags: ['contractor', 'consulting', 'services', 'independent'],
    popularityScore: 88
  },
  {
    id: 'contract-distribution-agreement',
    name: 'Product Distribution Agreement',
    category: 'sales',
    description: 'Agreement for the distribution of products in specified territories.',
    content: `PRODUCT DISTRIBUTION AGREEMENT

THIS PRODUCT DISTRIBUTION AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [SUPPLIER NAME] ("Supplier"), and [DISTRIBUTOR NAME] ("Distributor").

1. APPOINTMENT

1.1 Supplier hereby appoints Distributor as its [EXCLUSIVE/NON-EXCLUSIVE] distributor for the Products in the Territory.

1.2 "Products" means [PRODUCT DESCRIPTION].
1.3 "Territory" means [TERRITORY DESCRIPTION].

2. DISTRIBUTOR'S OBLIGATIONS

2.1 Distributor shall use best efforts to promote and sell the Products in the Territory.

2.2 Distributor shall maintain adequate inventory levels.

2.3 Distributor shall provide customer service and support.

3. SUPPLIER'S OBLIGATIONS

3.1 Supplier shall manufacture and deliver Products to Distributor.

3.2 Supplier shall provide marketing materials and training.

4. PRICING AND PAYMENT

4.1 Distributor shall purchase Products at the prices set forth in Exhibit A.

4.2 Payment terms shall be [PAYMENT TERMS].

5. TERM AND TERMINATION

5.1 This Agreement shall commence on [DATE] and continue for [TERM].

5.2 Either party may terminate upon [NOTICE PERIOD] written notice.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[SUPPLIER NAME]                              [DISTRIBUTOR NAME]
By: __________________________              By: __________________________`,
    lastUpdated: '2025-06-25',
    tags: ['distribution', 'products', 'territory', 'sales'],
    popularityScore: 86
  },
  {
    id: 'contract-franchise-agreement',
    name: 'Franchise Agreement',
    category: 'partnership',
    description: 'Comprehensive franchise agreement with territory rights and obligations.',
    content: `FRANCHISE AGREEMENT

THIS FRANCHISE AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [FRANCHISOR NAME] ("Franchisor"), and [FRANCHISEE NAME] ("Franchisee").

1. GRANT OF FRANCHISE

1.1 Franchisor grants to Franchisee the right to operate a [FRANCHISE CONCEPT] franchise at [LOCATION].

2. TERM

2.1 The initial term shall be [TERM] years, with options to renew.

3. FEES

3.1 Initial franchise fee: $[AMOUNT]
3.2 Ongoing royalty: [PERCENTAGE]% of gross revenue
3.3 Marketing fee: [PERCENTAGE]% of gross revenue

4. TRAINING AND SUPPORT

4.1 Franchisor shall provide initial training and ongoing support.

5. STANDARDS AND OPERATIONS

5.1 Franchisee shall operate in accordance with Franchisor's standards and procedures.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[FRANCHISOR NAME]                            [FRANCHISEE NAME]
By: __________________________              By: __________________________`,
    lastUpdated: '2025-06-22',
    tags: ['franchise', 'business', 'territory', 'royalty'],
    popularityScore: 82
  },
  {
    id: 'contract-technology-transfer',
    name: 'Technology Transfer Agreement',
    category: 'technology',
    description: 'Agreement for transferring technology and intellectual property rights.',
    content: `TECHNOLOGY TRANSFER AGREEMENT

THIS TECHNOLOGY TRANSFER AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [TRANSFEROR NAME] ("Transferor"), and [TRANSFEREE NAME] ("Transferee").

1. TECHNOLOGY TRANSFER

1.1 Transferor hereby transfers to Transferee the technology described in Exhibit A.

2. INTELLECTUAL PROPERTY RIGHTS

2.1 Transferor grants Transferee the right to use, manufacture, and commercialize the Technology.

3. ROYALTIES

3.1 Transferee shall pay Transferor royalties of [PERCENTAGE]% of Net Sales.

4. CONFIDENTIALITY

4.1 Both parties shall maintain confidentiality of the Technology.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[TRANSFEROR NAME]                            [TRANSFEREE NAME]
By: __________________________              By: __________________________`,
    lastUpdated: '2025-06-20',
    tags: ['technology', 'transfer', 'IP', 'royalties'],
    popularityScore: 79
  },
  {
    id: 'contract-loan-agreement',
    name: 'Business Loan Agreement',
    category: 'finance',
    description: 'Formal loan agreement with repayment terms and security provisions.',
    content: `BUSINESS LOAN AGREEMENT

THIS BUSINESS LOAN AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [LENDER NAME] ("Lender"), and [BORROWER NAME] ("Borrower").

1. LOAN

1.1 Lender agrees to loan Borrower the principal sum of $[AMOUNT].

2. INTEREST RATE

2.1 The loan shall bear interest at [RATE]% per annum.

3. REPAYMENT

3.1 Borrower shall repay the loan in [NUMBER] monthly installments of $[AMOUNT].

4. SECURITY

4.1 The loan shall be secured by [COLLATERAL DESCRIPTION].

5. DEFAULT

5.1 Events of default include failure to make payments when due.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[LENDER NAME]                                [BORROWER NAME]
By: __________________________              By: __________________________`,
    lastUpdated: '2025-06-18',
    tags: ['loan', 'finance', 'repayment', 'security'],
    popularityScore: 85
  },
  {
    id: 'contract-manufacturing-agreement',
    name: 'Manufacturing Agreement',
    category: 'services',
    description: 'Agreement for manufacturing services with quality and delivery specifications.',
    content: `MANUFACTURING AGREEMENT

THIS MANUFACTURING AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [CUSTOMER NAME] ("Customer"), and [MANUFACTURER NAME] ("Manufacturer").

1. MANUFACTURING SERVICES

1.1 Manufacturer shall manufacture the products described in Exhibit A for Customer.

2. SPECIFICATIONS

2.1 Products shall be manufactured according to Customer's specifications.

3. PRICING

3.1 Customer shall pay the prices set forth in Exhibit B.

4. QUALITY ASSURANCE

4.1 Manufacturer warrants that products will meet specified quality standards.

5. DELIVERY

5.1 Products shall be delivered according to the schedule in Exhibit C.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[CUSTOMER NAME]                              [MANUFACTURER NAME]
By: __________________________              By: __________________________`,
    lastUpdated: '2025-06-15',
    tags: ['manufacturing', 'production', 'quality', 'delivery'],
    popularityScore: 81
  },
  {
    id: 'contract-marketing-agreement',
    name: 'Marketing Services Agreement',
    category: 'services',
    description: 'Agreement for comprehensive marketing services and campaign management.',
    content: `MARKETING SERVICES AGREEMENT

THIS MARKETING SERVICES AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [CLIENT NAME] ("Client"), and [AGENCY NAME] ("Agency").

1. MARKETING SERVICES

1.1 Agency shall provide the marketing services described in Exhibit A.

2. COMPENSATION

2.1 Client shall pay Agency the fees set forth in Exhibit B.

3. INTELLECTUAL PROPERTY

3.1 All marketing materials created shall be owned by Client.

4. PERFORMANCE METRICS

4.1 Agency shall achieve the performance targets specified in Exhibit C.

5. CONFIDENTIALITY

5.1 Agency shall maintain confidentiality of all Client information.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[CLIENT NAME]                                [AGENCY NAME]
By: __________________________              By: __________________________`,
    lastUpdated: '2025-06-12',
    tags: ['marketing', 'advertising', 'campaign', 'performance'],
    popularityScore: 83
  },
  {
    id: 'contract-supply-agreement',
    name: 'Supply Agreement',
    category: 'sales',
    description: 'Long-term supply agreement with pricing and delivery terms.',
    content: `SUPPLY AGREEMENT

THIS SUPPLY AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [SUPPLIER NAME] ("Supplier"), and [BUYER NAME] ("Buyer").

1. SUPPLY OF GOODS

1.1 Supplier shall supply the goods described in Exhibit A to Buyer.

2. QUANTITY AND DELIVERY

2.1 Supplier shall deliver goods according to Buyer's purchase orders.

3. PRICING

3.1 Prices shall be as set forth in Exhibit B and may be adjusted annually.

4. QUALITY STANDARDS

4.1 All goods shall meet the quality specifications in Exhibit C.

5. TERM

5.1 This Agreement shall continue for [TERM] years.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[SUPPLIER NAME]                              [BUYER NAME]
By: __________________________              By: __________________________`,
    lastUpdated: '2025-06-10',
    tags: ['supply', 'goods', 'delivery', 'quality'],
    popularityScore: 87
  },
  {
    id: 'contract-partnership-agreement',
    name: 'General Partnership Agreement',
    category: 'partnership',
    description: 'Agreement establishing a general partnership with profit sharing and management structure.',
    content: `GENERAL PARTNERSHIP AGREEMENT

THIS GENERAL PARTNERSHIP AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [PARTNER A NAME] ("Partner A"), and [PARTNER B NAME] ("Partner B").

1. FORMATION OF PARTNERSHIP

1.1 The parties hereby form a general partnership under the name [PARTNERSHIP NAME].

2. CONTRIBUTIONS

2.1 Each partner's contributions are set forth in Exhibit A.

3. PROFIT AND LOSS SHARING

3.1 Profits and losses shall be shared equally between the partners.

4. MANAGEMENT

4.1 Partners shall have equal rights in the management of the partnership.

5. DISSOLUTION

5.1 The partnership may be dissolved by mutual consent of the partners.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[PARTNER A NAME]                             [PARTNER B NAME]
By: __________________________              By: __________________________`,
    lastUpdated: '2025-06-08',
    tags: ['partnership', 'profit-sharing', 'management', 'business'],
    popularityScore: 80
  },
  {
    id: 'contract-licensing-agreement',
    name: 'Patent License Agreement',
    category: 'licensing',
    description: 'License agreement for patent rights with royalty and territory provisions.',
    content: `PATENT LICENSE AGREEMENT

THIS PATENT LICENSE AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [LICENSOR NAME] ("Licensor"), and [LICENSEE NAME] ("Licensee").

1. GRANT OF LICENSE

1.1 Licensor grants Licensee a license under Patent No. [PATENT NUMBER] to make, use, and sell the patented invention.

2. TERRITORY

2.1 The license is granted for [TERRITORY].

3. ROYALTIES

3.1 Licensee shall pay royalties of [PERCENTAGE]% of Net Sales.

4. MINIMUM ROYALTIES

4.1 Licensee shall pay minimum annual royalties of $[AMOUNT].

5. TERM

5.1 This Agreement shall continue for the life of the patent.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[LICENSOR NAME]                              [LICENSEE NAME]
By: __________________________              By: __________________________`,
    lastUpdated: '2025-06-05',
    tags: ['patent', 'license', 'royalty', 'invention'],
    popularityScore: 84
  },
  {
    id: 'contract-acquisition-agreement',
    name: 'Asset Purchase Agreement',
    category: 'finance',
    description: 'Comprehensive agreement for the acquisition of business assets.',
    content: `ASSET PURCHASE AGREEMENT

THIS ASSET PURCHASE AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [SELLER NAME] ("Seller"), and [BUYER NAME] ("Buyer").

1. PURCHASE AND SALE OF ASSETS

1.1 Seller agrees to sell and Buyer agrees to purchase the assets listed in Exhibit A.

2. PURCHASE PRICE

2.1 The total purchase price is $[AMOUNT], payable as set forth in Exhibit B.

3. CLOSING

3.1 Closing shall occur on [DATE] at [LOCATION].

4. REPRESENTATIONS AND WARRANTIES

4.1 Each party makes the representations and warranties set forth in Exhibits C and D.

5. CONDITIONS TO CLOSING

5.1 Closing is subject to the conditions set forth in Exhibit E.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[SELLER NAME]                                [BUYER NAME]
By: __________________________              By: __________________________`,
    lastUpdated: '2025-06-03',
    tags: ['acquisition', 'assets', 'purchase', 'closing'],
    popularityScore: 78
  }
];

const allContractTemplates = [...contractTemplates, ...additionalContractTemplates];

const categories = [
  { id: 'employment', name: 'Employment Contracts', color: 'blue' },
  { id: 'services', name: 'Service Agreements', color: 'green' },
  { id: 'sales', name: 'Sales Contracts', color: 'purple' },
  { id: 'partnership', name: 'Partnership Agreements', color: 'amber' },
  { id: 'licensing', name: 'Licensing Agreements', color: 'red' },
  { id: 'real-estate', name: 'Real Estate Contracts', color: 'pink' },
  { id: 'technology', name: 'Technology Agreements', color: 'indigo' },
  { id: 'finance', name: 'Financial Contracts', color: 'cyan' },
];

const getColorClass = (color: string) => {
  switch (color) {
    case 'blue': return 'bg-blue-100 text-blue-800';
    case 'green': return 'bg-green-100 text-green-800';
    case 'purple': return 'bg-purple-100 text-purple-800';
    case 'amber': return 'bg-amber-100 text-amber-800';
    case 'red': return 'bg-red-100 text-red-800';
    case 'pink': return 'bg-pink-100 text-pink-800';
    case 'indigo': return 'bg-indigo-100 text-indigo-800';
    case 'cyan': return 'bg-cyan-100 text-cyan-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getCategoryColor = (categoryId: ContractCategory) => {
  const category = categories.find(c => c.id === categoryId);
  return category ? category.color : 'gray';
};

const getCategoryName = (categoryId: ContractCategory) => {
  const category = categories.find(c => c.id === categoryId);
  return category ? category.name : 'Uncategorized';
};

const ContractTemplatesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<ContractTemplate | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('all');
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const handleCreateTemplate = () => {
    navigate('/contracts/editor');
  };
  
  const handlePreviewTemplate = (template: ContractTemplate) => {
    setSelectedTemplate(template);
    setPreviewOpen(true);
  };
  
  const handleUseTemplate = () => {
    if (!selectedTemplate) return;
    
    navigate(`/contracts/editor?template=${selectedTemplate.id}`);
    setPreviewOpen(false);
    
    toast({
      title: "Template Applied",
      description: `${selectedTemplate.name} has been loaded in the editor`,
    });
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  const filteredTemplates = allContractTemplates.filter(template => {
    if (activeTab !== 'all' && template.category !== activeTab) {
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
  
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Contract Templates</h1>
          <p className="text-gray-500">Professional contract templates for your business needs</p>
        </div>
        <Button className="bg-brand-purple hover:bg-brand-dark-purple" onClick={handleCreateTemplate}>
          <Plus size={18} className="mr-2" />
          Create Template
        </Button>
      </div>
      
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex flex-1 relative">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input 
                placeholder="Search contract templates..." 
                className="flex-1 pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" className="whitespace-nowrap">
              <Filter size={18} className="mr-2" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <Tabs defaultValue="all" value={activeTab} onValueChange={handleTabChange} className="mb-6">
        <TabsList className="overflow-x-auto flex-nowrap">
          <TabsTrigger value="all">All Templates</TabsTrigger>
          <TabsTrigger value="employment">Employment</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="sales">Sales</TabsTrigger>
          <TabsTrigger value="partnership">Partnership</TabsTrigger>
          <TabsTrigger value="licensing">Licensing</TabsTrigger>
          <TabsTrigger value="real-estate">Real Estate</TabsTrigger>
          <TabsTrigger value="technology">Technology</TabsTrigger>
          <TabsTrigger value="finance">Finance</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.length === 0 ? (
              <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-12">
                <p className="text-gray-500">No contract templates found matching your criteria</p>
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
                      <Button size="sm" variant="outline" onClick={() => handlePreviewTemplate(template)}>
                        <Eye size={14} className="mr-1" />
                        Preview
                      </Button>
                      <Button 
                        size="sm" 
                        className="bg-brand-purple hover:bg-brand-dark-purple"
                        onClick={() => {
                          navigate(`/contracts/editor?template=${template.id}`);
                          toast({
                            title: "Template Applied",
                            description: `${template.name} has been loaded in the editor`,
                          });
                        }}
                      >
                        Use Template
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))
            )}
          </div>
        </TabsContent>
        
        {categories.map((category) => (
          <TabsContent key={category.id} value={category.id} className="pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTemplates.filter(t => t.category === category.id).map(template => (
                <Card key={template.id} className="overflow-hidden">
                  <div className={`h-1.5 ${getColorClass(category.color)}`}></div>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className={getColorClass(category.color)}>
                        {category.name}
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
                      <Button size="sm" variant="outline" onClick={() => handlePreviewTemplate(template)}>
                        <Eye size={14} className="mr-1" />
                        Preview
                      </Button>
                      <Button 
                        size="sm" 
                        className="bg-brand-purple hover:bg-brand-dark-purple"
                        onClick={() => {
                          navigate(`/contracts/editor?template=${template.id}`);
                          toast({
                            title: "Template Applied",
                            description: `${template.name} has been loaded in the editor`,
                          });
                        }}
                      >
                        Use Template
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
      
      {/* Preview Dialog */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{selectedTemplate?.name}</DialogTitle>
            <DialogDescription>{selectedTemplate?.description}</DialogDescription>
          </DialogHeader>
          
          <div className="mt-4 space-y-4">
            <div className="flex flex-wrap gap-2">
              {selectedTemplate?.tags.map(tag => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Contract Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[400px]">
                  <pre className="whitespace-pre-wrap text-sm font-mono">
                    {selectedTemplate?.content}
                  </pre>
                </ScrollArea>
              </CardContent>
            </Card>
            
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setPreviewOpen(false)}>
                Cancel
              </Button>
              <Button 
                className="bg-brand-purple hover:bg-brand-dark-purple"
                onClick={handleUseTemplate}
              >
                <Check size={16} className="mr-2" />
                Use This Template
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default ContractTemplatesPage;
