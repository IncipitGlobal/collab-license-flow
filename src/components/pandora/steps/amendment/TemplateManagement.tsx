import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { 
  FileText, 
  Plus, 
  Edit, 
  Copy, 
  Trash2, 
  Wand2, 
  CheckCircle,
  Clock,
  Users,
  Settings,
  Eye,
  Download,
  Upload,
  Search,
  Filter,
  Star,
  StarOff,
  History,
  Code,
  Play,
  Save,
  Tag,
  Globe,
  Lock,
  Unlock,
  AlertCircle,
  Zap,
  Database,
  GitBranch,
  TestTube,
  Brain,
  DollarSign
} from 'lucide-react';
import { toast } from 'sonner';

interface Template {
  id: string;
  name: string;
  category: string;
  description: string;
  content: string;
  variables: string[];
  status: 'active' | 'draft' | 'archived' | 'testing';
  usage: number;
  lastUsed: string;
  version: string;
  author: string;
  isPublic: boolean;
  isFavorite: boolean;
  tags: string[];
  createdDate: string;
  lastModified: string;
  approvals: number;
  rating: number;
  conditions: string[];
  triggers: string[];
  complexity: 'simple' | 'intermediate' | 'advanced';
}

interface TemplateManagementProps {
  onCreateTemplate: (template: any) => void;
}

