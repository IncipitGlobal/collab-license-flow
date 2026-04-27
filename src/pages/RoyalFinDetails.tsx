
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ChevronLeft,
  FileText,
  BarChart3,
  DollarSign,
  Calendar,
  PieChart,
  Edit,
  Download,
  History,
  MessageSquare,
  ArrowUpRight,
  ArrowDownRight,
  Lightbulb
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AIAssistant from '@/components/royalfin/AIAssistant';

// Import our performance and analytics components
import PerformanceTracking from '@/components/royalfin/PerformanceTracking';
import SmartRecommendations from '@/components/royalfin/SmartRecommendations';
import PredictiveAnalytics from '@/components/royalfin/PredictiveAnalytics';
import { RoyaltyVersionHistory } from '@/components/royalfin/RoyaltyVersionHistory';
import { ScenarioSimulator } from '@/components/royalfin/ScenarioSimulator';

// Define proper types for our entity data
type RoyaltyAgreement = {
  id: string;
  name: string;
  type: string;
  rate: string;
  partner: string;
  startDate: string;
  endDate: string;
  ytdRevenue: string;
  status?: string; // Optional status for agreements
  lastPayment: {
    amount: string;
    date: string;
    status: string;
  };
  nextPayment: {
    amount: string;
    date: string;
    status: string;
  };
  performance: {
    trend: string;
    percent: string;
    ytdEarnings: string;
  };
};

type Payment = {
  id: string;
  recipient: string;
  agreement: string;
  amount: string;
  date: string;
  status: string;
  method: string;
  reference: string;
  notes: string;
  calculation: {
    grossRevenue: string;
    rate: string;
    deductions: string;
    total: string;
  };
};

// Create a union type for entity data
type EntityData = RoyaltyAgreement | Payment;

