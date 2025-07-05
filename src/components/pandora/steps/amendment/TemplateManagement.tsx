
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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
  Eye
} from 'lucide-react';

interface TemplateManagementProps {
  onCreateTemplate: (template: any) => void;
}

export const TemplateManagement: React.FC<TemplateManagementProps> = ({ onCreateTemplate }) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [newTemplate, setNewTemplate] = useState({
    name: '',
    category: '',
    description: '',
    content: '',
    variables: [] as string[]
  });

  // Mock template data
  const templates = [
    {
      id: 'temp-001',
      name: 'Standard Royalty Adjustment',
      category: 'Financial',
      description: 'Automatically adjust royalty rates based on performance thresholds',
      status: 'active',
      usage: 23,
      lastUsed: '2024-06-15',
      variables: ['royalty_rate', 'threshold_amount', 'territory'],
      content: `ROYALTY RATE ADJUSTMENT AMENDMENT

This amendment adjusts the royalty rate from {{current_rate}}% to {{new_rate}}% for territory {{territory}} effective {{effective_date}}.

Reason: Revenue threshold of ${{threshold_amount}} has been exceeded.

This adjustment is made in accordance with Section 4.2 of the original agreement.`
    },
    {
      id: 'temp-002',
      name: 'Territory Expansion Authorization',
      category: 'Territorial',
      description: 'Approve expansion into new territories when conditions are met',
      status: 'active',
      usage: 8,
      lastUsed: '2024-06-10',
      variables: ['new_territory', 'market_penetration', 'compliance_score'],
      content: `TERRITORY EXPANSION AMENDMENT

Authorization for expansion into {{new_territory}} based on:
- Market penetration: {{market_penetration}}%
- Compliance score: {{compliance_score}}%

Effective Date: {{effective_date}}
Additional Terms: Standard territorial terms apply as per Schedule B.`
    },
    {
      id: 'temp-003',
      name: 'Partnership Suspension Notice',
      category: 'Partnership',
      description: 'Suspend partnership operations due to compliance violations',
      status: 'draft',
      usage: 2,
      lastUsed: '2024-05-28',
      variables: ['partner_name', 'violation_type', 'suspension_period'],
      content: `PARTNERSHIP SUSPENSION AMENDMENT

Notice of temporary suspension of partnership agreement with {{partner_name}}.

Reason: {{violation_type}}
Suspension Period: {{suspension_period}} days
Reinstatement Conditions: Compliance score above 85% for 30 consecutive days.`
    },
    {
      id: 'temp-004',
      name: 'Performance Bonus Trigger',
      category: 'Financial',
      description: 'Award performance bonuses when targets are exceeded',
      status: 'active',
      usage: 15,
      lastUsed: '2024-06-12',
      variables: ['bonus_amount', 'performance_metric', 'target_exceeded'],
      content: `PERFORMANCE BONUS AMENDMENT

Performance bonus of ${{bonus_amount}} awarded for exceeding {{performance_metric}} target by {{target_exceeded}}%.

Payment Terms: Bonus payable within 30 days of quarter end.
Eligibility: All active partners in good standing.`
    }
  ];

  const templateCategories = [
    { value: 'financial', label: 'Financial Terms' },
    { value: 'territorial', label: 'Territory Management' },
    { value: 'partnership', label: 'Partnership Relations' },
    { value: 'compliance', label: 'Compliance & Legal' },
    { value: 'performance', label: 'Performance Management' }
  ];

  const handleCreateTemplate = () => {
    if (newTemplate.name && newTemplate.category && newTemplate.description) {
      onCreateTemplate({
        ...newTemplate,
        id: 'temp-' + Date.now(),
        status: 'draft',
        usage: 0,
        lastUsed: 'Never',
        createdDate: new Date().toISOString()
      });
      setNewTemplate({ name: '', category: '', description: '', content: '', variables: [] });
      setShowCreateModal(false);
    }
  };

  const handleGenerateWithAI = () => {
    setShowAIAssistant(true);
    // Mock AI-generated content
    setTimeout(() => {
      setNewTemplate(prev => ({
        ...prev,
        content: `AI GENERATED AMENDMENT TEMPLATE

This amendment modifies the terms of the agreement as follows:

{{amendment_details}}

Effective Date: {{effective_date}}
Parties Affected: {{affected_parties}}

Conditions:
- {{condition_1}}
- {{condition_2}}
- {{condition_3}}

This amendment supersedes any conflicting provisions in the original agreement.

Signatures:
{{signature_block}}`
      }));
      setShowAIAssistant(false);
    }, 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'archived': return 'bg-gray-100 text-gray-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'financial': return '💰';
      case 'territorial': return '🌍';
      case 'partnership': return '🤝';
      case 'compliance': return '🛡️';
      case 'performance': return '📈';
      default: return '📄';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Amendment Templates</h3>
          <p className="text-sm text-muted-foreground">
            Create and manage reusable amendment templates with AI assistance
          </p>
        </div>
        <Button 
          onClick={() => setShowCreateModal(true)}
          className="bg-purple-600 hover:bg-purple-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Template
        </Button>
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {templates.map((template) => (
          <Card key={template.id} className="relative">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{getCategoryIcon(template.category)}</span>
                    <div>
                      <h4 className="font-medium">{template.name}</h4>
                      <p className="text-xs text-muted-foreground">{template.category}</p>
                    </div>
                  </div>
                  <Badge className={getStatusColor(template.status)}>
                    {template.status}
                  </Badge>
                </div>

                <p className="text-sm text-muted-foreground">{template.description}</p>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Used {template.usage} times</span>
                  <span>Last used: {template.lastUsed}</span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {template.variables.slice(0, 3).map((variable, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {variable}
                    </Badge>
                  ))}
                  {template.variables.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{template.variables.length - 3} more
                    </Badge>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Eye className="w-3 h-3 mr-1" />
                    Preview
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Edit className="w-3 h-3 mr-1" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Copy className="w-3 h-3 mr-1" />
                    Clone
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Template Statistics */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardContent className="pt-6">
          <div className="grid grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-purple-600">{templates.length}</div>
              <div className="text-sm text-muted-foreground">Total Templates</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">
                {templates.filter(t => t.status === 'active').length}
              </div>
              <div className="text-sm text-muted-foreground">Active Templates</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">
                {templates.reduce((sum, t) => sum + t.usage, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Total Usage</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-600">5</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Create Template Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-600" />
                Create New Amendment Template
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
              <div className="grid grid-cols-4 gap-6">
                {/* Basic Info Tab */}
                <div className="col-span-1">
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">Basic Info</h4>
                      <div className="space-y-3">
                        <div>
                          <Label className="text-sm">Template Name</Label>
                          <Input
                            placeholder="e.g., Standard Royalty Adjustment"
                            value={newTemplate.name}
                            onChange={(e) => setNewTemplate(prev => ({ ...prev, name: e.target.value }))}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-sm">Category</Label>
                          <Select 
                            value={newTemplate.category} 
                            onValueChange={(value) => setNewTemplate(prev => ({ ...prev, category: value }))}
                          >
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select template category" />
                            </SelectTrigger>
                            <SelectContent>
                              {templateCategories.map((cat) => (
                                <SelectItem key={cat.value} value={cat.value}>
                                  {cat.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-sm">Description</Label>
                          <Textarea
                            placeholder="Describe when and how this template should be used..."
                            value={newTemplate.description}
                            onChange={(e) => setNewTemplate(prev => ({ ...prev, description: e.target.value }))}
                            rows={3}
                            className="mt-1"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Template Content */}
                <div className="col-span-2">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Template Content</h4>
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
                      placeholder="Enter your amendment template content here. Use {{variable_name}} for dynamic content..."
                      value={newTemplate.content}
                      onChange={(e) => setNewTemplate(prev => ({ ...prev, content: e.target.value }))}
                      rows={20}
                      className="font-mono text-sm"
                    />
                  </div>
                </div>

                {/* Variables & Preview */}
                <div className="col-span-1">
                  <div className="space-y-4">
                    <div className="bg-green-50 p-3 rounded-lg">
                      <h4 className="font-medium text-green-900 mb-2">Variables</h4>
                      <p className="text-xs text-green-700 mb-3">
                        Variables detected in your template:
                      </p>
                      <div className="space-y-1">
                        {['royalty_rate', 'territory', 'effective_date', 'threshold_amount'].map((variable, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs block w-fit">
                            {variable}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="bg-purple-50 p-3 rounded-lg">
                      <h4 className="font-medium text-purple-900 mb-2">AI Template Generation</h4>
                      <p className="text-xs text-purple-700 mb-3">
                        Let AI create a template for you based on your requirements
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full bg-purple-100 text-purple-700 border-purple-200"
                        onClick={handleGenerateWithAI}
                        disabled={showAIAssistant}
                      >
                        <Wand2 className="w-4 h-4 mr-2" />
                        Generate Template with AI
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-6 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCreateTemplate}
                  className="bg-green-600 hover:bg-green-700"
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
    </div>
  );
};
