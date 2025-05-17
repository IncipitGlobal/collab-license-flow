
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Sheet, 
  SheetContent, 
  SheetDescription, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from "@/components/ui/sheet";
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Save, 
  History, 
  Eye, 
  FilePlus, 
  Copy, 
  Clock, 
  Tag, 
  CheckCircle, 
  FileText, 
  ListChecks,
  FileWarning
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ClauseLibrary } from '@/components/agreements/ClauseLibrary';
import { VersionHistory } from '@/components/agreements/VersionHistory';

const AgreementEditor = () => {
  const { toast } = useToast();
  const [agreement, setAgreement] = useState({
    title: 'Music Distribution Agreement',
    version: '0.3',
    status: 'Draft',
    type: 'Digital',
    tags: ['music', 'digital', 'rights'],
    content: `MUSIC DISTRIBUTION AGREEMENT

THIS MUSIC DISTRIBUTION AGREEMENT (the "Agreement") is made and entered into as of [DATE], by and between [LICENSOR NAME], with offices at [ADDRESS] ("Licensor"), and [LICENSEE NAME], with offices at [ADDRESS] ("Licensee").

WHEREAS, Licensor owns or controls certain sound recordings and musical compositions; and

WHEREAS, Licensee desires to distribute such sound recordings and musical compositions through various digital platforms;

NOW, THEREFORE, in consideration of the mutual covenants and agreements set forth herein, the parties agree as follows:

1. GRANT OF RIGHTS

1.1 Licensor hereby grants to Licensee the non-exclusive right to distribute the sound recordings and musical compositions listed in Exhibit A (the "Content") through digital distribution platforms, including but not limited to [LIST PLATFORMS].

1.2 The territory for such distribution shall be [TERRITORY].

1.3 The term of this Agreement shall be for [TERM PERIOD], commencing on [START DATE] and ending on [END DATE], unless earlier terminated as provided herein.

2. ROYALTIES AND PAYMENTS

2.1 Licensee shall pay Licensor royalties equal to [PERCENTAGE]% of Net Receipts derived from the exploitation of the Content.

2.2 "Net Receipts" shall mean all amounts received by Licensee from the exploitation of the Content, less any applicable taxes, distribution fees, and third-party payment processing fees.

2.3 Payments shall be made quarterly, within thirty (30) days following the end of each calendar quarter.

3. REPRESENTATIONS AND WARRANTIES

3.1 Licensor represents and warrants that it owns or controls all rights necessary to grant the rights herein, and that the use of the Content as permitted herein will not infringe any third-party rights.

4. TERM AND TERMINATION

4.1 Either party may terminate this Agreement upon written notice if the other party breaches any material term of this Agreement and fails to cure such breach within thirty (30) days after receipt of written notice.

5. GENERAL PROVISIONS

5.1 This Agreement constitutes the entire understanding between the parties concerning the subject matter hereof.

5.2 This Agreement shall be governed by the laws of [JURISDICTION].

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

[LICENSOR NAME]                                [LICENSEE NAME]

________________________                 ________________________
By:                                                         By:
Title:                                                      Title:
Date:                                                      Date:`,
  });
  
  const [issues, setIssues] = useState([
    {
      type: 'warning',
      message: 'Territory not specified',
      section: 'Grant of Rights',
      line: 17
    },
    {
      type: 'warning',
      message: 'Term period not defined',
      section: 'Grant of Rights',
      line: 19
    },
    {
      type: 'error',
      message: 'Missing signature block for both parties',
      section: 'Signatures',
      line: 51
    }
  ]);
  
  const handleSave = () => {
    toast({
      title: "Agreement saved",
      description: `Version ${agreement.version} saved successfully.`,
    });
  };
  
  const handleVersionHistory = () => {
    // Show version history
  };
  
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">{agreement.title}</h1>
          <div className="flex items-center gap-2 mt-1">
            <Badge className="bg-gray-100 text-gray-800">v{agreement.version}</Badge>
            <Badge className="bg-gray-100 text-gray-800">
              <Clock size={14} className="mr-1" />
              Last edited: Today at 2:30 PM
            </Badge>
            <Badge className={agreement.status === 'Draft' ? "bg-gray-100 text-gray-800" : "bg-green-100 text-green-800"}>
              {agreement.status}
            </Badge>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Eye size={18} className="mr-2" />
            Preview
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">
                <History size={18} className="mr-2" />
                Version History
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[500px] sm:w-[600px]">
              <SheetHeader>
                <SheetTitle>Version History</SheetTitle>
                <SheetDescription>
                  Track changes and restore previous versions.
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6">
                <VersionHistory />
              </div>
            </SheetContent>
          </Sheet>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple" onClick={handleSave}>
            <Save size={18} className="mr-2" />
            Save
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex justify-between items-center">
                <div>Agreement Editor</div>
                <div className="flex gap-2">
                  <Select defaultValue="draft">
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="review">In Review</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="expired">Expired</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <Input 
                  placeholder="Agreement Title" 
                  className="text-lg font-medium"
                  value={agreement.title}
                  onChange={(e) => setAgreement({ ...agreement, title: e.target.value })}
                />
              </div>
              <Textarea 
                className="min-h-[500px] font-mono"
                value={agreement.content}
                onChange={(e) => setAgreement({ ...agreement, content: e.target.value })}
              />
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="flex items-center gap-2">
                <FileWarning size={18} className="text-amber-500" />
                <span>{issues.length} issues found</span>
              </div>
              <div className="flex gap-2">
                <Button variant="outline">
                  <FilePlus size={18} className="mr-2" />
                  Create from Template
                </Button>
                <Button variant="outline">
                  <Copy size={18} className="mr-2" />
                  Duplicate
                </Button>
              </div>
            </CardFooter>
          </Card>
        </div>
        
        <div className="lg:col-span-1">
          <Tabs defaultValue="clauses">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="clauses">Clauses</TabsTrigger>
              <TabsTrigger value="issues">Issues</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
            </TabsList>
            
            <TabsContent value="clauses">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Clause Library</CardTitle>
                </CardHeader>
                <CardContent>
                  <ClauseLibrary onInsertClause={(clause) => {
                    setAgreement({
                      ...agreement,
                      content: agreement.content + '\n\n' + clause
                    });
                    toast({
                      title: "Clause inserted",
                      description: "The clause has been added to your agreement.",
                    });
                  }} />
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="issues">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Issues</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {issues.map((issue, index) => (
                      <div 
                        key={index} 
                        className={`p-3 rounded-md ${
                          issue.type === 'error' ? 'bg-red-50 border border-red-200' : 'bg-amber-50 border border-amber-200'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <FileWarning size={16} className={issue.type === 'error' ? 'text-red-500' : 'text-amber-500'} />
                          <div>
                            <p className="font-medium text-sm">{issue.message}</p>
                            <p className="text-xs text-gray-500">
                              Section: {issue.section}, Line: {issue.line}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="details">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Agreement Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Type</label>
                      <Select defaultValue={agreement.type}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Digital">Digital</SelectItem>
                          <SelectItem value="Merchandise">Merchandise</SelectItem>
                          <SelectItem value="Legal">Legal</SelectItem>
                          <SelectItem value="Media">Media</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium">Tags</label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {agreement.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="flex items-center gap-1">
                            {tag}
                            <button className="text-gray-400 hover:text-gray-500">×</button>
                          </Badge>
                        ))}
                        <Button variant="outline" size="sm" className="h-7">
                          <Tag size={12} className="mr-1" />
                          Add
                        </Button>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium">Related Projects</label>
                      <div className="flex flex-col gap-2 mt-2">
                        <div className="flex items-center gap-2 p-2 border rounded-md">
                          <FileText size={14} className="text-gray-500" />
                          <span className="text-sm">Music Distribution Platform</span>
                        </div>
                        <Button variant="outline" size="sm" className="mt-1">
                          Link to Project
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default AgreementEditor;
