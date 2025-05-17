
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  Save, 
  Download, 
  Users, 
  History, 
  CheckSquare, 
  Settings,
  FileSearch,
  Copy
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ClauseLibrary } from '@/components/agreements/ClauseLibrary';
import { CollaborativeEditor } from '@/components/agreements/CollaborativeEditor';
import { useToast } from '@/hooks/use-toast';

const AgreementEditor = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const documentId = queryParams.get('id');
  const [documentName, setDocumentName] = useState('New Agreement');
  const [activeTab, setActiveTab] = useState('editor');
  const { toast } = useToast();

  // Sample agreement content for demonstration
  const sampleContent = documentId 
    ? `LICENSING AGREEMENT

THIS LICENSING AGREEMENT (the "Agreement") is made and entered into as of June 15, 2025, by and between ABC Licensing Corp. ("Licensor"), and XYZ Merchandise, Inc. ("Licensee").

WHEREAS, Licensor is the owner of certain intellectual property described as: Sports brand logos, marks, and related graphics;

WHEREAS, Licensee desires to use such intellectual property for the purpose of: manufacturing and distributing licensed merchandise;

NOW, THEREFORE, in consideration of the mutual covenants and agreements set forth herein, the parties agree as follows:

1. GRANT OF LICENSE

1.1 License Grant. Subject to the terms and conditions of this Agreement, Licensor hereby grants to Licensee a non-exclusive license to use the Licensed Content for the purpose set forth above.

1.2 Territory. The territory for this license shall be worldwide.

1.3 Term. The term of this Agreement shall be for 2 years and 0 months, commencing on July 1, 2025.

2. ROYALTIES AND PAYMENTS

2.1 Royalty Rate. Licensee shall pay Licensor royalties equal to 7% of Net Receipts derived from the exploitation of the Licensed Content.

2.2 "Net Receipts" shall mean all amounts actually received by Licensee from the exploitation of the Licensed Content, less any applicable taxes, distribution fees, and third-party payment processing fees.

2.3 Minimum Guarantee. Licensee shall pay Licensor a non-refundable minimum guarantee of $50,000, recoupable against future royalties, payable as follows: $25,000 upon execution and $25,000 within 90 days.`
    : '';

  // If a document ID is provided, fetch the document name
  useEffect(() => {
    if (documentId) {
      // In a real app, you would fetch the document details here
      setDocumentName(documentId === 'agr-001' 
        ? 'Sports Brand Licensing' 
        : documentId === 'agr-002'
          ? 'Character Licensing for Toys'
          : documentId === 'agr-003'
            ? 'Music Distribution Rights'
            : 'Untitled Agreement');
    }
  }, [documentId]);

  const handleInsertClause = (clause: string) => {
    toast({
      title: "Clause inserted",
      description: "The selected clause has been inserted into the document.",
    });
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <FileText size={24} className="text-brand-purple" />
          <div>
            <h1 className="text-2xl font-bold">{documentName}</h1>
            <p className="text-sm text-gray-500">Last edited 10 minutes ago</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download size={18} className="mr-2" />
            Export
          </Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple">
            <Save size={18} className="mr-2" />
            Save
          </Button>
        </div>
      </div>

      <Tabs 
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <div className="flex justify-between items-center">
          <TabsList>
            <TabsTrigger value="editor" className="gap-2">
              <FileText size={16} />
              Editor
            </TabsTrigger>
            <TabsTrigger value="review" className="gap-2">
              <CheckSquare size={16} />
              Review
            </TabsTrigger>
            <TabsTrigger value="history" className="gap-2">
              <History size={16} />
              Version History
            </TabsTrigger>
            <TabsTrigger value="settings" className="gap-2">
              <Settings size={16} />
              Settings
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="gap-1">
              <Copy size={14} />
              Duplicate
            </Button>
            <Button variant="ghost" size="sm" className="gap-1">
              <Users size={14} />
              Share
            </Button>
          </div>
        </div>

        <TabsContent value="editor" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3">
              <CollaborativeEditor 
                initialContent={sampleContent} 
                documentId={documentId || undefined}
                documentName={documentName}
              />
            </div>
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Clause Library</CardTitle>
                </CardHeader>
                <CardContent>
                  <ClauseLibrary onInsertClause={handleInsertClause} />
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="review">
          <Card>
            <CardHeader>
              <CardTitle>Document Review</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Review features will be available soon.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Version History</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Version history will be available soon.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Document Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Document Name</label>
                <Input 
                  value={documentName}
                  onChange={(e) => setDocumentName(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </Layout>
  );
};

export default AgreementEditor;
