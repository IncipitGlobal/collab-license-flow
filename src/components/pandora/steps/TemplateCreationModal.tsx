
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, FileText, Code, Eye, Wand2, Sparkles, Save } from 'lucide-react';

interface TemplateCreationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (template: any) => void;
  editingTemplate?: any;
}

export const TemplateCreationModal: React.FC<TemplateCreationModalProps> = ({ 
  isOpen, 
  onClose, 
  onSave, 
  editingTemplate 
}) => {
  const [templateData, setTemplateData] = useState({
    name: '',
    category: '',
    description: '',
    content: '',
    variables: [],
    conditions: '',
    aiGenerated: false
  });

  const [newVariable, setNewVariable] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Load editing template data
  useEffect(() => {
    if (editingTemplate) {
      setTemplateData({
        name: editingTemplate.name || '',
        category: editingTemplate.category || '',
        description: editingTemplate.description || '',
        content: editingTemplate.content || '',
        variables: editingTemplate.variables || [],
        conditions: editingTemplate.conditions || '',
        aiGenerated: editingTemplate.aiGenerated || false
      });
    } else {
      setTemplateData({
        name: '',
        category: '',
        description: '',
        content: '',
        variables: [],
        conditions: '',
        aiGenerated: false
      });
    }
  }, [editingTemplate]);

  const templateCategories = [
    { id: 'financial', name: 'Financial Terms' },
    { id: 'geographic', name: 'Geographic/Territory' },
    { id: 'performance', name: 'Performance Metrics' },
    { id: 'compliance', name: 'Compliance & Legal' },
    { id: 'partnership', name: 'Partnership Terms' },
    { id: 'technical', name: 'Technical Specifications' }
  ];

  const sampleTemplates = {
    financial: {
      name: 'Royalty Rate Adjustment',
      content: `AMENDMENT TO LICENSING AGREEMENT

Article [X]: ROYALTY ADJUSTMENT

Effective [effectiveDate], the royalty rate for [assetName] shall be adjusted as follows:

Current Rate: [currentRate]%
New Rate: [newRate]%
Justification: [justification]

This adjustment applies to all revenue generated from [effectiveDate] onwards in the following territories: [territories].

The parties acknowledge that this amendment is made in accordance with Section [sectionReference] of the original agreement.

Signatures:
_________________    _________________
[licensorName]       [licenseName]
Date: [signatureDate]`,
      variables: ['effectiveDate', 'assetName', 'currentRate', 'newRate', 'justification', 'territories', 'sectionReference', 'licensorName', 'licenseName', 'signatureDate']
    },
    geographic: {
      name: 'Territory Expansion',
      content: `AMENDMENT TO LICENSING AGREEMENT

Article [X]: TERRITORY EXPANSION

The Licensed Territory is hereby expanded to include the following additional territories:

New Territories: [newTerritories]
Effective Date: [effectiveDate]
Local Compliance Requirements: [complianceRequirements]
Market Entry Conditions: [entryConditions]

Exclusions within new territories: [exclusions]

Revenue sharing for new territories: [revenueShare]%
Minimum performance requirements: [minPerformance]

This expansion is subject to the following conditions:
- [condition1]
- [condition2]
- [condition3]`,
      variables: ['newTerritories', 'effectiveDate', 'complianceRequirements', 'entryConditions', 'exclusions', 'revenueShare', 'minPerformance', 'condition1', 'condition2', 'condition3']
    },
    compliance: {
      name: 'Compliance Update',
      content: `AMENDMENT TO LICENSING AGREEMENT

Article [X]: COMPLIANCE REQUIREMENTS UPDATE

Due to regulatory changes in [jurisdiction], the following compliance requirements are hereby updated:

New Requirements:
1. [requirement1]
2. [requirement2]
3. [requirement3]

Implementation Timeline:
- Phase 1: [phase1Date] - [phase1Description]
- Phase 2: [phase2Date] - [phase2Description]
- Full Compliance: [fullComplianceDate]

Penalties for non-compliance: [penalties]
Audit frequency: [auditFrequency]`,
      variables: ['jurisdiction', 'requirement1', 'requirement2', 'requirement3', 'phase1Date', 'phase1Description', 'phase2Date', 'phase2Description', 'fullComplianceDate', 'penalties', 'auditFrequency']
    }
  };

  const handleAddVariable = () => {
    if (newVariable && !templateData.variables.includes(newVariable)) {
      setTemplateData(prev => ({
        ...prev,
        variables: [...prev.variables, newVariable]
      }));
      setNewVariable('');
    }
  };

  const handleRemoveVariable = (variable: string) => {
    setTemplateData(prev => ({
      ...prev,
      variables: prev.variables.filter(v => v !== variable)
    }));
  };

  const handleAIGenerate = async () => {
    if (!templateData.category) return;
    
    setIsGenerating(true);
    
    // Simulate AI generation delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (sampleTemplates[templateData.category as keyof typeof sampleTemplates]) {
      const sample = sampleTemplates[templateData.category as keyof typeof sampleTemplates];
      setTemplateData(prev => ({
        ...prev,
        name: sample.name,
        content: sample.content,
        variables: sample.variables,
        aiGenerated: true
      }));
    }
    
    setIsGenerating(false);
  };

  const handleSave = () => {
    const templateToSave = {
      ...templateData,
      id: editingTemplate?.id || Date.now().toString(),
      createdAt: editingTemplate?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    onSave(templateToSave);
    onClose();
    
    // Reset form
    setTemplateData({
      name: '',
      category: '',
      description: '',
      content: '',
      variables: [],
      conditions: '',
      aiGenerated: false
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-green-600" />
            {editingTemplate ? 'Edit Amendment Template' : 'Create New Amendment Template'}
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="content">Template Content</TabsTrigger>
            <TabsTrigger value="variables">Variables</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label>Template Name</Label>
                  <Input
                    placeholder="e.g., Standard Royalty Adjustment"
                    value={templateData.name}
                    onChange={(e) => setTemplateData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>

                <div>
                  <Label>Category</Label>
                  <Select value={templateData.category} onValueChange={(value) => setTemplateData(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select template category" />
                    </SelectTrigger>
                    <SelectContent>
                      {templateCategories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Description</Label>
                  <Textarea
                    placeholder="Describe when and how this template should be used..."
                    value={templateData.description}
                    onChange={(e) => setTemplateData(prev => ({ ...prev, description: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="relative">
                        <Wand2 className="w-8 h-8 text-purple-600" />
                        {isGenerating && (
                          <Sparkles className="w-4 h-4 text-yellow-500 absolute -top-1 -right-1 animate-pulse" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-medium">AI Template Generation</h4>
                        <p className="text-sm text-muted-foreground">
                          {isGenerating ? 'Generating template...' : 'Let AI create a template for you'}
                        </p>
                      </div>
                    </div>
                    <Button 
                      onClick={handleAIGenerate}
                      disabled={!templateData.category || isGenerating}
                      className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50"
                    >
                      {isGenerating ? (
                        <>
                          <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Wand2 className="w-4 h-4 mr-2" />
                          Generate Template with AI
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>

                {templateData.aiGenerated && (
                  <Card className="bg-green-50 border-green-200">
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          <Sparkles className="w-3 h-3 mr-1" />
                          AI Generated
                        </Badge>
                        <span className="text-sm text-green-700">Template generated successfully!</span>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            <div>
              <Label>Template Content</Label>
              <p className="text-sm text-muted-foreground mb-2">
                Use [variableName] syntax for dynamic content that will be replaced when the template is used.
              </p>
              <Textarea
                className="min-h-[400px] font-mono text-sm"
                placeholder="Enter your amendment template content here..."
                value={templateData.content}
                onChange={(e) => setTemplateData(prev => ({ ...prev, content: e.target.value }))}
              />
            </div>

            <div>
              <Label>Conditional Logic (Optional)</Label>
              <Textarea
                placeholder="Define conditions for when this template should be applied..."
                value={templateData.conditions}
                onChange={(e) => setTemplateData(prev => ({ ...prev, conditions: e.target.value }))}
              />
            </div>
          </TabsContent>

          <TabsContent value="variables" className="space-y-6">
            <div>
              <Label>Template Variables</Label>
              <p className="text-sm text-muted-foreground mb-4">
                Define variables that will be filled in when the template is used. Variables are referenced in the template content using [variableName] syntax.
              </p>
              
              <div className="flex gap-2 mb-4">
                <Input
                  placeholder="Variable name (e.g., effectiveDate)"
                  value={newVariable}
                  onChange={(e) => setNewVariable(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddVariable()}
                />
                <Button onClick={handleAddVariable} disabled={!newVariable}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Variable
                </Button>
              </div>

              <div className="space-y-2">
                <Label>Current Variables ({templateData.variables.length})</Label>
                <div className="flex flex-wrap gap-2">
                  {templateData.variables.map((variable) => (
                    <Badge key={variable} variant="secondary" className="flex items-center gap-1">
                      [{variable}]
                      <button
                        onClick={() => handleRemoveVariable(variable)}
                        className="ml-1 text-red-500 hover:text-red-700"
                      >
                        ×
                      </button>
                    </Badge>
                  ))}
                </div>
                {templateData.variables.length === 0 && (
                  <p className="text-sm text-muted-foreground">No variables defined yet.</p>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="preview" className="space-y-6">
            <div>
              <Label>Template Preview</Label>
              <Card className="mt-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    {templateData.name || 'Untitled Template'}
                  </CardTitle>
                  <div className="flex gap-2">
                    <Badge variant="outline">{templateData.category}</Badge>
                    {templateData.aiGenerated && (
                      <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                        <Sparkles className="w-3 h-3 mr-1" />
                        AI Generated
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <pre className="whitespace-pre-wrap text-sm">
                      {templateData.content || 'No content defined yet.'}
                    </pre>
                  </div>
                  {templateData.variables.length > 0 && (
                    <div className="mt-4">
                      <h4 className="font-medium mb-2">Variables to be filled:</h4>
                      <div className="flex flex-wrap gap-1">
                        {templateData.variables.map((variable) => (
                          <Badge key={variable} variant="outline" className="text-xs">
                            [{variable}]
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-between pt-6 border-t">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
            <Save className="w-4 h-4 mr-2" />
            {editingTemplate ? 'Update Template' : 'Create Template'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
