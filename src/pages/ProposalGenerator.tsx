import React, { useState } from 'react';
import MainLayout from '@/components/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { 
  FileText, 
  Send, 
  Save, 
  Eye, 
  Download, 
  CheckCircle,
  AlertCircle,
  Calendar,
  DollarSign,
  User,
  Building,
  Target,
  Lightbulb,
  Bot,
  MessageSquare,
  Star,
  Clock,
  Zap,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ProposalTemplate {
  id: string;
  name: string;
  description: string;
  preview: string;
  style: 'standard' | 'modern' | 'executive' | 'creative';
  industry: string;
}

const proposalTemplates: ProposalTemplate[] = [
  {
    id: 'standard',
    name: 'Professional Standard',
    description: 'Clean, professional layout for general business proposals',
    preview: 'Traditional formatting with clear sections and professional typography',
    style: 'standard',
    industry: 'General'
  },
  {
    id: 'modern',
    name: 'Modern Digital',
    description: 'Contemporary design for tech and digital companies',
    preview: 'Modern styling with vibrant colors and engaging visuals',
    style: 'modern',
    industry: 'Technology'
  },
  {
    id: 'executive',
    name: 'Executive Premium',
    description: 'Sophisticated design for C-level presentations',
    preview: 'Premium styling with elegant layouts and executive appeal',
    style: 'executive',
    industry: 'Enterprise'
  },
  {
    id: 'creative',
    name: 'Creative Agency',
    description: 'Bold, innovative design for creative industries',
    preview: 'Artistic elements with unique layouts and creative flair',
    style: 'creative',
    industry: 'Creative'
  }
];

