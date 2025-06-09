
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { FileText, Save, Download, Eye, Users, Calendar } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ContractEditor = () => {
  const { toast } = useToast();
  const [contractData, setContractData] = useState({
    title: '',
    type: '',
    parties: '',
    content: '',
    status: 'draft'
  });

  const contractTypes = [
    'Licensing Agreement',
    'Distribution Agreement',
    'Royalty Agreement',
    'Partnership Agreement',
    'Service Agreement',
    'Employment Contract',
    'Non-Disclosure Agreement'
  ];

  const handleSave = () => {
    toast({
      title: "Contract Saved",
      description: "Your contract has been saved as a draft.",
    });
  };

  const handlePreview = () => {
    toast({
      title: "Opening Preview",
      description: "Contract preview will open in a new window.",
    });
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Contract Editor</h1>
          <p className="text-gray-500">Create and edit legal contracts</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePreview}>
            <Eye className="mr-2 h-4 w-4" />
            Preview
          </Button>
          <Button variant="outline" onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save Draft
          </Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Contract Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Contract Title</Label>
                  <Input
                    id="title"
                    placeholder="Enter contract title"
                    value={contractData.title}
                    onChange={(e) => setContractData({...contractData, title: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Contract Type</Label>
                  <Select value={contractData.type} onValueChange={(value) => setContractData({...contractData, type: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select contract type" />
                    </SelectTrigger>
                    <SelectContent>
                      {contractTypes.map(type => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="parties">Parties Involved</Label>
                <Input
                  id="parties"
                  placeholder="Enter party names separated by commas"
                  value={contractData.parties}
                  onChange={(e) => setContractData({...contractData, parties: e.target.value})}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Contract Content</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Enter contract content here..."
                className="min-h-[400px]"
                value={contractData.content}
                onChange={(e) => setContractData({...contractData, content: e.target.value})}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Status & Info
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Status</Label>
                <div className="mt-1">
                  <Badge variant="secondary">
                    {contractData.status}
                  </Badge>
                </div>
              </div>
              
              <div>
                <Label>Created</Label>
                <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  {new Date().toLocaleDateString()}
                </div>
              </div>
              
              <div>
                <Label>Word Count</Label>
                <p className="text-sm text-gray-500">
                  {contractData.content.split(' ').filter(word => word.length > 0).length} words
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <FileText className="mr-2 h-4 w-4" />
                Add Template Clause
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Users className="mr-2 h-4 w-4" />
                Invite Collaborators
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Calendar className="mr-2 h-4 w-4" />
                Set Review Date
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default ContractEditor;
