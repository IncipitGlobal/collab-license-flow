
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Download, FileQuestion, Plus, Printer, Send, Trash } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Checkbox } from '@/components/ui/checkbox';

const ProposalGenerator = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('create');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [productType, setProductType] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [proposalNumber, setProposalNumber] = useState('PROP-2025-001');
  const [generatedProposal, setGeneratedProposal] = useState<boolean>(false);
  const [sections, setSections] = useState([
    { id: '1', title: 'Executive Summary', content: '' },
    { id: '2', title: 'Licensing Opportunity', content: '' },
    { id: '3', title: 'Financial Terms', content: '' },
    { id: '4', title: 'Timeline', content: '' }
  ]);
  
  const updateSection = (id: string, content: string) => {
    setSections(sections.map(section => 
      section.id === id ? { ...section, content } : section
    ));
  };
  
  const addSection = () => {
    const newId = String(sections.length + 1);
    setSections([...sections, { id: newId, title: '', content: '' }]);
  };
  
  const updateSectionTitle = (id: string, title: string) => {
    setSections(sections.map(section => 
      section.id === id ? { ...section, title } : section
    ));
  };
  
  const removeSection = (id: string) => {
    if (sections.length > 1) {
      setSections(sections.filter(section => section.id !== id));
    } else {
      toast({
        title: "Cannot Remove",
        description: "Proposal must have at least one section.",
        variant: "destructive"
      });
    }
  };
  
  const handleGenerateProposal = () => {
    if (!clientName || !projectTitle) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }
    
    // Generate proposal
    setGeneratedProposal(true);
    setActiveTab('preview');
    toast({
      title: "Proposal Generated",
      description: "Your proposal has been created successfully."
    });
  };
  
  const handleSendProposal = () => {
    toast({
      title: "Proposal Sent",
      description: `Proposal ${proposalNumber} has been sent to ${clientEmail}.`
    });
  };
  
  const handleDownloadProposal = () => {
    toast({
      title: "Proposal Downloaded",
      description: "Proposal has been downloaded as a PDF."
    });
  };
  
  const handlePrintProposal = () => {
    toast({
      title: "Printing Proposal",
      description: "Sending proposal to printer..."
    });
  };
  
  const generateAIContent = (sectionId: string, sectionTitle: string) => {
    toast({
      title: "Generating Content",
      description: `AI is creating content for ${sectionTitle}...`
    });
    
    // Simulate AI generation
    setTimeout(() => {
      let generatedContent = '';
      
      switch (sectionTitle.toLowerCase()) {
        case 'executive summary':
          generatedContent = `We are pleased to present this licensing opportunity for ${productType || '[Product Type]'} featuring ${projectTitle || 'our intellectual property'}. This proposal outlines our strategic vision for a successful partnership that will benefit both parties.`;
          break;
        case 'licensing opportunity':
          generatedContent = `Our ${productType || 'product'} presents a unique opportunity in the current market. Based on our market research and analysis, we've identified significant growth potential in this segment with projected annual revenue of $1.5M - $3M.`;
          break;
        case 'financial terms':
          generatedContent = `We propose the following financial structure:\n- Royalty rate: 10% of net sales\n- Minimum guarantee: $100,000 per year\n- Marketing commitment: 5% of net sales\n- Payment terms: Quarterly royalty payments`;
          break;
        case 'timeline':
          generatedContent = `Proposed timeline:\n- Contract negotiation: 4 weeks\n- Product development: 12 weeks\n- Marketing planning: 8 weeks (concurrent)\n- Market launch: ${startDate ? new Date(startDate).toLocaleDateString('en-US', {month: 'long', year: 'numeric'}) : 'Q3 2025'}`;
          break;
        default:
          generatedContent = `This section will contain important information about ${sectionTitle}. The content will be customized based on the specific requirements and details of the project.`;
      }
      
      updateSection(sectionId, generatedContent);
      
      toast({
        title: "Content Generated",
        description: `AI has created content for "${sectionTitle}"`
      });
    }, 1500);
  };

  return (
    <Layout>
      <div className="flex items-center mb-6">
        <Link to="/licensing">
          <Button variant="ghost" className="gap-1">
            <ArrowLeft size={16} />
            Back to Licensing
          </Button>
        </Link>
        <div className="flex-1 text-center">
          <h1 className="text-2xl font-bold">Proposal Generator</h1>
        </div>
        <div className="w-[100px]"></div> {/* Empty div to balance the layout */}
      </div>
      
      <Card className="mb-6">
        <CardHeader className="pb-3">
          <CardTitle>Create Licensing Proposal</CardTitle>
          <CardDescription>Generate professional licensing proposals for potential partners</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-2 mb-6">
              <TabsTrigger value="create">Create Proposal</TabsTrigger>
              <TabsTrigger value="preview" disabled={!generatedProposal}>Preview</TabsTrigger>
            </TabsList>
            
            {activeTab === 'create' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="proposalNumber">Proposal Number</Label>
                      <Input 
                        id="proposalNumber" 
                        value={proposalNumber} 
                        onChange={(e) => setProposalNumber(e.target.value)} 
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="projectTitle">Project Title</Label>
                      <Input 
                        id="projectTitle" 
                        value={projectTitle} 
                        onChange={(e) => setProjectTitle(e.target.value)} 
                        placeholder="Enter project title"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="clientName">Client/Partner Name</Label>
                      <Input 
                        id="clientName" 
                        value={clientName} 
                        onChange={(e) => setClientName(e.target.value)} 
                        placeholder="Enter client name"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="clientEmail">Client Email</Label>
                      <Input 
                        id="clientEmail" 
                        type="email" 
                        value={clientEmail} 
                        onChange={(e) => setClientEmail(e.target.value)} 
                        placeholder="client@example.com"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="productType">Product/Service Type</Label>
                      <Input 
                        id="productType" 
                        value={productType}
                        onChange={(e) => setProductType(e.target.value)}
                        placeholder="e.g., Apparel, Toys, Digital Content"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="startDate">Proposed Start Date</Label>
                      <Input 
                        id="startDate" 
                        type="date" 
                        value={startDate} 
                        onChange={(e) => setStartDate(e.target.value)} 
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="endDate">Proposed End Date</Label>
                      <Input 
                        id="endDate" 
                        type="date" 
                        value={endDate} 
                        onChange={(e) => setEndDate(e.target.value)} 
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="territory">Territory</Label>
                      <Select defaultValue="global">
                        <SelectTrigger>
                          <SelectValue placeholder="Select territory" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="global">Global</SelectItem>
                          <SelectItem value="northamerica">North America</SelectItem>
                          <SelectItem value="europe">Europe</SelectItem>
                          <SelectItem value="asia">Asia Pacific</SelectItem>
                          <SelectItem value="latam">Latin America</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium">Proposal Sections</h3>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={addSection}
                      className="flex items-center gap-1"
                    >
                      <Plus size={14} />
                      Add Section
                    </Button>
                  </div>
                  
                  <div className="space-y-6">
                    {sections.map(section => (
                      <div key={section.id} className="p-4 border rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex-1 mr-3">
                            <Input 
                              placeholder="Section Title" 
                              value={section.title} 
                              onChange={(e) => updateSectionTitle(section.id, e.target.value)} 
                              className="font-medium"
                            />
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => generateAIContent(section.id, section.title)}
                            className="mr-2"
                          >
                            Generate AI Content
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => removeSection(section.id)}
                          >
                            <Trash size={14} className="text-red-500" />
                          </Button>
                        </div>
                        <Textarea 
                          placeholder="Enter section content or click 'Generate AI Content'..."
                          value={section.content}
                          onChange={(e) => updateSection(section.id, e.target.value)}
                          className="h-32"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-3">Additional Options</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="includeRoyalties" defaultChecked />
                      <Label htmlFor="includeRoyalties">Include royalty structure</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="includeTimeline" defaultChecked />
                      <Label htmlFor="includeTimeline">Include project timeline</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="includeBranding" defaultChecked />
                      <Label htmlFor="includeBranding">Include branding guidelines</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="includeMarketData" />
                      <Label htmlFor="includeMarketData">Include market data analysis</Label>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <Button 
                    className="bg-brand-purple hover:bg-brand-dark-purple"
                    onClick={handleGenerateProposal}
                  >
                    Generate Proposal
                  </Button>
                </div>
              </div>
            )}
            
            {activeTab === 'preview' && (
              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-lg border">
                  <div className="border-b pb-6 mb-6">
                    <div className="flex justify-between">
                      <div>
                        <h2 className="text-3xl font-bold text-brand-purple">LICENSING PROPOSAL</h2>
                        <p className="text-gray-700">{proposalNumber}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">Your Company Name</p>
                        <p>123 Business Street</p>
                        <p>City, State 12345</p>
                        <p>company@example.com</p>
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <h3 className="text-xl font-bold mb-4">{projectTitle}</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p><span className="font-medium">Prepared For:</span> {clientName}</p>
                          <p><span className="font-medium">Contact:</span> {clientEmail}</p>
                        </div>
                        <div>
                          <p><span className="font-medium">Proposed Period:</span> {startDate ? `${new Date(startDate).toLocaleDateString()} to ${new Date(endDate).toLocaleDateString()}` : 'To be determined'}</p>
                          <p><span className="font-medium">Date:</span> {new Date().toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {sections.map((section, index) => (
                    <div key={section.id} className={index < sections.length - 1 ? "mb-6" : ""}>
                      <h3 className="text-lg font-bold mb-3">{section.title}</h3>
                      <div className="whitespace-pre-line">
                        {section.content || `[Content for ${section.title} will appear here]`}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={handlePrintProposal}>
                    <Printer size={16} className="mr-2" />
                    Print
                  </Button>
                  <Button variant="outline" onClick={handleDownloadProposal}>
                    <Download size={16} className="mr-2" />
                    Download PDF
                  </Button>
                  <Button 
                    className="bg-brand-purple hover:bg-brand-dark-purple"
                    onClick={handleSendProposal}
                  >
                    <Send size={16} className="mr-2" />
                    Send to Client
                  </Button>
                </div>
              </div>
            )}
          </Tabs>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Proposal History</CardTitle>
          <CardDescription>Your recently created proposals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { id: 'PROP-2025-003', client: 'Sports Brand Inc.', date: 'May 18, 2025', title: 'Sports Apparel Licensing', status: 'Sent' },
              { id: 'PROP-2025-002', client: 'Character Toys Ltd.', date: 'May 12, 2025', title: 'Character Merchandise Licensing', status: 'Draft' },
              { id: 'PROP-2025-001', client: 'Music Distribution Co.', date: 'May 5, 2025', title: 'Music Rights Proposal', status: 'Under Review' }
            ].map(proposal => (
              <div key={proposal.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <FileQuestion size={20} className="text-brand-purple mr-3" />
                  <div>
                    <p className="font-medium">{proposal.id}</p>
                    <p className="text-sm text-gray-500">{proposal.title}</p>
                  </div>
                </div>
                <div className="text-sm">
                  <p>{proposal.date}</p>
                  <p className="text-gray-500">{proposal.client}</p>
                </div>
                <div>
                  <Button variant="outline" size="sm">View</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter className="justify-center border-t pt-4">
          <Button variant="link">View All Proposals</Button>
        </CardFooter>
      </Card>
    </Layout>
  );
};

export default ProposalGenerator;
