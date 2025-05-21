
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
  Clock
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

    toast({
      title: "Generating Email",
      description: "AI is drafting your email based on your inputs..."
    });

    // Simulate AI generating content
    setTimeout(() => {
      const generatedEmail = `
Dear Partner,

I hope this email finds you well. I am writing regarding our ${emailSubject} agreement.

We would like to discuss the following points:
- Current performance metrics and royalty calculations
- Potential expansion opportunities in new markets
- Updates to the licensing terms for the upcoming quarter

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
    toast({
      title: "Generating Clauses",
      description: "AI is analyzing your agreement to suggest optimal clauses..."
    });
    
    // Simulate AI generating content
    setTimeout(() => {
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
      icon: <Mail size={24} />,
      color: 'bg-indigo-500',
      description: 'Draft professional emails for licensing communications'
    },
    {
      id: 'agreement',
      title: 'Smart Agreement Drafting',
      icon: <BrainCircuit size={24} />,
      color: 'bg-rose-500',
      description: 'Get AI-suggested clauses and language for your agreements'
    },
    {
      id: 'budget',
      title: 'Budget Insights',
      icon: <BarChart size={24} />,
      color: 'bg-emerald-500',
      description: 'Analyze financial impact of licensing decisions'
    },
    {
      id: 'chat',
      title: 'AI Chat',
      icon: <MessageSquare size={24} />,
      color: 'bg-sky-500',
      description: 'Ask questions and get expert guidance'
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
                onClick={() => setActiveFeature(feature.id)}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  activeFeature === feature.id ? 'border-brand-purple bg-brand-light-purple/10' : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg ${feature.color} flex items-center justify-center text-white`}>
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-medium">{feature.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{feature.description}</p>
                  </div>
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
                      className="p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                      onClick={() => {
                        setEmailSubject(template.name);
                        toast({
                          title: "Template Selected",
                          description: `${template.name} template loaded`
                        });
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Mail size={16} className="text-brand-purple" />
                          <span className="font-medium">{template.name}</span>
                        </div>
                        <ChevronRight size={16} className="text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-500 mt-1 ml-6">{template.description}</p>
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
                            <Clock size={16} className="text-gray-500" />
                            <span className="font-medium">Quarterly Update</span>
                          </div>
                          <p className="text-sm text-gray-500 ml-6 mt-1">Used 2 days ago</p>
                        </div>
                        <Button variant="ghost" size="sm">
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
                  <Button variant="outline">
                    Reset
                  </Button>
                  <Button 
                    className="bg-brand-purple hover:bg-brand-dark-purple"
                    onClick={handleGenerateEmail}
                  >
                    Generate Email
                  </Button>
                </div>
                
                {emailPreview && (
                  <div className="mt-6">
                    <h3 className="font-medium mb-2">Generated Email</h3>
                    <div className="border rounded-lg p-4 bg-gray-50">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-medium">Subject: {emailSubject}</h4>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Copy size={15} />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download size={15} />
                          </Button>
                          <Button variant="ghost" size="sm">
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
                      className="p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FileText size={16} className="text-brand-purple" />
                          <span className="font-medium">{agreement}</span>
                        </div>
                        <ChevronRight size={16} className="text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-500 mt-1 ml-6">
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
                            <Lightbulb size={16} className="text-amber-500" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{item.title}</span>
                              <Badge variant="outline" className="text-xs">{item.type}</Badge>
                            </div>
                            <p className="text-sm text-gray-500 mt-1">For: {item.agreement}</p>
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
                      <label className="block text-sm font-medium">Include Industry-Standard Clauses</label>
                      <input type="checkbox" className="form-checkbox h-4 w-4 text-brand-purple" defaultChecked />
                    </div>
                    
                    <div className="flex justify-end">
                      <Button 
                        className="bg-brand-purple hover:bg-brand-dark-purple"
                        onClick={handleGenerateClause}
                      >
                        Generate Clauses
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <h3 className="font-medium mb-3">Recent Suggestions</h3>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg bg-gray-50">
                      <h4 className="font-medium flex items-center">
                        <CheckCircle size={16} className="text-green-500 mr-2" />
                        Exclusivity Clause
                      </h4>
                      <p className="text-sm mt-1 ml-6">Added to Sports Brand Licensing</p>
                    </div>
                    <div className="p-3 border rounded-lg bg-gray-50">
                      <h4 className="font-medium flex items-center">
                        <CheckCircle size={16} className="text-green-500 mr-2" />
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
                        <div className={`p-1 rounded-full ${item.impact === 'positive' ? 'bg-green-100' : 'bg-red-100'}`}>
                          {item.impact === 'positive' ? 
                            <ArrowRight size={14} className="text-green-600 transform rotate-45" /> : 
                            <ArrowRight size={14} className="text-red-600 transform -rotate-45" />
                          }
                        </div>
                        <div>
                          <span className="font-medium">{item.title}</span>
                          <p className="text-sm text-gray-500 mt-1">{item.description}</p>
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
                      <Button className="bg-brand-purple hover:bg-brand-dark-purple">
                        Generate Analysis
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <h3 className="font-medium mb-3">Recent Analyses</h3>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg bg-gray-50 flex justify-between items-center">
                      <div>
                        <h4 className="font-medium">Sports Brand Financial Projection</h4>
                        <p className="text-sm text-gray-500">Generated on May 15, 2025</p>
                      </div>
                      <Button variant="outline" size="sm">View</Button>
                    </div>
                    <div className="p-3 border rounded-lg bg-gray-50 flex justify-between items-center">
                      <div>
                        <h4 className="font-medium">Character Licensing ROI Analysis</h4>
                        <p className="text-sm text-gray-500">Generated on May 10, 2025</p>
                      </div>
                      <Button variant="outline" size="sm">View</Button>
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
            <CardTitle>AI Licensing Assistant</CardTitle>
            <CardDescription>Chat with our AI for licensing expertise and guidance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border rounded-lg h-[500px] flex flex-col">
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {messages.map((message, index) => (
                  <div 
                    key={index} 
                    className={`flex ${message.role === 'assistant' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div 
                      className={`max-w-3/4 p-3 rounded-lg ${
                        message.role === 'assistant' 
                          ? 'bg-gray-100 text-gray-800' 
                          : 'bg-brand-purple text-white'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t">
                <div className="flex space-x-2">
                  <Input
                    type="text"
                    placeholder="Ask about licensing agreements, royalty calculations, or other questions..."
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button variant="outline" size="icon">
                    <Paperclip size={18} />
                  </Button>
                  <Button onClick={handleSendMessage} className="bg-brand-purple hover:bg-brand-dark-purple">
                    <Send size={18} />
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="mt-4">
              <h3 className="font-medium mb-2">Suggested Questions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <Button 
                  variant="outline" 
                  className="justify-start" 
                  onClick={() => {
                    setInputMessage("What's the optimal royalty rate for my licensing agreement?");
                    handleSendMessage();
                  }}
                >
                  What's the optimal royalty rate for my licensing agreement?
                </Button>
                <Button 
                  variant="outline" 
                  className="justify-start"
                  onClick={() => {
                    setInputMessage("How can I improve my licensing agreement terms?");
                    handleSendMessage();
                  }}
                >
                  How can I improve my licensing agreement terms?
                </Button>
                <Button 
                  variant="outline" 
                  className="justify-start"
                  onClick={() => {
                    setInputMessage("What clauses should I include in my merchandise licensing agreement?");
                    handleSendMessage();
                  }}
                >
                  What clauses should I include in my merchandise licensing agreement?
                </Button>
                <Button 
                  variant="outline" 
                  className="justify-start"
                  onClick={() => {
                    setInputMessage("How do I calculate minimum guarantees?");
                    handleSendMessage();
                  }}
                >
                  How do I calculate minimum guarantees?
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default LicensingAIAssistant;
