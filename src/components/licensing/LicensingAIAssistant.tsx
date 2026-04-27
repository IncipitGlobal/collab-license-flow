
import React, { useState } from 'react';
import { 
  Card, 
  CardHeader, 
  CardContent, 
  CardTitle, 
  CardFooter,
  CardDescription,
} from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Mail, 
  BrainCircuit, 
  BarChart, 
  MessageSquare,
  FileText,
  CheckCircle,
  ChevronRight,
  Lightbulb,
  Send,
  Paperclip,
  Pencil,
  Download,
  ArrowRight,
  Copy,
  Clock,
  FileSpreadsheet,
  FilePlus,
  FileQuestion
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

// Define the message type to ensure role is either 'user' or 'assistant'
type MessageRole = 'user' | 'assistant';
type Message = {
  role: MessageRole;
  content: string;
};

const LicensingAIAssistant = () => {
  const [emailSubject, setEmailSubject] = useState('');
  const [emailContent, setEmailContent] = useState('');
  const [emailPreview, setEmailPreview] = useState<string | null>(null);
  const [activeFeature, setActiveFeature] = useState<string>('email');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! How can I help with your licensing agreements today?' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedClauses, setGeneratedClauses] = useState<string[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  
  const { toast } = useToast();

  const handleGenerateEmail = () => {
    if (!emailSubject) {
      toast({
        title: "Subject Required",
        description: "Please provide a subject for your email",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    toast({
      title: "Generating Email",
      description: "AI is drafting your email based on your inputs..."
    });

    // Simulate AI generating content
    setTimeout(() => {
      setIsGenerating(false);
      const generatedEmail = `
Dear Partner,

I hope this email finds you well. I am writing regarding our ${emailSubject} agreement.

We would like to discuss the following points:
- Current performance metrics and royalty calculations
- Potential expansion opportunities in new markets
- Updates to the licensing terms for the upcoming quarter
${emailContent ? `\n${emailContent}` : ''}

Could we schedule a meeting next week to review these items? Please let me know your availability.

Best regards,
[Your Name]
      `;
      
      setEmailPreview(generatedEmail);
      toast({
        title: "Email Generated",
        description: "Your email draft is ready for review"
      });
    }, 2000);
  };

  const handleGenerateClause = () => {
    setIsGenerating(true);
    toast({
      title: "Generating Clauses",
      description: "AI is analyzing your agreement to suggest optimal clauses..."
    });
    
    // Simulate AI generating content
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedClauses([
        "**Exclusivity Clause:** Licensor grants to Licensee the exclusive right to use the Licensed Property in the Territory for the Term of this Agreement.",
        "**Royalty Schedule:** Licensee shall pay Licensor a royalty of 10% on the first $500,000 in Net Sales, 12% on Net Sales between $500,001 and $1,000,000, and 15% on Net Sales exceeding $1,000,000.",
        "**Quality Control:** All Licensed Products must meet or exceed the quality standards set forth in Exhibit A. Licensor reserves the right to inspect and approve all Licensed Products prior to distribution."
      ]);
      toast({
        title: "Clauses Generated",
        description: "3 new clause recommendations are ready for review"
      });
    }, 2000);
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    
    // Create a properly typed array of messages
    const newMessages: Message[] = [
      ...messages,
      { role: 'user' as MessageRole, content: inputMessage }
    ];
    
    setMessages(newMessages);
    setInputMessage('');
    
    // Simulate AI response
    setTimeout(() => {
      let response = '';
      
      if (inputMessage.toLowerCase().includes('royalty')) {
        response = "Based on your licensing agreement, I recommend a tiered royalty structure starting at 8% for the first $500K in sales, increasing to 10% for $500K-$2M, and 12% beyond that. This aligns with industry standards for similar products.";
      } else if (inputMessage.toLowerCase().includes('clause') || inputMessage.toLowerCase().includes('terms')) {
        response = "I've analyzed your agreement and found that the termination clause could be strengthened. Consider adding language about cure periods (30 days is standard) and clearly defining what constitutes material breach. Would you like me to draft specific language?";
      } else {
        response = "I can help you optimize your licensing agreements, draft clauses, analyze royalty structures, or generate communication for your partners. What specific aspect would you like assistance with?";
      }
      
      // Make sure we're using the correct type for the response message
      setMessages([...newMessages, { role: 'assistant' as MessageRole, content: response }]);
    }, 1500);
  };

  const aiFeatures = [
    {
      id: 'email',
      title: 'Email Assistant',
      icon: <Mail size={24} className="text-white" />,
      color: 'bg-info',
      description: 'Generate professional emails for licensing proposals, updates, and negotiations'
    },
    {
      id: 'agreement',
      title: 'Smart Agreement Drafting',
      icon: <BrainCircuit size={24} className="text-white" />,
      color: 'bg-destructive',
      description: 'Get AI-suggested clauses and auto-fill terms based on your IP data'
    },
    {
      id: 'budget',
      title: 'Budget Insights',
      icon: <BarChart size={24} className="text-white" />,
      color: 'bg-success',
      description: 'Predict budget overages and get AI recommendations on cost optimization'
    },
    {
      id: 'chat',
      title: 'Progress Assistant',
      icon: <MessageSquare size={24} className="text-white" />,
      color: 'bg-info',
      description: 'Get AI-powered recommendations on next steps based on project status'
    }
  ];

  const emailTemplates = [
    { id: 'et1', name: 'Licensing Proposal', description: 'Initial outreach to potential licensing partners' },
    { id: 'et2', name: 'Royalty Statement', description: 'Formal communication about royalty payments' },
    { id: 'et3', name: 'Agreement Renewal', description: 'Request to extend existing licensing agreement' },
    { id: 'et4', name: 'Terms Negotiation', description: 'Discussion of specific terms and conditions' }
  ];

  const suggestionItems = [
    { id: 'sug1', title: 'Add territory restrictions', type: 'Clause', agreement: 'Sports Brand Licensing' },
    { id: 'sug2', title: 'Include digital usage rights', type: 'Term', agreement: 'Character Licensing for Toys' },
    { id: 'sug3', title: 'Add minimum guarantee payment schedule', type: 'Schedule', agreement: 'Music Distribution Rights' }
  ];

  const insightItems = [
    { 
      id: 'ins1', 
      title: 'Revenue Projection', 
      description: 'Based on current trends, projected licensing revenue will increase by 15% in Q3 2025',
      impact: 'positive'
    },
    { 
      id: 'ins2', 
      title: 'Cost Structure Analysis', 
      description: 'Legal review costs are 22% above industry average',
      impact: 'negative'
    },
    { 
      id: 'ins3', 
      title: 'Partner Performance', 
      description: 'Sports Brand Inc. is outperforming projections by 18% YTD',
      impact: 'positive'
    }
  ];

  const handleFeatureClick = (featureId: string) => {
    setActiveFeature(featureId);
    toast({
      title: `${featureId.charAt(0).toUpperCase() + featureId.slice(1)} Assistant Activated`,
      description: "Ready to help with your licensing needs"
    });
  };

  const handleSelectTemplate = (template: any) => {
    setSelectedTemplate(template.name);
    setEmailSubject(template.name);
    toast({
      title: "Template Selected",
      description: `${template.name} template loaded`
    });
  };

  const handleCopyEmail = () => {
    if (emailPreview) {
      navigator.clipboard.writeText(emailPreview);
      toast({
        title: "Copied to Clipboard",
        description: "Email content copied successfully"
      });
    }
  };

  const handleDownloadEmail = () => {
    if (emailPreview) {
      const element = document.createElement('a');
      const file = new Blob([emailPreview], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = `${emailSubject.replace(/\s+/g, '-').toLowerCase()}-email.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      
      toast({
        title: "Email Downloaded",
        description: "Email content downloaded as text file"
      });
    }
  };

  const handleBudgetAnalysis = () => {
    setIsGenerating(true);
    toast({
      title: "Analyzing Budget Data",
      description: "AI is processing financial information to provide insights..."
    });
    
    setTimeout(() => {
      setIsGenerating(false);
      toast({
        title: "Analysis Complete",
        description: "Budget insights and recommendations are ready"
      });
    }, 2000);
  };

  const handleProgressAssistant = () => {
    setIsGenerating(true);
    toast({
      title: "Analyzing Project Status",
      description: "Generating personalized recommendations based on your project data..."
    });
    
    setTimeout(() => {
      setIsGenerating(false);
      toast({
        title: "Recommendations Ready",
        description: "AI has generated next steps for your projects"
      });
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Feature Selection */}
      <Card>
        <CardHeader>
          <CardTitle>AI Licensing Assistant</CardTitle>
          <CardDescription>
            Intelligent tools to enhance your licensing workflow
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {aiFeatures.map((feature) => (
              <div 
                key={feature.id} 
                onClick={() => handleFeatureClick(feature.id)}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  activeFeature === feature.id ? 'border-brand-purple bg-brand-light-purple/10' : 'hover:bg-muted/40'
                }`}
              >
                <div className="flex flex-col items-center text-center gap-3">
                  <div className={`w-16 h-16 rounded-lg ${feature.color} flex items-center justify-center text-white mb-2`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-medium text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-foreground">{feature.description}</p>
                  </div>
                  <Button 
                    className="w-full bg-brand-purple hover:bg-brand-dark-purple mt-3"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleFeatureClick(feature.id);
                    }}
                  >
                    Use Feature
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* Active Feature */}
      {activeFeature === 'email' && (
        <Card>
          <CardHeader>
            <CardTitle>Email Assistant</CardTitle>
            <CardDescription>Generate professional licensing communications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <h3 className="font-medium mb-3">Email Templates</h3>
                <div className="space-y-2">
                  {emailTemplates.map((template) => (
                    <div 
                      key={template.id} 
                      className={`p-3 border rounded-lg cursor-pointer hover:bg-muted/40 transition-colors ${
                        selectedTemplate === template.name ? 'border-brand-purple bg-brand-light-purple/5' : ''
                      }`}
                      onClick={() => handleSelectTemplate(template)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Mail size={16} className="text-brand-purple" />
                          <span className="font-medium">{template.name}</span>
                        </div>
                        <ChevronRight size={16} className="text-muted-foreground" />
                      </div>
                      <p className="text-sm text-foreground mt-1 ml-6">{template.description}</p>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6">
                  <h3 className="font-medium mb-3">Recently Used</h3>
                  <div className="space-y-2">
                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <Clock size={16} className="text-foreground" />
                            <span className="font-medium">Quarterly Update</span>
                          </div>
                          <p className="text-sm text-foreground ml-6 mt-1">Used 2 days ago</p>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => {
                          setEmailSubject("Quarterly Update");
                          toast({
                            title: "Template Loaded",
                            description: "Quarterly Update template has been loaded"
                          });
                        }}>
                          <ArrowRight size={15} />
                        </Button>
                      </div>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <Clock size={16} className="text-foreground" />
                            <span className="font-medium">Partnership Proposal</span>
                          </div>
                          <p className="text-sm text-foreground ml-6 mt-1">Used 5 days ago</p>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => {
                          setEmailSubject("Partnership Proposal");
                          toast({
                            title: "Template Loaded",
                            description: "Partnership Proposal template has been loaded"
                          });
                        }}>
                          <ArrowRight size={15} />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-2 space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Email Subject</label>
                  <Input 
                    placeholder="Enter email subject..."
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Additional Context (Optional)</label>
                  <textarea 
                    className="w-full h-28 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-purple"
                    placeholder="Add any specific details or points to include in your email..."
                    value={emailContent}
                    onChange={(e) => setEmailContent(e.target.value)}
                  />
                </div>
                
                <div className="flex justify-end gap-2">
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setEmailSubject('');
                      setEmailContent('');
                      setEmailPreview(null);
                      setSelectedTemplate(null);
                    }}
                  >
                    Reset
                  </Button>
                  <Button 
                    className="bg-brand-purple hover:bg-brand-dark-purple"
                    onClick={handleGenerateEmail}
                    disabled={isGenerating}
                  >
                    {isGenerating ? 'Generating...' : 'Generate Email'}
                  </Button>
                </div>
                
                {emailPreview && (
                  <div className="mt-6">
                    <h3 className="font-medium mb-2">Generated Email</h3>
                    <div className="border rounded-lg p-4 bg-muted/40">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-medium">Subject: {emailSubject}</h4>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm" onClick={handleCopyEmail}>
                            <Copy size={15} />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={handleDownloadEmail}>
                            <Download size={15} />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => {
                            setEmailPreview(null);
                            toast({
                              title: "Edit Mode",
                              description: "You can now modify your email content"
                            });
                          }}>
                            <Pencil size={15} />
                          </Button>
                        </div>
                      </div>
                      <div className="whitespace-pre-line text-sm">
                        {emailPreview}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      
      {activeFeature === 'agreement' && (
        <Card>
          <CardHeader>
            <CardTitle>Smart Agreement Drafting</CardTitle>
            <CardDescription>AI-powered clause and term suggestions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <h3 className="font-medium mb-3">Agreements</h3>
                <div className="space-y-2">
                  {['Sports Brand Licensing', 'Character Licensing for Toys', 'Music Distribution Rights'].map((agreement, idx) => (
                    <div 
                      key={idx} 
                      className="p-3 border rounded-lg cursor-pointer hover:bg-muted/40 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FileText size={16} className="text-brand-purple" />
                          <span className="font-medium">{agreement}</span>
                        </div>
                        <ChevronRight size={16} className="text-muted-foreground" />
                      </div>
                      <p className="text-sm text-foreground mt-1 ml-6">
                        {idx === 0 ? 'Active' : idx === 1 ? 'In Review' : 'Draft'}
                      </p>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6">
                  <h3 className="font-medium mb-3">Recommendations</h3>
                  <div className="space-y-2">
                    {suggestionItems.map((item) => (
                      <div key={item.id} className="p-3 border rounded-lg">
                        <div className="flex items-start gap-2">
                          <div className="mt-0.5">
                            <Lightbulb size={16} className="text-warning" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{item.title}</span>
                              <Badge variant="outline" className="text-xs">{item.type}</Badge>
                            </div>
                            <p className="text-sm text-foreground mt-1">For: {item.agreement}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-2">
                <h3 className="font-medium mb-3">Smart Drafting</h3>
                <div className="border rounded-lg p-4">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Agreement Type</label>
                      <select className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-purple">
                        <option>Licensing Agreement</option>
                        <option>Distribution Agreement</option>
                        <option>Royalty Agreement</option>
                        <option>Merchandising Agreement</option>
                        <option>Content Licensing</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1">Key Terms</label>
                      <textarea 
                        className="w-full h-28 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-purple"
                        placeholder="Enter key terms, requirements or objectives for your agreement..."
                      />
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="industry-clauses" className="form-checkbox h-4 w-4 text-brand-purple rounded" defaultChecked />
                      <label htmlFor="industry-clauses" className="block text-sm font-medium">Include Industry-Standard Clauses</label>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button 
                        className="bg-brand-purple hover:bg-brand-dark-purple"
                        onClick={handleGenerateClause}
                        disabled={isGenerating}
                      >
                        {isGenerating ? 'Generating...' : 'Generate Clauses'}
                      </Button>
                    </div>
                  </div>
                </div>
                
                {generatedClauses.length > 0 && (
                  <div className="mt-6">
                    <h3 className="font-medium mb-3">Generated Clauses</h3>
                    <div className="space-y-3">
                      {generatedClauses.map((clause, index) => (
                        <div key={index} className="p-4 border rounded-lg bg-muted/40">
                          <div className="flex justify-between">
                            <div className="flex-1">
                              <div className="markdown-content" dangerouslySetInnerHTML={{ __html: clause.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                            </div>
                            <div className="flex ml-4">
                              <Button variant="outline" size="sm" className="mr-1" onClick={() => {
                                navigator.clipboard.writeText(clause);
                                toast({
                                  title: "Copied",
                                  description: "Clause copied to clipboard"
                                });
                              }}>
                                <Copy size={14} />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-4 flex justify-end">
                      <Button 
                        className="bg-brand-purple hover:bg-brand-dark-purple"
                        onClick={() => {
                          toast({
                            title: "Clauses Added",
                            description: "The generated clauses have been added to your document"
                          });
                        }}
                      >
                        Add All to Document
                      </Button>
                    </div>
                  </div>
                )}
                
                <div className="mt-6">
                  <h3 className="font-medium mb-3">Recent Suggestions</h3>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg bg-muted/40">
                      <h4 className="font-medium flex items-center">
                        <CheckCircle size={16} className="text-success mr-2" />
                        Exclusivity Clause
                      </h4>
                      <p className="text-sm mt-1 ml-6">Added to Sports Brand Licensing</p>
                    </div>
                    <div className="p-3 border rounded-lg bg-muted/40">
                      <h4 className="font-medium flex items-center">
                        <CheckCircle size={16} className="text-success mr-2" />
                        Payment Terms
                      </h4>
                      <p className="text-sm mt-1 ml-6">Added to Music Distribution Rights</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      
      {activeFeature === 'budget' && (
        <Card>
          <CardHeader>
            <CardTitle>Budget Insights</CardTitle>
            <CardDescription>AI-powered financial analysis of your licensing agreements</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <h3 className="font-medium mb-3">Key Insights</h3>
                <div className="space-y-3">
                  {insightItems.map((item) => (
                    <div key={item.id} className="p-3 border rounded-lg">
                      <div className="flex items-start gap-2">
                        <div className={`p-1 rounded-full ${item.impact === 'positive' ? 'bg-success/10' : 'bg-destructive/10'}`}>
                          {item.impact === 'positive' ? 
                            <ArrowRight size={14} className="text-success transform rotate-45" /> : 
                            <ArrowRight size={14} className="text-destructive transform -rotate-45" />
                          }
                        </div>
                        <div>
                          <span className="font-medium">{item.title}</span>
                          <p className="text-sm text-foreground mt-1">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6">
                  <h3 className="font-medium mb-3">Analysis Options</h3>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">
                      <BarChart size={16} className="mr-2" />
                      Revenue Forecast
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <BarChart size={16} className="mr-2" />
                      Cost Analysis
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <BarChart size={16} className="mr-2" />
                      ROI Calculator
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-2">
                <h3 className="font-medium mb-3">Financial Impact Analysis</h3>
                <div className="border rounded-lg p-4">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Select Agreement</label>
                      <select className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-purple">
                        <option>Sports Brand Licensing</option>
                        <option>Character Licensing for Toys</option>
                        <option>Music Distribution Rights</option>
                      </select>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Analysis Type</label>
                        <select className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-purple">
                          <option>5-Year Projection</option>
                          <option>Cost-Benefit</option>
                          <option>Comparative</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Growth Scenario</label>
                        <select className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-purple">
                          <option>Optimistic</option>
                          <option>Conservative</option>
                          <option>Pessimistic</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button 
                        className="bg-brand-purple hover:bg-brand-dark-purple"
                        onClick={handleBudgetAnalysis}
                        disabled={isGenerating}
                      >
                        {isGenerating ? 'Analyzing...' : 'Generate Analysis'}
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <h3 className="font-medium mb-3">Recent Analyses</h3>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg bg-muted/40 flex justify-between items-center">
                      <div>
                        <h4 className="font-medium">Sports Brand Financial Projection</h4>
                        <p className="text-sm text-foreground">Generated on May 15, 2025</p>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => {
                        toast({
                          title: "Analysis Loaded",
                          description: "Sports Brand Financial Projection is ready to view"
                        });
                      }}>View</Button>
                    </div>
                    <div className="p-3 border rounded-lg bg-muted/40 flex justify-between items-center">
                      <div>
                        <h4 className="font-medium">Character Licensing ROI Analysis</h4>
                        <p className="text-sm text-foreground">Generated on May 10, 2025</p>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => {
                        toast({
                          title: "Analysis Loaded",
                          description: "Character Licensing ROI Analysis is ready to view"
                        });
                      }}>View</Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      
      {activeFeature === 'chat' && (
        <Card>
          <CardHeader>
            <CardTitle>Progress Assistant</CardTitle>
            <CardDescription>Get AI-powered recommendations on next steps based on project status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <div className="mb-6">
                  <h3 className="font-medium mb-3">Active Projects</h3>
                  <div className="space-y-2">
                    <div className="p-3 border rounded-lg cursor-pointer hover:bg-muted/40">
                      <h4 className="font-medium flex items-center">
                        <FileText size={16} className="text-brand-purple mr-2" />
                        Sports Brand Licensing
                      </h4>
                      <div className="ml-6 mt-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-foreground">Progress:</span>
                          <span className="text-foreground">75%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-1.5 mt-1">
                          <div className="bg-success h-1.5 rounded-full" style={{width: '75%'}}></div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-3 border rounded-lg cursor-pointer hover:bg-muted/40">
                      <h4 className="font-medium flex items-center">
                        <FileText size={16} className="text-brand-purple mr-2" />
                        Character Licensing for Toys
                      </h4>
                      <div className="ml-6 mt-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-foreground">Progress:</span>
                          <span className="text-foreground">40%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-1.5 mt-1">
                          <div className="bg-warning h-1.5 rounded-full" style={{width: '40%'}}></div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-3 border rounded-lg cursor-pointer hover:bg-muted/40">
                      <h4 className="font-medium flex items-center">
                        <FileText size={16} className="text-brand-purple mr-2" />
                        Music Distribution Rights
                      </h4>
                      <div className="ml-6 mt-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-foreground">Progress:</span>
                          <span className="text-foreground">20%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-1.5 mt-1">
                          <div className="bg-destructive h-1.5 rounded-full" style={{width: '20%'}}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3">Documents</h3>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-start">
                      <FileSpreadsheet size={16} className="mr-2" />
                      Sports Brand Royalty Schedule
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <FilePlus size={16} className="mr-2" />
                      Character Merch Product List
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <FileQuestion size={16} className="mr-2" />
                      Music Distribution FAQ
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-2">
                <h3 className="font-medium mb-3">Progress Evaluation</h3>
                <div className="border rounded-lg p-4">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Select Project</label>
                      <select className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-purple">
                        <option>Sports Brand Licensing</option>
                        <option>Character Licensing for Toys</option>
                        <option>Music Distribution Rights</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1">Areas of Focus (Optional)</label>
                      <textarea 
                        className="w-full h-28 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-purple"
                        placeholder="Specify particular areas you want recommendations on..."
                      />
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="include-timeline" className="form-checkbox h-4 w-4 text-brand-purple rounded" defaultChecked />
                      <label htmlFor="include-timeline" className="block text-sm font-medium">Include Timeline Recommendations</label>
                    </div>
                    
                    <div className="flex justify-end">
                      <Button 
                        className="bg-brand-purple hover:bg-brand-dark-purple"
                        onClick={handleProgressAssistant}
                        disabled={isGenerating}
                      >
                        {isGenerating ? 'Analyzing...' : 'Get Recommendations'}
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <h3 className="font-medium mb-3">Recent Recommendations</h3>
                  <div className="space-y-3">
                    <div className="p-4 border rounded-lg bg-muted/40">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium">Sports Brand Licensing - Next Steps</h4>
                          <p className="text-sm text-foreground mt-1">Generated on May 18, 2025</p>
                        </div>
                        <Badge className="bg-success/10 text-success hover:bg-success/15">75% Complete</Badge>
                      </div>
                      <div className="mt-3 space-y-2">
                        <div className="flex items-center">
                          <CheckCircle size={16} className="text-success mr-2" />
                          <p className="text-sm">Initial draft of licensing agreement completed</p>
                        </div>
                        <div className="flex items-center">
                          <CheckCircle size={16} className="text-success mr-2" />
                          <p className="text-sm">Royalty structure defined and approved</p>
                        </div>
                        <div className="flex items-start">
                          <div className="mt-0.5">
                            <CheckCircle size={16} className="text-warning mr-2" />
                          </div>
                          <p className="text-sm"><span className="font-medium">Next action:</span> Schedule final review meeting with stakeholders (Target: June 1, 2025)</p>
                        </div>
                        <div className="flex items-start">
                          <div className="mt-0.5">
                            <CheckCircle size={16} className="text-muted-foreground mr-2" />
                          </div>
                          <p className="text-sm">Finalize territory restrictions and approval processes</p>
                        </div>
                      </div>
                      
                      <div className="mt-4 flex justify-end">
                        <Button variant="outline" size="sm" className="text-sm">View Full Report</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Recently Generated Section */}
      <Card>
        <CardHeader>
          <CardTitle>Recently Generated</CardTitle>
          <CardDescription>Access your recently generated content and recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-muted/40 rounded-lg hover:bg-muted/40 transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <Mail size={16} className="text-brand-purple" />
                <p className="font-medium">Follow-up Email: Sports Brand Licensing</p>
              </div>
              <p className="text-sm text-foreground mb-3">Generated on May 18, 2025</p>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    toast({
                      title: "Email Loaded",
                      description: "Follow-up Email: Sports Brand Licensing is ready to view"
                    });
                  }}
                >
                  View
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => {
                    toast({
                      title: "Email Ready to Edit",
                      description: "You can now modify the email content"
                    });
                  }}
                >
                  Edit
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => {
                    toast({
                      title: "Email Downloaded",
                      description: "Email content has been downloaded"
                    });
                  }}
                >
                  Download
                </Button>
              </div>
            </div>
            
            <div className="p-4 bg-muted/40 rounded-lg hover:bg-muted/40 transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <BrainCircuit size={16} className="text-brand-purple" />
                <p className="font-medium">Clause Suggestions: Distribution Agreement</p>
              </div>
              <p className="text-sm text-foreground mb-3">Generated on May 16, 2025</p>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    toast({
                      title: "Clauses Loaded",
                      description: "Distribution Agreement clauses are ready to view"
                    });
                  }}
                >
                  View
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => {
                    toast({
                      title: "Clauses Ready to Edit",
                      description: "You can now modify the clauses"
                    });
                  }}
                >
                  Edit
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => {
                    toast({
                      title: "Added to Agreement",
                      description: "Clauses have been added to the Distribution Agreement"
                    });
                  }}
                >
                  Add to Agreement
                </Button>
              </div>
            </div>
            
            <div className="p-4 bg-muted/40 rounded-lg hover:bg-muted/40 transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <BarChart size={16} className="text-brand-purple" />
                <p className="font-medium">Budget Analysis: Q2 2025 Licensing Projections</p>
              </div>
              <p className="text-sm text-foreground mb-3">Generated on May 14, 2025</p>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    toast({
                      title: "Analysis Loaded",
                      description: "Q2 2025 Licensing Projections are ready to view"
                    });
                  }}
                >
                  View
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => {
                    toast({
                      title: "Report Downloaded",
                      description: "Analysis report has been downloaded as PDF"
                    });
                  }}
                >
                  Download Report
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => {
                    toast({
                      title: "Data Exported",
                      description: "Analysis data has been exported to Excel"
                    });
                  }}
                >
                  Export Data
                </Button>
              </div>
            </div>
          </div>
          
          <div className="mt-4 text-center">
            <Button variant="link" onClick={() => {
              toast({
                title: "History Loaded",
                description: "Viewing full generation history"
              });
            }}>
              View Full History
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LicensingAIAssistant;