export const TemplateManagement: React.FC<TemplateManagementProps> = ({ onCreateTemplate }) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showTestModal, setShowTestModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('usage');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  const [newTemplate, setNewTemplate] = useState({
    name: '',
    category: '',
    description: '',
    content: '',
    variables: [] as string[],
    tags: [] as string[],
    isPublic: false,
    conditions: [] as string[],
    triggers: [] as string[]
  });

  const [testResults, setTestResults] = useState<any>(null);

  // Enhanced mock template data
  const templates: Template[] = [
    {
      id: 'temp-001',
      name: 'Standard Royalty Adjustment',
      category: 'Financial',
      description: 'Automatically adjust royalty rates based on performance thresholds',
      status: 'active',
      usage: 23,
      lastUsed: '2024-06-15',
      version: '2.1',
      author: 'AI System',
      isPublic: true,
      isFavorite: false,
      tags: ['royalty', 'performance', 'automatic'],
      createdDate: '2024-01-15',
      lastModified: '2024-06-10',
      approvals: 15,
      rating: 4.8,
      complexity: 'intermediate',
      variables: ['current_rate', 'new_rate', 'territory', 'effective_date', 'threshold_amount'],
      conditions: ['revenue > threshold', 'compliance_score >= 85'],
      triggers: ['monthly_review', 'threshold_exceeded'],
      content: "ROYALTY RATE ADJUSTMENT AMENDMENT\n\nThis amendment adjusts the royalty rate from {{current_rate}}% to {{new_rate}}% for territory {{territory}} effective {{effective_date}}.\n\nTRIGGER CONDITIONS:\n- Revenue threshold of ${{threshold_amount}} has been exceeded\n- Performance metrics meet established criteria\n- Compliance score maintained above 85%\n\nADJUSTMENT DETAILS:\nPrevious Rate: {{current_rate}}%\nNew Rate: {{new_rate}}%\nTerritory: {{territory}}\nEffective Date: {{effective_date}}\n\nThis adjustment is made in accordance with Section 4.2 of the original agreement and shall remain in effect until the next scheduled review.\n\nAUTHORIZATIONS:\n{{signature_block}}"
    },
    {
      id: 'temp-002',
      name: 'Territory Expansion Authorization',
      category: 'Territorial',
      description: 'Approve expansion into new territories when conditions are met',
      status: 'active',
      usage: 8,
      lastUsed: '2024-06-10',
      version: '1.5',
      author: 'Legal Team',
      isPublic: true,
      isFavorite: true,
      tags: ['territory', 'expansion', 'geographic'],
      createdDate: '2024-02-01',
      lastModified: '2024-05-20',
      approvals: 8,
      rating: 4.6,
      complexity: 'advanced',
      variables: ['new_territory', 'market_penetration', 'compliance_score', 'investment_amount'],
      conditions: ['market_penetration >= 60%', 'compliance_score >= 90%'],
      triggers: ['quarterly_review', 'market_analysis_complete'],
      content: "TERRITORY EXPANSION AMENDMENT\n\nAuthorization for expansion into {{new_territory}} based on:\n- Market penetration: {{market_penetration}}%\n- Compliance score: {{compliance_score}}%\n- Required investment: ${{investment_amount}}\n\nEXPANSION CRITERIA MET:\n✓ Market Analysis Complete\n✓ Regulatory Compliance Verified\n✓ Financial Capacity Confirmed\n✓ Strategic Alignment Validated\n\nEffective Date: {{effective_date}}\nAdditional Terms: Standard territorial terms apply as per Schedule B.\n\nRISK ASSESSMENT:\nMarket Risk: Low\nRegulatory Risk: Medium\nCompetitive Risk: Low\n\n{{signature_block}}"
    },
    {
      id: 'temp-003',
      name: 'Partnership Suspension Notice',
      category: 'Partnership',
      description: 'Suspend partnership operations due to compliance violations',
      status: 'draft',
      usage: 2,
      lastUsed: '2024-05-28',
      version: '1.0',
      author: 'Compliance Team',
      isPublic: false,
      isFavorite: false,
      tags: ['suspension', 'compliance', 'violation'],
      createdDate: '2024-03-10',
      lastModified: '2024-05-28',
      approvals: 2,
      rating: 4.2,
      complexity: 'advanced',
      variables: ['partner_name', 'violation_type', 'suspension_period', 'reinstatement_conditions'],
      conditions: ['compliance_score < 70%', 'violation_severity >= high'],
      triggers: ['compliance_alert', 'manual_review'],
      content: "PARTNERSHIP SUSPENSION AMENDMENT\n\nNOTICE OF TEMPORARY SUSPENSION\nPartnership agreement with {{partner_name}} is hereby temporarily suspended.\n\nVIOLATION DETAILS:\nType: {{violation_type}}\nSeverity: High\nImpact Assessment: Significant operational risk\n\nSUSPENSION TERMS:\nDuration: {{suspension_period}} days\nEffective Date: {{effective_date}}\n\nREINSTATEMENT CONDITIONS:\n{{reinstatement_conditions}}\n- Compliance score above 85% for 30 consecutive days\n- Completion of remedial training program\n- Third-party audit clearance\n\nESCALATION PATH:\nDay 30: Review meeting scheduled\nDay 60: Final decision on partnership continuation\nDay 90: Agreement termination if conditions not met\n\n{{signature_block}}"
    },
    {
      id: 'temp-004',
      name: 'Performance Bonus Trigger',
      category: 'Financial',
      description: 'Award performance bonuses when targets are exceeded',
      status: 'active',
      usage: 15,
      lastUsed: '2024-06-12',
      version: '1.8',
      author: 'Finance Team',
      isPublic: true,
      isFavorite: true,
      tags: ['bonus', 'performance', 'incentive'],
      createdDate: '2024-01-20',
      lastModified: '2024-06-01',
      approvals: 12,
      rating: 4.9,
      complexity: 'simple',
      variables: ['bonus_amount', 'performance_metric', 'target_exceeded', 'calculation_method'],
      conditions: ['performance > target * 1.1', 'contract_compliance = true'],
      triggers: ['quarter_end', 'performance_review'],
      content: "PERFORMANCE BONUS AMENDMENT\n\nBONUS AWARD NOTIFICATION\nPerformance bonus of ${{bonus_amount}} awarded for exceeding {{performance_metric}} target by {{target_exceeded}}%.\n\nCALCULATION METHOD:\n{{calculation_method}}\n\nPERFORMANCE SUMMARY:\nTarget: {{original_target}}\nAchieved: {{actual_performance}}\nExcess: {{target_exceeded}}%\nBonus Rate: {{bonus_rate}}%\n\nPAYMENT TERMS:\nAmount: ${{bonus_amount}}\nPayment Date: Within 30 days of quarter end\nTax Implications: Subject to standard withholding\n\nELIGIBILITY CONFIRMATION:\n✓ Active partner in good standing\n✓ All compliance requirements met\n✓ Performance metrics verified\n✓ Agreement terms satisfied\n\n{{signature_block}}"
    },
    {
      id: 'temp-005',
      name: 'AI-Powered Risk Assessment',
      category: 'Risk Management',
      description: 'Automatically assess and respond to partnership risks',
      status: 'testing',
      usage: 0,
      lastUsed: 'Never',
      version: '0.5-beta',
      author: 'AI Development Team',
      isPublic: false,
      isFavorite: false,
      tags: ['ai', 'risk', 'automated', 'beta'],
      createdDate: '2024-06-01',
      lastModified: '2024-06-15',
      approvals: 0,
      rating: 0,
      complexity: 'advanced',
      variables: ['risk_score', 'risk_factors', 'mitigation_steps', 'ai_confidence'],
      conditions: ['ai_confidence >= 85%', 'risk_score_change >= 10%'],
      triggers: ['daily_scan', 'risk_threshold_breach'],
      content: "AI RISK ASSESSMENT AMENDMENT\n\nAUTOMATED RISK EVALUATION\nAI Risk Score: {{risk_score}}/100\nConfidence Level: {{ai_confidence}}%\nAssessment Date: {{assessment_date}}\n\nIDENTIFIED RISK FACTORS:\n{{risk_factors}}\n\nRISK CATEGORIZATION:\nFinancial Risk: {{financial_risk_level}}\nOperational Risk: {{operational_risk_level}}\nCompliance Risk: {{compliance_risk_level}}\nStrategic Risk: {{strategic_risk_level}}\n\nRECOMMENDED MITIGATION STEPS:\n{{mitigation_steps}}\n\nAI ANALYSIS SUMMARY:\n{{ai_analysis_summary}}\n\nNEXT REVIEW: {{next_review_date}}\n\nNote: This is an AI-generated assessment. Human review recommended for high-risk situations.\n\n{{signature_block}}"
    }
  ];

  const templateCategories = [
    { value: 'financial', label: 'Financial Terms', icon: '💰', count: 2 },
    { value: 'territorial', label: 'Territory Management', icon: '🌍', count: 1 },
    { value: 'partnership', label: 'Partnership Relations', icon: '🤝', count: 1 },
    { value: 'compliance', label: 'Compliance & Legal', icon: '🛡️', count: 0 },
    { value: 'performance', label: 'Performance Management', icon: '📈', count: 0 },
    { value: 'risk', label: 'Risk Management', icon: '⚠️', count: 1 },
    { value: 'automated', label: 'AI Automated', icon: '🤖', count: 1 }
  ];

  // Filter and sort templates
  const filteredTemplates = useMemo(() => {
    let filtered = templates.filter(template => {
      const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = filterCategory === 'all' || 
                             template.category.toLowerCase() === filterCategory;
      
      const matchesStatus = filterStatus === 'all' || template.status === filterStatus;
      
      return matchesSearch && matchesCategory && matchesStatus;
    });

    // Sort templates
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'usage':
          return b.usage - a.usage;
        case 'rating':
          return b.rating - a.rating;
        case 'recent':
          return new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime();
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return filtered;
  }, [templates, searchTerm, filterCategory, filterStatus, sortBy]);

  // Extract variables from template content
  const extractVariables = (content: string): string[] => {
    const variableRegex = /\{\{([^}]+)\}\}/g;
    const variables: string[] = [];
    let match;
    
    while ((match = variableRegex.exec(content)) !== null) {
      if (!variables.includes(match[1].trim())) {
        variables.push(match[1].trim());
      }
    }
    
    return variables;
  };

  // Update variables when content changes
  const handleContentChange = (content: string) => {
    const variables = extractVariables(content);
    setNewTemplate(prev => ({ ...prev, content, variables }));
  };

  const handleCreateTemplate = () => {
    if (newTemplate.name && newTemplate.category && newTemplate.description) {
      const template = {
        ...newTemplate,
        id: 'temp-' + Date.now(),
        status: 'draft' as const,
        usage: 0,
        lastUsed: 'Never',
        version: '1.0',
        author: 'User',
        isFavorite: false,
        createdDate: new Date().toISOString(),
        lastModified: new Date().toISOString(),
        approvals: 0,
        rating: 0,
        complexity: 'simple' as const
      };
      
      onCreateTemplate(template);
      setNewTemplate({ 
        name: '', 
        category: '', 
        description: '', 
        content: '', 
        variables: [],
        tags: [],
        isPublic: false,
        conditions: [],
        triggers: []
      });
      setShowCreateModal(false);
      toast.success('Template created successfully!');
    }
  };

  const handleGenerateWithAI = async () => {
    setShowAIAssistant(true);
    toast.loading('AI is generating template content...');
    
    // Enhanced AI-generated content based on category
    setTimeout(() => {
      let aiContent = '';
      
      switch (newTemplate.category) {
        case 'financial':
          aiContent = "FINANCIAL AMENDMENT TEMPLATE\n\nThis amendment modifies the financial terms as follows:\n\nFINANCIAL ADJUSTMENTS:\nOriginal Amount: ${{original_amount}}\nNew Amount: ${{new_amount}}\nAdjustment Reason: {{adjustment_reason}}\nEffective Date: {{effective_date}}\n\nPAYMENT TERMS:\nPayment Schedule: {{payment_schedule}}\nDue Date: {{due_date}}\nLate Payment Penalty: {{penalty_rate}}%\n\nCONDITIONS:\n- {{condition_1}}\n- {{condition_2}}\n- All payments subject to standard terms\n\nAPPROVAL SIGNATURES:\n{{signature_block}}";
          break;
        case 'territorial':
          aiContent = "TERRITORIAL AMENDMENT TEMPLATE\n\nTerritory modification effective {{effective_date}}:\n\nTERRITORY CHANGES:\nOriginal Territory: {{original_territory}}\nNew Territory: {{new_territory}}\nExpansion Type: {{expansion_type}}\n\nMARKET ANALYSIS:\nPopulation: {{population}}\nMarket Size: ${{market_size}}\nCompetition Level: {{competition_level}}\n\nREQUIREMENTS:\n- {{requirement_1}}\n- {{requirement_2}}\n- Compliance with local regulations\n\n{{signature_block}}";
          break;
        default:
          aiContent = "AI GENERATED AMENDMENT TEMPLATE\n\nThis amendment modifies the agreement terms as follows:\n\nAMENDMENT DETAILS:\n{{amendment_details}}\n\nEFFECTIVE DATE: {{effective_date}}\nPARTIES AFFECTED: {{affected_parties}}\n\nCONDITIONS:\n- {{condition_1}}\n- {{condition_2}}\n- {{condition_3}}\n\nIMPLEMENTATION:\n{{implementation_steps}}\n\nThis amendment supersedes any conflicting provisions in the original agreement.\n\nSIGNATURES:\n{{signature_block}}";
      }
      
      setNewTemplate(prev => ({ ...prev, content: aiContent }));
      setShowAIAssistant(false);
      toast.success('AI template generated successfully!');
    }, 2500);
  };

  const handleTestTemplate = (template: Template) => {
    setSelectedTemplate(template);
    toast.loading('Running template tests...');
    
    // Simulate test execution
    setTimeout(() => {
      const mockTestResults = {
        passed: Math.random() > 0.3,
        executionTime: Math.floor(Math.random() * 500) + 100,
        coverage: Math.floor(Math.random() * 30) + 70,
        issues: Math.random() > 0.7 ? [
          'Variable validation needs improvement',
          'Consider adding error handling for edge cases'
        ] : [],
        recommendations: [
          'Template structure is well-formed',
          'All required variables are properly defined'
        ]
      };
      
      setTestResults(mockTestResults);
      setShowTestModal(true);
      toast.success('Template test completed!');
    }, 2000);
  };

  const handleEditTemplate = (template: Template) => {
    setSelectedTemplate(template);
    setNewTemplate({
      name: template.name,
      category: template.category,
      description: template.description,
      content: template.content,
      variables: template.variables,
      tags: template.tags,
      isPublic: template.isPublic,
      conditions: template.conditions,
      triggers: template.triggers
    });
    setShowEditModal(true);
  };

  const handleCloneTemplate = (template: Template) => {
    const clonedTemplate = {
      ...template,
      id: 'temp-' + Date.now(),
      name: template.name + ' (Copy)',
      status: 'draft' as const,
      usage: 0,
      lastUsed: 'Never',
      version: '1.0',
      createdDate: new Date().toISOString(),
      lastModified: new Date().toISOString(),
      approvals: 0,
      isFavorite: false
    };
    
    onCreateTemplate(clonedTemplate);
    toast.success('Template cloned successfully!');
  };

  const handleFavoriteToggle = (templateId: string) => {
    toast.success('Template favorite status updated!');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-success/10 text-success';
      case 'draft': return 'bg-warning/10 text-warning';
      case 'archived': return 'bg-muted text-muted-foreground';
      case 'testing': return 'bg-info/10 text-info';
      default: return 'bg-secondary/10 text-secondary';
    }
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'simple': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    const cat = templateCategories.find(c => c.value === category.toLowerCase());
    return cat?.icon || '📄';
  };

  return (
    <div className="space-y-6">
      {/* Header with Advanced Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold">Smart Template Engine</h3>
          <p className="text-muted-foreground">
            AI-powered amendment templates with advanced automation and testing
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setShowImportModal(true)}>
            <Upload className="w-4 h-4 mr-2" />
            Import
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button 
            onClick={() => setShowCreateModal(true)}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Template
          </Button>
        </div>
      </div>

      {/* Search and Filter Controls */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search templates by name, description, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger>
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {templateCategories.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.icon} {cat.label} ({cat.count})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="testing">Testing</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="usage">Most Used</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="recent">Recently Modified</SelectItem>
              <SelectItem value="name">Name A-Z</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Template Grid/List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="relative group hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{getCategoryIcon(template.category)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold truncate">{template.name}</h4>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="p-1 h-auto"
                        onClick={() => handleFavoriteToggle(template.id)}
                      >
                        {template.isFavorite ? 
                          <Star className="w-4 h-4 text-yellow-500 fill-current" /> : 
                          <StarOff className="w-4 h-4 text-muted-foreground" />
                        }
                      </Button>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge className={getStatusColor(template.status)} variant="secondary">
                        {template.status}
                      </Badge>
                      <Badge className={getComplexityColor(template.complexity)} variant="outline">
                        {template.complexity}
                      </Badge>
                      <span className="text-xs text-muted-foreground">v{template.version}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-1">
                  {template.isPublic ? 
                    <Globe className="w-4 h-4 text-blue-500" /> : 
                    <Lock className="w-4 h-4 text-muted-foreground" />
                  }
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground line-clamp-2">
                {template.description}
              </p>
              
              {/* Template Stats */}
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="text-center">
                  <div className="font-semibold text-lg">{template.usage}</div>
                  <div className="text-muted-foreground">Uses</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <Star className="w-3 h-3 fill-current text-yellow-500" />
                    <span className="font-semibold">{template.rating}</span>
                  </div>
                  <div className="text-muted-foreground">Rating</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-lg">{template.approvals}</div>
                  <div className="text-muted-foreground">Approvals</div>
                </div>
              </div>

              {/* Variables */}
              <div className="space-y-2">
                <div className="text-xs text-muted-foreground">Variables ({template.variables.length})</div>
                <div className="flex flex-wrap gap-1">
                  {template.variables.slice(0, 3).map((variable, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {variable}
                    </Badge>
                  ))}
                  {template.variables.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{template.variables.length - 3}
                    </Badge>
                  )}
                </div>
              </div>

              {/* Tags */}
              {template.tags.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs text-muted-foreground">Tags</div>
                  <div className="flex flex-wrap gap-1">
                    {template.tags.slice(0, 2).map((tag, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        <Tag className="w-2 h-2 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                    {template.tags.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{template.tags.length - 2}
                      </Badge>
                    )}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-xs"
                  onClick={() => {
                    setSelectedTemplate(template);
                    setShowPreviewModal(true);
                  }}
                >
                  <Eye className="w-3 h-3 mr-1" />
                  Preview
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-xs"
                  onClick={() => handleTestTemplate(template)}
                >
                  <TestTube className="w-3 h-3 mr-1" />
                  Test
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-xs"
                  onClick={() => handleEditTemplate(template)}
                >
                  <Edit className="w-3 h-3 mr-1" />
                  Edit
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-xs"
                  onClick={() => handleCloneTemplate(template)}
                >
                  <Copy className="w-3 h-3 mr-1" />
                  Clone
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Template Statistics Dashboard */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-purple-600">{templates.length}</div>
              <div className="text-sm text-muted-foreground">Total Templates</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">
                {templates.filter(t => t.status === 'active').length}
              </div>
              <div className="text-sm text-muted-foreground">Active</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">
                {templates.reduce((sum, t) => sum + t.usage, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Total Usage</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-yellow-600">
                {templates.filter(t => t.isFavorite).length}
              </div>
              <div className="text-sm text-muted-foreground">Favorites</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-600">
                {(templates.reduce((sum, t) => sum + t.rating, 0) / templates.length).toFixed(1)}
              </div>
              <div className="text-sm text-muted-foreground">Avg Rating</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-600">
                {templates.filter(t => t.status === 'testing').length}
              </div>
              <div className="text-sm text-muted-foreground">In Testing</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Create Template Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-6xl max-h-[90vh] overflow-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-600" />
                Smart Template Creator
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowCreateModal(false)}
              >
                ✕
              </Button>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="basic" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="basic">Basic Info</TabsTrigger>
                  <TabsTrigger value="content">Content</TabsTrigger>
                  <TabsTrigger value="advanced">Advanced</TabsTrigger>
                  <TabsTrigger value="preview">Preview</TabsTrigger>
                </TabsList>
                
                <TabsContent value="basic" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Template Name</Label>
                      <Input
                        placeholder="e.g., Standard Royalty Adjustment"
                        value={newTemplate.name}
                        onChange={(e) => setNewTemplate(prev => ({ ...prev, name: e.target.value }))}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label>Category</Label>
                      <Select 
                        value={newTemplate.category} 
                        onValueChange={(value) => setNewTemplate(prev => ({ ...prev, category: value }))}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {templateCategories.map((cat) => (
                            <SelectItem key={cat.value} value={cat.value}>
                              {cat.icon} {cat.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <Label>Description</Label>
                    <Textarea
                      placeholder="Describe when and how this template should be used..."
                      value={newTemplate.description}
                      onChange={(e) => setNewTemplate(prev => ({ ...prev, description: e.target.value }))}
                      rows={3}
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label>Tags (comma-separated)</Label>
                    <Input
                      placeholder="e.g., royalty, performance, automatic"
                      onChange={(e) => setNewTemplate(prev => ({ 
                        ...prev, 
                        tags: e.target.value.split(',').map(tag => tag.trim()).filter(Boolean)
                      }))}
                      className="mt-1"
                    />
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="public-template"
                      checked={newTemplate.isPublic}
                      onCheckedChange={(checked) => setNewTemplate(prev => ({ ...prev, isPublic: checked }))}
                    />
                    <Label htmlFor="public-template">Make template public</Label>
                  </div>
                </TabsContent>
                
                <TabsContent value="content" className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Template Content</Label>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleGenerateWithAI}
                      disabled={showAIAssistant}
                      className="text-purple-600 border-purple-200 hover:bg-purple-50"
                    >
                      <Wand2 className="w-4 h-4 mr-2" />
                      {showAIAssistant ? 'Generating...' : 'Generate with AI'}
                    </Button>
                  </div>
                  
                  <Textarea
                    placeholder="Enter your amendment template content. Use {{variable_name}} for dynamic content..."
                    value={newTemplate.content}
                    onChange={(e) => handleContentChange(e.target.value)}
                    rows={20}
                    className="font-mono text-sm"
                  />
                  
                  {newTemplate.variables.length > 0 && (
                    <div className="bg-green-50 p-3 rounded-lg">
                      <h4 className="font-medium text-green-900 mb-2">
                        Detected Variables ({newTemplate.variables.length})
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {newTemplate.variables.map((variable, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {variable}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="advanced" className="space-y-4">
                  <div>
                    <Label>Trigger Conditions</Label>
                    <Textarea
                      placeholder="Enter conditions that trigger this template (one per line)"
                      rows={4}
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label>Automation Triggers</Label>
                    <Textarea
                      placeholder="Enter automation triggers (one per line)"
                      rows={4}
                      className="mt-1"
                    />
                  </div>
                </TabsContent>
                
                <TabsContent value="preview" className="space-y-4">
                  <div className="bg-muted p-4 rounded-lg">
                    <h4 className="font-medium mb-2">Template Preview</h4>
                    <div className="whitespace-pre-wrap text-sm font-mono bg-background p-3 rounded border">
                      {newTemplate.content || 'No content to preview yet...'}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex justify-between mt-6 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCreateTemplate}
                  className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                  disabled={!newTemplate.name || !newTemplate.category || !newTemplate.description}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Create Template
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Edit Template Modal */}
      {showEditModal && selectedTemplate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-6xl max-h-[90vh] overflow-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Edit className="w-5 h-5 text-blue-600" />
                Edit Template: {selectedTemplate.name}
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowEditModal(false)}
              >
                ✕
              </Button>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="basic" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="basic">Basic Info</TabsTrigger>
                  <TabsTrigger value="content">Content</TabsTrigger>
                  <TabsTrigger value="advanced">Advanced</TabsTrigger>
                  <TabsTrigger value="preview">Preview</TabsTrigger>
                </TabsList>
                
                <TabsContent value="basic" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Template Name</Label>
                      <Input
                        value={newTemplate.name}
                        onChange={(e) => setNewTemplate(prev => ({ ...prev, name: e.target.value }))}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label>Category</Label>
                      <Select 
                        value={newTemplate.category} 
                        onValueChange={(value) => setNewTemplate(prev => ({ ...prev, category: value }))}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {templateCategories.map((cat) => (
                            <SelectItem key={cat.value} value={cat.value}>
                              {cat.icon} {cat.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <Label>Description</Label>
                    <Textarea
                      value={newTemplate.description}
                      onChange={(e) => setNewTemplate(prev => ({ ...prev, description: e.target.value }))}
                      rows={3}
                      className="mt-1"
                    />
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="edit-public-template"
                      checked={newTemplate.isPublic}
                      onCheckedChange={(checked) => setNewTemplate(prev => ({ ...prev, isPublic: checked }))}
                    />
                    <Label htmlFor="edit-public-template">Make template public</Label>
                  </div>
                </TabsContent>
                
                <TabsContent value="content" className="space-y-4">
                  <div>
                    <Label>Template Content</Label>
                    <Textarea
                      value={newTemplate.content}
                      onChange={(e) => handleContentChange(e.target.value)}
                      rows={20}
                      className="font-mono text-sm mt-1"
                    />
                  </div>
                </TabsContent>
                
                <TabsContent value="advanced" className="space-y-4">
                  <div>
                    <Label>Trigger Conditions</Label>
                    <Textarea
                      placeholder="Enter conditions that trigger this template (one per line)"
                      rows={4}
                      className="mt-1"
                    />
                  </div>
                </TabsContent>
                
                <TabsContent value="preview" className="space-y-4">
                  <div className="bg-muted p-4 rounded-lg">
                    <h4 className="font-medium mb-2">Template Preview</h4>
                    <div className="whitespace-pre-wrap text-sm font-mono bg-background p-3 rounded border">
                      {newTemplate.content}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex justify-between mt-6 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => setShowEditModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    toast.success('Template updated successfully!');
                    setShowEditModal(false);
                  }}
                  className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Test Modal */}
      {showTestModal && selectedTemplate && testResults && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TestTube className="w-5 h-5 text-blue-600" />
                Test Results: {selectedTemplate.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className={`p-4 rounded-lg ${testResults.passed ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                <div className="flex items-center gap-2 mb-2">
                  {testResults.passed ? 
                    <CheckCircle className="w-5 h-5 text-green-600" /> :
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  }
                  <span className={`font-semibold ${testResults.passed ? 'text-green-800' : 'text-red-800'}`}>
                    {testResults.passed ? 'All Tests Passed' : 'Tests Failed'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>Execution Time: {testResults.executionTime}ms</div>
                  <div>Coverage: {testResults.coverage}%</div>
                </div>
              </div>

              {testResults.issues.length > 0 && (
                <div>
                  <h4 className="font-semibold text-red-800 mb-2">Issues Found</h4>
                  <ul className="space-y-1">
                    {testResults.issues.map((issue: string, idx: number) => (
                      <li key={idx} className="text-sm text-red-700 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        {issue}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="font-semibold text-green-800 mb-2">Recommendations</h4>
                <ul className="space-y-1">
                  {testResults.recommendations.map((rec: string, idx: number) => (
                    <li key={idx} className="text-sm text-green-700 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="outline" onClick={() => setShowTestModal(false)} className="flex-1">
                  Close
                </Button>
                <Button onClick={() => toast.success('Test report downloaded!')} className="flex-1">
                  Download Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Preview Modal */}
      {showPreviewModal && selectedTemplate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-blue-600" />
                Template Preview: {selectedTemplate.name}
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPreviewModal(false)}
              >
                ✕
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><strong>Category:</strong> {selectedTemplate.category}</div>
                  <div><strong>Status:</strong> {selectedTemplate.status}</div>
                  <div><strong>Version:</strong> {selectedTemplate.version}</div>
                  <div><strong>Usage:</strong> {selectedTemplate.usage} times</div>
                </div>
                
                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-medium mb-2">Template Content</h4>
                  <div className="whitespace-pre-wrap text-sm font-mono bg-background p-3 rounded border max-h-96 overflow-auto">
                    {selectedTemplate.content}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium mb-2">Variables</h4>
                    <div className="flex flex-wrap gap-1">
                      {selectedTemplate.variables.map((variable, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {variable}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Tags</h4>
                    <div className="flex flex-wrap gap-1">
                      {selectedTemplate.tags.map((tag, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
