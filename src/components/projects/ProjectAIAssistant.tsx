
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, BrainCircuit, FileText, BarChart, ChartGantt, ArrowRight, Send } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

interface ProjectAIAssistantProps {
  projectId: number;
  projectTitle?: string;
  projectType?: string;
}

const ProjectAIAssistant: React.FC<ProjectAIAssistantProps> = ({ 
  projectId, 
  projectTitle = "Incipit Licensing Program",
  projectType = "Licensing"
}) => {
  const [activeTab, setActiveTab] = useState('email');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailPurpose, setEmailPurpose] = useState('proposal');
  
  const handleGenerateEmail = () => {
    toast({
      title: "Generating Email",
      description: "AI is creating your email template based on project data..."
    });
    // In a real app, this would call an AI service
    setTimeout(() => {
      setGeneratedContent({
        ...generatedContent,
        email: {
          subject: emailSubject || `${projectTitle} - Licensing Proposal`,
          body: `Dear Partner,\n\nI hope this email finds you well. We're excited to present our proposal for the ${projectTitle}.\n\nOur team has carefully crafted a licensing strategy that will maximize the value of your intellectual property while ensuring brand consistency across all distribution channels.\n\nKey highlights of our proposal:\n- Comprehensive market analysis\n- Revenue projections for the next 3 years\n- Marketing support strategy\n- Quality control measures\n\nI've attached our detailed proposal for your review. Please let me know if you'd like to schedule a call to discuss any aspects in more detail.\n\nBest regards,\n[Your Name]\n[Your Title]`
        }
      });
      toast({
        title: "Email Generated",
        description: "Your custom email has been created successfully!"
      });
    }, 1500);
  };
  
  const handleGenerateAgreementClauses = () => {
    toast({
      title: "Analyzing Project Data",
      description: "AI is generating optimized clauses for your agreement..."
    });
    // In a real app, this would call an AI service
    setTimeout(() => {
      setGeneratedContent({
        ...generatedContent,
        agreement: {
          clauses: [
            {
              title: "Territory Definition",
              content: "Licensee shall have the exclusive right to distribute the Licensed Products in North America, Europe, and Asia (the \"Territory\"). Any expansion of the Territory requires prior written approval from Licensor.",
              confidence: 92
            },
            {
              title: "Royalty Structure",
              content: "Licensee shall pay Licensor a royalty of 12% of Net Sales for physical products and 15% for digital distribution. \"Net Sales\" means gross sales less returns, discounts, and allowances actually given.",
              confidence: 87
            },
            {
              title: "Quality Control",
              content: "Licensee shall submit samples of all Licensed Products to Licensor for approval prior to production. Licensor shall have 14 business days to approve or reject such samples, and approval shall not be unreasonably withheld.",
              confidence: 94
            }
          ]
        }
      });
      toast({
        title: "Clauses Generated",
        description: "AI-suggested clauses are now ready for review"
      });
    }, 2000);
  };
  
  const handleGenerateBudgetInsights = () => {
    toast({
      title: "Analyzing Financial Data",
      description: "AI is processing budget data to provide insights and recommendations..."
    });
    // In a real app, this would call an AI service
    setTimeout(() => {
      setGeneratedContent({
        ...generatedContent,
        budget: {
          insights: [
            {
              type: "warning",
              title: "Legal Expenses Trending High",
              description: "Legal expenses are currently 15% above forecast. Consider reviewing scope of legal work or negotiating rates.",
              impact: "High"
            },
            {
              type: "positive",
              title: "Marketing Efficiency",
              description: "Digital marketing channels are outperforming traditional channels by 23%. Consider reallocating $5,000 from print to digital campaigns.",
              impact: "Medium"
            },
            {
              type: "info",
              title: "Production Cost Opportunity",
              description: "Based on similar projects, batch production could reduce unit costs by approximately 8-12%.",
              impact: "Medium"
            }
          ]
        }
      });
      toast({
        title: "Budget Insights Ready",
        description: "AI has identified 3 potential optimizations for your budget"
      });
    }, 2500);
  };
  
  const handleGenerateProgressSuggestions = () => {
    toast({
      title: "Analyzing Project Status",
      description: "AI is evaluating current progress to recommend next steps..."
    });
    // In a real app, this would call an AI service
    setTimeout(() => {
      setGeneratedContent({
        ...generatedContent,
        progress: {
          status: "On track with minor delays",
          completionRate: 65,
          recommendations: [
            {
              priority: "High",
              action: "Schedule legal review for Distribution Agreement",
              reasoning: "This is blocking milestone 3 completion and has a lead time of 7-10 days",
              impact: "Critical path item"
            },
            {
              priority: "Medium",
              action: "Begin preparations for marketing asset creation",
              reasoning: "Based on similar projects, this task typically takes longer than estimated",
              impact: "Affects launch timeline"
            },
            {
              priority: "Low",
              action: "Update stakeholders on current licensing negotiations",
              reasoning: "Communication frequency has decreased in the past 2 weeks",
              impact: "Stakeholder alignment"
            }
          ]
        }
      });
      toast({
        title: "Recommendations Ready",
        description: "AI has generated personalized next steps for your project"
      });
    }, 2000);
  };
  
  // Mock state for generated content (in a real app, this would come from an API call)
  const [generatedContent, setGeneratedContent] = useState<{
    email: { subject: string; body: string } | null;
    agreement: { clauses: Array<{ title: string; content: string; confidence: number }> } | null;
    budget: { insights: Array<{ type: string; title: string; description: string; impact: string }> } | null;
    progress: { 
      status: string; 
      completionRate: number; 
      recommendations: Array<{ 
        priority: string; 
        action: string; 
        reasoning: string; 
        impact: string 
      }> 
    } | null;
  }>({
    email: null,
    agreement: null,
    budget: null,
    progress: null
  });
  
  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "High":
        return <Badge className="bg-destructive/10 text-destructive hover:bg-destructive/15">{priority}</Badge>;
      case "Medium":
        return <Badge className="bg-warning/10 text-warning hover:bg-warning/15">{priority}</Badge>;
      case "Low":
        return <Badge className="bg-success/10 text-success hover:bg-success/15">{priority}</Badge>;
      default:
        return <Badge>{priority}</Badge>;
    }
  };
  
  const getInsightBadge = (type: string) => {
    switch (type) {
      case "warning":
        return <Badge className="bg-warning/10 text-warning hover:bg-warning/15">Warning</Badge>;
      case "positive":
        return <Badge className="bg-success/10 text-success hover:bg-success/15">Opportunity</Badge>;
      case "info":
        return <Badge className="bg-info/10 text-info hover:bg-info/15">Info</Badge>;
      default:
        return <Badge>{type}</Badge>;
    }
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <BrainCircuit className="mr-2 text-brand-purple" size={20} />
          AI Assistant
        </CardTitle>
        <CardDescription>Intelligent tools to enhance your project workflow</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-4 mb-6">
            <TabsTrigger value="email">
              <Mail className="h-4 w-4 mr-2" /> Email Assistant
            </TabsTrigger>
            <TabsTrigger value="agreement">
              <FileText className="h-4 w-4 mr-2" /> Agreement Drafting
            </TabsTrigger>
            <TabsTrigger value="budget">
              <BarChart className="h-4 w-4 mr-2" /> Budget Insights
            </TabsTrigger>
            <TabsTrigger value="progress">
              <ChartGantt className="h-4 w-4 mr-2" /> Progress Suggestions
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="email" className="mt-0">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium mb-3">Email Generator</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">Subject</label>
                      <Input 
                        placeholder="Enter email subject" 
                        value={emailSubject}
                        onChange={(e) => setEmailSubject(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">Email Purpose</label>
                      <div className="grid grid-cols-2 gap-2">
                        <Button 
                          variant={emailPurpose === 'proposal' ? 'default' : 'outline'}
                          className={emailPurpose === 'proposal' ? 'bg-brand-purple hover:bg-brand-dark-purple' : ''}
                          onClick={() => setEmailPurpose('proposal')}
                        >
                          Proposal
                        </Button>
                        <Button 
                          variant={emailPurpose === 'update' ? 'default' : 'outline'}
                          className={emailPurpose === 'update' ? 'bg-brand-purple hover:bg-brand-dark-purple' : ''}
                          onClick={() => setEmailPurpose('update')}
                        >
                          Project Update
                        </Button>
                        <Button 
                          variant={emailPurpose === 'negotiation' ? 'default' : 'outline'}
                          className={emailPurpose === 'negotiation' ? 'bg-brand-purple hover:bg-brand-dark-purple' : ''}
                          onClick={() => setEmailPurpose('negotiation')}
                        >
                          Negotiation
                        </Button>
                        <Button 
                          variant={emailPurpose === 'followup' ? 'default' : 'outline'}
                          className={emailPurpose === 'followup' ? 'bg-brand-purple hover:bg-brand-dark-purple' : ''}
                          onClick={() => setEmailPurpose('followup')}
                        >
                          Follow-up
                        </Button>
                      </div>
                    </div>
                    <Button onClick={handleGenerateEmail} className="w-full bg-brand-purple hover:bg-brand-dark-purple">
                      <Mail className="mr-2 h-4 w-4" /> Generate Email
                    </Button>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium mb-3">Generated Email</h3>
                  {generatedContent.email ? (
                    <div className="border rounded-md p-4">
                      <div className="mb-2">
                        <p className="font-medium">{generatedContent.email.subject}</p>
                      </div>
                      <ScrollArea className="h-[200px] w-full">
                        <pre className="text-sm whitespace-pre-wrap p-2">{generatedContent.email.body}</pre>
                      </ScrollArea>
                      <div className="flex justify-end space-x-2 mt-4">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button variant="outline" size="sm">Copy</Button>
                        <Button size="sm" className="bg-brand-purple hover:bg-brand-dark-purple">
                          Use Template
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="border rounded-md p-8 flex flex-col items-center justify-center text-center h-[280px]">
                      <Mail className="h-10 w-10 text-muted-foreground mb-2" />
                      <p className="text-foreground">Email will appear here after generation</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="agreement" className="mt-0">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-medium">AI-Powered Agreement Assistance</h3>
                <Button onClick={handleGenerateAgreementClauses} className="bg-brand-purple hover:bg-brand-dark-purple">
                  <FileText className="mr-2 h-4 w-4" /> Generate Clauses
                </Button>
              </div>
              
              {generatedContent.agreement ? (
                <div className="space-y-4">
                  {generatedContent.agreement.clauses.map((clause, index) => (
                    <Card key={index} className="overflow-hidden">
                      <CardHeader className="py-3 bg-muted/40">
                        <div className="flex justify-between items-center">
                          <h4 className="text-sm font-medium">{clause.title}</h4>
                          <Badge className="bg-success/10 text-success">
                            {clause.confidence}% Match
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-3">
                        <p className="text-sm text-foreground">{clause.content}</p>
                        <div className="flex justify-end space-x-2 mt-4">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button size="sm" className="bg-brand-purple hover:bg-brand-dark-purple">
                            Use Clause
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="border rounded-md p-16 flex flex-col items-center justify-center text-center">
                  <FileText className="h-10 w-10 text-muted-foreground mb-2" />
                  <p className="text-foreground">AI-suggested clauses will appear here</p>
                  <p className="text-xs text-muted-foreground mt-2">Clauses are generated based on your project data and similar agreements</p>
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="budget" className="mt-0">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-medium">AI Budget Analysis</h3>
                <Button onClick={handleGenerateBudgetInsights} className="bg-brand-purple hover:bg-brand-dark-purple">
                  <BarChart className="mr-2 h-4 w-4" /> Generate Insights
                </Button>
              </div>
              
              {generatedContent.budget ? (
                <div className="space-y-4">
                  {generatedContent.budget.insights.map((insight, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center">
                            <h4 className="font-medium">{insight.title}</h4>
                          </div>
                          <div className="flex items-center gap-2">
                            {getInsightBadge(insight.type)}
                            <Badge variant="outline">Impact: {insight.impact}</Badge>
                          </div>
                        </div>
                        <p className="text-sm text-foreground mb-3">{insight.description}</p>
                        <div className="flex justify-end">
                          <Button size="sm" variant="outline">
                            Apply Suggestion <ArrowRight className="ml-2 h-3 w-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="border rounded-md p-16 flex flex-col items-center justify-center text-center">
                  <BarChart className="h-10 w-10 text-muted-foreground mb-2" />
                  <p className="text-foreground">Budget insights will appear here</p>
                  <p className="text-xs text-muted-foreground mt-2">AI will analyze your budget data to identify optimization opportunities</p>
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="progress" className="mt-0">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-medium">AI Progress Assistant</h3>
                <Button onClick={handleGenerateProgressSuggestions} className="bg-brand-purple hover:bg-brand-dark-purple">
                  <ChartGantt className="mr-2 h-4 w-4" /> Generate Recommendations
                </Button>
              </div>
              
              {generatedContent.progress ? (
                <div className="space-y-4">
                  <Card className="border-border">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <div>
                          <p className="text-sm text-foreground">Project Status</p>
                          <p className="font-medium">{generatedContent.progress.status}</p>
                        </div>
                        <div>
                          <p className="text-sm text-foreground">Completion</p>
                          <p className="font-medium">{generatedContent.progress.completionRate}%</p>
                        </div>
                      </div>
                      <div className="w-full h-2 bg-muted/40 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-brand-purple" 
                          style={{ width: `${generatedContent.progress.completionRate}%` }}
                        ></div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <h4 className="font-medium text-sm">Recommended Next Actions</h4>
                  
                  {generatedContent.progress.recommendations.map((rec, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="font-medium">{rec.action}</h4>
                          {getPriorityBadge(rec.priority)}
                        </div>
                        <div className="space-y-2">
                          <p className="text-sm text-foreground">
                            <span className="font-medium">Why: </span>
                            {rec.reasoning}
                          </p>
                          <p className="text-sm text-foreground">
                            <span className="font-medium">Impact: </span>
                            {rec.impact}
                          </p>
                        </div>
                        <div className="flex justify-end mt-3">
                          <Button size="sm">Add to Tasks</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="border rounded-md p-16 flex flex-col items-center justify-center text-center">
                  <ChartGantt className="h-10 w-10 text-muted-foreground mb-2" />
                  <p className="text-foreground">Project recommendations will appear here</p>
                  <p className="text-xs text-muted-foreground mt-2">AI will analyze your project status to suggest optimal next steps</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default ProjectAIAssistant;
