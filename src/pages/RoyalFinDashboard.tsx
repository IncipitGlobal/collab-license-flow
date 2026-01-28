import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription,
  CardFooter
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BarChart3,
  ArrowUp,
  ArrowDown,
  ChevronRight,
  DollarSign,
  Calendar,
  CreditCard,
  FileText,
  ArrowUpRight,
  ArrowDownRight,
  BarChart,
  PieChart,
  Lightbulb,
  MessageSquare,
  Bell,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  CalendarClock,
  X,
  Settings
} from 'lucide-react';
import AIAssistant from '@/components/royalfin/AIAssistant';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import InsightDialog from '@/components/royalfin/InsightDialog';
import { CalendarModal } from '@/components/royalfin/CalendarModal';
import { ReportGeneratorModal } from '@/components/royalfin/ReportGeneratorModal';
import { QuickActionsModals } from '@/components/royalfin/QuickActionsModals';

const RoyalFinDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeInsight, setActiveInsight] = useState<string | null>(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showReportGenerator, setShowReportGenerator] = useState(false);
  const [activeQuickAction, setActiveQuickAction] = useState<string | null>(null);
  
  const financialStats = [
    {
      title: "Total Royalties YTD",
      amount: "$742,580",
      trend: "up",
      percentage: "12.4%",
      period: "vs. last year"
    },
    {
      title: "Total Revenue YTD",
      amount: "$2.45M",
      trend: "up",
      percentage: "8.7%",
      period: "vs. last year"
    },
    {
      title: "Outstanding Payments",
      amount: "$186,450",
      trend: "down",
      percentage: "5.2%",
      period: "vs. last quarter"
    },
    {
      title: "Avg. Payment Time",
      amount: "18 days",
      trend: "down",
      percentage: "3 days",
      period: "improvement"
    },
  ];
  
  const upcomingPayments = [
    {
      id: "PAY-001",
      recipient: "Sports Brand Inc.",
      amount: "$42,780",
      due: "June 15, 2025",
      status: "Scheduled"
    },
    {
      id: "PAY-002",
      recipient: "Entertainment Group",
      amount: "$28,450",
      due: "June 20, 2025",
      status: "Pending"
    },
    {
      id: "PAY-003",
      recipient: "Character Design Co.",
      amount: "$15,780",
      due: "June 30, 2025",
      status: "Scheduled"
    },
  ];
  
  const recentTransactions = [
    {
      id: "TXN-001",
      type: "Payment",
      description: "Royalty Payment - Q1 Sports",
      amount: "$38,450",
      date: "May 15, 2025",
    },
    {
      id: "TXN-002",
      type: "Invoice",
      description: "Digital Content License",
      amount: "$24,780",
      date: "May 12, 2025",
    },
    {
      id: "TXN-003",
      type: "Payment",
      description: "Minimum Guarantee - Characters",
      amount: "$50,000",
      date: "May 10, 2025",
    },
  ];

  // AI insights and alerts with interactive flows
  const aiInsights = [
    {
      id: 'recommendation',
      type: 'recommendation',
      title: 'Optimize royalty structure',
      description: 'Sports Brand agreement could increase returns by 12% with tiered royalty rates',
      icon: <Lightbulb className="h-5 w-5 text-purple-500" />,
      action: 'View Details',
      path: '/royalfin/insights/recommendation'
    },
    {
      id: 'alert',
      type: 'alert',
      title: 'Payment anomaly detected',
      description: 'Entertainment Group Q1 payment is 15% below historical average',
      icon: <AlertTriangle className="h-5 w-5 text-red-500" />,
      action: 'Investigate',
      path: '/royalfin/insights/alert'
    },
    {
      id: 'forecast',
      type: 'forecast',
      title: 'Revenue forecast updated',
      description: 'Q3-Q4 projections increased by 8.2% based on current performance',
      icon: <TrendingUp className="h-5 w-5 text-green-500" />,
      action: 'View Forecast',
      path: '/royalfin/insights/forecast'
    },
    {
      id: 'deadline',
      type: 'deadline',
      title: 'Contract renewal approaching',
      description: 'Digital Content Distribution agreement expires in 45 days',
      icon: <CalendarClock className="h-5 w-5 text-amber-500" />,
      action: 'Begin Renewal',
      path: '/royalfin/insights/deadline'
    },
  ];

  const handleInsightAction = (insightId: string) => {
    setActiveInsight(insightId);
    
    // For path-based navigation (alternative to dialog)
    // const insight = aiInsights.find(i => i.id === insightId);
    // if (insight) {
    //   navigate(insight.path);
    // }
  };

  const closeInsightDialog = () => {
    setActiveInsight(null);
  };

  const handleGenerateReport = () => {
    setShowReportGenerator(true);
  };

  const handleViewCalendar = () => {
    setShowCalendar(true);
  };
  
  const handleTransactionClick = (txnId: string) => {
    toast({
      title: "Transaction Details",
      description: `Viewing details for transaction ${txnId}`,
    });
  };
  
  return (
    <MainLayout>
      {/* AI Assistant component */}
      <AIAssistant />
      
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">RoyalFin Dashboard</h1>
          <p className="text-gray-500">Financial overview and key metrics</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleViewCalendar}>
            <Calendar className="mr-2 h-4 w-4" />
            View Calendar
          </Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple" onClick={handleGenerateReport}>
            <FileText className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
        </div>
      </div>
      
      {/* Key Financial Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {financialStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.amount}</div>
              <div className="text-xs text-muted-foreground mt-1 flex items-center">
                {stat.trend === "up" ? (
                  <ArrowUp className="mr-1 h-4 w-4 text-green-500" />
                ) : (
                  <ArrowDown className="mr-1 h-4 w-4 text-red-500" />
                )}
                <span className={stat.trend === "up" ? "text-green-500 font-medium" : "text-red-500 font-medium"}>
                  {stat.percentage}
                </span>
                <span className="ml-1">{stat.period}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* AI Insights Section */}
      <Card className="mb-6">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <CardTitle>AI Insights & Alerts</CardTitle>
            <Button variant="ghost" size="sm" className="gap-1 h-8 text-brand-purple" onClick={() => navigate('/royalfin/analytics')}>
              View All
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {aiInsights.map((insight) => (
              <div 
                key={insight.id} 
                className={`p-4 border rounded-lg cursor-pointer hover:shadow-md transition-all ${
                  insight.type === 'recommendation' ? 'bg-purple-50 border-purple-200' : 
                  insight.type === 'alert' ? 'bg-red-50 border-red-200' : 
                  insight.type === 'forecast' ? 'bg-green-50 border-green-200' : 
                  'bg-amber-50 border-amber-200'
                }`}
                onClick={() => handleInsightAction(insight.id)}
              >
                <div className="flex items-start">
                  <div className="mr-3 mt-1">
                    {insight.icon}
                  </div>
                  <div>
                    <h3 className="font-medium text-sm">{insight.title}</h3>
                    <p className="text-xs mt-1 text-gray-600">{insight.description}</p>
                  </div>
                </div>
                <div className="mt-3 text-right">
                  <Button 
                    size="sm" 
                    variant={insight.type === 'alert' ? "destructive" : "outline"} 
                    className="text-xs h-7"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleInsightAction(insight.id);
                    }}
                  >
                    {insight.action}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Revenue vs Royalties Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue vs Royalties</CardTitle>
              <CardDescription>
                Comparison of total revenue and royalty payments over time
              </CardDescription>
            </CardHeader>
            <CardContent className="h-80">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
                    <p className="text-2xl font-bold text-blue-600">$2.45M</p>
                    <p className="text-xs text-green-600 mt-1">↑ 8.7% vs last year</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Total Royalties</p>
                    <p className="text-2xl font-bold text-purple-600">$742K</p>
                    <p className="text-xs text-green-600 mt-1">↑ 12.4% vs last year</p>
                  </div>
                </div>
                
                {/* Simple bar chart visualization */}
                <div className="space-y-3 mt-6">
                  {[
                    { month: 'Jan', revenue: 85, royalty: 25 },
                    { month: 'Feb', revenue: 72, royalty: 22 },
                    { month: 'Mar', revenue: 90, royalty: 28 },
                    { month: 'Apr', revenue: 78, royalty: 24 },
                    { month: 'May', revenue: 95, royalty: 30 },
                    { month: 'Jun', revenue: 88, royalty: 27 }
                  ].map((data) => (
                    <div key={data.month} className="space-y-1">
                      <div className="flex justify-between text-xs text-gray-600">
                        <span>{data.month}</span>
                        <span>Revenue: ${data.revenue}K | Royalty: ${data.royalty}K</span>
                      </div>
                      <div className="flex gap-1 h-6">
                        <div 
                          className="bg-blue-500 rounded transition-all hover:bg-blue-600" 
                          style={{ width: `${data.revenue}%` }}
                          title={`Revenue: $${data.revenue}K`}
                        />
                        <div 
                          className="bg-purple-500 rounded transition-all hover:bg-purple-600" 
                          style={{ width: `${data.royalty}%` }}
                          title={`Royalty: $${data.royalty}K`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-center gap-4 text-xs mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded" />
                    <span>Revenue</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-500 rounded" />
                    <span>Royalties</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Upcoming Payments */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center">
                <CardTitle>Upcoming Payments</CardTitle>
                <Button variant="ghost" size="sm" className="gap-1 h-8" onClick={() => navigate('/royalfin/payments')}>
                  View All
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Recipient</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {upcomingPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>{payment.id}</TableCell>
                      <TableCell className="font-medium">{payment.recipient}</TableCell>
                      <TableCell>{payment.amount}</TableCell>
                      <TableCell>{payment.due}</TableCell>
                      <TableCell>
                        <span 
                          className={`px-2 py-1 rounded text-xs ${
                            payment.status === 'Scheduled' 
                              ? 'bg-blue-100 text-blue-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {payment.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => navigate(`/royalfin/details/payment/${payment.id}`)}
                        >
                          Details
                          <ChevronRight className="ml-1 h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
        
        {/* Right Column */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button 
                className="w-full justify-start" 
                onClick={() => setActiveQuickAction('payment')}
              >
                <CreditCard className="mr-2 h-4 w-4" />
                Process New Payment
              </Button>
              <Button 
                className="w-full justify-start" 
                variant="outline" 
                onClick={() => setActiveQuickAction('statement')}
              >
                <FileText className="mr-2 h-4 w-4" />
                Generate Statement
              </Button>
              <Button 
                className="w-full justify-start" 
                variant="outline" 
                onClick={() => setActiveQuickAction('revenue')}
              >
                <DollarSign className="mr-2 h-4 w-4" />
                Record Revenue
              </Button>
              <Button 
                className="w-full justify-start" 
                variant="outline" 
                onClick={() => setActiveQuickAction('analytics')}
              >
                <BarChart className="mr-2 h-4 w-4" />
                View Analytics
              </Button>
              <Button 
                className="w-full justify-start bg-brand-purple hover:bg-brand-dark-purple" 
                onClick={() => document.querySelector('.fixed.bottom-6.right-6.z-50 button')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))}
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                Open AI Assistant
              </Button>
            </CardContent>
          </Card>
          
          {/* Royalty Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Royalty Distribution</CardTitle>
              <CardDescription>By agreement type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { type: 'Licensing', amount: 285000, percentage: 38, color: 'bg-blue-500' },
                  { type: 'Publishing', amount: 225000, percentage: 30, color: 'bg-purple-500' },
                  { type: 'Merchandising', amount: 150000, percentage: 20, color: 'bg-green-500' },
                  { type: 'Digital Rights', amount: 82580, percentage: 12, color: 'bg-yellow-500' }
                ].map((item) => (
                  <div key={item.type} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{item.type}</span>
                      <span className="text-gray-600">${(item.amount / 1000).toFixed(0)}K ({item.percentage}%)</span>
                    </div>
                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${item.color} transition-all duration-500 hover:opacity-80`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
                
                <div className="pt-4 border-t">
                  <div className="flex justify-between font-semibold">
                    <span>Total Royalties</span>
                    <span className="text-brand-purple">$742,580</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Recent Transactions</CardTitle>
                <Button variant="ghost" size="sm" className="gap-1 h-8" onClick={() => navigate('/royalfin/payments')}>
                  View All
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((txn) => (
                  <div 
                    key={txn.id} 
                    className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer" 
                    onClick={() => handleTransactionClick(txn.id)}
                  >
                    <div>
                      <p className="font-medium">{txn.description}</p>
                      <div className="flex items-center text-sm text-gray-500">
                        {txn.type === "Payment" ? (
                          <ArrowUpRight className="mr-1 h-3 w-3 text-green-500" />
                        ) : (
                          <ArrowDownRight className="mr-1 h-3 w-3 text-blue-500" />
                        )}
                        {txn.type} • {txn.date}
                      </div>
                    </div>
                    <div>
                      <span className="font-medium">{txn.amount}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* Insight Dialogs */}
      <InsightDialog 
        insightType={activeInsight} 
        isOpen={activeInsight !== null}
        onClose={closeInsightDialog}
      />
      
      {/* Calendar Modal */}
      <CalendarModal 
        open={showCalendar}
        onOpenChange={setShowCalendar}
      />
      
      {/* Report Generator Modal */}
      <ReportGeneratorModal 
        open={showReportGenerator}
        onOpenChange={setShowReportGenerator}
      />
      
      {/* Quick Actions Modals */}
      <QuickActionsModals 
        activeModal={activeQuickAction}
        onClose={() => setActiveQuickAction(null)}
      />
    </MainLayout>
  );
};

export default RoyalFinDashboard;
