import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Activity,
  Bell,
  Users,
  Settings,
  Eye,
  Filter,
  Download,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  DollarSign,
  Target,
  Globe,
  Clock,
  PieChart,
  LineChart,
  Calendar,
  Zap,
  Shield
} from 'lucide-react';
import { StepProps } from '@/types/pandora';

export const PerformanceMonitoring: React.FC<StepProps> = ({ data, updateData }) => {
  const [selectedKPIs, setSelectedKPIs] = useState<string[]>(['revenue', 'compliance', 'territories']);
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [dashboardView, setDashboardView] = useState('overview');

  const updateMonitoringData = (updates: any) => {
    updateData({
      performanceMonitoring: {
        ...data.performanceMonitoring,
        ...updates
      }
    });
  };

  // Enhanced mock data for comprehensive monitoring
  const kpiMetrics = [
    {
      id: 'revenue',
      name: 'Revenue Performance',
      value: '$284,750',
      change: '+12.5%',
      trend: 'up',
      status: 'good',
      target: '$300,000',
      progress: 95
    },
    {
      id: 'compliance',
      name: 'Compliance Score',
      value: '94%',
      change: '+2.1%',
      trend: 'up',
      status: 'good',
      target: '95%',
      progress: 99
    },
    {
      id: 'territories',
      name: 'Active Territories',
      value: '23',
      change: '+3',
      trend: 'up',
      status: 'good',
      target: '25',
      progress: 92
    },
    {
      id: 'partnerships',
      name: 'Active Partnerships',
      value: '47',
      change: '+5',
      trend: 'up',
      status: 'good',
      target: '50',
      progress: 94
    },
    {
      id: 'engagement',
      name: 'Engagement Rate',
      value: '87%',
      change: '-1.2%',
      trend: 'down',
      status: 'warning',
      target: '90%',
      progress: 97
    },
    {
      id: 'satisfaction',
      name: 'Partner Satisfaction',
      value: '4.7/5',
      change: '+0.2',
      trend: 'up',
      status: 'good',
      target: '4.8/5',
      progress: 98
    }
  ];

  const realTimeAlerts = [
    {
      id: '1',
      type: 'performance',
      severity: 'high',
      title: 'Revenue Milestone Achieved',
      message: 'Q2 revenue target exceeded by 15% - consider scaling operations',
      timestamp: '2 minutes ago',
      resolved: false
    },
    {
      id: '2',
      type: 'compliance',
      severity: 'medium',
      title: 'Compliance Review Due',
      message: 'GDPR compliance review scheduled for European territories',
      timestamp: '15 minutes ago',
      resolved: false
    },
    {
      id: '3',
      type: 'partnership',
      severity: 'low',
      title: 'New Partnership Request',
      message: 'Potential partner from Asia-Pacific region submitted proposal',
      timestamp: '1 hour ago',
      resolved: false
    }
  ];

  const territoryPerformance = [
    { region: 'North America', revenue: 125000, growth: 18.5, compliance: 96, partners: 15 },
    { region: 'Europe', revenue: 89000, growth: 12.3, compliance: 92, partners: 12 },
    { region: 'Asia Pacific', revenue: 71000, growth: 24.7, compliance: 88, partners: 8 },
    { region: 'Latin America', revenue: 34000, growth: 8.9, compliance: 90, partners: 6 },
    { region: 'Middle East & Africa', revenue: 28000, growth: 15.2, compliance: 85, partners: 4 }
  ];

  const integrationApis = [
    { name: 'Salesforce CRM', status: 'connected', lastSync: '5 min ago', dataPoints: 1247 },
    { name: 'Google Analytics', status: 'connected', lastSync: '12 min ago', dataPoints: 892 },
    { name: 'Stripe Payments', status: 'connected', lastSync: '3 min ago', dataPoints: 456 },
    { name: 'Slack Notifications', status: 'connected', lastSync: '1 min ago', dataPoints: 23 },
    { name: 'HubSpot Marketing', status: 'pending', lastSync: 'Never', dataPoints: 0 }
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Advanced Performance Monitoring Dashboard
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Real-time performance tracking, analytics, and intelligent alerting for your PANDORA agreement
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="dashboard" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="alerts">Alerts</TabsTrigger>
              <TabsTrigger value="integrations">Integrations</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard" className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Badge variant="outline" className="text-green-600">
                    <Activity className="w-3 h-3 mr-1" />
                    Live Dashboard
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    Last updated: {new Date().toLocaleTimeString()}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>

              {/* KPI Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {kpiMetrics.map((kpi) => (
                  <Card key={kpi.id} className="relative overflow-hidden">
                    <div className={`absolute top-0 left-0 right-0 h-1 ${
                      kpi.status === 'good' ? 'bg-green-500' : 
                      kpi.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                    }`} />
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground">{kpi.name}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-2xl font-bold">{kpi.value}</span>
                            <Badge variant={kpi.trend === 'up' ? 'default' : 'destructive'} className="text-xs">
                              {kpi.trend === 'up' ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                              {kpi.change}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-muted-foreground">Target: {kpi.target}</div>
                          <Progress value={kpi.progress} className="w-16 h-2 mt-1" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Territory Performance */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-blue-600" />
                    Territory Performance Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {territoryPerformance.map((territory) => (
                      <div key={territory.region} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <div>
                            <h4 className="font-medium">{territory.region}</h4>
                            <p className="text-sm text-muted-foreground">{territory.partners} active partners</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-center">
                            <div className="text-lg font-bold">${territory.revenue.toLocaleString()}</div>
                            <div className="text-xs text-muted-foreground">Revenue</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-green-600">+{territory.growth}%</div>
                            <div className="text-xs text-muted-foreground">Growth</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold">{territory.compliance}%</div>
                            <div className="text-xs text-muted-foreground">Compliance</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Real-time Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-green-600" />
                    Real-time Activity Feed
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">New partnership activated in Germany</p>
                        <p className="text-xs text-muted-foreground">2 minutes ago</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <DollarSign className="w-5 h-5 text-blue-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Revenue milestone reached: $280K</p>
                        <p className="text-xs text-muted-foreground">15 minutes ago</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <Shield className="w-5 h-5 text-orange-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Compliance audit completed for EMEA region</p>
                        <p className="text-xs text-muted-foreground">1 hour ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <LineChart className="w-5 h-5 text-blue-600" />
                      Revenue Trend Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg">
                      <div className="text-center">
                        <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">Interactive revenue chart would display here</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <PieChart className="w-5 h-5 text-green-600" />
                      Revenue Distribution
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {territoryPerformance.slice(0, 4).map((territory, index) => (
                        <div key={territory.region} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${
                              index === 0 ? 'bg-blue-500' :
                              index === 1 ? 'bg-green-500' :
                              index === 2 ? 'bg-yellow-500' : 'bg-purple-500'
                            }`} />
                            <span className="text-sm">{territory.region}</span>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">${territory.revenue.toLocaleString()}</div>
                            <div className="text-xs text-muted-foreground">
                              {Math.round((territory.revenue / 347000) * 100)}%
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Custom Analytics Builder</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Create custom metrics and reports tailored to your specific needs
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Metric Type</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select metric" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="revenue">Revenue</SelectItem>
                          <SelectItem value="compliance">Compliance</SelectItem>
                          <SelectItem value="engagement">Engagement</SelectItem>
                          <SelectItem value="efficiency">Efficiency</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Time Period</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select period" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="7d">Last 7 days</SelectItem>
                          <SelectItem value="30d">Last 30 days</SelectItem>
                          <SelectItem value="90d">Last 90 days</SelectItem>
                          <SelectItem value="1y">Last year</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Visualization</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select chart type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="line">Line Chart</SelectItem>
                          <SelectItem value="bar">Bar Chart</SelectItem>
                          <SelectItem value="pie">Pie Chart</SelectItem>
                          <SelectItem value="area">Area Chart</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button className="w-full">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Generate Custom Report
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="alerts" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Alert Management</h3>
                  <p className="text-sm text-muted-foreground">
                    Configure intelligent alerts and notifications for key performance indicators
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Label>Real-time Alerts</Label>
                  <Switch checked={alertsEnabled} onCheckedChange={setAlertsEnabled} />
                </div>
              </div>

              <div className="space-y-4">
                {realTimeAlerts.map((alert) => (
                  <Card key={alert.id} className={`border-l-4 ${
                    alert.severity === 'high' ? 'border-l-red-500' :
                    alert.severity === 'medium' ? 'border-l-yellow-500' : 'border-l-blue-500'
                  }`}>
                    <CardContent className="pt-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Badge variant={
                              alert.severity === 'high' ? 'destructive' :
                              alert.severity === 'medium' ? 'secondary' : 'default'
                            }>
                              {alert.severity}
                            </Badge>
                            <h4 className="font-medium">{alert.title}</h4>
                          </div>
                          <p className="text-sm text-muted-foreground">{alert.message}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {alert.timestamp}
                            </span>
                            <span className="flex items-center gap-1">
                              <Target className="w-3 h-3" />
                              {alert.type}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Resolve
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Alert Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Revenue Threshold Alert</Label>
                      <div className="flex gap-2">
                        <Input placeholder="Amount" type="number" />
                        <Select>
                          <SelectTrigger className="w-32">
                            <SelectValue placeholder="Condition" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="above">Above</SelectItem>
                            <SelectItem value="below">Below</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Compliance Score Alert</Label>
                      <div className="flex gap-2">
                        <Input placeholder="Percentage" type="number" />
                        <Select>
                          <SelectTrigger className="w-32">
                            <SelectValue placeholder="Condition" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="above">Above</SelectItem>
                            <SelectItem value="below">Below</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                  <Button>
                    <Bell className="w-4 h-4 mr-2" />
                    Save Alert Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="integrations" className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold">API Integrations</h3>
                <p className="text-sm text-muted-foreground">
                  Connect external systems and data sources for comprehensive monitoring
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {integrationApis.map((integration) => (
                  <Card key={integration.name}>
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <h4 className="font-medium">{integration.name}</h4>
                          <div className="flex items-center gap-2">
                            <Badge variant={integration.status === 'connected' ? 'default' : 'secondary'}>
                              {integration.status}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {integration.dataPoints} data points
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-muted-foreground">
                            Last sync: {integration.lastSync}
                          </div>
                          <Button variant="outline" size="sm" className="mt-2">
                            {integration.status === 'connected' ? 'Configure' : 'Connect'}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="border-dashed">
                <CardContent className="flex flex-col items-center justify-center py-8">
                  <Zap className="w-12 h-12 text-gray-400 mb-4" />
                  <h3 className="font-medium mb-2">Add New Integration</h3>
                  <p className="text-sm text-muted-foreground text-center mb-4">
                    Connect additional data sources and business systems to enhance your monitoring capabilities
                  </p>
                  <Button variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    Browse Integrations
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Dashboard Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label>Refresh Frequency</Label>
                      <Select defaultValue="5">
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Every minute</SelectItem>
                          <SelectItem value="5">Every 5 minutes</SelectItem>
                          <SelectItem value="15">Every 15 minutes</SelectItem>
                          <SelectItem value="60">Every hour</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Default View</Label>
                      <Select defaultValue="overview">
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="overview">Overview</SelectItem>
                          <SelectItem value="revenue">Revenue Focus</SelectItem>
                          <SelectItem value="compliance">Compliance Focus</SelectItem>
                          <SelectItem value="territories">Territory Focus</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <Label>Stakeholder Access</Label>
                      {data.parties?.map((party) => (
                        <div key={party.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <span className="font-medium">{party.legalName}</span>
                            <p className="text-sm text-muted-foreground">{party.role}</p>
                          </div>
                          <Select defaultValue="view">
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="view">View Only</SelectItem>
                              <SelectItem value="edit">Edit Access</SelectItem>
                              <SelectItem value="admin">Admin Access</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      )) || (
                        <p className="text-sm text-muted-foreground">No parties configured yet</p>
                      )}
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
