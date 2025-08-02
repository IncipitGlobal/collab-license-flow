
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

  // Enhanced template data with actual content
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

This Brand Licensing Agreement ("Agreement") is entered into as of [DATE], between [LICENSOR NAME], a [STATE] corporation ("Licensor"), and [LICENSEE NAME], a [STATE] corporation ("Licensee").

WHEREAS, Licensor owns and controls certain trademarks, trade names, and brand assets;
WHEREAS, Licensee desires to use such brand assets for commercial purposes;

NOW, THEREFORE, the parties agree as follows:

1. GRANT OF RIGHTS
Licensor grants Licensee a non-exclusive license to use the Licensed Marks in connection with the manufacture, marketing, and sale of Licensed Products.

2. TERRITORY
The territory for this license shall be [TERRITORY].

3. TERM
This Agreement shall commence on [START DATE] and continue for [TERM LENGTH].

4. ROYALTIES
Licensee shall pay Licensor a royalty of [PERCENTAGE]% of Net Sales.

5. QUALITY CONTROL
All Licensed Products must meet Licensor's quality standards.`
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

This Digital Content Distribution Agreement is entered into between [CONTENT OWNER] ("Owner") and [DISTRIBUTOR] ("Distributor").

1. CONTENT LICENSE
Owner grants Distributor the right to distribute the Content across digital platforms.

2. DISTRIBUTION CHANNELS
Content may be distributed through: streaming platforms, download stores, and mobile applications.

3. REVENUE SHARING
Net revenues shall be split [PERCENTAGE]% to Owner and [PERCENTAGE]% to Distributor.

4. REPORTING
Distributor shall provide monthly reports of sales and usage metrics.`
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
Licensee guarantees minimum annual royalty of $[AMOUNT].`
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
Parties will collaborate on marketing and business development initiatives.`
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
Both parties will cooperate in protecting the trademarks from infringement.`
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
Must comply with local laws and regulations in each territory.`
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
Software provided "as is" without warranties.`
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
Parties acknowledge relevant performing rights organizations.`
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
Each party retains ownership of their respective intellectual property.`
    },
    // New templates for Copyright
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

This Copyright Assignment Agreement transfers ownership of copyrighted works.

1. ASSIGNMENT OF RIGHTS
Creator assigns all copyright interest in the Work to Assignee.

2. WORK DESCRIPTION
The copyrighted work includes: [DETAILED DESCRIPTION].

3. CONSIDERATION
In consideration of $[AMOUNT], Creator transfers all rights.

4. WARRANTIES
Creator warrants they are the sole owner and have the right to assign.

5. MORAL RIGHTS
Creator waives moral rights to the extent permitted by law.`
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
Contractor warrants work is original and does not infringe third-party rights.`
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
License valid for academic year [YEAR] with renewal options.`
    },
    // New templates for Co-Branding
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
Success measured by agreed KPIs including reach, engagement, and conversions.`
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
Product revenues split according to contribution percentages.`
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
Non-exclusive arrangement allowing similar partnerships with competitors.`
    },
    // New templates for Services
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
Quality metrics and service level agreements.`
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
Data protection measures and compliance with privacy laws.`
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
Regular updates and patches included in maintenance fee.`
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
