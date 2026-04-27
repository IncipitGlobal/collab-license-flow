
import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  TrendingUp,
  BarChart3,
  Download,
  Calendar,
  Filter,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  HelpCircle,
  Clock,
  ArrowUp,
  ArrowDown
} from "lucide-react";

const PredictiveAnalytics = () => {
  const [forecastPeriod, setForecastPeriod] = useState('year');
  const [forecastType, setForecastType] = useState('revenue');
  const [selectedScenario, setSelectedScenario] = useState('base');
  
  // Mock forecast data
  const quarterlyForecast = [
    { 
      period: 'Q3 2025', 
      revenue: 342000, 
      royalty: 115000, 
      trend: 'up', 
      percent: 7.8,
      probability: 85
    },
    { 
      period: 'Q4 2025', 
      revenue: 378000, 
      royalty: 127000, 
      trend: 'up', 
      percent: 9.2,
      probability: 80
    },
    { 
      period: 'Q1 2026', 
      revenue: 356000, 
      royalty: 119000, 
      trend: 'down', 
      percent: 2.1,
      probability: 75
    },
    { 
      period: 'Q2 2026', 
      revenue: 392000, 
      royalty: 132000, 
      trend: 'up', 
      percent: 5.4,
      probability: 70
    }
  ];
  
  // Mock scenarios
  const scenarios = [
    {
      id: 'base',
      name: 'Base Case',
      description: 'Projection based on current growth rates and market conditions',
      yearTotal: '$1.47M',
      change: '+8.2%',
      probability: '85%'
    },
    {
      id: 'optimistic',
      name: 'Optimistic Case',
      description: 'Assumes higher growth from new markets and expanded distribution',
      yearTotal: '$1.65M',
      change: '+21.3%',
      probability: '35%'
    },
    {
      id: 'conservative',
      name: 'Conservative Case',
      description: 'Assumes slower growth and potential market contraction',
      yearTotal: '$1.32M',
      change: '-2.9%',
      probability: '40%'
    }
  ];
  
  // Mock agreement predictions
  const agreementPredictions = [
    {
      id: 'agree1',
      name: 'Sports Apparel Licensing',
      currentValue: '$324,750',
      projectedValue: '$356,000',
      change: '+9.6%',
      confidence: 'high'
    },
    {
      id: 'agree2',
      name: 'Digital Content Distribution',
      currentValue: '$256,800',
      projectedValue: '$278,000',
      change: '+8.3%',
      confidence: 'high'
    },
    {
      id: 'agree3',
      name: 'Character Merchandise',
      currentValue: '$187,450',
      projectedValue: '$192,000',
      change: '+2.4%',
      confidence: 'medium'
    },
    {
      id: 'agree4',
      name: 'Mobile Game Integration',
      currentValue: '$142,900',
      projectedValue: '$168,000',
      change: '+17.6%',
      confidence: 'medium'
    },
    {
      id: 'agree5',
      name: 'Streaming Platform Deal',
      currentValue: '$112,300',
      projectedValue: '$126,000',
      change: '+12.2%',
      confidence: 'high'
    }
  ];
  
  // Mock forecast factors
  const forecastFactors = [
    {
      factor: 'Seasonal Trends',
      impact: 'Medium',
      direction: 'up',
      description: 'Q4 historically shows 8-10% increase over Q3'
    },
    {
      factor: 'Market Growth',
      impact: 'High',
      direction: 'up',
      description: 'Overall industry projecting 6.5% growth'
    },
    {
      factor: 'New Agreements',
      impact: 'High',
      direction: 'up',
      description: '2 new agreements projected to add $120K annually'
    },
    {
      factor: 'Contract Expiration',
      impact: 'Medium',
      direction: 'down',
      description: 'Digital distribution agreement expires in Q1 2026'
    },
    {
      factor: 'Currency Fluctuations',
      impact: 'Low',
      direction: 'down',
      description: 'EUR/USD projected to decline 2-3%'
    }
  ];
  
  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case 'high': return 'bg-success/10 text-success';
      case 'medium': return 'bg-warning/10 text-warning';
      case 'low': return 'bg-destructive/10 text-destructive';
      default: return 'bg-muted/40 text-foreground';
    }
  };
  
  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'High': return 'text-primary';
      case 'Medium': return 'text-info';
      case 'Low': return 'text-foreground';
      default: return 'text-foreground';
    }
  };
  
  const selectedScenarioData = scenarios.find(s => s.id === selectedScenario);
  
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold">Predictive Analytics</h2>
          <p className="text-foreground">AI-powered forecast and revenue projections</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Forecast
          </Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple">
            <TrendingUp className="mr-2 h-4 w-4" />
            Update Projections
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Annual Revenue Forecast
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$1.47M</div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center">
              <ArrowUpRight className="mr-1 h-4 w-4 text-success" />
              <span className="text-success font-medium">8.2%</span>
              <span className="ml-1">YoY growth</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Royalty Income Forecast
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$493K</div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center">
              <ArrowUpRight className="mr-1 h-4 w-4 text-success" />
              <span className="text-success font-medium">6.9%</span>
              <span className="ml-1">YoY growth</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Model Confidence Level
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center">
              <Clock className="mr-1 h-4 w-4 text-info" />
              <span>Based on 3 years of data</span>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Quarterly Forecast</CardTitle>
                  <CardDescription>Next 12 months projection</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Select value={forecastType} onValueChange={setForecastType}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Forecast type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="revenue">Revenue Forecast</SelectItem>
                      <SelectItem value="royalty">Royalty Forecast</SelectItem>
                      <SelectItem value="combined">Combined View</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="mx-auto h-16 w-16 text-muted-foreground" />
                  <p className="mt-4 text-foreground">
                    Quarterly Forecast Visualization
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    AI-powered prediction model and trend analysis
                  </p>
                </div>
              </div>
              
              <div className="mt-6 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Period</TableHead>
                      <TableHead>Projected Revenue</TableHead>
                      <TableHead>Projected Royalty</TableHead>
                      <TableHead>Trend</TableHead>
                      <TableHead>Confidence</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {quarterlyForecast.map((quarter) => (
                      <TableRow key={quarter.period}>
                        <TableCell className="font-medium">{quarter.period}</TableCell>
                        <TableCell>${quarter.revenue.toLocaleString()}</TableCell>
                        <TableCell>${quarter.royalty.toLocaleString()}</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            {quarter.trend === 'up' ? (
                              <ArrowUpRight className="mr-1 h-4 w-4 text-success" />
                            ) : (
                              <ArrowDownRight className="mr-1 h-4 w-4 text-destructive" />
                            )}
                            <span className={quarter.trend === 'up' ? "text-success" : "text-destructive"}>
                              {quarter.trend === 'up' ? '+' : '-'}{Math.abs(quarter.percent)}%
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className={`px-2 py-1 rounded text-xs bg-opacity-60 inline-block
                            ${quarter.probability > 80 ? 'bg-success/10 text-success' : 
                             quarter.probability > 70 ? 'bg-info/10 text-info' : 
                             'bg-warning/10 text-warning'}
                          `}>
                            {quarter.probability}%
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Agreement-Level Predictions</CardTitle>
              <CardDescription>Revenue forecast by major agreement</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Agreement</TableHead>
                      <TableHead>Current Value (TTM)</TableHead>
                      <TableHead>Projected Value (Next 12M)</TableHead>
                      <TableHead>Projected Change</TableHead>
                      <TableHead>Confidence</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {agreementPredictions.map((agreement) => (
                      <TableRow key={agreement.id}>
                        <TableCell className="font-medium">{agreement.name}</TableCell>
                        <TableCell>{agreement.currentValue}</TableCell>
                        <TableCell>{agreement.projectedValue}</TableCell>
                        <TableCell>
                          <span className={
                            parseFloat(agreement.change) > 0 ? "text-success" : "text-destructive"
                          }>
                            {agreement.change}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded text-xs ${getConfidenceColor(agreement.confidence)}`}>
                            {agreement.confidence.charAt(0).toUpperCase() + agreement.confidence.slice(1)}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Forecast Scenarios</CardTitle>
              <CardDescription>Compare potential outcomes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {scenarios.map((scenario) => (
                <div 
                  key={scenario.id}
                  className={`p-4 border rounded-lg cursor-pointer ${
                    selectedScenario === scenario.id 
                      ? 'border-brand-purple bg-primary/10' 
                      : 'border-border hover:bg-muted/40'
                  }`}
                  onClick={() => setSelectedScenario(scenario.id)}
                >
                  <div className="flex justify-between">
                    <h4 className="font-medium">{scenario.name}</h4>
                    <span className={`text-sm ${
                      parseFloat(scenario.change) > 0 ? 'text-success' : 'text-destructive'
                    }`}>
                      {scenario.change}
                    </span>
                  </div>
                  <p className="text-sm mt-1 text-foreground">{scenario.description}</p>
                  <div className="flex justify-between mt-3 text-sm">
                    <span>Annual total: <strong>{scenario.yearTotal}</strong></span>
                    <span>Probability: <strong>{scenario.probability}</strong></span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Key Forecast Factors</CardTitle>
              <CardDescription>Variables affecting the prediction</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {forecastFactors.map((factor, index) => (
                <div key={index} className="flex justify-between items-start pb-3 border-b last:border-0">
                  <div>
                    <h4 className="text-sm font-medium">{factor.factor}</h4>
                    <p className="text-xs mt-1 text-foreground">{factor.description}</p>
                  </div>
                  <div className="flex items-center">
                    <span className={`text-xs ${getImpactColor(factor.impact)} font-medium mr-2`}>
                      {factor.impact}
                    </span>
                    {factor.direction === 'up' ? (
                      <ArrowUp size={16} className="text-success" />
                    ) : (
                      <ArrowDown size={16} className="text-destructive" />
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Model Accuracy</CardTitle>
              <CardDescription>Historical forecast precision</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <div className="text-sm">Last Quarter Forecast Accuracy</div>
                  <div className="text-sm font-medium">94.6%</div>
                </div>
                <div className="flex justify-between">
                  <div className="text-sm">Last Year Forecast Accuracy</div>
                  <div className="text-sm font-medium">91.2%</div>
                </div>
                <div className="flex justify-between">
                  <div className="text-sm">Agreement-Level Accuracy</div>
                  <div className="text-sm font-medium">88.7%</div>
                </div>
                <div className="flex justify-between">
                  <div className="text-sm">Data Points Analyzed</div>
                  <div className="text-sm font-medium">5,420</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PredictiveAnalytics;
