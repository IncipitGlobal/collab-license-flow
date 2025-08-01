import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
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
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { ProposalTemplates } from '@/components/proposals/ProposalTemplates';

const ProposalGenerator = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [proposalData, setProposalData] = useState({
    title: 'New Proposal',
    client: '',
    date: new Date().toLocaleDateString(),
    status: 'draft',
    description: ''
  });

  const [sections, setSections] = useState([
    { id: '1', title: 'Introduction', content: '' },
    { id: '2', title: 'Project Overview', content: '' },
    { id: '3', title: 'Scope of Work', content: '' }
  ]);

  const [selectedTemplate, setSelectedTemplate] = useState('standard');
  const [showTemplates, setShowTemplates] = useState(true);

  const handleSave = () => {
    toast({
      title: "Proposal saved",
      description: "Your proposal has been saved successfully"
    });
  };

  const handleAddSection = () => {
    const newSection = {
      id: Date.now().toString(),
      title: 'New Section',
      content: ''
    };
    setSections([...sections, newSection]);
  };

  const handleRemoveSection = (id: string) => {
    setSections(sections.filter(section => section.id !== id));
  };

  const updateSection = (id: string, field: string, value: string) => {
    setSections(sections.map(section => 
      section.id === id ? { ...section, [field]: value } : section
    ));
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">
              Create New Proposal
            </h1>
            <p className="text-muted-foreground">
              Craft a compelling proposal to win your next project
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate('/proposals/repository')}>
              <History className="mr-2 h-4 w-4" />
              Back to Repository
            </Button>
            <Button variant="outline">
              <Eye className="mr-2 h-4 w-4" />
              Preview
            </Button>
            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
              <Save className="mr-2 h-4 w-4" />
              Save Proposal
            </Button>
          </div>
        </div>

        {showTemplates && (
          <Card>
            <CardHeader>
              <CardTitle>Choose Template</CardTitle>
              <CardDescription>
                Select a template that best fits your proposal needs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ProposalTemplates 
                onSelectTemplate={(templateId) => {
                  setSelectedTemplate(templateId);
                  setShowTemplates(false);
                }}
                selectedTemplate={selectedTemplate}
              />
            </CardContent>
          </Card>
        )}

        {!showTemplates && (
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">Template: {selectedTemplate}</Badge>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowTemplates(true)}
              >
                Change Template
              </Button>
            </div>
          </div>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Proposal Details</CardTitle>
            <CardDescription>
              Basic information about your proposal
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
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
              <Label htmlFor="client">Client Name</Label>
              <Input
                id="client"
                value={proposalData.client}
                onChange={(e) => setProposalData({...proposalData, client: e.target.value})}
                placeholder="Enter client name"
              />
            </div>
            <div>
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={proposalData.date}
                onChange={(e) => setProposalData({...proposalData, date: e.target.value})}
              />
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={proposalData.description}
                onChange={(e) => setProposalData({...proposalData, description: e.target.value})}
                placeholder="Describe the purpose and scope of this proposal"
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex justify-between items-center">
            <CardTitle>Sections</CardTitle>
            <Button onClick={handleAddSection} size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Add Section
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {sections.map((section) => (
              <div key={section.id} className="p-4 border rounded-lg space-y-3">
                <div className="flex justify-between items-center">
                  <Input
                    value={section.title}
                    onChange={(e) => updateSection(section.id, 'title', e.target.value)}
                    placeholder="Section title"
                    className="font-medium"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveSection(section.id)}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                </div>
                <Textarea
                  value={section.content}
                  onChange={(e) => updateSection(section.id, 'content', e.target.value)}
                  placeholder="Enter section content"
                  rows={4}
                />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default ProposalGenerator;
