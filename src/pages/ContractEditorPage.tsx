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
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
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
  Edit,
  History,
  ArrowLeft,
  Sparkles,
  Shield,
  DollarSign,
  Calendar,
  Globe,
  FileCheck,
  Settings
} from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { TeamInvite } from '@/components/agreements/TeamInvite';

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
  const navigate = useNavigate();
  const { toast } = useToast();
  const contractId = searchParams.get('id');
  const isEditing = !!contractId;
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [showTeamInvite, setShowTeamInvite] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

  const [contractData, setContractData] = useState({
    title: isEditing ? 'Music Publishing Agreement - Universal Records' : '',
    type: 'licensing',
    status: 'draft',
    description: '',
    value: '$500,000',
    duration: '2 years',
    territory: 'Worldwide',
    effectiveDate: '2025-01-01'
  });

  const [parties, setParties] = useState<ContractParty[]>(
    isEditing ? [
      { id: '1', name: 'Universal Records', type: 'licensor', contact: 'legal@universal.com' },
      { id: '2', name: 'Artist Collective', type: 'licensee', contact: 'contracts@artistcollective.com' }
    ] : []
  );

  const [clauses, setClauses] = useState<ContractClause[]>(
    isEditing ? [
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
      },
      {
        id: '3',
        title: 'Territory',
        content: 'This agreement covers worldwide distribution rights excluding...',
        type: 'ai-generated'
      }
    ] : []
  );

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

  const handleSave = () => {
    toast({
      title: "Contract saved",
      description: isEditing ? "Your changes have been saved successfully" : "New contract created successfully"
    });
  };

  const handleExport = () => {
    toast({
      title: "Export started",
      description: "Your contract is being prepared for download...",
    });
  };

  const handleTitleSave = (newTitle: string) => {
    setContractData({...contractData, title: newTitle});
    setIsEditingTitle(false);
    toast({
      title: "Title updated",
      description: "Contract title has been updated successfully.",
    });
  };

  const handleAIAnalysis = () => {
    toast({
      title: "AI Analysis Started",
      description: "Analyzing contract for optimization opportunities..."
    });
  };

  const addParty = () => {
    const newParty: ContractParty = {
      id: Date.now().toString(),
      name: '',
      type: 'licensee',
      contact: ''
    };
    setParties([...parties, newParty]);
  };

  const addClause = () => {
    const newClause: ContractClause = {
      id: Date.now().toString(),
      title: '',
      content: '',
      type: 'custom'
    };
    setClauses([...clauses, newClause]);
  };

  const updateClause = (id: string, field: string, value: string) => {
    setClauses(clauses.map(clause => 
      clause.id === id ? { ...clause, [field]: value } : clause
    ));
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Enhanced Header */}
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="sm" 
                className="gap-2 text-gray-500"
                onClick={() => navigate('/contracts/repository')}
              >
                <ArrowLeft size={16} />
                Back to Contracts
              </Button>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                {isEditingTitle ? (
                  <Input
                    value={contractData.title}
                    onChange={(e) => setContractData({...contractData, title: e.target.value})}
                    onBlur={() => handleTitleSave(contractData.title)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleTitleSave(contractData.title);
                      if (e.key === 'Escape') setIsEditingTitle(false);
                    }}
                    className="text-3xl font-bold border-none p-0 h-auto"
                    autoFocus
                  />
                ) : (
                  <h1 
                    className="text-3xl font-bold cursor-pointer hover:text-blue-600 transition-colors"
                    onClick={() => setIsEditingTitle(true)}
                  >
                    {contractData.title || 'Untitled Contract'}
                  </h1>
                )}
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Last edited 10 minutes ago
                  </span>
                  <Badge variant="outline">{contractData.status}</Badge>
                  <span className="flex items-center gap-1">
                    <DollarSign className="h-3 w-3" />
                    {contractData.value}
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowTeamInvite(true)}
            >
              <Users className="mr-2 h-4 w-4" />
              Invite Team
            </Button>
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" />
              Export PDF
            </Button>
            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
              <Save className="mr-2 h-4 w-4" />
              Save Contract
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-blue-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Duration</p>
                  <p className="font-semibold">{contractData.duration}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-green-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Territory</p>
                  <p className="font-semibold">{contractData.territory}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-purple-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Parties</p>
                  <p className="font-semibold">{parties.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <FileCheck className="h-4 w-4 text-orange-500" />
                <div>
                  <p className="text-xs text-muted-foreground">Clauses</p>
                  <p className="font-semibold">{clauses.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Enhanced Main Editor */}
          <div className="lg:col-span-3 space-y-6">
            {/* Section Navigation */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {[
                { id: 'overview', label: 'Overview', icon: FileText },
                { id: 'parties', label: 'Parties', icon: Users },
                { id: 'terms', label: 'Terms', icon: Settings },
                { id: 'clauses', label: 'Clauses', icon: FileCheck },
                { id: 'financial', label: 'Financial', icon: DollarSign },
                { id: 'legal', label: 'Legal', icon: Shield }
              ].map(section => (
                <Button
                  key={section.id}
                  variant={activeSection === section.id ? "default" : "outline"}
                  size="sm"
                  className="whitespace-nowrap"
                  onClick={() => setActiveSection(section.id)}
                >
                  <section.icon className="h-4 w-4 mr-2" />
                  {section.label}
                </Button>
              ))}
            </div>

            {/* Dynamic Content Based on Active Section */}
            {activeSection === 'overview' && (
              <Card>
                <CardHeader>
                  <CardTitle>Contract Overview</CardTitle>
                  <CardDescription>Basic information and contract summary</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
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
                      <Label htmlFor="value">Contract Value</Label>
                      <Input
                        id="value"
                        value={contractData.value}
                        onChange={(e) => setContractData({...contractData, value: e.target.value})}
                        placeholder="$0"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={contractData.description}
                      onChange={(e) => setContractData({...contractData, description: e.target.value})}
                      placeholder="Describe the purpose and scope of this contract"
                      rows={4}
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {activeSection === 'parties' && (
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
            )}

            {activeSection === 'clauses' && (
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
            )}
          </div>

          {/* Enhanced AI Assistant Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  Smart Insights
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
                <Button className="w-full">
                  <Lightbulb className="mr-2 h-4 w-4" />
                  Run Smart Analysis
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contract Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Download className="mr-2 h-4 w-4" />
                  Export as PDF
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Share className="mr-2 h-4 w-4" />
                  Share for Review
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="mr-2 h-4 w-4" />
                  Generate Summary
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="mr-2 h-4 w-4" />
                  Version History
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Team Invite Modal */}
        <TeamInvite
          isOpen={showTeamInvite}
          onClose={() => setShowTeamInvite(false)}
          documentName={contractData.title}
        />
      </div>
    </Layout>
  );
};

export default ContractEditorPage;
