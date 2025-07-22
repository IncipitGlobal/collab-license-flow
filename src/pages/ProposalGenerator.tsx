
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Download, Eye, Building, Laptop, Bot, Sparkles } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const ProposalGenerator = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<'executive' | 'modern'>('executive');
  const [previewMode, setPreviewMode] = useState(false);
  const [projectData, setProjectData] = useState({
    title: 'Strategic Licensing Partnership',
    description: 'Comprehensive licensing agreement for intellectual property commercialization',
    industry: 'Technology',
    budget: '$2,500,000',
    timeline: '18 months'
  });

  const handleTemplateSelect = (template: 'executive' | 'modern') => {
    setSelectedTemplate(template);
    toast({
      title: `${template === 'executive' ? 'Executive' : 'Modern'} Template Selected`,
      description: `Switched to ${template} template with optimized design and content structure.`
    });
  };

  const handleGenerateProposal = () => {
    toast({
      title: "Proposal Generated",
      description: "Your proposal has been successfully generated with AI enhancements.",
    });
    setPreviewMode(true);
  };

  const handleDownload = () => {
    toast({
      title: "Downloading Proposal",
      description: "Your proposal is being prepared for download.",
    });
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Proposal Generator</h1>
            <p className="text-gray-500">Create professional proposals with AI assistance</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setPreviewMode(!previewMode)}>
              <Eye className="mr-2 h-4 w-4" />
              {previewMode ? 'Edit Mode' : 'Preview'}
            </Button>
            <Button onClick={handleDownload} className="bg-brand-purple hover:bg-brand-dark-purple">
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
          </div>
        </div>

        {!previewMode ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Configuration */}
            <div className="lg:col-span-2 space-y-6">
              {/* Template Selection */}
              <Card>
                <CardHeader>
                  <CardTitle>Template Selection</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card 
                      className={`cursor-pointer transition-all border-2 ${
                        selectedTemplate === 'executive' 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleTemplateSelect('executive')}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center mb-3">
                          <Building className="w-8 h-8 text-blue-600 mr-3" />
                          <div>
                            <h3 className="font-semibold">Executive Template</h3>
                            <Badge variant="secondary">Professional</Badge>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">
                          Clean, minimalist design optimized for C-level presentations. 
                          Focuses on strategic value and business impact.
                        </p>
                        <div className="space-y-2">
                          <div className="flex items-center text-xs text-gray-500">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                            Executive summary focused
                          </div>
                          <div className="flex items-center text-xs text-gray-500">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                            Financial projections
                          </div>
                          <div className="flex items-center text-xs text-gray-500">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                            Strategic alignment
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card 
                      className={`cursor-pointer transition-all border-2 ${
                        selectedTemplate === 'modern' 
                          ? 'border-purple-500 bg-purple-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => handleTemplateSelect('modern')}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center mb-3">
                          <Laptop className="w-8 h-8 text-purple-600 mr-3" />
                          <div>
                            <h3 className="font-semibold">Modern Template</h3>
                            <Badge variant="secondary">Tech-Focused</Badge>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">
                          Contemporary design with interactive elements and data visualizations. 
                          Perfect for technology and innovation proposals.
                        </p>
                        <div className="space-y-2">
                          <div className="flex items-center text-xs text-gray-500">
                            <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                            Visual data presentation
                          </div>
                          <div className="flex items-center text-xs text-gray-500">
                            <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                            Technology roadmap
                          </div>
                          <div className="flex items-center text-xs text-gray-500">
                            <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                            Innovation metrics
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>

              {/* Project Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Project Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="title">Project Title</Label>
                    <Input
                      id="title"
                      value={projectData.title}
                      onChange={(e) => setProjectData(prev => ({ ...prev, title: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={projectData.description}
                      onChange={(e) => setProjectData(prev => ({ ...prev, description: e.target.value }))}
                      rows={3}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="industry">Industry</Label>
                      <Select value={projectData.industry} onValueChange={(value) => setProjectData(prev => ({ ...prev, industry: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Technology">Technology</SelectItem>
                          <SelectItem value="Healthcare">Healthcare</SelectItem>
                          <SelectItem value="Finance">Finance</SelectItem>
                          <SelectItem value="Entertainment">Entertainment</SelectItem>
                          <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="budget">Budget</Label>
                      <Input
                        id="budget"
                        value={projectData.budget}
                        onChange={(e) => setProjectData(prev => ({ ...prev, budget: e.target.value }))}
                      />
                    </div>
                  </div>
                  <Button onClick={handleGenerateProposal} className="w-full bg-brand-purple hover:bg-brand-dark-purple">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Proposal
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - AI Assistant */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bot className="mr-2 h-5 w-5 text-blue-500" />
                    AI Assistant
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-sm text-gray-600">
                      Get AI-powered suggestions to enhance your proposal content and strategy.
                    </p>
                    <Button variant="outline" className="w-full">
                      <Sparkles className="mr-2 h-4 w-4" />
                      Get Content Suggestions
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          /* Preview Mode */
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center">
                <FileText className="mr-2 h-5 w-5" />
                Proposal Preview - {selectedTemplate === 'executive' ? 'Executive' : 'Modern'} Template
              </CardTitle>
              <Badge variant={selectedTemplate === 'executive' ? 'default' : 'secondary'}>
                {selectedTemplate === 'executive' ? 'Executive' : 'Modern'}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 p-8 rounded-lg min-h-96">
                <h2 className="text-2xl font-bold mb-4">{projectData.title}</h2>
                <p className="text-gray-600 mb-6">{projectData.description}</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold">Industry</h4>
                    <p className="text-gray-600">{projectData.industry}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold">Budget</h4>
                    <p className="text-gray-600">{projectData.budget}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default ProposalGenerator;
