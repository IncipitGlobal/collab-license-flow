import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { 
  FileText, 
  Download, 
  Send, 
  Calendar as CalendarIcon, 
  DollarSign, 
  Users, 
  BarChart3,
  Eye,
  Settings,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  Filter
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

interface RoyaltyStatement {
  id: string;
  period: string;
  agreement: string;
  licensee: string;
  revenue: number;
  royaltyRate: number;
  royaltyAmount: number;
  status: 'draft' | 'pending' | 'sent' | 'paid';
  dueDate: string;
  items: RoyaltyItem[];
}

interface RoyaltyItem {
  id: string;
  product: string;
  units: number;
  unitPrice: number;
  revenue: number;
  royaltyRate: number;
  royaltyAmount: number;
}

const mockStatements: RoyaltyStatement[] = [
  {
    id: '1',
    period: 'Q4 2024',
    agreement: 'Music Publishing Agreement - Universal Records',
    licensee: 'Universal Records',
    revenue: 485000,
    royaltyRate: 15,
    royaltyAmount: 72750,
    status: 'draft',
    dueDate: '2025-01-31',
    items: [
      {
        id: '1',
        product: 'Digital Streaming Revenue',
        units: 2500000,
        unitPrice: 0.15,
        revenue: 375000,
        royaltyRate: 15,
        royaltyAmount: 56250
      },
      {
        id: '2',
        product: 'Physical Sales',
        units: 50000,
        unitPrice: 2.20,
        revenue: 110000,
        royaltyRate: 15,
        royaltyAmount: 16500
      }
    ]
  },
  {
    id: '2',
    period: 'Q4 2024',
    agreement: 'Software Patent Licensing - TechCorp',
    licensee: 'TechCorp',
    revenue: 820000,
    royaltyRate: 12,
    royaltyAmount: 98400,
    status: 'sent',
    dueDate: '2025-01-15',
    items: [
      {
        id: '3',
        product: 'Enterprise License Revenue',
        units: 1000,
        unitPrice: 750,
        revenue: 750000,
        royaltyRate: 12,
        royaltyAmount: 90000
      },
      {
        id: '4',
        product: 'Support Services',
        units: 1,
        unitPrice: 70000,
        revenue: 70000,
        royaltyRate: 12,
        royaltyAmount: 8400
      }
    ]
  }
];

const RoyaltyStatementGenerator = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('');
  const [selectedAgreements, setSelectedAgreements] = useState<string[]>([]);
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [generationType, setGenerationType] = useState('period');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const agreements = [
    'Music Publishing Agreement - Universal Records',
    'Software Patent Licensing - TechCorp',
    'Content Distribution Agreement - MediaFlow',
    'Joint Venture Agreement - Global Partners'
  ];

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    // Simulate generation process
    setTimeout(() => {
      setIsGenerating(false);
      setShowPreview(true);
      toast({
        title: "Statements Generated",
        description: `Generated ${selectedAgreements.length || 'all'} royalty statements for ${selectedPeriod || 'selected period'}`
      });
    }, 2000);
  };

  const handleSendStatement = (statementId: string) => {
    toast({
      title: "Statement Sent",
      description: "Royalty statement has been sent to the licensee"
    });
  };

  const handleDownloadStatement = (statementId: string) => {
    toast({
      title: "Statement Downloaded",
      description: "PDF statement has been downloaded"
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'draft': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'pending': return <AlertCircle className="h-4 w-4 text-orange-500" />;
      case 'sent': return <CheckCircle className="h-4 w-4 text-blue-500" />;
      case 'paid': return <CheckCircle className="h-4 w-4 text-green-500" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'pending': return 'bg-orange-100 text-orange-800';
      case 'sent': return 'bg-blue-100 text-blue-800';
      case 'paid': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Royalty Statement Generator</h1>
            <p className="text-muted-foreground">Generate comprehensive royalty statements for all agreements</p>
          </div>
          <Button onClick={() => navigate('/royalfin/dashboard')} variant="outline">
            Back to Dashboard
          </Button>
        </div>

        {!showPreview ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Generation Configuration */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Statement Configuration</CardTitle>
                  <CardDescription>Configure the parameters for generating royalty statements</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Tabs value={generationType} onValueChange={setGenerationType}>
                    <TabsList>
                      <TabsTrigger value="period">By Period</TabsTrigger>
                      <TabsTrigger value="agreement">By Agreement</TabsTrigger>
                      <TabsTrigger value="custom">Custom Range</TabsTrigger>
                    </TabsList>

                    <TabsContent value="period" className="space-y-4">
                      <div>
                        <Label>Reporting Period</Label>
                        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select reporting period" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Q4 2024">Q4 2024</SelectItem>
                            <SelectItem value="Q3 2024">Q3 2024</SelectItem>
                            <SelectItem value="Q2 2024">Q2 2024</SelectItem>
                            <SelectItem value="Q1 2024">Q1 2024</SelectItem>
                            <SelectItem value="FY 2024">Full Year 2024</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </TabsContent>

                    <TabsContent value="agreement" className="space-y-4">
                      <div>
                        <Label>Select Agreements</Label>
                        <div className="space-y-2 mt-2">
                          {agreements.map((agreement) => (
                            <div key={agreement} className="flex items-center space-x-2">
                              <Checkbox
                                id={agreement}
                                checked={selectedAgreements.includes(agreement)}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setSelectedAgreements([...selectedAgreements, agreement]);
                                  } else {
                                    setSelectedAgreements(selectedAgreements.filter(a => a !== agreement));
                                  }
                                }}
                              />
                              <label htmlFor={agreement} className="text-sm">{agreement}</label>
                            </div>
                          ))}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="custom" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Start Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button variant="outline" className="w-full justify-start">
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {startDate ? format(startDate, "PPP") : "Pick start date"}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar
                                mode="single"
                                selected={startDate}
                                onSelect={setStartDate}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                        <div>
                          <Label>End Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button variant="outline" className="w-full justify-start">
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {endDate ? format(endDate, "PPP") : "Pick end date"}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                              <Calendar
                                mode="single"
                                selected={endDate}
                                onSelect={setEndDate}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>

                  <div className="flex justify-end">
                    <Button 
                      onClick={handleGenerate} 
                      disabled={isGenerating}
                      className="bg-primary hover:bg-primary/90"
                    >
                      {isGenerating ? (
                        <>
                          <Settings className="mr-2 h-4 w-4 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <FileText className="mr-2 h-4 w-4" />
                          Generate Statements
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Stats */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Active Agreements</span>
                    <span className="font-bold">4</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Pending Statements</span>
                    <span className="font-bold text-orange-600">2</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Q4 Revenue</span>
                    <span className="font-bold text-green-600">$1.3M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Royalties Due</span>
                    <span className="font-bold">$171K</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">AI Insights</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-2">
                      <TrendingUp className="h-4 w-4 text-blue-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-blue-800">Revenue Growth</p>
                        <p className="text-xs text-blue-700">Q4 revenue increased 23% vs Q3</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-green-800">Payment Health</p>
                        <p className="text-xs text-green-700">All licensees paying on time</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Generated Statements</h2>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setShowPreview(false)}>
                  <Settings className="mr-2 h-4 w-4" />
                  Generate New
                </Button>
                <Button>
                  <Download className="mr-2 h-4 w-4" />
                  Download All
                </Button>
              </div>
            </div>

            {/* Generated Statements */}
            <div className="space-y-4">
              {mockStatements.map((statement) => (
                <Card key={statement.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          {getStatusIcon(statement.status)}
                          <h3 className="text-lg font-semibold">{statement.agreement}</h3>
                          <Badge className={getStatusColor(statement.status)}>
                            {statement.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {statement.period} • Due: {new Date(statement.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-600">
                          ${statement.royaltyAmount.toLocaleString()}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {statement.royaltyRate}% of ${statement.revenue.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="border rounded-lg overflow-hidden mb-4">
                      <table className="w-full text-sm">
                        <thead className="bg-muted">
                          <tr>
                            <th className="px-3 py-2 text-left">Product/Service</th>
                            <th className="px-3 py-2 text-right">Units</th>
                            <th className="px-3 py-2 text-right">Unit Price</th>
                            <th className="px-3 py-2 text-right">Revenue</th>
                            <th className="px-3 py-2 text-right">Rate</th>
                            <th className="px-3 py-2 text-right">Royalty</th>
                          </tr>
                        </thead>
                        <tbody>
                          {statement.items.map((item) => (
                            <tr key={item.id} className="border-t">
                              <td className="px-3 py-2">{item.product}</td>
                              <td className="px-3 py-2 text-right">{item.units.toLocaleString()}</td>
                              <td className="px-3 py-2 text-right">${item.unitPrice.toFixed(2)}</td>
                              <td className="px-3 py-2 text-right">${item.revenue.toLocaleString()}</td>
                              <td className="px-3 py-2 text-right">{item.royaltyRate}%</td>
                              <td className="px-3 py-2 text-right font-medium">${item.royaltyAmount.toLocaleString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="mr-2 h-4 w-4" />
                        Preview
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleDownloadStatement(statement.id)}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                      <Button 
                        size="sm"
                        onClick={() => handleSendStatement(statement.id)}
                        disabled={statement.status === 'sent'}
                      >
                        <Send className="mr-2 h-4 w-4" />
                        {statement.status === 'sent' ? 'Sent' : 'Send'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default RoyaltyStatementGenerator;