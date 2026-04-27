
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Lightbulb,
  AlertTriangle,
  TrendingUp,
  CalendarClock,
  CheckCircle,
  FileText,
  BarChart3,
  PieChart,
  LineChart,
  ListChecks,
  Settings
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Import UI components for the charts if needed
import {
  LineChart as RechartsLineChart,
  Line,
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

// Define TypeScript interfaces for our data structures
interface RecommendationData {
  name: string;
  value: number;
}

interface AlertData {
  quarter: string;
  expected: number;
  actual: number;
}

interface ForecastData {
  quarter: string;
  previous: number;
  updated: number;
}

interface DeadlineData {
  name: string;
  value: number;
}

// Define interfaces for each insight type
interface BaseInsight {
  id: string;
  title: string;
  description: string;
  type: string;
  severity: string;
  impactScore: number;
  createdAt: string;
  icon: React.ReactNode;
  detailedDescription: string;
  recommendations: string[];
}

interface RecommendationInsight extends BaseInsight {
  type: 'recommendation';
  agreementId: string;
  data: RecommendationData[];
}

interface AlertInsight extends BaseInsight {
  type: 'alert';
  agreementId: string;
  data: AlertData[];
}

interface ForecastInsight extends BaseInsight {
  type: 'forecast';
  data: ForecastData[];
}

interface DeadlineInsight extends BaseInsight {
  type: 'deadline';
  agreementId: string;
  data: DeadlineData[];
}

// Union type for all insight types
type InsightType = RecommendationInsight | AlertInsight | ForecastInsight | DeadlineInsight;

// Mock data for AI insights
const insightData: Record<string, InsightType> = {
  recommendation: {
    id: 'insight1',
    title: 'Optimize royalty structure',
    description: 'Sports Brand agreement could increase returns by 12% with tiered royalty rates',
    type: 'recommendation',
    severity: 'medium',
    impactScore: 8.4,
    createdAt: '2025-05-15',
    agreementId: 'RA-001',
    icon: <Lightbulb className="h-5 w-5 text-primary" />,
    detailedDescription: `
      Based on a comprehensive analysis of the Sports Brand Inc. licensing agreement performance, our AI has identified an opportunity to optimize the royalty structure.
      
      Currently, the agreement uses a flat royalty rate of 8%, which is below industry standards for similar agreements. Implementing a tiered royalty structure could significantly increase returns while maintaining competitiveness.
      
      Proposed structure:
      - 7% for the first $250,000 in revenue (slightly lower to encourage sales volume)
      - 9% for revenue between $250,000 and $500,000
      - 12% for revenue above $500,000
      
      This structure would incentivize higher sales volumes while capturing more value from successful products. Based on historical performance patterns, this change would increase annual royalty revenue by approximately 12% ($42,500).
    `,
    data: [
      { name: 'Current', value: 114800 },
      { name: 'Proposed', value: 157300 }
    ],
    recommendations: [
      'Schedule a meeting with Sports Brand Inc. to discuss contract amendment',
      'Prepare a comparative analysis showing benefits for both parties',
      'Consider offering extended term length as a negotiation point',
      'Update financial projections to reflect potential increased revenue'
    ]
  },
  alert: {
    id: 'insight2',
    title: 'Payment anomaly detected',
    description: 'Entertainment Group Q1 payment is 15% below historical average',
    type: 'alert',
    severity: 'high',
    impactScore: 7.2,
    createdAt: '2025-05-18',
    agreementId: 'RA-002',
    icon: <AlertTriangle className="h-5 w-5 text-destructive" />,
    detailedDescription: `
      The AI monitoring system has detected a significant anomaly in the Q1 2025 royalty payment from Entertainment Group. The payment is 15% below the historical average for Q1 periods.
      
      Key findings:
      - Current payment: $29,750
      - Historical Q1 average: $35,000
      - Deviation: -$5,250 (-15%)
      - Confidence score: 92%
      
      Possible causes:
      1. Reporting error or missing data from certain distribution channels
      2. Actual decline in sales performance
      3. Incorrect application of royalty rates
      4. Delayed reporting from key retail channels
      
      This anomaly requires immediate investigation to determine the root cause and recover potentially missing revenue.
    `,
    data: [
      { quarter: 'Q1 2024', expected: 35000, actual: 34500 },
      { quarter: 'Q2 2024', expected: 38000, actual: 39200 },
      { quarter: 'Q3 2024', expected: 41000, actual: 40800 },
      { quarter: 'Q4 2024', expected: 36000, actual: 37500 },
      { quarter: 'Q1 2025', expected: 35000, actual: 29750 }
    ],
    recommendations: [
      'Contact Entertainment Group\'s accounting department for clarification',
      'Request detailed sales reports for Q1 2025',
      'Cross-reference with market performance data',
      'Schedule an audit if discrepancy remains unexplained'
    ]
  },
  forecast: {
    id: 'insight3',
    title: 'Revenue forecast updated',
    description: 'Q3-Q4 projections increased by 8.2% based on current performance',
    type: 'forecast',
    severity: 'low',
    impactScore: 9.1,
    createdAt: '2025-05-17',
    icon: <TrendingUp className="h-5 w-5 text-success" />,
    detailedDescription: `
      Based on strong performance in Q1-Q2 2025 and current market trends, the AI has updated revenue projections for Q3-Q4 2025. The new forecast reflects an 8.2% increase over previous projections.
      
      Key factors influencing the updated forecast:
      
      1. Gaming integration revenue is exceeding expectations by 22%
      2. New digital content distribution channels are showing stronger-than-anticipated adoption
      3. Seasonal factors are expected to amplify current growth trends
      4. Market expansion in Asia Pacific is progressing ahead of schedule
      
      This updated forecast should be incorporated into financial planning and used to adjust resource allocation for the remainder of the fiscal year.
    `,
    data: [
      { quarter: 'Q1 2025', previous: 350000, updated: 350000 },
      { quarter: 'Q2 2025', previous: 385000, updated: 420000 },
      { quarter: 'Q3 2025', previous: 410000, updated: 445000 },
      { quarter: 'Q4 2025', previous: 440000, updated: 475000 }
    ],
    recommendations: [
      'Update financial projections for the fiscal year',
      'Allocate additional resources to high-performing agreements',
      'Prepare for increased royalty distribution in Q4',
      'Consider advancing planned expansion initiatives'
    ]
  },
  deadline: {
    id: 'insight4',
    title: 'Contract renewal approaching',
    description: 'Digital Content Distribution agreement expires in 45 days',
    type: 'deadline',
    severity: 'medium',
    impactScore: 6.8,
    createdAt: '2025-05-16',
    agreementId: 'RA-002',
    icon: <CalendarClock className="h-5 w-5 text-warning" />,
    detailedDescription: `
      The Digital Content Distribution agreement (RA-002) is scheduled to expire on July 4, 2025, which is 45 days from today. This agreement represents approximately 25% of total royalty revenue and requires attention to ensure business continuity.
      
      Key information:
      - Agreement ID: RA-002
      - Partner: Digital Content Distribution Inc.
      - Current term: 3 years (began July 5, 2022)
      - Expiration: July 4, 2025
      - Annual value: Approximately $87,320 in royalties
      - Auto-renewal: No
      - Renewal notice required: 30 days before expiration
      
      The agreement terms specify that renewal negotiations should begin at least 60 days prior to expiration, making this a high-priority action item.
    `,
    data: [
      { name: 'Days Remaining', value: 45 }
    ],
    recommendations: [
      'Schedule renewal meeting with Digital Content Distribution Inc.',
      'Prepare performance summary for the current term',
      'Review market changes and competitor rates',
      'Consider negotiating higher royalty rates based on strong performance',
      'Prepare updated agreement terms incorporating AI-recommended improvements'
    ]
  }
};

const RoyalFinInsight = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { insightId } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  
  // Find the relevant insight based on the URL param or default to recommendation
  const insightType = insightId?.includes('forecast') ? 'forecast' :
                     insightId?.includes('alert') ? 'alert' :
                     insightId?.includes('deadline') ? 'deadline' : 'recommendation';
  
  const insight = insightData[insightType];
  
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'recommendation':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'alert':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'forecast':
        return 'bg-success/10 text-success border-success/20';
      case 'deadline':
        return 'bg-warning/10 text-warning border-warning/20';
      default:
        return 'bg-muted/40 text-foreground border-border';
    }
  };
  
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low':
        return 'bg-info/10 text-info';
      case 'medium':
        return 'bg-warning/10 text-warning';
      case 'high':
        return 'bg-destructive/10 text-destructive';
      default:
        return 'bg-muted/40 text-foreground';
    }
  };
  
  const handleImplement = () => {
    toast({
      title: "Implementation Started",
      description: "The recommendation is being processed for implementation."
    });
    
    setTimeout(() => {
      toast({
        title: "Implementation Complete",
        description: "The recommendation has been successfully implemented."
      });
    }, 2000);
  };
  
  const handleInvestigate = () => {
    toast({
      title: "Investigation Initiated",
      description: "The alert is being investigated. You'll be notified of the findings."
    });
  };
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  // Helper function to render related agreement section if it exists
  const renderRelatedAgreement = () => {
    if ('agreementId' in insight) {
      return (
        <div className="bg-muted/40 rounded-lg p-4 flex justify-between items-center">
          <div>
            <h3 className="font-medium">Related Agreement</h3>
            <p className="text-sm text-foreground">
              {insight.agreementId} • 
              {insight.agreementId === 'RA-001' && ' Sports Brand Inc.'}
              {insight.agreementId === 'RA-002' && ' Digital Content Distribution'}
              {insight.agreementId === 'RA-003' && ' Character Merchandise'}
            </p>
          </div>
          <Button variant="outline" onClick={() => navigate(`/royalfin/details/agreement/${insight.agreementId}`)}>
            View Agreement
            <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      );
    }
    return null;
  };

  // Type-specific chart renderers
  const renderRecommendationChart = () => {
    if (insight.type !== 'recommendation') return null;
    return (
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart data={insight.data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value) => formatCurrency(Number(value))} />
            <Legend />
            <Bar dataKey="value" fill="#8884d8" name="Royalty Value" />
          </RechartsBarChart>
        </ResponsiveContainer>
        <div className="text-center mt-4">
          <p className="text-sm text-foreground">
            Projected increase of {formatCurrency(insight.data[1].value - insight.data[0].value)} ({((insight.data[1].value / insight.data[0].value) * 100 - 100).toFixed(1)}%) with optimized royalty structure
          </p>
        </div>
      </div>
    );
  };

  const renderAlertChart = () => {
    if (insight.type !== 'alert') return null;
    return (
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsLineChart data={insight.data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="quarter" />
            <YAxis />
            <Tooltip formatter={(value) => formatCurrency(Number(value))} />
            <Legend />
            <Line type="monotone" dataKey="expected" stroke="#8884d8" name="Expected" />
            <Line type="monotone" dataKey="actual" stroke="#82ca9d" name="Actual" />
          </RechartsLineChart>
        </ResponsiveContainer>
        <div className="text-center mt-4">
          <p className="text-sm text-foreground">
            Q1 2025 payment shortfall: {formatCurrency(insight.data[4].expected - insight.data[4].actual)} ({((insight.data[4].actual / insight.data[4].expected) * 100 - 100).toFixed(1)}%)
          </p>
        </div>
      </div>
    );
  };

  const renderForecastChart = () => {
    if (insight.type !== 'forecast') return null;
    return (
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsLineChart data={insight.data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="quarter" />
            <YAxis />
            <Tooltip formatter={(value) => formatCurrency(Number(value))} />
            <Legend />
            <Line type="monotone" dataKey="previous" stroke="#8884d8" name="Previous Forecast" />
            <Line type="monotone" dataKey="updated" stroke="#82ca9d" name="Updated Forecast" />
          </RechartsLineChart>
        </ResponsiveContainer>
        <div className="text-center mt-4">
          <p className="text-sm text-foreground">
            Total forecast increase: {formatCurrency((insight.data[2].updated - insight.data[2].previous) + (insight.data[3].updated - insight.data[3].previous))} for Q3-Q4
          </p>
        </div>
      </div>
    );
  };

  const renderDeadlineChart = () => {
    if (insight.type !== 'deadline') return null;
    return (
      <div className="flex flex-col items-center justify-center py-8">
        <div className="w-36 h-36 rounded-full bg-warning/10 border-8 border-warning/20 flex items-center justify-center mb-4">
          <div className="text-center">
            <div className="text-4xl font-bold text-warning">45</div>
            <div className="text-sm text-warning">days remaining</div>
          </div>
        </div>
        <div className="mt-4 text-center">
          <p className="text-foreground">Contract expiration: <span className="font-semibold">July 4, 2025</span></p>
          <p className="text-foreground">Renewal notice required by: <span className="font-semibold">June 4, 2025</span></p>
        </div>
      </div>
    );
  };

  // Render financial impact sections based on insight type
  const renderFinancialImpact = () => {
    if (insight.type === 'recommendation') {
      return (
        <div className="bg-primary/10 rounded-lg p-4">
          <h3 className="font-medium text-primary mb-2 flex items-center">
            <TrendingUp className="h-4 w-4 mr-2" />
            Financial Impact
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">Current Annual Royalty</span>
              <span className="font-semibold">{formatCurrency(114800)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Projected Annual Royalty</span>
              <span className="font-semibold">{formatCurrency(157300)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Net Annual Increase</span>
              <span className="font-semibold text-success">{formatCurrency(42500)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">5-Year Projected Impact</span>
              <span className="font-semibold text-success">{formatCurrency(42500 * 5)}</span>
            </div>
          </div>
        </div>
      );
    } else if (insight.type === 'alert') {
      return (
        <div className="bg-destructive/10 rounded-lg p-4">
          <h3 className="font-medium text-destructive mb-2 flex items-center">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Financial Impact
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">Expected Q1 Payment</span>
              <span className="font-semibold">{formatCurrency(35000)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Actual Q1 Payment</span>
              <span className="font-semibold">{formatCurrency(29750)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Current Shortfall</span>
              <span className="font-semibold text-destructive">{formatCurrency(5250)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Annual Impact (if trend continues)</span>
              <span className="font-semibold text-destructive">{formatCurrency(5250 * 4)}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  // Render action buttons based on insight type
  const renderActionButtons = () => {
    if (insight.type === 'recommendation') {
      return (
        <>
          <Button className="w-full bg-brand-purple hover:bg-brand-dark-purple" onClick={handleImplement}>
            <CheckCircle className="mr-2 h-4 w-4" />
            Implement Recommendation
          </Button>
          
          <Button className="w-full" variant="outline">
            <FileText className="mr-2 h-4 w-4" />
            Generate Implementation Plan
          </Button>
          
          <Button className="w-full" variant="outline">
            <PieChart className="mr-2 h-4 w-4" />
            Run Detailed Analysis
          </Button>
        </>
      );
    } else if (insight.type === 'alert') {
      return (
        <>
          <Button className="w-full bg-destructive hover:bg-destructive text-white" onClick={handleInvestigate}>
            <AlertTriangle className="mr-2 h-4 w-4" />
            Investigate Alert
          </Button>
          
          <Button className="w-full" variant="outline">
            <FileText className="mr-2 h-4 w-4" />
            Request Audit Documentation
          </Button>
          
          <Button className="w-full" variant="outline">
            <LineChart className="mr-2 h-4 w-4" />
            Run Comparative Analysis
          </Button>
        </>
      );
    } else if (insight.type === 'forecast') {
      return (
        <>
          <Button className="w-full bg-success hover:bg-success text-white">
            <CheckCircle className="mr-2 h-4 w-4" />
            Accept Forecast Update
          </Button>
          
          <Button className="w-full" variant="outline">
            <FileText className="mr-2 h-4 w-4" />
            Generate Detailed Report
          </Button>
          
          <Button className="w-full" variant="outline">
            <LineChart className="mr-2 h-4 w-4" />
            Modify Forecast Parameters
          </Button>
        </>
      );
    } else if (insight.type === 'deadline') {
      return (
        <>
          <Button className="w-full bg-warning hover:bg-warning text-white">
            <CheckCircle className="mr-2 h-4 w-4" />
            Begin Renewal Process
          </Button>
          
          <Button className="w-full" variant="outline">
            <FileText className="mr-2 h-4 w-4" />
            Generate Renewal Plan
          </Button>
          
          <Button className="w-full" variant="outline">
            <BarChart3 className="mr-2 h-4 w-4" />
            Analyze Agreement Performance
          </Button>
        </>
      );
    }
    return null;
  };

  // Render related resources section
  const renderRelatedResources = () => {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-warning" />
            <CardTitle>Related Resources</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {'agreementId' in insight && (
            <div className="border rounded-lg p-4 hover:bg-muted/40 transition cursor-pointer" 
                 onClick={() => navigate(`/royalfin/details/agreement/${insight.agreementId}`)}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium">View Agreement Details</h3>
                  <p className="text-sm text-foreground mt-1">
                    {insight.agreementId === 'RA-001' && 'Sports Brand Inc.'}
                    {insight.agreementId === 'RA-002' && 'Digital Content Distribution'}
                    {insight.agreementId === 'RA-003' && 'Character Merchandise'}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </div>
          )}
          
          <div className="border rounded-lg p-4 hover:bg-muted/40 transition cursor-pointer"
               onClick={() => navigate('/royalfin/analytics')}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-medium">Performance Analytics</h3>
                <p className="text-sm text-foreground mt-1">
                  View detailed performance data and analytics
                </p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
          
          <div className="border rounded-lg p-4 hover:bg-muted/40 transition cursor-pointer"
               onClick={() => navigate('/royalty/report-generator')}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-medium">Generate Report</h3>
                <p className="text-sm text-foreground mt-1">
                  Create a detailed report on this insight
                </p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
          
          {insight.type === 'deadline' && (
            <div className="border rounded-lg p-4 hover:bg-muted/40 transition cursor-pointer"
                 onClick={() => navigate('/agreements')}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium">Agreement Template Library</h3>
                  <p className="text-sm text-foreground mt-1">
                    Access renewal templates and clauses
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <MainLayout>
      <div className="flex items-center mb-6">
        <Button variant="ghost" onClick={() => navigate('/royalfin/dashboard')} className="mr-2">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>
        <h1 className="text-2xl font-bold">{insight.title}</h1>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <Badge className={`${getTypeColor(insight.type)} px-3 py-1 text-xs`}>
          {insight.type.charAt(0).toUpperCase() + insight.type.slice(1)}
        </Badge>
        
        {insight.severity && (
          <Badge className={`${getSeverityColor(insight.severity)} px-3 py-1 text-xs`}>
            {insight.severity.charAt(0).toUpperCase() + insight.severity.slice(1)} Priority
          </Badge>
        )}
        
        {insight.impactScore && (
          <div className="flex items-center text-sm">
            <span className="text-foreground mr-2">Impact Score:</span>
            <span className="font-semibold">{insight.impactScore}/10</span>
          </div>
        )}
        
        {insight.createdAt && (
          <div className="flex items-center text-sm">
            <span className="text-foreground mr-2">Detected:</span>
            <span>{insight.createdAt}</span>
          </div>
        )}
      </div>
      
      <Tabs defaultValue={activeTab} onValueChange={setActiveTab} className="mb-6">
        <TabsList>
          <TabsTrigger value="overview" className="flex items-center">
            <Lightbulb className="mr-2 h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="analysis" className="flex items-center">
            <BarChart3 className="mr-2 h-4 w-4" />
            Analysis
          </TabsTrigger>
          <TabsTrigger value="recommendations" className="flex items-center">
            <ListChecks className="mr-2 h-4 w-4" />
            Recommendations
          </TabsTrigger>
          <TabsTrigger value="actions" className="flex items-center">
            <Settings className="mr-2 h-4 w-4" />
            Actions
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                {insight.icon}
                <CardTitle>Overview</CardTitle>
              </div>
              <CardDescription>
                {insight.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="whitespace-pre-line text-foreground">
                {insight.detailedDescription}
              </div>
              
              {renderRelatedAgreement()}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="analysis" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-brand-purple" />
                <CardTitle>Detailed Analysis</CardTitle>
              </div>
              <CardDescription>
                AI-generated data analysis and projections
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {renderRecommendationChart()}
              {renderAlertChart()}
              {renderForecastChart()}
              {renderDeadlineChart()}
              {renderFinancialImpact()}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="recommendations" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <ListChecks className="h-5 w-5 text-brand-purple" />
                <CardTitle>AI Recommendations</CardTitle>
              </div>
              <CardDescription>
                Suggested actions based on AI analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {insight.recommendations?.map((recommendation, index) => (
                  <div key={index} className="flex items-start">
                    <div className="h-6 w-6 rounded-full bg-brand-purple text-white flex items-center justify-center mr-3 flex-shrink-0 mt-0.5">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-foreground">{recommendation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          {insight.type === 'recommendation' && (
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-base">Implementation Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-muted"></div>
                  
                  <div className="space-y-6">
                    <div className="relative pl-12">
                      <div className="absolute left-0 w-8 h-8 rounded-full bg-brand-purple text-white flex items-center justify-center">
                        <CheckCircle className="h-4 w-4" />
                      </div>
                      <h3 className="font-medium">Prepare Analysis</h3>
                      <p className="text-sm text-foreground mt-1">
                        Create detailed analysis of current performance vs. projected performance with new structure.
                      </p>
                      <span className="text-xs text-foreground">Immediately</span>
                    </div>
                    
                    <div className="relative pl-12">
                      <div className="absolute left-0 w-8 h-8 rounded-full bg-muted text-foreground flex items-center justify-center">
                        2
                      </div>
                      <h3 className="font-medium">Stakeholder Meeting</h3>
                      <p className="text-sm text-foreground mt-1">
                        Present findings to internal stakeholders for approval.
                      </p>
                      <span className="text-xs text-foreground">Within 1 week</span>
                    </div>
                    
                    <div className="relative pl-12">
                      <div className="absolute left-0 w-8 h-8 rounded-full bg-muted text-foreground flex items-center justify-center">
                        3
                      </div>
                      <h3 className="font-medium">Partner Discussion</h3>
                      <p className="text-sm text-foreground mt-1">
                        Schedule meeting with Sports Brand Inc. to discuss amendment to agreement.
                      </p>
                      <span className="text-xs text-foreground">Within 2 weeks</span>
                    </div>
                    
                    <div className="relative pl-12">
                      <div className="absolute left-0 w-8 h-8 rounded-full bg-muted text-foreground flex items-center justify-center">
                        4
                      </div>
                      <h3 className="font-medium">Agreement Update</h3>
                      <p className="text-sm text-foreground mt-1">
                        Finalize and execute contract amendment with new structure.
                      </p>
                      <span className="text-xs text-foreground">Within 30 days</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          
          {insight.type === 'alert' && (
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-base">Investigation Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-destructive/10 rounded-lg p-4">
                    <div className="flex items-start">
                      <AlertTriangle className="h-5 w-5 text-destructive mt-0.5 mr-2" />
                      <div>
                        <h3 className="font-medium text-destructive">Immediate Action Required</h3>
                        <p className="text-sm text-destructive mt-1">
                          This payment anomaly should be investigated within 5 business days to prevent potential revenue loss.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border rounded-lg p-4">
                    <h3 className="font-medium mb-2">Investigation Checklist</h3>
                    <ul className="space-y-2">
                      <li className="flex items-center">
                        <div className="h-5 w-5 rounded border border-border mr-2"></div>
                        <span>Request detailed Q1 sales report from Entertainment Group</span>
                      </li>
                      <li className="flex items-center">
                        <div className="h-5 w-5 rounded border border-border mr-2"></div>
                        <span>Compare reported sales with market analytics data</span>
                      </li>
                      <li className="flex items-center">
                        <div className="h-5 w-5 rounded border border-border mr-2"></div>
                        <span>Verify correct application of royalty rates</span>
                      </li>
                      <li className="flex items-center">
                        <div className="h-5 w-5 rounded border border-border mr-2"></div>
                        <span>Check for missing distribution channels in report</span>
                      </li>
                      <li className="flex items-center">
                        <div className="h-5 w-5 rounded border border-border mr-2"></div>
                        <span>Schedule call with Entertainment Group accounting team</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        
        <TabsContent value="actions" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-brand-purple" />
                  <CardTitle>Available Actions</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {renderActionButtons()}
                
                <Button className="w-full" variant="secondary">
                  <ArrowRight className="mr-2 h-4 w-4" />
                  Assign to Team Member
                </Button>
              </CardContent>
            </Card>
            
            {renderRelatedResources()}
          </div>
        </TabsContent>
      </Tabs>
    </MainLayout>
  );
};

export default RoyalFinInsight;
