
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search, PlusCircle, FileText, Sparkles, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';

interface ClauseLibraryProps {
  onInsertClause: (clause: string) => void;
  documentType?: string;
}

interface ClauseCategory {
  name: string;
  clauses: Clause[];
}

interface Clause {
  title: string;
  content: string;
}

interface AIClause extends Clause {
  confidence: number;
}

export const ClauseLibrary: React.FC<ClauseLibraryProps> = ({ 
  onInsertClause,
  documentType = 'agreement'
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('library');
  const [generating, setGenerating] = useState(false);
  const [generatedClauses, setGeneratedClauses] = useState<AIClause[]>([]);
  
  const isContract = documentType === 'contract';
  
  // Mock data for agreement clauses
  const agreementCategories: ClauseCategory[] = [
    {
      name: 'IP Rights',
      clauses: [
        {
          title: 'Grant of License',
          content: `1.1 Grant of Rights. Subject to the terms and conditions of this Agreement, Licensor hereby grants to Licensee a non-exclusive, non-transferable license to use the Licensed Content solely for the purposes expressly set forth in this Agreement.`
        },
        {
          title: 'Restrictions',
          content: `1.2 Restrictions. Licensee shall not: (a) sublicense, sell, rent, lease, transfer, assign, or otherwise make available the Licensed Content to any third party; (b) modify, adapt, alter, translate, or create derivative works from the Licensed Content; or (c) remove, alter, or obscure any proprietary notices on the Licensed Content.`
        },
        {
          title: 'Ownership',
          content: `1.3 Ownership. Licensor retains all right, title, and interest in and to the Licensed Content, including all intellectual property rights therein. Nothing in this Agreement shall be construed as granting Licensee any rights in or to the Licensed Content except for the limited license rights expressly granted herein.`
        }
      ]
    },
    {
      name: 'Payment Terms',
      clauses: [
        {
          title: 'Royalty Rate',
          content: `2.1 Royalty Rate. Licensee shall pay Licensor a royalty equal to [PERCENTAGE]% of the Net Sales derived from the Licensed Products. "Net Sales" means the gross amount received by Licensee from the sale of the Licensed Products, less returns, discounts, and allowances.`
        },
        {
          title: 'Minimum Guarantee',
          content: `2.2 Minimum Guarantee. Licensee shall pay Licensor a non-refundable minimum guarantee of [AMOUNT] dollars ($[AMOUNT]), which shall be recoupable against royalties payable hereunder. The minimum guarantee shall be payable as follows: (a) [AMOUNT] dollars ($[AMOUNT]) upon execution of this Agreement; and (b) the balance on [DATE].`
        },
        {
          title: 'Reporting and Payment',
          content: `2.3 Reporting and Payment. Within thirty (30) days after the end of each calendar quarter, Licensee shall furnish to Licensor a written statement showing the Net Sales of the Licensed Products during such quarter, the royalties due thereon, and such other information as Licensor may reasonably request. Each such statement shall be accompanied by payment of the royalties due for such quarter.`
        }
      ]
    },
    {
      name: 'Term and Termination',
      clauses: [
        {
          title: 'Term',
          content: `3.1 Term. This Agreement shall commence on the Effective Date and shall continue for a period of [NUMBER] years, unless earlier terminated in accordance with the terms of this Agreement.`
        },
        {
          title: 'Termination for Breach',
          content: `3.2 Termination for Breach. Either party may terminate this Agreement if the other party breaches any material term of this Agreement and fails to cure such breach within thirty (30) days after receiving written notice thereof.`
        },
        {
          title: 'Effect of Termination',
          content: `3.3 Effect of Termination. Upon termination of this Agreement for any reason: (a) all licenses granted hereunder shall immediately terminate; (b) Licensee shall immediately cease all use of the Licensed Content; and (c) Licensee shall, within ten (10) days, return or destroy all copies of the Licensed Content in its possession or control.`
        }
      ]
    }
  ];
  
  // Mock data for contract clauses
  const contractCategories: ClauseCategory[] = [
    {
      name: 'General Terms',
      clauses: [
        {
          title: 'Definitions',
          content: `1.1 Definitions. For purposes of this Agreement, the following terms shall have the meanings set forth below.`
        },
        {
          title: 'Entire Agreement',
          content: `1.2 Entire Agreement. This Agreement, including all exhibits and schedules attached hereto, constitutes the entire agreement between the parties with respect to the subject matter hereof and supersedes all prior or contemporaneous communications, representations, or agreements, whether oral or written.`
        },
        {
          title: 'Amendments',
          content: `1.3 Amendments. This Agreement may be amended only by a written instrument signed by both parties.`
        }
      ]
    },
    {
      name: 'Indemnification',
      clauses: [
        {
          title: 'Mutual Indemnification',
          content: `7.1 Mutual Indemnification. Each party (the "Indemnifying Party") shall defend, indemnify, and hold harmless the other party, its affiliates, and their respective officers, directors, employees, and agents (collectively, the "Indemnified Parties") from and against any and all claims, damages, losses, liabilities, costs, and expenses (including reasonable attorneys' fees) arising out of or relating to any claim or action brought by a third party against an Indemnified Party based on: (a) the Indemnifying Party's breach of this Agreement; or (b) the Indemnifying Party's gross negligence or willful misconduct.`
        },
        {
          title: 'Indemnification Procedure',
          content: `7.2 Indemnification Procedure. The Indemnified Party shall: (a) promptly notify the Indemnifying Party in writing of any claim for which indemnification is sought; (b) give the Indemnifying Party sole control over the defense and settlement of such claim; and (c) provide the Indemnifying Party, at the Indemnifying Party's expense, with all assistance reasonably requested in connection with the defense and settlement of such claim.`
        }
      ]
    },
    {
      name: 'Confidentiality',
      clauses: [
        {
          title: 'Confidential Information',
          content: `8.1 Confidential Information. Each party (the "Receiving Party") acknowledges that it may have access to certain confidential and proprietary information of the other party (the "Disclosing Party"). The Receiving Party shall: (a) maintain the confidentiality of the Disclosing Party's Confidential Information; (b) not disclose such Confidential Information to any third party without the Disclosing Party's prior written consent; and (c) use such Confidential Information only as necessary to fulfill its obligations or exercise its rights under this Agreement.`
        },
        {
          title: 'Exclusions',
          content: `8.2 Exclusions. The obligations set forth in Section 8.1 shall not apply to any information that: (a) is or becomes generally available to the public through no fault of the Receiving Party; (b) was rightfully known to the Receiving Party prior to its receipt from the Disclosing Party; (c) is rightfully obtained by the Receiving Party from a third party without restriction on use or disclosure; or (d) is independently developed by the Receiving Party without reference to the Disclosing Party's Confidential Information.`
        }
      ]
    }
  ];
  
  const categories = isContract ? contractCategories : agreementCategories;
  
  // Filter clauses based on search query
  const filteredCategories = searchQuery
    ? categories.map(category => ({
        name: category.name,
        clauses: category.clauses.filter(clause => 
          clause.title.toLowerCase().includes(searchQuery.toLowerCase())
        )
      })).filter(category => category.clauses.length > 0)
    : categories;

  // Mock AI clause generation
  const generateAIClauses = () => {
    setGenerating(true);
    toast({
      title: "Analyzing Agreement",
      description: "AI is generating optimized clauses based on project data..."
    });
    
    // Simulate AI processing time
    setTimeout(() => {
      setGeneratedClauses([
        {
          title: 'Licensing Territory',
          content: `1.4 Territory. The license granted herein applies to the following territories: North America, Europe, and Asia (the "Territory"). Any distribution or commercialization outside the Territory requires separate written agreement from Licensor.`,
          confidence: 94
        },
        {
          title: 'Quality Control',
          content: `4.1 Quality Standards. Licensee shall ensure that all Licensed Products meet or exceed the quality standards set forth in Exhibit A. Licensor reserves the right to inspect and test the Licensed Products at any time to ensure compliance with such standards.`,
          confidence: 87
        },
        {
          title: 'Digital Rights',
          content: `5.3 Digital Distribution Rights. Licensee may distribute the Licensed Products through digital platforms and e-commerce channels within the Territory, subject to the following restrictions: (a) Licensee shall implement appropriate digital rights management to prevent unauthorized copying; (b) Licensee shall ensure that all digital versions include Licensor's copyright notices and trademarks; and (c) Licensee shall provide Licensor with monthly reports on digital sales.`,
          confidence: 91
        }
      ]);
      setGenerating(false);
    }, 2000);
  };

  const handleFeedback = (positive: boolean, clauseTitle: string) => {
    toast({
      title: positive ? "Feedback Recorded" : "Feedback Noted",
      description: positive ? 
        "This will help improve future clause suggestions" : 
        "We'll work to improve these suggestions"
    });
  };

  return (
    <div className="space-y-4">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-2">
          <TabsTrigger value="library">Clause Library</TabsTrigger>
          <TabsTrigger value="ai-suggestions" className="flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5" /> AI Suggestions
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="library" className="space-y-4 pt-4">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground" />
            <Input
              type="search"
              placeholder={`Search ${isContract ? 'contract' : 'agreement'} clauses...`}
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <ScrollArea className="h-[450px] pr-4">
            <div className="space-y-4">
              {filteredCategories.map((category) => (
                <div key={category.name}>
                  <h3 className="text-sm font-medium mb-2">{category.name}</h3>
                  <div className="space-y-2">
                    {category.clauses.map((clause) => (
                      <Card key={clause.title} className="overflow-hidden hover:border-brand-purple transition-colors">
                        <CardContent className="p-3">
                          <div className="flex justify-between items-center mb-1">
                            <h4 className="text-sm font-medium">{clause.title}</h4>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-6 w-6 p-0"
                              onClick={() => onInsertClause(clause.content)}
                            >
                              <PlusCircle className="h-4 w-4" />
                              <span className="sr-only">Add</span>
                            </Button>
                          </div>
                          <p className="text-xs text-foreground line-clamp-2">{clause.content}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
              
              {filteredCategories.length === 0 && (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <FileText className="h-8 w-8 text-muted-foreground mb-2" />
                  <p className="text-foreground">No clauses found matching your search.</p>
                </div>
              )}
            </div>
          </ScrollArea>
          
          <Button variant="outline" className="w-full">
            <PlusCircle className="h-4 w-4 mr-2" />
            Create Custom Clause
          </Button>
        </TabsContent>
        
        <TabsContent value="ai-suggestions" className="space-y-4 pt-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-medium">AI-Generated Clauses</h3>
              <p className="text-xs text-foreground">Intelligent suggestions based on your document context</p>
            </div>
            <Button 
              onClick={generateAIClauses} 
              className="bg-brand-purple hover:bg-brand-dark-purple"
              disabled={generating}
            >
              <Sparkles className="h-4 w-4 mr-2" />
              {generating ? "Generating..." : "Generate Clauses"}
            </Button>
          </div>
          
          {generatedClauses.length > 0 ? (
            <ScrollArea className="h-[450px] pr-4">
              <div className="space-y-4">
                {generatedClauses.map((clause, index) => (
                  <Card key={index} className="overflow-hidden border-brand-light-purple">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center">
                          <Sparkles className="h-4 w-4 text-brand-purple mr-2" />
                          <h4 className="text-sm font-medium">{clause.title}</h4>
                        </div>
                        <Badge className="bg-brand-light-purple text-brand-dark-purple">
                          {clause.confidence}% match
                        </Badge>
                      </div>
                      <p className="text-xs text-foreground mb-3">{clause.content}</p>
                      <div className="flex justify-between items-center">
                        <div className="flex space-x-2">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="h-8 text-success"
                            onClick={() => handleFeedback(true, clause.title)}
                          >
                            <ThumbsUp className="h-4 w-4 mr-1" />
                            Helpful
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="h-8 text-destructive"
                            onClick={() => handleFeedback(false, clause.title)}
                          >
                            <ThumbsDown className="h-4 w-4 mr-1" />
                            Not helpful
                          </Button>
                        </div>
                        <Button
                          size="sm"
                          className="bg-brand-purple hover:bg-brand-dark-purple"
                          onClick={() => onInsertClause(clause.content)}
                        >
                          Insert Clause
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center border rounded-lg">
              <Sparkles className="h-10 w-10 text-muted-foreground mb-2" />
              <p className="text-foreground mb-1">No AI suggestions generated yet</p>
              <p className="text-xs text-muted-foreground mb-4">Click "Generate Clauses" to create custom suggestions</p>
              <Button 
                onClick={generateAIClauses} 
                className="bg-brand-purple hover:bg-brand-dark-purple"
                disabled={generating}
              >
                {generating ? "Generating..." : "Generate Now"}
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ClauseLibrary;
