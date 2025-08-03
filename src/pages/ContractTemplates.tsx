
import React, { useState } from 'react';
import Layout from '@/components/Layout';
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

1. POSITION AND DUTIES
Employee shall serve as [POSITION TITLE] and shall perform duties typically associated with such position, including but not limited to:
- [Specific duty 1]
- [Specific duty 2]
- [Specific duty 3]

2. COMPENSATION
a) Base Salary: $[AMOUNT] per year, payable in accordance with Company's standard payroll practices.
b) Benefits: Employee shall be entitled to participate in Company's benefit programs including health insurance, retirement plans, and paid time off.

3. TERM OF EMPLOYMENT
This Agreement shall commence on [START DATE] and continue until terminated in accordance with the provisions herein.

4. CONFIDENTIALITY
Employee acknowledges that they may have access to confidential information and agrees to maintain strict confidentiality during and after employment.

5. TERMINATION
Either party may terminate this Agreement with [NOTICE PERIOD] written notice.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.

Company: ___________________    Employee: ___________________
[SIGNATURE]                      [SIGNATURE]`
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
    content: `NON-DISCLOSURE AGREEMENT

This Non-Disclosure Agreement ("Agreement") is entered into on [DATE] between [DISCLOSING PARTY] ("Disclosing Party") and [RECEIVING PARTY] ("Receiving Party").

1. DEFINITION OF CONFIDENTIAL INFORMATION
"Confidential Information" includes all written, oral, or visual information disclosed by Disclosing Party, including but not limited to:
- Technical data, formulas, patterns, programs
- Business plans, financial information
- Customer lists and supplier information
- Any other proprietary information

2. OBLIGATIONS OF RECEIVING PARTY
Receiving Party agrees to:
a) Hold all Confidential Information in strict confidence
b) Not disclose Confidential Information to third parties
c) Use Confidential Information solely for evaluation purposes
d) Return all materials upon request

3. TERM
This Agreement shall remain in effect for [TERM] years from the date of execution.

4. REMEDIES
Any breach may cause irreparable harm, and Disclosing Party shall be entitled to injunctive relief.

Disclosing Party: _______________    Receiving Party: _______________
[SIGNATURE]                          [SIGNATURE]`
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

1. SERVICES
Consultant agrees to provide the following services:
- [Service description 1]
- [Service description 2]
- [Deliverables and timeline]

2. COMPENSATION
Client shall pay Consultant $[HOURLY RATE] per hour or $[FIXED AMOUNT] for the project, with payment terms of [PAYMENT TERMS].

3. INDEPENDENT CONTRACTOR
Consultant is an independent contractor and not an employee of Client.

4. INTELLECTUAL PROPERTY
All work product created shall be owned by [CLIENT/CONSULTANT] as specified.

5. CONFIDENTIALITY
Both parties agree to maintain confidentiality of proprietary information.

Client: ___________________    Consultant: ___________________
[SIGNATURE]                    [SIGNATURE]`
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

This Supply Agreement ("Agreement") is entered into between [BUYER] ("Buyer") and [SUPPLIER] ("Supplier").

1. PRODUCTS
Supplier agrees to supply the following products:
- Product specifications
- Quality standards
- Delivery requirements

2. PRICING AND PAYMENT
- Unit prices as specified in Exhibit A
- Payment terms: [NET 30/60 DAYS]
- Price adjustment mechanisms

3. DELIVERY
Supplier shall deliver products according to the agreed schedule and specifications.

4. WARRANTY
Supplier warrants that all products will conform to specifications and be free from defects.

5. TERM
This Agreement shall be effective for [TERM] with automatic renewal provisions.

Buyer: ___________________    Supplier: ___________________
[SIGNATURE]                   [SIGNATURE]`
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
    content: `PARTNERSHIP AGREEMENT

This Partnership Agreement is entered into between [PARTNER 1] and [PARTNER 2] to form [PARTNERSHIP NAME].

1. BUSINESS PURPOSE
The partnership shall engage in [BUSINESS DESCRIPTION].

2. CAPITAL CONTRIBUTIONS
- Partner 1: $[AMOUNT] ([PERCENTAGE]%)
- Partner 2: $[AMOUNT] ([PERCENTAGE]%)

3. PROFIT AND LOSS SHARING
Profits and losses shall be shared according to capital contributions.

4. MANAGEMENT
Partners shall have equal management rights unless otherwise specified.

5. DISSOLUTION
Partnership may be dissolved by mutual agreement or as specified herein.

