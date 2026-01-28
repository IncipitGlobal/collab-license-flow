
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
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  FileText,
  Download,
  Printer,
  Mail,
  Share2,
  ArrowLeft,
  ChevronRight,
  Settings,
  PieChart,
  BarChart3,
  TrendingUp
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Import UI components for the charts
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart as RechartsPieChart,
  Pie,
  Cell
} from 'recharts';

const RoyalFinReportPreview = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('visual');
  
  // Sample data for charts
  const revenueData = [
    { month: 'Jan', royalty: 45000, revenue: 150000 },
    { month: 'Feb', royalty: 52000, revenue: 175000 },
    { month: 'Mar', royalty: 48000, revenue: 162000 },
    { month: 'Apr', royalty: 61000, revenue: 200000 },
    { month: 'May', royalty: 55000, revenue: 180000 },
    { month: 'Jun', royalty: 67000, revenue: 220000 }
  ];
  
  const distributionData = [
    { name: 'Sports Brand', value: 35 },
    { name: 'Digital Content', value: 25 },
    { name: 'Character Merch', value: 20 },
    { name: 'Gaming', value: 15 },
    { name: 'Other', value: 5 }
  ];
  
  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088FE'];
  
  const handleExport = (format: string) => {
    toast({
      title: "Report Exported",
      description: `Your report has been exported as ${format.toUpperCase()}`
    });
  };

  const handleSendEmail = () => {
    toast({
      title: "Email Sent",
      description: "Your report has been emailed to the selected recipients"
    });
  };
  
  return (
    <MainLayout>
      <div className="flex items-center mb-6">
        <Button variant="ghost" onClick={() => navigate('/royalfin')} className="mr-2">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to RoyalFin
        </Button>
        <h1 className="text-2xl font-bold">Quarterly Royalty Report</h1>
      </div>
      
      <div className="mb-6 p-4 bg-gray-50 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-medium">Q2 2025 Royalty Statement</h2>
          <p className="text-sm text-gray-500">Generated on May 20, 2025 • Covering Jan 01 - Jun 30, 2025</p>
        </div>
        <div className="flex gap-2">
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => handleExport('pdf')}>
              <FileText className="h-4 w-4 mr-1" />
              PDF
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleExport('excel')}>
              <FileText className="h-4 w-4 mr-1" />
              Excel
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleExport('csv')}>
              <FileText className="h-4 w-4 mr-1" />
              CSV
            </Button>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Printer className="h-4 w-4 mr-1" />
              Print
            </Button>
            <Button
              size="sm"
              className="bg-brand-purple hover:bg-brand-dark-purple"
              onClick={handleSendEmail}
            >
              <Mail className="h-4 w-4 mr-1" />
              Email
            </Button>
          </div>
        </div>
      </div>
      
      <Tabs defaultValue={activeTab} onValueChange={setActiveTab} className="mb-6">
        <TabsList>
          <TabsTrigger value="visual" className="flex items-center">
            <BarChart3 className="h-4 w-4 mr-2" />
            Visual Summary
          </TabsTrigger>
          <TabsTrigger value="detailed" className="flex items-center">
            <FileText className="h-4 w-4 mr-2" />
            Detailed Report
          </TabsTrigger>
          <TabsTrigger value="insights" className="flex items-center">
            <TrendingUp className="h-4 w-4 mr-2" />
            AI Insights
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="visual" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue vs Royalties</CardTitle>
                <CardDescription>Monthly breakdown of revenue and royalty payments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="revenue" name="Revenue" fill="#8884d8" />
                      <Bar dataKey="royalty" name="Royalty" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Royalty Distribution</CardTitle>
                <CardDescription>By agreement type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={distributionData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {distributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Performance Trend</CardTitle>
                <CardDescription>Year-over-year royalty performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={[
                        { month: 'Jan', current: 45000, previous: 38000 },
                        { month: 'Feb', current: 52000, previous: 42000 },
                        { month: 'Mar', current: 48000, previous: 45000 },
                        { month: 'Apr', current: 61000, previous: 48000 },
                        { month: 'May', current: 55000, previous: 52000 },
                        { month: 'Jun', current: 67000, previous: 54000 }
                      ]}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="current" name="2025" stroke="#8884d8" activeDot={{ r: 8 }} />
                      <Line type="monotone" dataKey="previous" name="2024" stroke="#82ca9d" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="detailed">
          <Card>
            <CardHeader>
              <CardTitle>Detailed Royalty Report</CardTitle>
              <CardDescription>Comprehensive breakdown of all royalty calculations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Executive Summary</h3>
                  <p className="text-gray-700">
                    This quarterly royalty statement covers the period from January 1, 2025 to June 30, 2025. 
                    Total royalties for this period amount to $328,000, representing a 18.2% increase over the 
                    same period last year. The highest performing agreement remains the Sports Brand Inc. 
                    licensing deal, accounting for 35% of all royalty revenue.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-3">Royalty Breakdown by Agreement</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border p-2 text-left">Agreement ID</th>
                          <th className="border p-2 text-left">Agreement Name</th>
                          <th className="border p-2 text-right">Base Revenue</th>
                          <th className="border p-2 text-right">Rate</th>
                          <th className="border p-2 text-right">Royalty Amount</th>
                          <th className="border p-2 text-right">YoY Change</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border p-2">RA-001</td>
                          <td className="border p-2">Sports Brand Inc.</td>
                          <td className="border p-2 text-right">$350,000</td>
                          <td className="border p-2 text-right">8%</td>
                          <td className="border p-2 text-right">$114,800</td>
                          <td className="border p-2 text-right text-green-600">+12.4%</td>
                        </tr>
                        <tr>
                          <td className="border p-2">RA-002</td>
                          <td className="border p-2">Digital Content Distribution</td>
                          <td className="border p-2 text-right">$275,000</td>
                          <td className="border p-2 text-right">5-12%</td>
                          <td className="border p-2 text-right">$82,000</td>
                          <td className="border p-2 text-right text-green-600">+8.7%</td>
                        </tr>
                        <tr>
                          <td className="border p-2">RA-003</td>
                          <td className="border p-2">Character Merchandise</td>
                          <td className="border p-2 text-right">$220,000</td>
                          <td className="border p-2 text-right">$50K + 7%</td>
                          <td className="border p-2 text-right">$65,600</td>
                          <td className="border p-2 text-right text-green-600">+15.2%</td>
                        </tr>
                        <tr>
                          <td className="border p-2">RA-004</td>
                          <td className="border p-2">Gaming Integration</td>
                          <td className="border p-2 text-right">$180,000</td>
                          <td className="border p-2 text-right">15%</td>
                          <td className="border p-2 text-right">$49,200</td>
                          <td className="border p-2 text-right text-green-600">+22.5%</td>
                        </tr>
                        <tr>
                          <td className="border p-2">Other</td>
                          <td className="border p-2">Various Minor Agreements</td>
                          <td className="border p-2 text-right">$85,000</td>
                          <td className="border p-2 text-right">Various</td>
                          <td className="border p-2 text-right">$16,400</td>
                          <td className="border p-2 text-right text-red-600">-2.1%</td>
                        </tr>
                        <tr className="bg-gray-50 font-semibold">
                          <td className="border p-2" colSpan={3}>Total</td>
                          <td className="border p-2 text-right">-</td>
                          <td className="border p-2 text-right">$328,000</td>
                          <td className="border p-2 text-right text-green-600">+18.2%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-3">Geographic Distribution</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border p-2 text-left">Region</th>
                          <th className="border p-2 text-right">Revenue</th>
                          <th className="border p-2 text-right">Royalty</th>
                          <th className="border p-2 text-right">% of Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border p-2">North America</td>
                          <td className="border p-2 text-right">$580,000</td>
                          <td className="border p-2 text-right">$170,600</td>
                          <td className="border p-2 text-right">52%</td>
                        </tr>
                        <tr>
                          <td className="border p-2">Europe</td>
                          <td className="border p-2 text-right">$320,000</td>
                          <td className="border p-2 text-right">$98,400</td>
                          <td className="border p-2 text-right">30%</td>
                        </tr>
                        <tr>
                          <td className="border p-2">Asia Pacific</td>
                          <td className="border p-2 text-right">$180,000</td>
                          <td className="border p-2 text-right">$52,500</td>
                          <td className="border p-2 text-right">16%</td>
                        </tr>
                        <tr>
                          <td className="border p-2">Rest of World</td>
                          <td className="border p-2 text-right">$30,000</td>
                          <td className="border p-2 text-right">$6,500</td>
                          <td className="border p-2 text-right">2%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="insights">
          <Card>
            <CardHeader>
              <CardTitle>AI-Generated Insights</CardTitle>
              <CardDescription>
                Automatic analysis of performance data and recommendations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="bg-green-50 border-l-4 border-green-500 p-4">
                  <h3 className="text-green-800 font-medium">Performance Highlights</h3>
                  <p className="text-green-700 mt-1">
                    Overall royalty growth is 18.2% YoY, significantly outperforming industry average of 7.3%.
                    Gaming Integration (RA-004) shows the strongest growth at 22.5%.
                  </p>
                </div>
                
                <div className="bg-amber-50 border-l-4 border-amber-500 p-4">
                  <h3 className="text-amber-800 font-medium">Areas for Optimization</h3>
                  <p className="text-amber-700 mt-1">
                    "Various Minor Agreements" category shows a decline of 2.1%. Consider consolidating these
                    agreements or renegotiating terms to improve performance.
                  </p>
                </div>
                
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
                  <h3 className="text-blue-800 font-medium">Strategic Recommendations</h3>
                  <ul className="text-blue-700 mt-1 list-disc list-inside space-y-1">
                    <li>
                      Consider increasing marketing investment in the Asia Pacific region, which shows 
                      strong growth potential but currently represents only 16% of total royalties.
                    </li>
                    <li>
                      Digital Content Distribution agreement could benefit from a tiered royalty structure 
                      rather than the current flat rate, potentially increasing revenue by 8-12%.
                    </li>
                    <li>
                      Character Merchandise minimum guarantee should be reevaluated as actual royalties 
                      consistently exceed the guarantee by more than 30%.
                    </li>
                  </ul>
                </div>
                
                <div className="bg-purple-50 border-l-4 border-purple-500 p-4">
                  <h3 className="text-purple-800 font-medium">Forecast</h3>
                  <p className="text-purple-700 mt-1">
                    Based on current trends and seasonal factors, Q3-Q4 2025 royalties are projected to reach 
                    $356,000 (+8.5% from current period). Gaming Integration is expected to continue leading 
                    growth at 25-30% YoY.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </MainLayout>
  );
};

export default RoyalFinReportPreview;
