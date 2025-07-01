
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart, 
  Calendar,
  Download,
  Mail,
  Bell,
  Users,
  DollarSign,
  Target,
  AlertCircle,
  CheckCircle,
  Eye,
  Settings,
  Filter
} from 'lucide-react';
import { StepProps } from '@/types/pandora';

export const ComprehensiveAnalytics: React.FC<StepProps> = ({ data, updateData }) => {
  const [selectedReports, setSelectedReports] = useState<string[]>([]);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [reportFrequency, setReportFrequency] = useState('monthly');

  const updateAnalyticsData = (updates: any) => {
    updateData({
      comprehensiveAnalytics: {
        ...data.comprehensiveAnalytics,
        ...updates
      }
    });
  };

  const mockRevenueData = [
    { month: 'Jan', revenue: 45000, forecast: 48000 },
    { month: 'Feb', revenue: 52000, forecast: 55000 },
    { month: 'Mar', revenue: 48000, forecast: 51000 },
    { month: 'Apr', revenue: 61000, forecast: 58000 },
    { month: 'May', revenue: 55000, forecast: 62000 },
    { month: 'Jun', revenue: 67000, forecast: 65000 }
  ];

  const mockComplianceData = [
    { territory: 'North America', status: 'compliant', score: 98 },
    { territory: 'Europe', status: 'warning', score: 85 },
    { territory: 'Asia Pacific', status: 'compliant', score: 92 },
    { territory: 'Latin America', status: 'attention', score: 78 }
  ];

  const reportTypes = [
    { id: 'revenue', name: 'Revenue Analytics', description: 'Comprehensive revenue tracking and forecasting' },
    { id: 'compliance', name: 'Compliance Reports', description: 'Regulatory compliance monitoring and alerts' },
    { id: 'performance', name: 'Performance Insights', description: 'Asset utilization and engagement metrics' },
    { id: 'predictive', name: 'Predictive Analytics', description: 'AI-powered trend analysis and predictions' },
    { id: 'territory', name: 'Territory Analysis', description: 'Geographic performance breakdown' },
    { id: 'stakeholder', name: 'Stakeholder Reports', description: 'Multi-party performance summaries' }
  ];

  const handleReportToggle = (reportId: string) => {
    setSelectedReports(prev => 
      prev.includes(reportId) 
        ? prev.filter(id => id !== reportId)
        : [...prev, reportId]
    );
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Comprehensive Analytics & Reporting Configuration
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure advanced analytics, reporting, and business intelligence for your PANDORA agreement
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Analytics Dashboard Preview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="p-4">
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-8 h-8 text-green-600 bg-green-100 rounded-lg p-2" />
                    <div>
                      <p className="text-2xl font-bold">$284K</p>
                      <p className="text-sm text-muted-foreground">Total Revenue</p>
                      <Badge variant="secondary" className="text-green-600">+12.5%</Badge>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center gap-3">
                    <Users className="w-8 h-8 text-blue-600 bg-blue-100 rounded-lg p-2" />
                    <div>
                      <p className="text-2xl font-bold">47</p>
                      <p className="text-sm text-muted-foreground">Active Parties</p>
                      <Badge variant="secondary" className="text-blue-600">+3 this month</Badge>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center gap-3">
                    <Target className="w-8 h-8 text-purple-600 bg-purple-100 rounded-lg p-2" />
                    <div>
                      <p className="text-2xl font-bold">94%</p>
                      <p className="text-sm text-muted-foreground">Compliance Score</p>
                      <Badge variant="secondary" className="text-purple-600">Excellent</Badge>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-8 h-8 text-orange-600 bg-orange-100 rounded-lg p-2" />
                    <div>
                      <p className="text-2xl font-bold">23</p>
                      <p className="text-sm text-muted-foreground">Active Assets</p>
                      <Badge variant="secondary" className="text-orange-600">High performing</Badge>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Revenue Trend Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Revenue Trend Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">6-Month Revenue Trend</span>
                      <Badge variant="outline">Updated 2 hours ago</Badge>
                    </div>
                    <div className="h-64 flex items-end justify-between gap-2">
                      {mockRevenueData.map((item, index) => (
                        <div key={item.month} className="flex flex-col items-center gap-2">
                          <div className="flex gap-1">
                            <div 
                              className="w-8 bg-blue-500 rounded-t"
                              style={{ height: `${(item.revenue / 70000) * 200}px` }}
                            />
                            <div 
                              className="w-8 bg-blue-200 rounded-t"
                              style={{ height: `${(item.forecast / 70000) * 200}px` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground">{item.month}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-center gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded"></div>
                        <span>Actual Revenue</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-200 rounded"></div>
                        <span>Forecast</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Compliance Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Compliance Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockComplianceData.map((item) => (
                      <div key={item.territory} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${
                            item.status === 'compliant' ? 'bg-green-500' :
                            item.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                          }`} />
                          <span className="font-medium">{item.territory}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Progress value={item.score} className="w-20" />
                          <span className="text-sm font-medium">{item.score}%</span>
                          <Badge variant={
                            item.status === 'compliant' ? 'default' :
                            item.status === 'warning' ? 'secondary' : 'destructive'
                          }>
                            {item.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Report Configuration</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Select and configure the reports you want to generate automatically
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <Label>Report Generation Frequency</Label>
                      <Select value={reportFrequency} onValueChange={setReportFrequency}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="daily">Daily</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                          <SelectItem value="quarterly">Quarterly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <Label>Available Report Types</Label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {reportTypes.map((report) => (
                          <div key={report.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                            <input
                              type="checkbox"
                              id={report.id}
                              checked={selectedReports.includes(report.id)}
                              onChange={() => handleReportToggle(report.id)}
                              className="rounded"
                            />
                            <div className="flex-1">
                              <label htmlFor={report.id} className="font-medium cursor-pointer">
                                {report.name}
                              </label>
                              <p className="text-sm text-muted-foreground">{report.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Selected Reports: {selectedReports.length}</span>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-2" />
                          Preview Reports
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Advanced Analytics Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Enable Predictive Analytics</Label>
                        <p className="text-sm text-muted-foreground">AI-powered forecasting and trend analysis</p>
                      </div>
                      <Switch checked={analyticsEnabled} onCheckedChange={setAnalyticsEnabled} />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Forecasting Horizon</Label>
                        <Select defaultValue="12">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="3">3 months</SelectItem>
                            <SelectItem value="6">6 months</SelectItem>
                            <SelectItem value="12">12 months</SelectItem>
                            <SelectItem value="24">24 months</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Alert Threshold (%)</Label>
                        <Input type="number" defaultValue="15" min="1" max="50" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Custom Metrics</Label>
                      <Textarea 
                        placeholder="Define custom KPIs and metrics for tracking (e.g., engagement rate, conversion metrics, etc.)"
                        className="min-h-[100px]"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Notification & Distribution Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label>Report Recipients</Label>
                      <div className="space-y-2 mt-2">
                        {data.parties?.map((party) => (
                          <div key={party.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div>
                              <span className="font-medium">{party.legalName}</span>
                              <p className="text-sm text-muted-foreground">{party.role}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Switch />
                              <Badge variant="outline">{party.role}</Badge>
                            </div>
                          </div>
                        )) || (
                          <p className="text-sm text-muted-foreground">No parties configured yet</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <Label>Notification Preferences</Label>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            <span>Email Notifications</span>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Bell className="w-4 h-4" />
                            <span>Real-time Alerts</span>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Download className="w-4 h-4" />
                            <span>Automatic Report Download</span>
                          </div>
                          <Switch />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};
