import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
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
  Lightbulb
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ProposalTemplate {
  id: string;
  name: string;
  description: string;
  preview: string;
  style: 'standard' | 'modern' | 'executive' | 'creative';
}

const proposalTemplates: ProposalTemplate[] = [
  {
    id: 'standard',
    name: 'Standard',
    description: 'Clean, professional layout suitable for most business proposals',
    preview: 'Standard business proposal with traditional formatting and clear sections',
    style: 'standard'
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Contemporary design with vibrant colors and modern typography',
    preview: 'Modern proposal design with contemporary styling and engaging visuals',
    style: 'modern'
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Sophisticated design for high-level executive presentations',
    preview: 'Executive-level proposal with premium styling and professional presentation',
    style: 'executive'
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold, creative design for innovative projects and creative industries',
    preview: 'Creative proposal design with unique layouts and artistic elements',
    style: 'creative'
  }
];

const ProposalGeneratorPage = () => {
  const [activeTab, setActiveTab] = useState('details');
  const [selectedTemplate, setSelectedTemplate] = useState<ProposalTemplate | null>(null);
  const [proposalData, setProposalData] = useState({
    title: '',
    clientName: '',
    clientEmail: '',
    projectDescription: '',
    timeline: '',
    budget: '',
    objectives: '',
    deliverables: '',
    terms: ''
  });

  const { toast } = useToast();

  const handleTemplateSelect = (template: ProposalTemplate) => {
    setSelectedTemplate(template);
    toast({
      title: "Template Selected",
      description: `${template.name} template has been applied to your proposal`
    });
  };

  const handleSaveProposal = () => {
    toast({
      title: "Proposal Saved",
      description: "Your proposal has been saved as a draft"
    });
  };

  const handleSendProposal = () => {
    toast({
      title: "Proposal Sent",
      description: "Your proposal has been sent to the client successfully"
    });
  };

  const getTemplatePreview = (style: string) => {
    switch (style) {
      case 'standard':
        return (
          <div className="border rounded-lg p-4 bg-white">
            <div className="w-full h-6 bg-gray-300 rounded mb-3"></div>
            <div className="w-3/4 h-4 bg-gray-200 rounded mb-2"></div>
            <div className="w-1/2 h-4 bg-gray-200 rounded mb-4"></div>
            <div className="w-full h-3 bg-gray-100 rounded mb-1"></div>
            <div className="w-full h-3 bg-gray-100 rounded mb-1"></div>
            <div className="w-2/3 h-3 bg-gray-100 rounded"></div>
          </div>
        );
      case 'modern':
        return (
          <div className="border rounded-lg p-4 bg-white">
            <div className="w-full h-6 bg-purple-400 rounded mb-3"></div>
            <div className="w-3/4 h-4 bg-gray-200 rounded mb-2"></div>
            <div className="w-1/2 h-4 bg-purple-200 rounded mb-4"></div>
            <div className="w-full h-3 bg-gray-100 rounded mb-1"></div>
            <div className="w-full h-3 bg-gray-100 rounded mb-1"></div>
            <div className="w-2/3 h-3 bg-purple-100 rounded"></div>
          </div>
        );
      case 'executive':
        return (
          <div className="border rounded-lg p-4 bg-white">
            <div className="w-3/4 h-4 bg-gray-900 rounded mb-3"></div>
            <div className="w-1/2 h-4 bg-gray-200 rounded mb-2"></div>
            <div className="w-2/3 h-4 bg-gray-200 rounded mb-4"></div>
            <div className="w-full h-3 bg-gray-100 rounded mb-1"></div>
            <div className="w-full h-3 bg-gray-100 rounded mb-3"></div>
            <div className="w-1/2 h-6 bg-gray-900 rounded"></div>
          </div>
        );
      case 'creative':
        return (
          <div className="border rounded-lg p-4 bg-white">
            <div className="w-3/4 h-4 bg-gradient-to-r from-pink-400 to-purple-400 rounded mb-3"></div>
            <div className="w-1/2 h-4 bg-gray-200 rounded mb-2"></div>
            <div className="w-2/3 h-4 bg-gray-200 rounded mb-4"></div>
            <div className="w-full h-3 bg-gray-100 rounded mb-1"></div>
            <div className="w-full h-3 bg-gray-100 rounded mb-3"></div>
            <div className="w-1/2 h-6 bg-gradient-to-r from-pink-300 to-purple-300 rounded"></div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Proposal Generator</h1>
            <p className="text-muted-foreground">
              Create professional proposals with AI-powered assistance
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleSaveProposal}>
              <Save className="mr-2 h-4 w-4" />
              Save Draft
            </Button>
            <Button onClick={handleSendProposal} className="bg-primary hover:bg-primary/90">
              <Send className="mr-2 h-4 w-4" />
              Send Proposal
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Proposal Details
                </CardTitle>
                <CardDescription>
                  Basic information about your proposal
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="title">Proposal Title</Label>
                    <Input
                      id="title"
                      value={proposalData.title}
                      onChange={(e) => setProposalData({...proposalData, title: e.target.value})}
                      placeholder="Enter proposal title"
                    />
                  </div>
                  <div>
                    <Label htmlFor="clientName">Client Name</Label>
                    <Input
                      id="clientName"
                      value={proposalData.clientName}
                      onChange={(e) => setProposalData({...proposalData, clientName: e.target.value})}
                      placeholder="Client company name"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="clientEmail">Client Email</Label>
                  <Input
                    id="clientEmail"
                    type="email"
                    value={proposalData.clientEmail}
                    onChange={(e) => setProposalData({...proposalData, clientEmail: e.target.value})}
                    placeholder="client@company.com"
                  />
                </div>
                <div>
                  <Label htmlFor="projectDescription">Project Description</Label>
                  <Textarea
                    id="projectDescription"
                    value={proposalData.projectDescription}
                    onChange={(e) => setProposalData({...proposalData, projectDescription: e.target.value})}
                    placeholder="Describe the project scope and requirements"
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="content" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Project Objectives
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={proposalData.objectives}
                    onChange={(e) => setProposalData({...proposalData, objectives: e.target.value})}
                    placeholder="Define the key objectives and goals for this project"
                    rows={6}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5" />
                    Deliverables
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={proposalData.deliverables}
                    onChange={(e) => setProposalData({...proposalData, deliverables: e.target.value})}
                    placeholder="List the specific deliverables and outcomes"
                    rows={6}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={proposalData.timeline}
                    onChange={(e) => setProposalData({...proposalData, timeline: e.target.value})}
                    placeholder="Outline the project timeline and key milestones"
                    rows={6}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Budget & Terms
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="budget">Budget</Label>
                    <Input
                      id="budget"
                      value={proposalData.budget}
                      onChange={(e) => setProposalData({...proposalData, budget: e.target.value})}
                      placeholder="$0.00"
                    />
                  </div>
                  <div>
                    <Label htmlFor="terms">Terms & Conditions</Label>
                    <Textarea
                      id="terms"
                      value={proposalData.terms}
                      onChange={(e) => setProposalData({...proposalData, terms: e.target.value})}
                      placeholder="Payment terms, conditions, and other important details"
                      rows={4}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="templates" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Choose a Template</CardTitle>
                <CardDescription>Select a proposal template style</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {proposalTemplates.map((template) => (
                    <div 
                      key={template.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
                        selectedTemplate?.id === template.id 
                          ? 'border-primary bg-primary/5 shadow-md' 
                          : 'border-gray-200'
                      }`}
                      onClick={() => handleTemplateSelect(template)}
                    >
                      <div className="mb-3">
                        {getTemplatePreview(template.style)}
                      </div>
                      <div className="text-center">
                        <h3 className="font-semibold mb-1">{template.name}</h3>
                        <p className="text-xs text-muted-foreground">
                          {template.description}
                        </p>
                      </div>
                      {selectedTemplate?.id === template.id && (
                        <div className="mt-2 flex justify-center">
                          <CheckCircle className="h-5 w-5 text-primary" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                {selectedTemplate && (
                  <div className="mt-6">
                    <Button 
                      className="w-full bg-primary hover:bg-primary/90"
                      onClick={() => {
                        toast({
                          title: "Template Applied",
                          description: `${selectedTemplate.name} template is now active for your proposal`
                        });
                      }}
                    >
                      Apply Template
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Proposal Preview</CardTitle>
                <CardDescription>
                  Preview your proposal before sending
                </CardDescription>
              </CardHeader>
              <CardContent>
                {selectedTemplate ? (
                  <div className={`proposal-preview ${selectedTemplate.style}`}>
                    <div className="bg-white border rounded-lg p-8 min-h-[600px]">
                      <div className="proposal-header mb-8">
                        <h1 className={`text-3xl font-bold mb-4 ${
                          selectedTemplate.style === 'executive' ? 'text-gray-900' :
                          selectedTemplate.style === 'modern' ? 'text-purple-600' :
                          selectedTemplate.style === 'creative' ? 'bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent' :
                          'text-gray-800'
                        }`}>
                          {proposalData.title || 'Proposal Title'}
                        </h1>
                        <div className="text-gray-600">
                          <p>Prepared for: {proposalData.clientName || 'Client Name'}</p>
                          <p>Date: {new Date().toLocaleDateString()}</p>
                        </div>
                      </div>

                      <div className="proposal-content space-y-6">
                        <section>
                          <h2 className={`text-xl font-semibold mb-3 ${
                            selectedTemplate.style === 'modern' ? 'text-purple-600' :
                            selectedTemplate.style === 'creative' ? 'text-pink-600' :
                            'text-gray-800'
                          }`}>
                            Project Overview
                          </h2>
                          <p className="text-gray-600">
                            {proposalData.projectDescription || 'Project description will appear here...'}
                          </p>
                        </section>

                        <section>
                          <h2 className={`text-xl font-semibold mb-3 ${
                            selectedTemplate.style === 'modern' ? 'text-purple-600' :
                            selectedTemplate.style === 'creative' ? 'text-pink-600' :
                            'text-gray-800'
                          }`}>
                            Objectives
                          </h2>
                          <p className="text-gray-600">
                            {proposalData.objectives || 'Project objectives will appear here...'}
                          </p>
                        </section>

                        <section>
                          <h2 className={`text-xl font-semibold mb-3 ${
                            selectedTemplate.style === 'modern' ? 'text-purple-600' :
                            selectedTemplate.style === 'creative' ? 'text-pink-600' :
                            'text-gray-800'
                          }`}>
                            Timeline & Budget
                          </h2>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="font-medium">Timeline:</p>
                              <p className="text-gray-600">{proposalData.timeline || 'Timeline TBD'}</p>
                            </div>
                            <div>
                              <p className="font-medium">Budget:</p>
                              <p className="text-gray-600">{proposalData.budget || 'Budget TBD'}</p>
                            </div>
                          </div>
                        </section>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">Please select a template to preview your proposal</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default ProposalGeneratorPage;