Partner 1: _______________    Partner 2: _______________
[SIGNATURE]                  [SIGNATURE]`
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

This License Agreement ("Agreement") governs the use of [SOFTWARE NAME] between [LICENSOR] and [LICENSEE].

1. GRANT OF LICENSE
Licensor grants Licensee a non-exclusive, non-transferable license to use the Software.

2. RESTRICTIONS
Licensee may not:
- Copy or modify the Software
- Reverse engineer or decompile
- Distribute or sublicense

3. SUPPORT AND UPDATES
Support and updates are provided as specified in the maintenance agreement.

4. WARRANTIES AND DISCLAIMERS
Software is provided "as is" without warranties of any kind.

Licensor: _______________    Licensee: _______________
[SIGNATURE]                  [SIGNATURE]`
  },
  // New templates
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

This Financial Services Agreement is entered into between [SERVICE PROVIDER] and [CLIENT] for the provision of financial advisory services.

1. SERVICES PROVIDED
- Investment advisory services
- Portfolio management
- Financial planning and analysis
- Risk assessment and management

2. FEES AND COMPENSATION
- Management fee: [PERCENTAGE]% of assets under management
- Performance fee: [PERCENTAGE]% of returns above benchmark
- Advisory fee: $[AMOUNT] per consultation

3. INVESTMENT OBJECTIVES
Client's investment objectives and risk tolerance as specified in Investment Policy Statement.

4. FIDUCIARY RESPONSIBILITY
Service Provider acknowledges fiduciary duty to act in Client's best interests.

Service Provider: _____________    Client: _____________
[SIGNATURE]                       [SIGNATURE]`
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

This Marketing Services Contract is between [AGENCY] ("Agency") and [CLIENT] ("Client") for marketing services.

1. SCOPE OF SERVICES
- Digital marketing strategy development
- Social media management
- Content creation and distribution
- Analytics and reporting

2. DELIVERABLES
- Monthly marketing reports
- Campaign performance metrics
- Content calendar and assets

3. PAYMENT TERMS
- Monthly retainer: $[AMOUNT]
- Additional services billed at $[HOURLY RATE]
- Payment due within 30 days of invoice

4. PERFORMANCE METRICS
Success measured by agreed KPIs including engagement, conversion rates, and ROI.

Agency: ___________________    Client: ___________________
[SIGNATURE]                    [SIGNATURE]`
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

This Technology Licensing Agreement is between [LICENSOR] and [LICENSEE] for the licensing of patented technology.

1. LICENSED TECHNOLOGY
- Patent numbers: [PATENT NUMBERS]
- Technology description: [DESCRIPTION]
- Field of use: [FIELD]

2. ROYALTY TERMS
- Royalty rate: [PERCENTAGE]% of net sales
- Minimum annual royalty: $[AMOUNT]
- Upfront license fee: $[AMOUNT]

3. MANUFACTURING AND QUALITY
Licensee must maintain quality standards and provide samples for approval.

4. REPORTING
Quarterly royalty reports due within 30 days of quarter end.

Licensor: _________________    Licensee: _________________
[SIGNATURE]                    [SIGNATURE]`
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

This Joint Venture Agreement establishes a partnership between [PARTY 1] and [PARTY 2] for [PROJECT/VENTURE].

1. PURPOSE AND OBJECTIVES
The joint venture shall pursue [BUSINESS OBJECTIVES] in the [INDUSTRY/MARKET].

2. CONTRIBUTIONS
- Party 1 contributions: [DESCRIPTION]
- Party 2 contributions: [DESCRIPTION]
- Financial commitments: [AMOUNTS]

3. MANAGEMENT STRUCTURE
- Joint management committee
- Decision-making process
- Operational responsibilities

4. REVENUE AND PROFIT SHARING
Revenues and profits shared according to contribution percentages.

Party 1: __________________    Party 2: __________________
[SIGNATURE]                    [SIGNATURE]`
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

This Loan Agreement is between [LENDER] ("Lender") and [BORROWER] ("Borrower") for a loan of $[AMOUNT].

1. LOAN TERMS
- Principal amount: $[AMOUNT]
- Interest rate: [RATE]% per annum
- Term: [MONTHS/YEARS]
- Payment schedule: [MONTHLY/QUARTERLY]

2. REPAYMENT
Monthly payments of $[AMOUNT] beginning [DATE] and continuing until loan is paid in full.

3. DEFAULT
Events of default include failure to make payments when due or breach of covenants.

4. SECURITY
Loan secured by [COLLATERAL DESCRIPTION] as specified in Security Agreement.

