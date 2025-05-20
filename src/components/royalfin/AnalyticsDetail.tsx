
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
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  BarChart3,
  LineChart,
  PieChart,
  TrendingUp,
  Download,
  AlertTriangle,
  ChevronUp,
  ChevronDown,
  Calendar,
  ArrowRight,
  Lightbulb,
  Sparkles,
  FileCog,
  Share2,
  Info,
  CircleDollarSign
} from "lucide-react";

// Import UI components for the charts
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
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell
} from 'recharts';

interface AnalyticsDetailProps {
  onClose: () => void;
  metricType?: 'revenue' | 'royalty' | 'agreement' | 'market';
}

const AnalyticsDetail: React.FC<AnalyticsDetailProps> = ({ 
  onClose, 
  metricType = 'royalty'
}) => {
  const { toast } = useToast();
  const [timeframe, setTimeframe] = useState('quarterly');
  const [showDetails, setShowDetails] = useState(false);
  
  // Sample data for charts
  const revenueData = [
    { month: 'Jan', value: 150000 },
    { month: 'Feb', value: 175000 },
    { month: 'Mar', value: 162000 },
    { month: 'Apr', value: 200000 },
    { month: 'May', value: 180000 },
    { month: 'Jun', value: 220000 },
    { month: 'Jul', value: 240000 },
    { month: 'Aug', value: 235000 },
    { month: 'Sep', value: 260000 },
    { month: 'Oct', value: 275000 },
    { month: 'Nov', value: 290000 },
    { month: 'Dec', value: 310000 }
  ];
  
  const royaltyData = [
    { month: 'Jan', value: 45000 },
    { month: 'Feb', value: 52000 },
    { month: 'Mar', value: 48000 },
    { month: 'Apr', value: 61000 },
    { month: 'May', value: 55000 },
    { month: 'Jun', value: 67000 },
    { month: 'Jul', value: 72000 },
    { month: 'Aug', value: 70000 },
    { month: 'Sep', value: 78000 },
    { month: 'Oct', value: 82000 },
    { month: 'Nov', value: 87000 },
    { month: 'Dec', value: 93000 }
  ];
  
  const agreementPerformance = [
    { name: 'Sports Brand Inc', performance: 114, target: 100 },
    { name: 'Digital Content', performance: 86, target: 100 },
    { name: 'Character Merch', performance: 105, target: 100 },
    { name: 'Gaming License', performance: 122, target: 100 },
    { name: 'Fashion Brand', performance: 92, target: 100 },
  ];
  
  const regionalData = [
    { name: 'North America', value: 45 },
    { name: 'Europe', value: 30 },
    { name: 'Asia', value: 15 },
    { name: 'Oceania', value: 7 },
    { name: 'Rest of World', value: 3 }
  ];
  
  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088FE'];
  
  const handleDownloadReport = () => {
    toast({
      title: "Report Downloaded",
      description: "The analytics report has been downloaded as a PDF."
    });
  };
  
  const handleShareAnalytics = () => {
    toast({
      title: "Share Link Created",
      description: "A link to this analytics report has been copied to your clipboard."
    });
  };
  
  const getDetailTitle = () => {
    switch (metricType) {
      case 'revenue':
        return 'Revenue Performance Analysis';
      case 'royalty':
        return 'Royalty Growth Analysis';
      case 'agreement':
        return 'Agreement Performance Analysis';
      case 'market':
        return 'Market Distribution Analysis';
      default:
        return 'Performance Analysis';
    }
  };
  
  const getDetailDescription = () => {
    switch (metricType) {
      case 'revenue':
        return 'Detailed analysis of revenue streams and growth patterns';
      case 'royalty':
        return 'Comprehensive breakdown of royalty performance and projections';
      case 'agreement':
        return 'Comparative analysis of agreement performance against targets';
      case 'market':
        return 'Geographic and channel distribution of royalty revenue';
      default:
        return 'Detailed performance metrics and analytics';
    }
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>{getDetailTitle()}</CardTitle>
            <CardDescription>{getDetailDescription()}</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              className="gap-1"
              onClick={handleShareAnalytics}
            >
              <Share2 className="h-4 w-4" />
              Share
            </Button>
            <Button 
              size="sm"
              className="gap-1 bg-brand-purple hover:bg-brand-dark-purple"
              onClick={handleDownloadReport}
            >
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
          <div>
            <h3 className="text-lg font-semibold">Performance Metrics</h3>
            <p className="text-sm text-gray-500">YTD Metrics with YoY Comparison</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Select defaultValue={timeframe} onValueChange={setTimeframe}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Select timeframe" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                  <SelectItem value="ytd">Year to Date</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
            
            <Button variant="outline" className="gap-1">
              <Calendar className="h-4 w-4" />
              Date Range
            </Button>
            
            <Button variant="outline" className="gap-1">
              <FileCog className="h-4 w-4" />
              Customize
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col space-y-1">
                <p className="text-sm text-gray-500">Total Revenue</p>
                <div className="flex justify-between items-baseline">
                  <p className="text-2xl font-semibold">$2.45M</p>
                  <div className="flex items-center text-green-600 text-xs">
                    <ChevronUp className="h-3 w-3" />
                    <span>8.7%</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500">vs. previous year</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col space-y-1">
                <p className="text-sm text-gray-500">Total Royalties</p>
                <div className="flex justify-between items-baseline">
                  <p className="text-2xl font-semibold">$742K</p>
                  <div className="flex items-center text-green-600 text-xs">
                    <ChevronUp className="h-3 w-3" />
                    <span>12.4%</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500">vs. previous year</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col space-y-1">
                <p className="text-sm text-gray-500">Effective Rate</p>
                <div className="flex justify-between items-baseline">
                  <p className="text-2xl font-semibold">9.8%</p>
                  <div className="flex items-center text-green-600 text-xs">
                    <ChevronUp className="h-3 w-3" />
                    <span>0.5%</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500">vs. previous year</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col space-y-1">
                <p className="text-sm text-gray-500">YoY Growth</p>
                <div className="flex justify-between items-baseline">
                  <p className="text-2xl font-semibold">12.4%</p>
                  <div className="flex items-center text-green-600 text-xs">
                    <ChevronUp className="h-3 w-3" />
                    <span>4.2%</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500">vs. industry average</p>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <Tabs defaultValue="trend">
          <TabsList>
            <TabsTrigger value="trend" className="flex items-center">
              <LineChart className="h-4 w-4 mr-2" />
              Trend Analysis
            </TabsTrigger>
            <TabsTrigger value="breakdown" className="flex items-center">
              <BarChart3 className="h-4 w-4 mr-2" />
              Performance Breakdown
            </TabsTrigger>
            <TabsTrigger value="distribution" className="flex items-center">
              <PieChart className="h-4 w-4 mr-2" />
              Distribution
            </TabsTrigger>
            <TabsTrigger value="forecast" className="flex items-center">
              <TrendingUp className="h-4 w-4 mr-2" />
              Forecast
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="trend" className="pt-6">
            <Card>
              <CardHeader>
                <CardTitle>Historical Performance Trend</CardTitle>
                <CardDescription>
                  {metricType === 'royalty' ? 'Monthly royalty performance over time' : 
                   metricType === 'revenue' ? 'Monthly revenue performance over time' :
                   'Monthly performance metrics over time'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsLineChart
                      data={metricType === 'revenue' ? revenueData : royaltyData}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip 
                        formatter={(value) => [`$${value.toLocaleString()}`, metricType === 'revenue' ? 'Revenue' : 'Royalty']} 
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        name={metricType === 'revenue' ? 'Revenue' : 'Royalty'} 
                        stroke="#8884d8" 
                        activeDot={{ r: 8 }} 
                      />
                    </RechartsLineChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="mt-4 pt-4 border-t">
                  <Button 
                    variant="link" 
                    className="p-0 h-auto"
                    onClick={() => setShowDetails(!showDetails)}
                  >
                    {showDetails ? 'Hide details' : 'Show detailed analysis'} 
                    {showDetails ? <ChevronUp className="ml-1 h-4 w-4" /> : <ChevronDown className="ml-1 h-4 w-4" />}
                  </Button>
                  
                  {showDetails && (
                    <div className="mt-4 space-y-4">
                      <div className="bg-blue-50 rounded p-3">
                        <div className="flex items-start">
                          <Info className="h-4 w-4 text-blue-600 mt-0.5 mr-2" />
                          <div>
                            <h4 className="text-sm font-medium text-blue-800">Trend Analysis</h4>
                            <p className="text-sm text-blue-700 mt-1">
                              {metricType === 'royalty' ? 
                                'Royalty performance shows consistent growth with seasonal peaks in Q4 and Q2. The average monthly growth rate is 7.5%.' :
                                'Revenue has grown steadily with an average monthly increase of 6.8%. Q4 shows the strongest performance due to seasonal factors.'}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-amber-50 rounded p-3">
                        <div className="flex items-start">
                          <Lightbulb className="h-4 w-4 text-amber-600 mt-0.5 mr-2" />
                          <div>
                            <h4 className="text-sm font-medium text-amber-800">Key Insights</h4>
                            <ul className="list-disc list-inside text-sm text-amber-700 mt-1 space-y-1">
                              <li>Growth rate exceeds industry average by 4.2%</li>
                              <li>Q2 showed the strongest performance with 15.3% YoY growth</li>
                              <li>Digital content agreements are driving the majority of growth</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      
                      <div className="rounded border p-3">
                        <h4 className="text-sm font-medium mb-2">Quarterly Performance</h4>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Quarter</TableHead>
                              <TableHead className="text-right">Value</TableHead>
                              <TableHead className="text-right">YoY Change</TableHead>
                              <TableHead className="text-right">QoQ Change</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            <TableRow>
                              <TableCell>Q1 2025</TableCell>
                              <TableCell className="text-right">$145,000</TableCell>
                              <TableCell className="text-right text-green-600">+12.4%</TableCell>
                              <TableCell className="text-right text-green-600">+5.2%</TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell>Q2 2025</TableCell>
                              <TableCell className="text-right">$183,000</TableCell>
                              <TableCell className="text-right text-green-600">+15.3%</TableCell>
                              <TableCell className="text-right text-green-600">+26.2%</TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell>Q3 2025</TableCell>
                              <TableCell className="text-right">$220,000</TableCell>
                              <TableCell className="text-right text-green-600">+10.8%</TableCell>
                              <TableCell className="text-right text-green-600">+20.2%</TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell>Q4 2025</TableCell>
                              <TableCell className="text-right">$262,000</TableCell>
                              <TableCell className="text-right text-green-600">+14.2%</TableCell>
                              <TableCell className="text-right text-green-600">+19.1%</TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="breakdown" className="pt-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance Breakdown by Agreement</CardTitle>
                <CardDescription>
                  Comparative performance against targets for each agreement
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsBarChart
                      data={agreementPerformance}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="performance" name="Actual Performance" fill="#8884d8" />
                      <Bar dataKey="target" name="Target" fill="#82ca9d" />
                    </RechartsBarChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="mt-6 overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Agreement</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead className="text-right">Target</TableHead>
                        <TableHead className="text-right">Actual</TableHead>
                        <TableHead className="text-right">Performance</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">Sports Brand Inc</TableCell>
                        <TableCell>Standard</TableCell>
                        <TableCell className="text-right">$100,000</TableCell>
                        <TableCell className="text-right">$114,000</TableCell>
                        <TableCell className="text-right text-green-600">114%</TableCell>
                        <TableCell>
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                            Exceeding
                          </Badge>
                        </TableCell>
                      </TableRow>
                      
                      <TableRow>
                        <TableCell className="font-medium">Digital Content</TableCell>
                        <TableCell>Tiered</TableCell>
                        <TableCell className="text-right">$90,000</TableCell>
                        <TableCell className="text-right">$77,400</TableCell>
                        <TableCell className="text-right text-amber-600">86%</TableCell>
                        <TableCell>
                          <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">
                            At Risk
                          </Badge>
                        </TableCell>
                      </TableRow>
                      
                      <TableRow>
                        <TableCell className="font-medium">Character Merch</TableCell>
                        <TableCell>Min Guarantee</TableCell>
                        <TableCell className="text-right">$75,000</TableCell>
                        <TableCell className="text-right">$78,750</TableCell>
                        <TableCell className="text-right text-green-600">105%</TableCell>
                        <TableCell>
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                            On Target
                          </Badge>
                        </TableCell>
                      </TableRow>
                      
                      <TableRow>
                        <TableCell className="font-medium">Gaming License</TableCell>
                        <TableCell>Revenue Share</TableCell>
                        <TableCell className="text-right">$50,000</TableCell>
                        <TableCell className="text-right">$61,000</TableCell>
                        <TableCell className="text-right text-green-600">122%</TableCell>
                        <TableCell>
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                            Exceeding
                          </Badge>
                        </TableCell>
                      </TableRow>
                      
                      <TableRow>
                        <TableCell className="font-medium">Fashion Brand</TableCell>
                        <TableCell>Standard</TableCell>
                        <TableCell className="text-right">$40,000</TableCell>
                        <TableCell className="text-right">$36,800</TableCell>
                        <TableCell className="text-right text-amber-600">92%</TableCell>
                        <TableCell>
                          <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">
                            At Risk
                          </Badge>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="distribution" className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Geographic Distribution</CardTitle>
                  <CardDescription>
                    Regional breakdown of royalty revenue
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsPieChart>
                        <Pie
                          data={regionalData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {regionalData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </RechartsPieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Channel Distribution</CardTitle>
                  <CardDescription>
                    Revenue distribution across channels
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsPieChart>
                        <Pie
                          data={[
                            { name: 'Retail', value: 35 },
                            { name: 'Online', value: 40 },
                            { name: 'Direct', value: 15 },
                            { name: 'Mobile', value: 10 }
                          ]}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#82ca9d"
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {regionalData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </RechartsPieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Demographic Insights</CardTitle>
                <CardDescription>
                  Consumer demographics and market segmentation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <h4 className="font-medium mb-2">Age Distribution</h4>
                    <div className="flex items-center justify-center mb-2">
                      <CircleDollarSign className="h-8 w-8 text-brand-purple" />
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>18-24</span>
                        <span>22%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>25-34</span>
                        <span>35%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>35-44</span>
                        <span>28%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>45+</span>
                        <span>15%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <h4 className="font-medium mb-2">Gender Distribution</h4>
                    <div className="flex items-center justify-center mb-2">
                      <CircleDollarSign className="h-8 w-8 text-blue-500" />
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Male</span>
                        <span>48%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Female</span>
                        <span>46%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Other</span>
                        <span>6%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <h4 className="font-medium mb-2">Device Usage</h4>
                    <div className="flex items-center justify-center mb-2">
                      <CircleDollarSign className="h-8 w-8 text-green-500" />
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Mobile</span>
                        <span>68%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Desktop</span>
                        <span>24%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tablet</span>
                        <span>8%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4 text-center">
                    <h4 className="font-medium mb-2">Purchase Frequency</h4>
                    <div className="flex items-center justify-center mb-2">
                      <CircleDollarSign className="h-8 w-8 text-amber-500" />
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Weekly</span>
                        <span>15%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Monthly</span>
                        <span>42%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Quarterly</span>
                        <span>28%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Annually</span>
                        <span>15%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="forecast" className="pt-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance Forecast</CardTitle>
                <CardDescription>
                  Projected performance based on historical data and market trends
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsLineChart
                      data={[
                        ...royaltyData,
                        { month: 'Jan (Proj)', value: 98000 },
                        { month: 'Feb (Proj)', value: 105000 },
                        { month: 'Mar (Proj)', value: 108000 }
                      ]}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#8884d8" 
                        activeDot={{ r: 8 }} 
                        name="Royalty Value"
                      />
                    </RechartsLineChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium mb-2">Forecast Metrics</h4>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Metric</TableHead>
                          <TableHead className="text-right">Current</TableHead>
                          <TableHead className="text-right">Projected</TableHead>
                          <TableHead className="text-right">Change</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell>Annual Revenue</TableCell>
                          <TableCell className="text-right">$2.45M</TableCell>
                          <TableCell className="text-right">$3.12M</TableCell>
                          <TableCell className="text-right text-green-600">+27.3%</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Annual Royalties</TableCell>
                          <TableCell className="text-right">$742K</TableCell>
                          <TableCell className="text-right">$980K</TableCell>
                          <TableCell className="text-right text-green-600">+32.1%</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Effective Rate</TableCell>
                          <TableCell className="text-right">9.8%</TableCell>
                          <TableCell className="text-right">10.2%</TableCell>
                          <TableCell className="text-right text-green-600">+0.4%</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Agreement Count</TableCell>
                          <TableCell className="text-right">23</TableCell>
                          <TableCell className="text-right">28</TableCell>
                          <TableCell className="text-right text-green-600">+5</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="text-sm font-medium text-blue-800 mb-2 flex items-center">
                      <Sparkles className="h-4 w-4 mr-2" />
                      AI Forecast Insights
                    </h4>
                    <div className="space-y-3 text-sm text-blue-700">
                      <div className="flex items-start">
                        <ArrowRight className="h-4 w-4 mr-2 mt-0.5 shrink-0" />
                        <p>Based on current growth patterns and market trends, royalty revenue is projected to grow by 32.1% over the next fiscal year.</p>
                      </div>
                      
                      <div className="flex items-start">
                        <ArrowRight className="h-4 w-4 mr-2 mt-0.5 shrink-0" />
                        <p>Gaming integration agreements show the strongest growth potential at 45% YoY, while fashion brand agreements are expected to remain flat.</p>
                      </div>
                      
                      <div className="flex items-start">
                        <ArrowRight className="h-4 w-4 mr-2 mt-0.5 shrink-0" />
                        <p>By optimizing agreement terms for Digital Content distribution, there's potential to increase royalty revenue by an additional 8-12%.</p>
                      </div>
                      
                      <div className="flex items-start">
                        <ArrowRight className="h-4 w-4 mr-2 mt-0.5 shrink-0" />
                        <p>Market expansion into Asia Pacific region could yield up to 15% additional growth in Q3-Q4, based on early market entry analysis.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
      
      <CardFooter className="border-t pt-4 flex justify-between">
        <div className="bg-amber-50 border-l-4 border-amber-500 p-3 flex-grow">
          <div className="flex items-start">
            <AlertTriangle className="h-5 w-5 text-amber-500 mr-2 mt-0.5" />
            <div>
              <h4 className="text-sm font-medium text-amber-800">Risk Alert</h4>
              <p className="text-sm text-amber-700 mt-1">
                Digital Content agreement is performing 14% below target. Consider implementing recommended 
                optimization strategies to improve performance.
              </p>
            </div>
          </div>
        </div>
        
        <div className="ml-4">
          <Button className="bg-brand-purple hover:bg-brand-dark-purple">
            <Lightbulb className="mr-2 h-4 w-4" />
            Get Recommendations
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default AnalyticsDetail;