const RoyalFinDetails = () => {
  const { entityType, id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('overview');
  
  // Mock data for different entity types
  const royaltyAgreement: RoyaltyAgreement = {
    id: 'RA-001',
    name: 'Sports Apparel Licensing',
    type: 'Percentage',
    rate: '8%',
    partner: 'Sports Brand Inc.',
    startDate: 'Jan 15, 2024',
    endDate: 'Jan 14, 2027',
    ytdRevenue: '$324,750',
    status: 'Active', // Add status to the agreement
    lastPayment: {
      amount: '$42,780',
      date: 'May 15, 2025',
      status: 'Completed'
    },
    nextPayment: {
      amount: '$45,200',
      date: 'Aug 15, 2025',
      status: 'Scheduled'
    },
    performance: {
      trend: 'up',
      percent: '15.3%',
      ytdEarnings: '$125,450'
    }
  };
  
  const payment: Payment = {
    id: 'PAY-001',
    recipient: 'Sports Brand Inc.',
    agreement: 'Sports Apparel Licensing',
    amount: '$42,780',
    date: 'May 15, 2025',
    status: 'Completed',
    method: 'Bank Transfer',
    reference: 'INV-2025-Q1-SA',
    notes: 'Q1 2025 royalty payment for sports apparel licensing agreement.',
    calculation: {
      grossRevenue: '$534,750',
      rate: '8%',
      deductions: '$0',
      total: '$42,780'
    }
  };
  
  // Set page title based on entity type
  useEffect(() => {
    document.title = `RoyalFin | ${entityType === 'agreement' ? 'Agreement Details' : 'Payment Details'}`;
  }, [entityType]);
  
  // Get appropriate data based on entity type
  const entityData: EntityData = entityType === 'agreement' ? royaltyAgreement : payment;
  
  const handleOpenAIAssistant = () => {
    toast({
      title: "AI Analysis",
      description: "Analyzing agreement performance and providing recommendations..."
    });
  };
  
  // Helper function to get the display name for the entity
  const getEntityName = () => {
    if (entityType === 'agreement') {
      return (entityData as RoyaltyAgreement).name;
    } else {
      return `Payment for ${(entityData as Payment).agreement}`;
    }
  };
  
  // Helper function to get the status for display
  const getEntityStatus = () => {
    if (entityType === 'agreement') {
      return (entityData as RoyaltyAgreement).status || 'Active';
    } else {
      return (entityData as Payment).status;
    }
  };
  
  return (
    <MainLayout>
      {/* AI Assistant component */}
      <AIAssistant />
      
      <div className="mb-6">
        <Button 
          variant="outline" 
          className="mb-4"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Back
        </Button>
        
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold">{getEntityName()}</h1>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-foreground">ID: {entityData.id}</p>
              <Badge 
                variant="outline" 
                className={`${
                  (getEntityStatus() === 'Active' || getEntityStatus() === 'Completed') 
                    ? 'bg-success/10 text-success border-success/20' 
                    : 'bg-info/10 text-info border-info/20'
                }`}
              >
                {getEntityStatus()}
              </Badge>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline">
              <FileText className="mr-2 h-4 w-4" />
              {entityType === 'agreement' ? 'View Agreement' : 'Download Receipt'}
            </Button>
            <Button className="bg-brand-purple hover:bg-brand-dark-purple">
              <Edit className="mr-2 h-4 w-4" />
              {entityType === 'agreement' ? 'Edit Agreement' : 'Payment Details'}
            </Button>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mb-6">
        {entityType === 'agreement' ? (
          <>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">YTD Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{royaltyAgreement.ytdRevenue}</div>
                <div className="text-xs text-muted-foreground mt-1 flex items-center">
                  <ArrowUpRight className="mr-1 h-4 w-4 text-success" />
                  <span className="text-success font-medium">{royaltyAgreement.performance.percent}</span>
                  <span className="ml-1">vs. last year</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Next Payment</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{royaltyAgreement.nextPayment.amount}</div>
                <div className="text-xs text-muted-foreground mt-1 flex items-center">
                  <Calendar className="mr-1 h-4 w-4" />
                  <span>Due {royaltyAgreement.nextPayment.date}</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Royalty Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{royaltyAgreement.rate}</div>
                <div className="text-xs text-muted-foreground mt-1 flex items-center">
                  <PieChart className="mr-1 h-4 w-4" />
                  <span>{royaltyAgreement.type} structure</span>
                </div>
              </CardContent>
            </Card>
          </>
        ) : (
          <>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Payment Amount</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{payment.amount}</div>
                <div className="text-xs text-muted-foreground mt-1 flex items-center">
                  <DollarSign className="mr-1 h-4 w-4" />
                  <span>Royalty payment</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Payment Date</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{payment.date}</div>
                <div className="text-xs text-muted-foreground mt-1 flex items-center">
                  <Calendar className="mr-1 h-4 w-4" />
                  <span>{payment.method}</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Reference</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{payment.reference}</div>
                <div className="text-xs text-muted-foreground mt-1 flex items-center">
                  <FileText className="mr-1 h-4 w-4" />
                  <span>Invoice reference</span>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="analytics">Predictive Analytics</TabsTrigger>
          <TabsTrigger value="recommendations">Smart Recommendations</TabsTrigger>
          <TabsTrigger value="versions">Version History</TabsTrigger>
          <TabsTrigger value="simulator">Simulator</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="pt-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>{entityType === 'agreement' ? 'Agreement Details' : 'Payment Details'}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {entityType === 'agreement' ? (
                      <>
                        <div>
                          <p className="text-sm text-foreground">Partner</p>
                          <p className="font-medium">{royaltyAgreement.partner}</p>
                        </div>
                        <div>
                          <p className="text-sm text-foreground">Agreement Type</p>
                          <p className="font-medium">{royaltyAgreement.type}</p>
                        </div>
                        <div>
                          <p className="text-sm text-foreground">Start Date</p>
                          <p className="font-medium">{royaltyAgreement.startDate}</p>
                        </div>
                        <div>
                          <p className="text-sm text-foreground">End Date</p>
                          <p className="font-medium">{royaltyAgreement.endDate}</p>
                        </div>
                        <div>
                          <p className="text-sm text-foreground">YTD Earnings</p>
                          <p className="font-medium">{royaltyAgreement.performance.ytdEarnings}</p>
                        </div>
                        <div>
                          <p className="text-sm text-foreground">Last Payment</p>
                          <p className="font-medium">{royaltyAgreement.lastPayment.amount} ({royaltyAgreement.lastPayment.date})</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <p className="text-sm text-foreground">Recipient</p>
                          <p className="font-medium">{payment.recipient}</p>
                        </div>
                        <div>
                          <p className="text-sm text-foreground">Agreement</p>
                          <p className="font-medium">{payment.agreement}</p>
                        </div>
                        <div>
                          <p className="text-sm text-foreground">Method</p>
                          <p className="font-medium">{payment.method}</p>
                        </div>
                        <div>
                          <p className="text-sm text-foreground">Status</p>
                          <p className="font-medium">{payment.status}</p>
                        </div>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
              
              {entityType === 'agreement' ? (
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 flex items-center justify-center">
                      <div className="text-center">
                        <BarChart3 className="mx-auto h-16 w-16 text-muted-foreground" />
                        <p className="mt-4 text-foreground">
                          Revenue and royalty performance chart will be displayed here
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Calculation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between py-2 border-b">
                        <span>Gross Revenue:</span>
                        <span className="font-medium">{payment.calculation.grossRevenue}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span>Royalty Rate:</span>
                        <span className="font-medium">{payment.calculation.rate}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span>Deductions:</span>
                        <span className="font-medium">{payment.calculation.deductions}</span>
                      </div>
                      <div className="flex justify-between py-2 font-medium">
                        <span>Total Payment:</span>
                        <span>{payment.calculation.total}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
            
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {entityType === 'agreement' ? (
                    <>
                      <Button className="w-full justify-start" onClick={() => navigate(`/royalfin/payments/new?agreementId=${id}`)}>
                        <DollarSign className="mr-2 h-4 w-4" />
                        Process Payment
                      </Button>
                      <Button variant="outline" className="w-full justify-start" onClick={() => navigate(`/royalfin/statement/generate?agreementId=${id}`)}>
                        <FileText className="mr-2 h-4 w-4" />
                        Generate Statement
                      </Button>
                      <Button variant="outline" className="w-full justify-start" onClick={() => setActiveTab('performance')}>
                        <BarChart3 className="mr-2 h-4 w-4" />
                        View Performance
                      </Button>
                      <Button variant="outline" className="w-full justify-start" onClick={() => setActiveTab('analytics')}>
                        <PieChart className="mr-2 h-4 w-4" />
                        View Analytics
                      </Button>
                      <Button variant="outline" className="w-full justify-start" onClick={handleOpenAIAssistant}>
                        <MessageSquare className="mr-2 h-4 w-4" />
                        AI Analysis
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button className="w-full justify-start" onClick={() => navigate(`/royalfin/payments/receipt?paymentId=${id}`)}>
                        <Download className="mr-2 h-4 w-4" />
                        Download Receipt
                      </Button>
                      <Button variant="outline" className="w-full justify-start" onClick={() => navigate(`/royalfin/agreements/${payment.reference}`)}>
                        <FileText className="mr-2 h-4 w-4" />
                        View Agreement
                      </Button>
                      <Button variant="outline" className="w-full justify-start" onClick={() => navigate(`/royalfin/payments/history?agreementId=${payment.reference}`)}>
                        <History className="mr-2 h-4 w-4" />
                        View Payment History
                      </Button>
                      <Button variant="outline" className="w-full justify-start" onClick={() => navigate(`/royalfin/payments/new?agreementId=${payment.reference}`)}>
                        <DollarSign className="mr-2 h-4 w-4" />
                        New Payment
                      </Button>
                    </>
                  )}
                </CardContent>
              </Card>
              
              {entityType === 'agreement' && (
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-base">AI Recommendations</CardTitle>
                      <Button variant="ghost" size="sm" className="h-8" onClick={() => setActiveTab('recommendations')}>
                        View All
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 border rounded-lg bg-warning/10 border-warning/20">
                        <div className="flex items-start gap-2">
                          <Lightbulb className="h-5 w-5 text-warning mt-0.5" />
                          <div>
                            <h4 className="font-medium text-sm">Optimize royalty structure</h4>
                            <p className="text-xs mt-1">Consider tiered rates to increase revenue by up to 12%</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-3 border rounded-lg bg-success/10 border-success/20">
                        <div className="flex items-start gap-2">
                          <Calendar className="h-5 w-5 text-success mt-0.5" />
                          <div>
                            <h4 className="font-medium text-sm">Adjust payment schedule</h4>
                            <p className="text-xs mt-1">Switch from biannual to quarterly payments for better cash flow</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
              
              {entityType === 'payment' && (
                <Card>
                  <CardHeader>
                    <CardTitle>Notes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{payment.notes}</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="performance" className="pt-4">
          <PerformanceTracking />
        </TabsContent>
        
        <TabsContent value="analytics" className="pt-4">
          <PredictiveAnalytics />
        </TabsContent>
        
        <TabsContent value="recommendations" className="pt-4">
          <SmartRecommendations />
        </TabsContent>

        <TabsContent value="versions" className="pt-4">
          <RoyaltyVersionHistory />
        </TabsContent>

        <TabsContent value="simulator" className="pt-4">
          <ScenarioSimulator />
        </TabsContent>
        
        <TabsContent value="history" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Activity History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="relative pl-6 pb-6 border-l border-border">
                  <div className="absolute w-3 h-3 bg-info rounded-full -left-1.5 mt-1.5"></div>
                  <div className="mb-1">
                    <span className="font-medium">Statement Generated</span>
                    <span className="text-foreground text-sm ml-2">May 15, 2025</span>
                  </div>
                  <p className="text-sm">Q1 2025 royalty statement was generated and sent to partner.</p>
                </div>
                
                <div className="relative pl-6 pb-6 border-l border-border">
                  <div className="absolute w-3 h-3 bg-success rounded-full -left-1.5 mt-1.5"></div>
                  <div className="mb-1">
                    <span className="font-medium">Payment Processed</span>
                    <span className="text-foreground text-sm ml-2">May 15, 2025</span>
                  </div>
                  <p className="text-sm">Payment of $42,780 was processed via bank transfer.</p>
                </div>
                
                <div className="relative pl-6 pb-6 border-l border-border">
                  <div className="absolute w-3 h-3 bg-primary rounded-full -left-1.5 mt-1.5"></div>
                  <div className="mb-1">
                    <span className="font-medium">Sales Data Updated</span>
                    <span className="text-foreground text-sm ml-2">May 10, 2025</span>
                  </div>
                  <p className="text-sm">Q1 2025 sales data was uploaded and processed.</p>
                </div>
                
                <div className="relative pl-6 pb-6 border-l border-border">
                  <div className="absolute w-3 h-3 bg-warning rounded-full -left-1.5 mt-1.5"></div>
                  <div className="mb-1">
                    <span className="font-medium">AI Recommendation Applied</span>
                    <span className="text-foreground text-sm ml-2">Apr 5, 2025</span>
                  </div>
                  <p className="text-sm">Payment schedule was adjusted from biannual to quarterly.</p>
                </div>
                
                <div className="relative pl-6 border-l border-border">
                  <div className="absolute w-3 h-3 bg-muted rounded-full -left-1.5 mt-1.5"></div>
                  <div className="mb-1">
                    <span className="font-medium">{entityType === 'agreement' ? 'Agreement Created' : 'Payment Scheduled'}</span>
                    <span className="text-foreground text-sm ml-2">Jan 15, 2025</span>
                  </div>
                  <p className="text-sm">{entityType === 'agreement' ? 'Agreement was created and signed by all parties.' : 'Payment was scheduled for Q1 2025.'}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </MainLayout>
  );
};

export default RoyalFinDetails;