Lender: ___________________    Borrower: ___________________
[SIGNATURE]                    [SIGNATURE]`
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

This Franchise Agreement grants [FRANCHISEE] the right to operate a [FRANCHISE NAME] franchise.

1. FRANCHISE GRANT
Franchisor grants exclusive/non-exclusive rights to operate in [TERRITORY].

2. FEES
- Initial franchise fee: $[AMOUNT]
- Ongoing royalty: [PERCENTAGE]% of gross sales
- Marketing fee: [PERCENTAGE]% of gross sales

3. OPERATIONAL REQUIREMENTS
- Adherence to operating manual
- Quality and service standards
- Training requirements

4. TERM AND RENEWAL
Initial term of [YEARS] years with renewal options.

Franchisor: _______________    Franchisee: _______________
[SIGNATURE]                    [SIGNATURE]`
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

This Investment Agreement is between [COMPANY] and [INVESTOR] for an equity investment.

1. INVESTMENT
Investor agrees to invest $[AMOUNT] in exchange for [PERCENTAGE]% equity in Company.

2. USE OF FUNDS
Investment proceeds shall be used for [SPECIFIED PURPOSES].

3. INVESTOR RIGHTS
- Board representation
- Information rights
- Anti-dilution protection
- Liquidation preferences

4. REPRESENTATIONS AND WARRANTIES
Company represents that all material information has been disclosed.

Company: _________________    Investor: _________________
[SIGNATURE]                    [SIGNATURE]`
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

This Agreement is between [SERVICE PROVIDER] and [CLIENT] for professional services.

1. SCOPE OF SERVICES
Professional shall provide [SPECIFIC SERVICES] including:
- [Service 1]
- [Service 2]
- [Service 3]

2. FEES AND BILLING
- Hourly rate: $[RATE]
- Retainer: $[AMOUNT]
- Expenses reimbursed at cost

3. PROFESSIONAL STANDARDS
Services performed in accordance with professional standards and applicable law.

4. CONFIDENTIALITY
All client information maintained in strict confidence per professional ethics.

Service Provider: ___________    Client: ___________
[SIGNATURE]                     [SIGNATURE]`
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

This Strategic Partnership Agreement establishes a long-term partnership between [PARTNER 1] and [PARTNER 2].

1. PARTNERSHIP OBJECTIVES
- Market expansion and development
- Technology sharing and innovation
- Resource optimization
- Competitive advantage

2. COLLABORATION AREAS
- Joint marketing initiatives
- Shared research and development
- Cross-selling opportunities
- Knowledge transfer

3. GOVERNANCE
- Partnership steering committee
- Regular review meetings
- Performance metrics

4. INTELLECTUAL PROPERTY
Each party retains ownership of pre-existing IP; joint IP shared as agreed.

Partner 1: ________________    Partner 2: ________________
[SIGNATURE]                    [SIGNATURE]`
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
    // Navigate to contract editor with template content
    navigate('/contracts/editor', { 
      state: { 
        templateContent: template.content,
        templateName: template.name,
        templateId: template.id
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
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'confidentiality':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'service':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'supply':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'partnership':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'licensing':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'finance':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'employment':
        return <UserCheck size={20} className="text-blue-600" />;
      case 'confidentiality':
        return <Shield size={20} className="text-red-600" />;
      case 'service':
        return <Building size={20} className="text-green-600" />;
      case 'supply':
        return <TrendingUp size={20} className="text-orange-600" />;
      case 'partnership':
        return <Handshake size={20} className="text-purple-600" />;
      case 'licensing':
        return <FileText size={20} className="text-indigo-600" />;
      case 'finance':
        return <CreditCard size={20} className="text-emerald-600" />;
      default:
        return <FileText size={20} className="text-gray-600" />;
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Contract Templates</h1>
              <p className="text-gray-600 mt-2">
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
                    <p className="text-sm font-medium text-gray-600">Total Templates</p>
                    <p className="text-2xl font-bold text-gray-900">{contractTemplateData.length}</p>
                  </div>
                  <FileText className="h-8 w-8 text-gray-600" />
                </div>
              </CardContent>
            </Card>

            {Object.entries(categoryStats).map(([category, count]) => (
              <Card key={category}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 capitalize">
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
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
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
            <Card key={template.id} className="hover:shadow-lg transition-shadow duration-300 border border-gray-200">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-gray-100 p-3 rounded-lg">
                      {getCategoryIcon(template.category)}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg font-semibold text-gray-900 line-clamp-2">
                        {template.name}
                      </CardTitle>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge className={`text-xs px-2 py-1 ${getCategoryColor(template.category)}`}>
                          {template.category}
                        </Badge>
                        {template.starred && (
                          <Star size={16} className="text-yellow-500 fill-yellow-500" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600 line-clamp-3">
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

                <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t">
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
            <FileText size={64} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
            <p className="text-gray-500">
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
    </Layout>
  );
};

export default ContractTemplates;
