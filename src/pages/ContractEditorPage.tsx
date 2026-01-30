import React, { useState, useEffect } from 'react';
import MainLayout from '@/components/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  Save, 
  Eye, 
  Download, 
  Share, 
  MessageSquare, 
  Clock,
  FileText,
  Users,
  Lightbulb,
  CheckCircle,
  AlertTriangle,
  Plus,
  Minus,
  Edit,
  History
} from 'lucide-react';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { ContractActions } from '@/components/contracts/ContractActions';
import DigitalSignaturePanel from '@/components/contracts/DigitalSignaturePanel';

interface ContractClause {
  id: string;
  title: string;
  content: string;
  type: 'standard' | 'custom' | 'ai-generated';
  aiSuggestion?: string;
}

interface ContractParty {
  id: string;
  name: string;
  type: 'licensor' | 'licensee' | 'distributor' | 'partner';
  contact: string;
}

const ContractEditorPage = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const contractId = searchParams.get('id');
  const isEditing = !!contractId;

  const [contractData, setContractData] = useState({
    title: '',
    type: 'licensing',
    status: 'draft',
    description: ''
  });

  const [previewOpen, setPreviewOpen] = useState(false);
  const [parties, setParties] = useState<ContractParty[]>([]);
  const [clauses, setClauses] = useState<ContractClause[]>([]);

  const [aiInsights, setAiInsights] = useState([
    {
      type: 'optimization',
      message: 'Consider adding performance milestones to improve deal structure',
      severity: 'medium'
    },
    {
      type: 'risk',
      message: 'Territory restrictions may limit revenue potential',
      severity: 'high'
    },
    {
      type: 'suggestion',
      message: 'Add automatic renewal clause with performance criteria',
      severity: 'low'
    }
  ]);

  // Handle template data from navigation state
  useEffect(() => {
    if (location.state) {
      const templateData = location.state as { title: string; content: string };
      setContractData(prev => ({
        ...prev,
        title: templateData.title || prev.title,
        description: templateData.content || prev.description
      }));
      
      // Show success message when template is loaded
      if (templateData.content) {
        toast({
          title: "Template Loaded",
          description: "Contract template has been successfully applied to the editor.",
        });
      }
    } else if (isEditing) {
      // Load existing contract data
      setContractData({
        title: 'Music Publishing Agreement - Universal Records',
        type: 'licensing',
        status: 'draft',
        description: ''
      });
      setParties([
        { id: '1', name: 'Universal Records', type: 'licensor', contact: 'legal@universal.com' },
        { id: '2', name: 'Artist Collective', type: 'licensee', contact: 'contracts@artistcollective.com' }
      ]);
      setClauses([
        {
          id: '1',
          title: 'Grant of Rights',
          content: 'Licensor hereby grants to Licensee an exclusive license to use, reproduce, and distribute the licensed intellectual property...',
          type: 'standard'
        },
        {
          id: '2',
          title: 'Royalty Terms',
          content: 'Licensee shall pay Licensor a royalty of fifteen percent (15%) of net revenues...',
          type: 'custom',
          aiSuggestion: 'Consider implementing tiered royalty structure based on sales volume'
        }
      ]);
    }
  }, [location.state, isEditing, toast]);

  const handleSave = () => {
    toast({
      title: "Contract saved",
      description: isEditing ? "Your changes have been saved successfully" : "New contract created successfully"
    });
  };

  const handlePreview = () => {
    setPreviewOpen(true);
  };

  const handleExportPDF = () => {
    toast({
      title: "Exporting PDF",
      description: "Your contract is being exported as PDF. This may take a few moments..."
    });
  };

  const handleShareReview = (shareData: any) => {
    console.log('Sharing with:', shareData);
    toast({
      title: "Contract Shared",
      description: `Contract has been shared with ${shareData.emails.length} recipient(s) for ${shareData.permissions} access.`
    });
  };

  const handleGenerateSummary = () => {
    toast({
      title: "Summary Generated",
      description: "AI-powered contract summary has been generated and is ready for download."
    });
  };

  const handleVersionHistory = () => {
    toast({
      title: "Version History",
      description: "Opening version history with all contract revisions and changes..."
    });
  };

  const handleAIAnalysis = () => {
    toast({
      title: "AI Analysis Started",
      description: "Analyzing contract for risks, opportunities, and optimization suggestions..."
    });
    
    // Simulate AI analysis with updated insights
    setTimeout(() => {
      setAiInsights([
        {
          type: 'optimization',
          message: 'Consider adding performance milestones to improve deal structure',
          severity: 'medium'
        },
        {
          type: 'risk',
          message: 'Territory restrictions may limit revenue potential',
          severity: 'high'
        },
        {
          type: 'suggestion',
          message: 'Add automatic renewal clause with performance criteria',
          severity: 'low'
        },
        {
          type: 'compliance',
          message: 'Contract meets 95% of legal compliance requirements',
          severity: 'low'
        }
      ]);
      
      toast({
        title: "AI Analysis Complete",
        description: "Contract analysis finished. Check the AI Insights panel for recommendations."
      });
    }, 2000);
  };

  const addParty = () => {
    const newParty: ContractParty = {
      id: Date.now().toString(),
      name: '',
      type: 'licensee',
      contact: ''
    };
    setParties([...parties, newParty]);
    
    // Update contract description to include the new party
    setContractData(prev => ({
      ...prev,
      description: prev.description + `\n\nPARTY ${parties.length + 1}: [${newParty.type.toUpperCase()}] - ${newParty.name || '[Name to be entered]'} (${newParty.contact || '[Contact to be entered]'})`
    }));
  };

  const addClause = () => {
    const newClause: ContractClause = {
      id: Date.now().toString(),
      title: '',
      content: '',
      type: 'custom'
    };
    setClauses([...clauses, newClause]);
    
    // Update contract description to include the new clause
    setContractData(prev => ({
      ...prev,
      description: prev.description + `\n\n${clauses.length + 1}. [NEW CLAUSE TITLE]\n\n[Clause content to be entered]\n`
    }));
  };

  const updateClause = (id: string, field: string, value: string) => {
    setClauses(clauses.map(clause => 
      clause.id === id ? { ...clause, [field]: value } : clause
    ));
    
    // Update contract description when clause content changes
    const clause = clauses.find(c => c.id === id);
    if (clause && field === 'content') {
      setContractData(prev => ({
        ...prev,
        description: prev.description.replace(
          `[Clause content to be entered]`,
          value || '[Clause content to be entered]'
        )
      }));
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">
              {isEditing ? 'Edit Contract' : 'Create New Contract'}
            </h1>
            <p className="text-muted-foreground">
              {isEditing ? 'Modify and optimize your contract' : 'Build a comprehensive intellectual property contract'}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate('/contracts/templates')}>
              <History className="mr-2 h-4 w-4" />
              Back to Templates
            </Button>
            <Button variant="outline" onClick={handlePreview}>
              <Eye className="mr-2 h-4 w-4" />
              Preview
            </Button>
            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
              <Save className="mr-2 h-4 w-4" />
              Save Contract
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Editor */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="details">Contract Details</TabsTrigger>
                <TabsTrigger value="parties">Parties</TabsTrigger>
                <TabsTrigger value="clauses">Clauses</TabsTrigger>
                <TabsTrigger value="signatures">Signatures</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Basic Information</CardTitle>
                    <CardDescription>Essential contract details and classification</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="title">Contract Title</Label>
                      <Input
                        id="title"
                        value={contractData.title}
                        onChange={(e) => setContractData({...contractData, title: e.target.value})}
                        placeholder="Enter contract title"
                      />
                    </div>
                    <div>
                      <Label htmlFor="type">Contract Type</Label>
                      <Select value={contractData.type} onValueChange={(value) => setContractData({...contractData, type: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="licensing">Licensing Agreement</SelectItem>
                          <SelectItem value="royalty">Royalty Agreement</SelectItem>
                          <SelectItem value="distribution">Distribution Agreement</SelectItem>
                          <SelectItem value="partnership">Partnership Agreement</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={contractData.description}
                        onChange={(e) => setContractData({...contractData, description: e.target.value})}
                        placeholder="Describe the purpose and scope of this contract"
                        rows={12}
                        className="min-h-[300px] font-mono text-sm"
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="parties" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>Contract Parties</CardTitle>
                        <CardDescription>Define all parties involved in this contract</CardDescription>
                      </div>
                      <Button onClick={addParty} size="sm">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Party
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {parties.map((party) => (
                      <div key={party.id} className="p-4 border rounded-lg space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label>Party Name</Label>
                            <Input
                              value={party.name}
                              onChange={(e) => {
                                setParties(parties.map(p => p.id === party.id ? {...p, name: e.target.value} : p));
                              }}
                              placeholder="Company or individual name"
                            />
                          </div>
                          <div>
                            <Label>Role</Label>
                            <Select value={party.type} onValueChange={(value) => {
                              setParties(parties.map(p => p.id === party.id ? {...p, type: value as any} : p));
                            }}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="licensor">Licensor</SelectItem>
                                <SelectItem value="licensee">Licensee</SelectItem>
                                <SelectItem value="distributor">Distributor</SelectItem>
                                <SelectItem value="partner">Partner</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div>
                          <Label>Contact Information</Label>
                          <Input
                            value={party.contact}
                            onChange={(e) => {
                              setParties(parties.map(p => p.id === party.id ? {...p, contact: e.target.value} : p));
                            }}
                            placeholder="Email or contact details"
                          />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="clauses" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle>Contract Clauses</CardTitle>
                        <CardDescription>Build your contract with standardized and custom clauses</CardDescription>
                      </div>
                      <Button onClick={addClause} size="sm">
                        <Plus className="mr-2 h-4 w-4" />
                        Add Clause
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {clauses.map((clause) => (
                      <div key={clause.id} className="p-4 border rounded-lg space-y-3">
                        <div className="flex justify-between items-center">
                          <Input
                            value={clause.title}
                            onChange={(e) => updateClause(clause.id, 'title', e.target.value)}
                            placeholder="Clause title"
                            className="font-medium"
                          />
                          <Badge variant={clause.type === 'ai-generated' ? 'default' : 'secondary'}>
                            {clause.type === 'ai-generated' ? 'AI Generated' : clause.type}
                          </Badge>
                        </div>
                        <Textarea
                          value={clause.content}
                          onChange={(e) => updateClause(clause.id, 'content', e.target.value)}
                          placeholder="Enter clause content"
                          rows={4}
                        />
                        {clause.aiSuggestion && (
                          <div className="bg-blue-50 p-3 rounded-md border border-blue-200">
                            <div className="flex items-start gap-2">
                              <Lightbulb className="h-4 w-4 text-blue-500 mt-0.5" />
                              <div>
                                <p className="text-sm font-medium text-blue-800">AI Suggestion</p>
                                <p className="text-sm text-blue-700">{clause.aiSuggestion}</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="signatures" className="space-y-4">
                <DigitalSignaturePanel 
                  contractTitle={contractData.title}
                  onSignatureComplete={(signatureData) => {
                    console.log('Signature completed:', signatureData);
                    toast({
                      title: "Contract Signed",
                      description: "Your signature has been successfully applied to the contract.",
                    });
                  }}
                />
              </TabsContent>
            </Tabs>
          </div>

          {/* AI Assistant Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  AI Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {aiInsights.map((insight, index) => (
                  <div key={index} className="p-3 rounded-lg border">
                    <div className="flex items-start gap-2">
                      {insight.severity === 'high' && <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />}
                      {insight.severity === 'medium' && <MessageSquare className="h-4 w-4 text-yellow-500 mt-0.5" />}
                      {insight.severity === 'low' && <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />}
                      <div>
                        <p className="text-sm font-medium capitalize">{insight.type}</p>
                        <p className="text-sm text-muted-foreground">{insight.message}</p>
                      </div>
                    </div>
                  </div>
                ))}
                <Button onClick={handleAIAnalysis} className="w-full">
                  <Lightbulb className="mr-2 h-4 w-4" />
                  Run AI Analysis
                </Button>
              </CardContent>
            </Card>

            <ContractActions
              contractTitle={contractData.title}
              contractContent={contractData.description}
              onExportPDF={handleExportPDF}
              onShareForReview={handleShareReview}
              onGenerateSummary={handleGenerateSummary}
              onVersionHistory={handleVersionHistory}
            />
          </div>
        </div>
      </div>

      {/* Preview Dialog */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Contract Preview</DialogTitle>
            <DialogDescription>
              Preview of {contractData.title || 'Untitled Contract'}
            </DialogDescription>
          </DialogHeader>
          
          <div className="mt-4 space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="text-xl">{contractData.title}</CardTitle>
                  <Badge variant="outline">{contractData.type}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="prose max-w-none">
                  <pre className="whitespace-pre-wrap text-sm">
                    {contractData.description || 'No contract content available.'}
                  </pre>
                </div>
              </CardContent>
            </Card>
            
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setPreviewOpen(false)}>
                Close Preview
              </Button>
              <Button onClick={handleExportPDF}>
                <Download className="mr-2 h-4 w-4" />
                Export as PDF
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
};

export default ContractEditorPage;
