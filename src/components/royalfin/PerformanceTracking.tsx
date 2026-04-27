
import React, { useState } from 'react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  BarChart3, 
  CalendarClock, 
  Filter, 
  Download, 
  ChevronUp,
  ChevronDown,
  BarChart,
  PieChart,
  TrendingUp,
  AlertTriangle
} from "lucide-react";
import { toast } from '@/hooks/use-toast';

interface PerformanceMetric {
  id: string;
  name: string;
  value: string;
  trend: 'up' | 'down' | 'neutral';
  percent: string;
  timeFrame: string;
}

interface ProjectionData {
  quarter: string;
  projected: number;
  actual?: number;
  variance?: number;
}

const PerformanceTracking = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedTimeframe, setSelectedTimeframe] = useState('year');
  
  // Mock data for performance metrics
  const performanceMetrics: PerformanceMetric[] = [
    {
      id: 'metric1',
      name: 'Total Royalty Income',
      value: '$1.24M',
      trend: 'up',
      percent: '8.7%',
      timeFrame: 'vs. last year'
    },
    {
      id: 'metric2',
      name: 'Average Deal Size',
      value: '$325K',
      trend: 'up',
      percent: '12.3%',
      timeFrame: 'vs. last year'
    },
    {
      id: 'metric3',
      name: 'Contract Renewal Rate',
      value: '87%',
      trend: 'down',
      percent: '3.1%',
      timeFrame: 'vs. last year'
    },
    {
      id: 'metric4',
      name: 'Collection Efficiency',
      value: '94.2%',
      trend: 'up',
      percent: '2.5%',
      timeFrame: 'vs. last year'
    }
  ];
  
  // Mock data for projections
  const projectionData: ProjectionData[] = [
    {
      quarter: 'Q1 2025',
      projected: 285000,
      actual: 298500,
      variance: 4.7
    },
    {
      quarter: 'Q2 2025',
      projected: 310000,
      actual: 324750,
      variance: 4.8
    },
    {
      quarter: 'Q3 2025',
      projected: 342000,
      actual: null,
      variance: null
    },
    {
      quarter: 'Q4 2025',
      projected: 378000,
      actual: null,
      variance: null
    }
  ];
  
  // Mock data for top performing agreements
  const topAgreements = [
    {
      id: 'agree1',
      name: 'Sports Apparel Licensing',
      revenue: '$324,750',
      growth: '15.3%',
      status: 'Growing'
    },
    {
      id: 'agree2',
      name: 'Digital Content Distribution',
      revenue: '$256,800',
      growth: '8.7%',
      status: 'Growing'
    },
    {
      id: 'agree3',
      name: 'Character Merchandise',
      revenue: '$187,450',
      growth: '-2.1%',
      status: 'Declining'
    },
    {
      id: 'agree4',
      name: 'Mobile Game Integration',
      revenue: '$142,900',
      growth: '22.4%',
      status: 'Growing'
    },
    {
      id: 'agree5',
      name: 'Streaming Platform Deal',
      revenue: '$112,300',
      growth: '5.2%',
      status: 'Growing'
    }
  ];
  
  // Mock data for risk & opportunities
  const riskOpportunities = [
    {
      id: 'risk1',
      type: 'risk',
      title: 'Payment Delay Risk',
      description: 'Entertainment Group has shown a pattern of late payments',
      impact: '$28,450 at risk',
      action: 'Adjust payment terms',
    },
    {
      id: 'opp1',
      type: 'opportunity',
      title: 'Expansion Opportunity',
      description: 'Sports Brand shows potential for European market expansion',
      impact: 'Est. $120K additional annual revenue',
      action: 'Propose amendment',
    },
    {
      id: 'risk2',
      type: 'risk',
      title: 'Contract Expiration',
      description: 'Digital Content agreement expires in 45 days',
      impact: 'Potential revenue gap',
      action: 'Begin renewal process',
    },
    {
      id: 'opp2',
      type: 'opportunity',
      title: 'Rate Optimization',
      description: 'Mobile Game agreement has below-market royalty rate',
      impact: 'Est. $35K additional annual revenue',
      action: 'Renegotiate rates',
    }
  ];
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold">Performance Tracking</h2>
          <p className="text-foreground">Monitor royalty performance and financial metrics</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>
      
      <div className="flex gap-4 overflow-x-auto pb-2">
        <Button 
          variant={selectedTimeframe === 'quarter' ? "default" : "outline"} 
          onClick={() => setSelectedTimeframe('quarter')}
          className="whitespace-nowrap"
        >
          Current Quarter
        </Button>
        <Button 
          variant={selectedTimeframe === 'ytd' ? "default" : "outline"}
          onClick={() => setSelectedTimeframe('ytd')}
          className="whitespace-nowrap"
        >
          Year to Date
        </Button>
        <Button 
          variant={selectedTimeframe === 'year' ? "default" : "outline"}
          onClick={() => setSelectedTimeframe('year')}
          className="whitespace-nowrap"
        >
          Last 12 Months
        </Button>
        <Button 
          variant={selectedTimeframe === 'custom' ? "default" : "outline"}
          onClick={() => setSelectedTimeframe('custom')}
          className="whitespace-nowrap"
        >
          Custom Range
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {performanceMetrics.map((metric) => (
          <Card key={metric.id}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                {metric.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="text-xs text-muted-foreground mt-1 flex items-center">
                {metric.trend === 'up' ? (
                  <ArrowUpRight className="mr-1 h-4 w-4 text-success" />
                ) : (
                  <ArrowDownRight className="mr-1 h-4 w-4 text-destructive" />
                )}
                <span className={metric.trend === 'up' ? "text-success font-medium" : "text-destructive font-medium"}>
                  {metric.percent}
                </span>
                <span className="ml-1">{metric.timeFrame}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Performance Overview</TabsTrigger>
          <TabsTrigger value="projections">Revenue Projections</TabsTrigger>
          <TabsTrigger value="agreements">Top Agreements</TabsTrigger>
          <TabsTrigger value="risk">Risks & Opportunities</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue & Royalty Performance</CardTitle>
              <CardDescription>Trend analysis over time</CardDescription>
            </CardHeader>
            <CardContent className="h-80 flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="mx-auto h-16 w-16 text-muted-foreground" />
                <p className="mt-4 text-foreground">
                  Revenue & Royalty Performance visualization
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Track revenue and royalty trends across time periods
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="projections" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Projections vs Actual</CardTitle>
              <CardDescription>Comparing projections against actual performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Period</TableHead>
                      <TableHead>Projected Revenue</TableHead>
                      <TableHead>Actual Revenue</TableHead>
                      <TableHead>Variance</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {projectionData.map((quarter) => (
                      <TableRow key={quarter.quarter}>
                        <TableCell className="font-medium">{quarter.quarter}</TableCell>
                        <TableCell>${quarter.projected.toLocaleString()}</TableCell>
                        <TableCell>
                          {quarter.actual 
                            ? `$${quarter.actual.toLocaleString()}` 
                            : <span className="text-muted-foreground">Pending</span>
                          }
                        </TableCell>
                        <TableCell>
                          {quarter.variance !== null ? (
                            <div className="flex items-center">
                              {quarter.variance > 0 ? (
                                <ChevronUp className="mr-1 h-4 w-4 text-success" />
                              ) : (
                                <ChevronDown className="mr-1 h-4 w-4 text-destructive" />
                              )}
                              <span className={quarter.variance > 0 ? "text-success" : "text-destructive"}>
                                {Math.abs(quarter.variance).toFixed(1)}%
                              </span>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {quarter.variance !== null ? (
                            <span className={`px-2 py-1 rounded text-xs ${
                              quarter.variance > 0 
                                ? 'bg-success/10 text-success' 
                                : 'bg-destructive/10 text-destructive'
                            }`}>
                              {quarter.variance > 0 ? 'Exceeding' : 'Below Target'}
                            </span>
                          ) : (
                            <span className="px-2 py-1 rounded text-xs bg-muted/40 text-foreground">
                              Projected
                            </span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              
              <div className="mt-6">
                <h4 className="font-medium mb-2">Annual Forecast</h4>
                <div className="h-40 flex items-center justify-center">
                  <div className="text-center">
                    <TrendingUp className="mx-auto h-12 w-12 text-muted-foreground" />
                    <p className="mt-2 text-foreground">
                      Forecast visualization will be displayed here
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="agreements" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Agreements</CardTitle>
              <CardDescription>By revenue generation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Agreement</TableHead>
                        <TableHead>Revenue</TableHead>
                        <TableHead>Growth</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {topAgreements.map((agreement) => (
                        <TableRow key={agreement.id}>
                          <TableCell className="font-medium">{agreement.name}</TableCell>
                          <TableCell>{agreement.revenue}</TableCell>
                          <TableCell>
                            <div className="flex items-center">
                              {parseFloat(agreement.growth) > 0 ? (
                                <ArrowUpRight className="mr-1 h-4 w-4 text-success" />
                              ) : (
                                <ArrowDownRight className="mr-1 h-4 w-4 text-destructive" />
                              )}
                              <span className={parseFloat(agreement.growth) > 0 ? "text-success" : "text-destructive"}>
                                {agreement.growth}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className={`px-2 py-1 rounded text-xs ${
                              agreement.status === 'Growing' 
                                ? 'bg-success/10 text-success' 
                                : 'bg-destructive/10 text-destructive'
                            }`}>
                              {agreement.status}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <div>
                  <div className="h-64 flex items-center justify-center">
                    <div className="text-center">
                      <PieChart className="mx-auto h-16 w-16 text-muted-foreground" />
                      <p className="mt-4 text-foreground">
                        Top Agreements Revenue Distribution
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Visual breakdown by agreement performance
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="risk" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Risks & Opportunities Assessment</CardTitle>
              <CardDescription>AI-identified actions to optimize performance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {riskOpportunities.map((item) => (
                <div 
                  key={item.id} 
                  className={`p-4 border rounded-lg ${
                    item.type === 'risk' ? 'border-destructive/20 bg-destructive/10' : 'border-success/20 bg-success/10'
                  }`}
                >
                  <div className="flex justify-between">
                    <div className="flex items-center">
                      {item.type === 'risk' ? (
                        <AlertTriangle className="h-5 w-5 text-destructive mr-2" />
                      ) : (
                        <TrendingUp className="h-5 w-5 text-success mr-2" />
                      )}
                      <h4 className="font-medium">{item.title}</h4>
                    </div>
                    <span className={`text-sm ${
                      item.type === 'risk' ? 'text-destructive' : 'text-success'
                    }`}>
                      {item.impact}
                    </span>
                  </div>
                  <p className="text-sm mt-2 ml-7">{item.description}</p>
                  <div className="mt-4 text-right">
                    <Button 
                      size="sm" 
                      variant={item.type === 'risk' ? "destructive" : "default"}
                      className={item.type === 'opportunity' ? "bg-success hover:bg-success" : ""}
                      onClick={() => {
                        let actionMsg = "";
                        switch(item.action) {
                          case "Adjust payment terms":
                            actionMsg = "Opening payment terms adjustment form...";
                            break;
                          case "Propose amendment":
                            actionMsg = "Opening amendment proposal form...";
                            break;
                          case "Begin renewal process":
                            actionMsg = "Initiating contract renewal workflow...";
                            break;
                          case "Renegotiate rates":
                            actionMsg = "Opening rate renegotiation interface...";
                            break;
                          default:
                            actionMsg = "Processing action...";
                        }
                        toast({
                          title: "Action Initiated",
                          description: actionMsg
                        });
                      }}
                    >
                      {item.action}
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PerformanceTracking;
