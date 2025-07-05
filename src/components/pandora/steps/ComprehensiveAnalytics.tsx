
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Globe, 
  Users, 
  Shield, 
  Target, 
  Brain,
  Download,
  RefreshCw,
  Settings,
  Eye,
  Calendar,
  Filter,
  Layers,
  Activity,
  Bell,
  Lock,
  Share,
  CheckCircle
} from 'lucide-react';
import { StepProps } from '@/types/pandora';

export const ComprehensiveAnalytics: React.FC<StepProps> = ({ data, updateData }) => {
  const [selectedDashboard, setSelectedDashboard] = useState('executive');
  const [selectedTimeframe, setSelectedTimeframe] = useState('quarterly');
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [showExportModal, setShowExportModal] = useState(false);

  // Comprehensive analytics data
  const executiveMetrics = {
    totalRevenue: { value: 2847500, change: 18.5, trend: 'up' },
    totalTerritories: { value: 23, change: 4, trend: 'up' },
    activePartnerships: { value: 47, change: 8, trend: 'up' },
    complianceScore: { value: 94.2, change: 2.1, trend: 'up' },
    riskScore: { value: 3.2, change: -1.1, trend: 'down' },
    profitMargin: { value: 32.8, change: 4.2, trend: 'up' }
  };

  const predictiveInsights = [
    {
      id: 'revenue-forecast',
      title: 'Q4 Revenue Projection',
      prediction: '$3.2M (+15% vs Q3)',
      confidence: 87,
      insight: 'Holiday season driving growth in EMEA and Americas',
      recommendation: 'Consider increasing marketing spend by 20%',
      impact: 'high'
    },
    {
      id: 'market-expansion',
      title: 'Market Expansion Opportunity',
      prediction: 'Southeast Asia showing 340% growth potential',
      confidence: 73,
      insight: 'Low competition, high demand for IP licensing',
      recommendation: 'Prioritize expansion in Thailand and Vietnam',
      impact: 'high'
    },
    {
      id: 'partnership-risk',
      title: 'Partnership Risk Alert',
      prediction: '2 partnerships at risk of underperformance',
      confidence: 92,
      insight: 'Engagement rates declining over 90 days',
      recommendation: 'Schedule quarterly business reviews',
      impact: 'medium'
    }
  ];

  const performanceBreakdown = {
    byTerritory: [
      { name: 'North America', revenue: 1248000, growth: 22.3, partnerships: 15, compliance: 96 },
      { name: 'Europe', revenue: 892000, growth: 15.7, partnerships: 12, compliance: 94 },
      { name: 'Asia Pacific', revenue: 524000, growth: 28.1, partnerships: 8, compliance: 91 },
      { name: 'Latin America', revenue: 183500, growth: 12.4, partnerships: 6, compliance: 89 }
    ],
    byAssetType: [
      { type: 'Digital Content', revenue: 1450000, percentage: 51, growth: 19.2 },
      { type: 'Brand Licensing', revenue: 897500, percentage: 32, growth: 16.8 },
      { type: 'Technology IP', revenue: 500000, percentage: 17, growth: 23.4 }
    ],
    byPartnerTier: [
      { tier: 'Tier 1 (Premium)', count: 8, revenue: 1689000, avgDeal: 211125 },
      { tier: 'Tier 2 (Standard)', count: 23, revenue: 892500, avgDeal: 38804 },
      { tier: 'Tier 3 (Emerging)', count: 16, revenue: 266000, avgDeal: 16625 }
    ]
  };

  const benchmarkData = {
    industryAverage: {
      royaltyRate: 12.5,
      complianceScore: 87.3,
      partnerRetention: 78.2,
      timeToMarket: 45
    },
    ourPerformance: {
      royaltyRate: 15.8,
      complianceScore: 94.2,
      partnerRetention: 89.6,
      timeToMarket: 32
    }
  };

  const customDashboards = [
    {
      id: 'executive',
      name: 'Executive Overview',
      description: 'High-level KPIs and strategic insights',
      widgets: ['Revenue Trends', 'Territory Performance', 'Risk Assessment'],
      lastUpdated: '5 minutes ago'
    },
    {
      id: 'financial',
      name: 'Financial Deep Dive',
      description: 'Detailed financial metrics and projections',
      widgets: ['P&L Analysis', 'Cash Flow', 'ROI by Territory'],
      lastUpdated: '12 minutes ago'
    },
    {
      id: 'operational',
      name: 'Operational Excellence',
      description: 'Performance metrics and compliance tracking',
      widgets: ['Compliance Scores', 'Partner Performance', 'Process Efficiency'],
      lastUpdated: '8 minutes ago'
    },
    {
      id: 'strategic',
      name: 'Strategic Planning',
      description: 'Market intelligence and growth opportunities',
      widgets: ['Market Analysis', 'Competitive Intelligence', 'Growth Projections'],
      lastUpdated: '15 minutes ago'
    }
  ];

  const handleExportData = (format: string) => {
    console.log('Exporting analytics data in format:', format);
    setShowExportModal(false);
  };

  const handleDashboardCustomization = () => {
    setShowSettingsModal(true);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Comprehensive Analytics & Intelligence Dashboard
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Advanced analytics, predictive insights, and strategic intelligence for your PANDORA agreement ecosystem
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="analytics" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="analytics">Analytics Dashboard</TabsTrigger>
              <TabsTrigger value="insights">Predictive Insights</TabsTrigger>
              <TabsTrigger value="settings">Dashboard Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="analytics" className="space-y-6">
              {/* Dashboard Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-muted-foreground" />
                    <Select value={selectedDashboard} onValueChange={setSelectedDashboard}>
                      <SelectTrigger className="w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {customDashboards.map((dashboard) => (
                          <SelectItem key={dashboard.id} value={dashboard.id}>
                            {dashboard.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="yearly">Yearly</SelectItem>
                        <SelectItem value="custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch checked={autoRefresh} onCheckedChange={setAutoRefresh} />
                    <Label className="text-sm">Auto-refresh</Label>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setShowExportModal(true)}>
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                  <Button variant="outline" size="sm">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleDashboardCustomization}>
                    <Settings className="w-4 h-4 mr-2" />
                    Customize
                  </Button>
                </div>
              </div>

              {/* Executive KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-green-700 font-medium">Total Revenue</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-2xl font-bold text-green-900">
                            ${(executiveMetrics.totalRevenue.value / 1000000).toFixed(1)}M
                          </span>
                          <Badge className="bg-green-200 text-green-800">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            +{executiveMetrics.totalRevenue.change}%
                          </Badge>
                        </div>
                      </div>
                      <DollarSign className="w-8 h-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-blue-700 font-medium">Active Territories</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-2xl font-bold text-blue-900">
                            {executiveMetrics.totalTerritories.value}
                          </span>
                          <Badge className="bg-blue-200 text-blue-800">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            +{executiveMetrics.totalTerritories.change}
                          </Badge>
                        </div>
                      </div>
                      <Globe className="w-8 h-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-purple-700 font-medium">Partnerships</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-2xl font-bold text-purple-900">
                            {executiveMetrics.activePartnerships.value}
                          </span>
                          <Badge className="bg-purple-200 text-purple-800">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            +{executiveMetrics.activePartnerships.change}
                          </Badge>
                        </div>
                      </div>
                      <Users className="w-8 h-8 text-purple-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-orange-700 font-medium">Compliance Score</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-2xl font-bold text-orange-900">
                            {executiveMetrics.complianceScore.value}%
                          </span>
                          <Badge className="bg-orange-200 text-orange-800">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            +{executiveMetrics.complianceScore.change}%
                          </Badge>
                        </div>
                      </div>
                      <Shield className="w-8 h-8 text-orange-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-red-50 to-red-100 border-red-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-red-700 font-medium">Risk Score</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-2xl font-bold text-red-900">
                            {executiveMetrics.riskScore.value}/10
                          </span>
                          <Badge className="bg-green-200 text-green-800">
                            <TrendingUp className="w-3 h-3 mr-1 rotate-180" />
                            {executiveMetrics.riskScore.change}
                          </Badge>
                        </div>
                      </div>
                      <Target className="w-8 h-8 text-red-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-teal-50 to-teal-100 border-teal-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-teal-700 font-medium">Profit Margin</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-2xl font-bold text-teal-900">
                            {executiveMetrics.profitMargin.value}%
                          </span>
                          <Badge className="bg-teal-200 text-teal-800">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            +{executiveMetrics.profitMargin.change}%
                          </Badge>
                        </div>
                      </div>
                      <BarChart3 className="w-8 h-8 text-teal-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Detailed Performance Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Territory Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {performanceBreakdown.byTerritory.map((territory, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <h4 className="font-medium">{territory.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {territory.partnerships} partnerships • {territory.compliance}% compliance
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold">${(territory.revenue / 1000).toFixed(0)}K</div>
                            <div className="text-sm text-green-600">+{territory.growth}%</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Asset Type Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {performanceBreakdown.byAssetType.map((asset, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{asset.type}</span>
                            <div className="text-right">
                              <span className="font-semibold">${(asset.revenue / 1000).toFixed(0)}K</span>
                              <span className="text-sm text-green-600 ml-2">+{asset.growth}%</span>
                            </div>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${asset.percentage}%` }}
                            />
                          </div>
                          <div className="text-xs text-muted-foreground">{asset.percentage}% of total revenue</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Industry Benchmarking */}
              <Card>
                <CardHeader>
                  <CardTitle>Industry Benchmarking</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Compare your performance against industry standards
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-green-600">15.8%</div>
                      <div className="text-sm text-muted-foreground">Avg Royalty Rate</div>
                      <div className="text-xs text-green-600">+3.3% vs industry</div>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-green-600">94.2%</div>
                      <div className="text-sm text-muted-foreground">Compliance Score</div>
                      <div className="text-xs text-green-600">+6.9% vs industry</div>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-green-600">89.6%</div>
                      <div className="text-sm text-muted-foreground">Partner Retention</div>
                      <div className="text-xs text-green-600">+11.4% vs industry</div>
                    </div>
                    <div className="text-center p-4 border rounded-lg">
                      <div className="text-2xl font-bold text-green-600">32 days</div>
                      <div className="text-sm text-muted-foreground">Time to Market</div>
                      <div className="text-xs text-green-600">-13 days vs industry</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="insights" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">AI-Powered Predictive Insights</h3>
                  <p className="text-sm text-muted-foreground">
                    Machine learning insights and future predictions based on your data
                  </p>
                </div>
                <Badge variant="outline" className="text-purple-600">
                  <Brain className="w-3 h-3 mr-1" />
                  AI Powered
                </Badge>
              </div>

              <div className="grid gap-6">
                {predictiveInsights.map((insight) => (
                  <Card key={insight.id} className="relative overflow-hidden">
                    <div className={`absolute top-0 left-0 right-0 h-1 ${
                      insight.impact === 'high' ? 'bg-red-500' : 
                      insight.impact === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`} />
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-semibold">{insight.title}</h4>
                            <Badge variant="outline">
                              {insight.confidence}% confidence
                            </Badge>
                            <Badge variant={
                              insight.impact === 'high' ? 'destructive' : 
                              insight.impact === 'medium' ? 'secondary' : 'default'
                            }>
                              {insight.impact} impact
                            </Badge>
                          </div>
                          
                          <div className="space-y-3">
                            <div>
                              <span className="text-sm font-medium text-blue-700">Prediction:</span>
                              <p className="text-lg font-semibold text-blue-900">{insight.prediction}</p>
                            </div>
                            
                            <div>
                              <span className="text-sm font-medium text-gray-600">Insight:</span>
                              <p className="text-sm text-gray-700">{insight.insight}</p>
                            </div>
                            
                            <div>
                              <span className="text-sm font-medium text-green-700">Recommendation:</span>
                              <p className="text-sm text-green-800 font-medium">{insight.recommendation}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-col gap-2 ml-4">
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-1" />
                            View Details
                          </Button>
                          <Button variant="outline" size="sm">
                            <Activity className="w-4 h-4 mr-1" />
                            Create Action
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* AI Model Performance */}
              <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-purple-600" />
                    AI Model Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-purple-600">94.3%</div>
                      <div className="text-sm text-muted-foreground">Prediction Accuracy</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-600">847</div>
                      <div className="text-sm text-muted-foreground">Data Points Analyzed</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-600">23</div>
                      <div className="text-sm text-muted-foreground">Actionable Insights</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Dashboard Configuration</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Customize your analytics dashboard layout, permissions, and data sources
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Dashboard Layout */}
                  <div>
                    <h3 className="font-medium mb-4">Dashboard Layout</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {customDashboards.map((dashboard) => (
                        <Card key={dashboard.id} className="border-dashed">
                          <CardContent className="pt-6">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <h4 className="font-medium">{dashboard.name}</h4>
                                <Switch defaultChecked />
                              </div>
                              <p className="text-sm text-muted-foreground">{dashboard.description}</p>
                              <div className="text-xs text-muted-foreground">
                                Widgets: {dashboard.widgets.join(', ')}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                Last updated: {dashboard.lastUpdated}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Data Refresh Settings */}
                  <div>
                    <h3 className="font-medium mb-4">Data Refresh Settings</h3>
                    <div className="grid grid-cols-2 gap-4">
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
                        <Label>Data Retention</Label>
                        <Select defaultValue="365">
                          <SelectTrigger className="mt-2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="90">90 days</SelectItem>
                            <SelectItem value="180">6 months</SelectItem>
                            <SelectItem value="365">1 year</SelectItem>
                            <SelectItem value="unlimited">Unlimited</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Access Control */}
                  <div>
                    <h3 className="font-medium mb-4">Access Control & Permissions</h3>
                    <div className="space-y-3">
                      {data.parties?.map((party) => (
                        <div key={party.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <Lock className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <span className="font-medium">{party.legalName}</span>
                              <p className="text-sm text-muted-foreground">{party.role}</p>
                            </div>
                          </div>
                          <Select defaultValue="view">
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="view">View Only</SelectItem>
                              <SelectItem value="edit">Edit Access</SelectItem>
                              <SelectItem value="admin">Admin Access</SelectItem>
                              <SelectItem value="none">No Access</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      )) || (
                        <p className="text-sm text-muted-foreground">No parties configured yet</p>
                      )}
                    </div>
                  </div>

                  {/* Notification Settings */}
                  <div>
                    <h3 className="font-medium mb-4">Alert & Notification Settings</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Bell className="w-4 h-4" />
                          <span className="text-sm">Performance Alerts</span>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4" />
                          <span className="text-sm">Trend Notifications</span>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Share className="w-4 h-4" />
                          <span className="text-sm">Scheduled Reports</span>
                        </div>
                        <Switch />
                      </div>
                    </div>
                  </div>

                  {/* Export Configuration */}
                  <div>
                    <h3 className="font-medium mb-4">Export & Integration Settings</h3>
                    <div className="space-y-3">
                      <div>
                        <Label>Default Export Format</Label>
                        <Select defaultValue="pdf">
                          <SelectTrigger className="mt-2">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pdf">PDF Report</SelectItem>
                            <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                            <SelectItem value="powerpoint">PowerPoint</SelectItem>
                            <SelectItem value="json">JSON Data</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Include Raw Data</span>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Watermark Reports</span>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-96">
            <CardHeader>
              <CardTitle>Export Analytics Data</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label>Export Format</Label>
                  <Select>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">Comprehensive PDF Report</SelectItem>
                      <SelectItem value="excel">Excel Workbook</SelectItem>
                      <SelectItem value="powerpoint">PowerPoint Presentation</SelectItem>
                      <SelectItem value="csv">Raw Data (CSV)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => setShowExportModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button 
                    className="flex-1"
                    onClick={() => handleExportData('pdf')}
                  >
                    Export
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Settings Modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-[600px] max-w-[90vw]">
            <CardHeader>
              <CardTitle>Customize Analytics Dashboard</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Configure your dashboard layout, widgets, and data preferences
                </p>
                <div className="flex gap-2 pt-4">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => setShowSettingsModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button 
                    className="flex-1"
                    onClick={() => setShowSettingsModal(false)}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Save Configuration
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