const ProposalGeneratorPage = () => {
  const [activeTab, setActiveTab] = useState('setup');
  const [selectedTemplate, setSelectedTemplate] = useState<ProposalTemplate | null>(null);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [proposalData, setProposalData] = useState({
    title: '',
    clientName: '',
    clientEmail: '',
    clientIndustry: '',
    projectType: '',
    projectDescription: '',
    timeline: '',
    budget: '',
    objectives: '',
    deliverables: '',
    terms: '',
    yourCompany: '',
    yourName: '',
    yourEmail: ''
  });

  const { toast } = useToast();

  const handleTemplateSelect = (template: ProposalTemplate) => {
    setSelectedTemplate(template);
    toast({
      title: "Template Selected",
      description: `${template.name} template has been applied to your proposal`
    });
  };

  const handleAIGenerate = async (field: string) => {
    setIsGenerating(true);
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const suggestions = {
      objectives: "• Deliver a comprehensive solution that exceeds client expectations\n• Establish long-term partnership and collaboration\n• Provide measurable ROI within 6 months\n• Implement industry best practices and innovations",
      deliverables: "• Project discovery and requirements analysis\n• Custom solution design and development\n• Testing, deployment, and go-live support\n• Training materials and documentation\n• 3 months of post-launch support",
      terms: "• 50% payment upon project commencement\n• 30% payment at milestone completion\n• 20% final payment upon project delivery\n• Net 30 payment terms\n• Change requests subject to additional fees"
    };
    
    setProposalData(prev => ({
      ...prev,
      [field]: suggestions[field as keyof typeof suggestions] || `AI-generated content for ${field}`
    }));
    
    setIsGenerating(false);
    toast({
      title: "AI Content Generated",
      description: `Smart content suggestions added to ${field}`
    });
  };

  const handleSmartAnalysis = () => {
    setShowAIAssistant(true);
    setAiSuggestion(`Based on your proposal for ${proposalData.clientName || 'the client'}, I recommend:
    
    • Increase your budget estimate by 15% to account for market rates
    • Add a risk mitigation section to address potential challenges
    • Include case studies from similar ${proposalData.clientIndustry || 'industry'} projects
    • Consider offering a phased approach for better client buy-in`);
  };

  const handleSaveProposal = () => {
    localStorage.setItem('proposal-draft', JSON.stringify(proposalData));
    toast({
      title: "Proposal Saved",
      description: "Your proposal has been saved as a draft and can be accessed later"
    });
  };

  const handleSendProposal = () => {
    if (!proposalData.title || !proposalData.clientName || !proposalData.clientEmail) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields before sending",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "Proposal Sent Successfully",
      description: `Your proposal has been sent to ${proposalData.clientEmail}. You'll receive a confirmation email shortly.`
    });
  };

  const getTemplatePreview = (style: string) => {
    const baseClasses = "border rounded-lg p-4 bg-white min-h-[120px]";
    
    switch (style) {
      case 'standard':
        return (
          <div className={baseClasses}>
            <div className="w-full h-6 bg-gray-300 rounded mb-3"></div>
            <div className="w-3/4 h-4 bg-gray-200 rounded mb-2"></div>
            <div className="w-1/2 h-4 bg-gray-200 rounded mb-4"></div>
            <div className="space-y-1">
              <div className="w-full h-3 bg-gray-100 rounded"></div>
              <div className="w-full h-3 bg-gray-100 rounded"></div>
              <div className="w-2/3 h-3 bg-gray-100 rounded"></div>
            </div>
          </div>
        );
      case 'modern':
        return (
          <div className={baseClasses}>
            <div className="w-full h-6 bg-gradient-to-r from-purple-400 to-blue-400 rounded mb-3"></div>
            <div className="w-3/4 h-4 bg-gray-200 rounded mb-2"></div>
            <div className="w-1/2 h-4 bg-purple-200 rounded mb-4"></div>
            <div className="space-y-1">
              <div className="w-full h-3 bg-purple-50 rounded"></div>
              <div className="w-full h-3 bg-blue-50 rounded"></div>
              <div className="w-2/3 h-3 bg-purple-100 rounded"></div>
            </div>
          </div>
        );
      case 'executive':
        return (
          <div className={baseClasses}>
            <div className="w-3/4 h-4 bg-gray-900 rounded mb-3"></div>
            <div className="w-1/2 h-4 bg-gray-200 rounded mb-2"></div>
            <div className="w-2/3 h-4 bg-gray-200 rounded mb-4"></div>
            <div className="space-y-2">
              <div className="w-full h-3 bg-gray-50 rounded"></div>
              <div className="w-full h-3 bg-gray-50 rounded"></div>
              <div className="w-1/2 h-6 bg-gray-900 rounded"></div>
            </div>
          </div>
        );
      case 'creative':
        return (
          <div className={baseClasses}>
            <div className="w-3/4 h-4 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 rounded mb-3"></div>
            <div className="w-1/2 h-4 bg-gray-200 rounded mb-2"></div>
            <div className="w-2/3 h-4 bg-gradient-to-r from-orange-300 to-pink-300 rounded mb-4"></div>
            <div className="space-y-1">
              <div className="w-full h-3 bg-gradient-to-r from-pink-100 to-purple-100 rounded"></div>
              <div className="w-full h-3 bg-gradient-to-r from-blue-100 to-indigo-100 rounded"></div>
              <div className="w-1/2 h-6 bg-gradient-to-r from-pink-300 to-purple-300 rounded"></div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">AI-Powered Proposal Generator</h1>
            <p className="text-muted-foreground mt-2">
              Create winning proposals with intelligent content suggestions and professional templates
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleSaveProposal}>
              <Save className="mr-2 h-4 w-4" />
              Save Draft
            </Button>
            <Button variant="outline" onClick={handleSmartAnalysis}>
              <Sparkles className="mr-2 h-4 w-4" />
              AI Analysis
            </Button>
            <Button onClick={handleSendProposal} className="bg-primary hover:bg-primary/90">
              <Send className="mr-2 h-4 w-4" />
              Send Proposal
            </Button>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center space-x-4 bg-muted/30 p-4 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              activeTab === 'setup' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              1
            </div>
            <span className="text-sm font-medium">Setup</span>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <div className="flex items-center space-x-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              activeTab === 'content' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              2
            </div>
            <span className="text-sm font-medium">Content</span>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <div className="flex items-center space-x-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              activeTab === 'templates' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              3
            </div>
            <span className="text-sm font-medium">Design</span>
          </div>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <div className="flex items-center space-x-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              activeTab === 'preview' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              4
            </div>
            <span className="text-sm font-medium">Preview</span>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="setup">Project Setup</TabsTrigger>
            <TabsTrigger value="content">Smart Content</TabsTrigger>
            <TabsTrigger value="templates">Design Templates</TabsTrigger>
            <TabsTrigger value="preview">Preview & Send</TabsTrigger>
          </TabsList>

          <TabsContent value="setup" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="h-5 w-5" />
                    Client Information
                  </CardTitle>
                  <CardDescription>
                    Tell us about your prospective client
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="clientName">Client Company Name</Label>
                    <Input
                      id="clientName"
                      value={proposalData.clientName}
                      onChange={(e) => setProposalData({...proposalData, clientName: e.target.value})}
                      placeholder="Acme Corporation"
                    />
                  </div>
                  <div>
                    <Label htmlFor="clientEmail">Client Email</Label>
                    <Input
                      id="clientEmail"
                      type="email"
                      value={proposalData.clientEmail}
                      onChange={(e) => setProposalData({...proposalData, clientEmail: e.target.value})}
                      placeholder="contact@acmecorp.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="clientIndustry">Industry</Label>
                    <Select value={proposalData.clientIndustry} onValueChange={(value) => setProposalData({...proposalData, clientIndustry: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select industry" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="retail">Retail</SelectItem>
                        <SelectItem value="manufacturing">Manufacturing</SelectItem>
                        <SelectItem value="education">Education</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Project Overview
                  </CardTitle>
                  <CardDescription>
                    Basic details about the proposed project
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="title">Proposal Title</Label>
                    <Input
                      id="title"
                      value={proposalData.title}
                      onChange={(e) => setProposalData({...proposalData, title: e.target.value})}
                      placeholder="Digital Transformation Initiative"
                    />
                  </div>
                  <div>
                    <Label htmlFor="projectType">Project Type</Label>
                    <Select value={proposalData.projectType} onValueChange={(value) => setProposalData({...proposalData, projectType: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select project type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="consulting">Consulting</SelectItem>
                        <SelectItem value="development">Software Development</SelectItem>
                        <SelectItem value="design">Design Services</SelectItem>
                        <SelectItem value="marketing">Marketing Campaign</SelectItem>
                        <SelectItem value="implementation">System Implementation</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="projectDescription">Brief Description</Label>
                    <Textarea
                      id="projectDescription"
                      value={proposalData.projectDescription}
                      onChange={(e) => setProposalData({...proposalData, projectDescription: e.target.value})}
                      placeholder="Brief overview of the project requirements and scope"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-end">
              <Button onClick={() => setActiveTab('content')}>
                Continue to Content
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="content" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Project Objectives
                  </CardTitle>
                  <CardDescription>
                    Define clear goals and success criteria
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    value={proposalData.objectives}
                    onChange={(e) => setProposalData({...proposalData, objectives: e.target.value})}
                    placeholder="What are the key objectives and goals for this project?"
                    rows={6}
                  />
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleAIGenerate('objectives')}
                    disabled={isGenerating}
                    className="w-full"
                  >
                    {isGenerating ? (
                      <>
                        <Clock className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Zap className="mr-2 h-4 w-4" />
                        Generate with AI
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5" />
                    Key Deliverables
                  </CardTitle>
                  <CardDescription>
                    Specific outcomes and deliverables
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    value={proposalData.deliverables}
                    onChange={(e) => setProposalData({...proposalData, deliverables: e.target.value})}
                    placeholder="List the specific deliverables and outcomes"
                    rows={6}
                  />
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleAIGenerate('deliverables')}
                    disabled={isGenerating}
                    className="w-full"
                  >
                    {isGenerating ? (
                      <>
                        <Clock className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Zap className="mr-2 h-4 w-4" />
                        Generate with AI
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Timeline & Budget
                  </CardTitle>
                  <CardDescription>
                    Project duration and investment
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="timeline">Project Timeline</Label>
                    <Input
                      id="timeline"
                      value={proposalData.timeline}
                      onChange={(e) => setProposalData({...proposalData, timeline: e.target.value})}
                      placeholder="8-12 weeks"
                    />
                  </div>
                  <div>
                    <Label htmlFor="budget">Investment Range</Label>
                    <Input
                      id="budget"
                      value={proposalData.budget}
                      onChange={(e) => setProposalData({...proposalData, budget: e.target.value})}
                      placeholder="$50,000 - $75,000"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Terms & Conditions
                  </CardTitle>
                  <CardDescription>
                    Payment terms and project conditions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    value={proposalData.terms}
                    onChange={(e) => setProposalData({...proposalData, terms: e.target.value})}
                    placeholder="Payment terms, conditions, and important details"
                    rows={4}
                  />
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleAIGenerate('terms')}
                    disabled={isGenerating}
                    className="w-full"
                  >
                    {isGenerating ? (
                      <>
                        <Clock className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Zap className="mr-2 h-4 w-4" />
                        Generate with AI
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setActiveTab('setup')}>
                Back to Setup
              </Button>
              <Button onClick={() => setActiveTab('templates')}>
                Continue to Design
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="templates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Choose Your Design Template</CardTitle>
                <CardDescription>Select a professional template that matches your style and industry</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {proposalTemplates.map((template) => (
                    <div 
                      key={template.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-all hover:shadow-lg ${
                        selectedTemplate?.id === template.id 
                          ? 'border-primary bg-primary/5 shadow-lg ring-2 ring-primary/20' 
                          : 'border-border hover:border-primary/50'
                      }`}
                      onClick={() => handleTemplateSelect(template)}
                    >
                      <div className="mb-4">
                        {getTemplatePreview(template.style)}
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold">{template.name}</h3>
                          {selectedTemplate?.id === template.id && (
                            <CheckCircle className="h-5 w-5 text-primary" />
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {template.description}
                        </p>
                        <Badge variant="outline" className="text-xs">
                          {template.industry}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setActiveTab('content')}>
                Back to Content
              </Button>
              <Button onClick={() => setActiveTab('preview')} disabled={!selectedTemplate}>
                Continue to Preview
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="preview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Proposal Preview</CardTitle>
                <CardDescription>
                  Review your proposal before sending to the client
                </CardDescription>
              </CardHeader>
              <CardContent>
                {selectedTemplate ? (
                  <div className={`proposal-preview ${selectedTemplate.style} bg-background border rounded-lg p-8 min-h-[600px]`}>
                    <div className="proposal-header mb-8">
                      <h1 className={`text-3xl font-bold mb-4 ${
                        selectedTemplate.style === 'executive' ? 'text-foreground' :
                        selectedTemplate.style === 'modern' ? 'text-primary' :
                        selectedTemplate.style === 'creative' ? 'bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent' :
                        'text-foreground'
                      }`}>
                        {proposalData.title || 'Proposal Title'}
                      </h1>
                      <div className="text-muted-foreground space-y-1">
                        <p>Prepared for: <span className="font-medium text-foreground">{proposalData.clientName || 'Client Name'}</span></p>
                        <p>Date: <span className="font-medium text-foreground">{new Date().toLocaleDateString()}</span></p>
                        <p>Project Type: <span className="font-medium text-foreground">{proposalData.projectType || 'Project Type'}</span></p>
                      </div>
                    </div>

                    <div className="proposal-content space-y-8">
                      <section>
                        <h2 className={`text-xl font-semibold mb-4 ${
                          selectedTemplate.style === 'modern' ? 'text-primary' :
                          selectedTemplate.style === 'creative' ? 'text-pink-600' :
                          'text-foreground'
                        }`}>
                          Project Overview
                        </h2>
                        <p className="text-muted-foreground leading-relaxed">
                          {proposalData.projectDescription || 'Project description will appear here...'}
                        </p>
                      </section>

                      <section>
                        <h2 className={`text-xl font-semibold mb-4 ${
                          selectedTemplate.style === 'modern' ? 'text-primary' :
                          selectedTemplate.style === 'creative' ? 'text-pink-600' :
                          'text-foreground'
                        }`}>
                          Objectives
                        </h2>
                        <div className="text-muted-foreground leading-relaxed whitespace-pre-line">
                          {proposalData.objectives || 'Project objectives will appear here...'}
                        </div>
                      </section>

                      <section>
                        <h2 className={`text-xl font-semibold mb-4 ${
                          selectedTemplate.style === 'modern' ? 'text-primary' :
                          selectedTemplate.style === 'creative' ? 'text-pink-600' :
                          'text-foreground'
                        }`}>
                          Deliverables
                        </h2>
                        <div className="text-muted-foreground leading-relaxed whitespace-pre-line">
                          {proposalData.deliverables || 'Project deliverables will appear here...'}
                        </div>
                      </section>

                      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="font-semibold text-foreground mb-2">Timeline</h3>
                          <p className="text-muted-foreground">{proposalData.timeline || 'Timeline TBD'}</p>
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-2">Investment</h3>
                          <p className="text-muted-foreground">{proposalData.budget || 'Budget TBD'}</p>
                        </div>
                      </section>

                      <section>
                        <h2 className={`text-xl font-semibold mb-4 ${
                          selectedTemplate.style === 'modern' ? 'text-primary' :
                          selectedTemplate.style === 'creative' ? 'text-pink-600' :
                          'text-foreground'
                        }`}>
                          Terms & Conditions
                        </h2>
                        <div className="text-muted-foreground leading-relaxed whitespace-pre-line">
                          {proposalData.terms || 'Terms and conditions will appear here...'}
                        </div>
                      </section>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <AlertCircle className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">Please select a template to preview your proposal</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setActiveTab('templates')}>
                Back to Design
              </Button>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleSaveProposal}>
                  <Save className="mr-2 h-4 w-4" />
                  Save Draft
                </Button>
                <Button onClick={handleSendProposal}>
                  <Send className="mr-2 h-4 w-4" />
                  Send Proposal
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* AI Assistant Dialog */}
        <Dialog open={showAIAssistant} onOpenChange={setShowAIAssistant}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-primary" />
                AI Proposal Assistant
              </DialogTitle>
              <DialogDescription>
                Smart recommendations to improve your proposal
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-2">AI Analysis Results</h4>
                    <p className="text-sm text-muted-foreground whitespace-pre-line">
                      {aiSuggestion}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowAIAssistant(false)}>
                  Close
                </Button>
                <Button onClick={() => {
                  setShowAIAssistant(false);
                  toast({
                    title: "Recommendations Applied",
                    description: "AI suggestions have been incorporated into your proposal"
                  });
                }}>
                  Apply Suggestions
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  );
};

export default ProposalGeneratorPage;
export { ProposalGeneratorPage as ProposalGenerator };