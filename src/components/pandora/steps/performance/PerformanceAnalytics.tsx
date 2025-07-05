
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart, 
  LineChart, 
  Download,
  Filter,
  Calendar,
  Target,
  DollarSign,
  Globe,
  Users,
  FileText,
  Zap,
  CheckCircle,
  Clock,
  Eye,
  Settings,
  Layers
} from 'lucide-react';

interface PerformanceAnalyticsProps {
  territoryPerformance: any[];
}

export const PerformanceAnalytics: React.FC<PerformanceAnalyticsProps> = ({ territoryPerformance }) => {
  const [selectedMetric, setSelectedMetric] = useState('revenue');
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  const [showReportModal, setShowReportModal] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [reportConfig, setReportConfig] = useState({
    reportType: '',
    timeRange: '',
    metrics: [] as string[],
    territories: [] as string[],
    format: 'pdf'
  });

  const analyticsData = {
    revenue: {
      current: 347250,
      previous: 298340,
      change: 16.4,
      trend: 'up',
      chartData: [45000, 52000, 48000, 61000, 55000, 67000, 58000, 73000]
    },
    compliance: {
      current: 94.2,
      previous: 91.8,
      change: 2.6,
      trend: 'up',
      chartData: [89, 91, 90, 93, 92, 94, 93, 95]
    },
    partnerships: {
      current: 47,
      previous: 42,
      change: 11.9,
      trend: 'up',
      chartData: [35, 38, 40, 42, 43, 45, 46, 47]
    },
    engagement: {
      current: 87.3,
      previous: 89.1,
      change: -2.0,
      trend: 'down',
      chartData: [91, 89, 88, 90, 87, 86, 88, 87]
    }
  };

  const customReports = [
    {
      id: 'quarterly-performance',
      name: 'Quarterly Performance Deep Dive',
      description: 'Comprehensive analysis of quarterly performance metrics across all territories',
      lastGenerated: '2024-06-15',
      status: 'ready',
      downloadCount: 23,
      insights: ['Revenue up 18%', 'New territories added', 'Compliance improved']
    },
    {
      id: 'territory-comparison',
      name: 'Territory Comparison Analysis',
      description: 'Side-by-side comparison of all active territories with growth projections',
      lastGenerated: '2024-06-10',
      status: 'ready',
      downloadCount: 15,
      insights: ['APAC leading growth', 'EMEA compliance issues', 'Americas stable']
    },
    {
      id: 'predictive-forecast',
      name: 'Predictive Revenue Forecast',
      description: 'AI-powered revenue predictions for next 12 months with confidence intervals',
      lastGenerated: '2024-06-12',
      status: 'generating',
      downloadCount: 8,
      insights: ['Q3 revenue: $425K projected', 'High confidence: 87%', 'Growth acceleration expected']
    }
  ];

  const availableMetrics = [
    { id: 'revenue', label: 'Revenue Performance', icon: DollarSign },
    { id: 'compliance', label: 'Compliance Scores', icon: CheckCircle },
    { id: 'partnerships', label: 'Partnership Growth', icon: Users },
    { id: 'engagement', label: 'Engagement Rates', icon: TrendingUp },
    { id: 'territories', label: 'Territory Expansion', icon: Globe },
    { id: 'risks', label: 'Risk Assessment', icon: Target }
  ];

  const availableTerritories = [
    'North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East & Africa'
  ];

  const currentData = analyticsData[selectedMetric as keyof typeof analyticsData];

  const handleGenerateCustomReport = () => {
    setShowReportModal(true);
  };

  const handleReportSubmit = () => {
    console.log('Generating custom report with config:', reportConfig);
    setShowReportModal(false);
    // Simulate report generation
    setTimeout(() => {
      alert('Custom report generated successfully!');
    }, 2000);
  };

  const handleCompleteSetup = () => {
    setShowCompleteModal(true);
    setTimeout(() => {
      setShowCompleteModal(false);
    }, 2000);
  };

  const handleMetricToggle = (metricId: string, checked: boolean) => {
    setReportConfig(prev => ({
      ...prev,
      metrics: checked 
        ? [...prev.metrics, metricId]
        : prev.metrics.filter(m => m !== metricId)
    }));
  };

  const handleTerritoryToggle = (territory: string, checked: boolean) => {
    setReportConfig(prev => ({
      ...prev,
      territories: checked 
        ? [...prev.territories, territory]
        : prev.territories.filter(t => t !== territory)
    }));
  };

  return (
    <div className="space-y-6">
      {/* Analytics Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <Select value={selectedMetric} onValueChange={setSelectedMetric}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="revenue">Revenue Performance</SelectItem>
                <SelectItem value="compliance">Compliance Score</SelectItem>
                <SelectItem value="partnerships">Active Partnerships</SelectItem>
                <SelectItem value="engagement">Engagement Rate</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-32">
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
        </div>
        <Button onClick={handleGenerateCustomReport} className="bg-purple-600 hover:bg-purple-700">
          <FileText className="w-4 h-4 mr-2" />
          Generate Custom Report
        </Button>
      </div>

      {/* Current Metric Overview */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold capitalize">{selectedMetric} Analytics</h3>
              <div className="flex items-center gap-4 mt-2">
                <div className="text-3xl font-bold">
                  {selectedMetric === 'revenue' ? `$${(currentData.current / 1000).toFixed(0)}K` : 
                   selectedMetric === 'partnerships' ? currentData.current :
                   `${currentData.current}%`}
                </div>
                <div className={`flex items-center gap-1 ${currentData.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {currentData.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  <span className="font-medium">{currentData.change > 0 ? '+' : ''}{currentData.change}%</span>
                </div>
              </div>
            </div>
            <div className="w-48 h-24">
              <div className="flex items-end justify-between h-full gap-1">
                {currentData.chartData.map((value, index) => (
                  <div
                    key={index}
                    className="bg-blue-500 rounded-t flex-1"
                    style={{ height: `${(value / Math.max(...currentData.chartData)) * 100}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Territory Performance Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {territoryPerformance.map((territory, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{territory.region}</h4>
                    <p className="text-sm text-muted-foreground">{territory.partners} partners</p>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">${(territory.revenue / 1000).toFixed(0)}K</div>
                    <div className="flex items-center gap-1 text-sm">
                      <TrendingUp className="w-3 h-3 text-green-600" />
                      <span className="text-green-600">+{territory.growth}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Performance Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="font-medium text-green-800">Strong Performance</span>
                </div>
                <p className="text-sm text-green-700">
                  Revenue growth exceeded targets by 23% this quarter
                </p>
              </div>
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Globe className="w-4 h-4 text-blue-600" />
                  <span className="font-medium text-blue-800">Market Expansion</span>
                </div>
                <p className="text-sm text-blue-700">
                  Asia-Pacific showing highest growth potential
                </p>
              </div>
              <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4 text-orange-600" />
                  <span className="font-medium text-orange-800">Engagement Alert</span>
                </div>
                <p className="text-sm text-orange-700">
                  Partner engagement slightly below target - consider outreach
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Custom Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Custom Analytics Reports</CardTitle>
          <p className="text-sm text-muted-foreground">
            Generate and manage custom analytics reports with advanced insights
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {customReports.map((report) => (
              <Card key={report.id} className="relative">
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <h4 className="font-medium pr-2">{report.name}</h4>
                      <Badge variant={report.status === 'ready' ? 'default' : 'secondary'}>
                        {report.status === 'generating' ? (
                          <>
                            <Clock className="w-3 h-3 mr-1" />
                            Generating
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Ready
                          </>
                        )}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{report.description}</p>
                    
                    {/* Key Insights */}
                    <div className="space-y-1">
                      <Label className="text-xs font-medium text-muted-foreground">Key Insights:</Label>
                      {report.insights.map((insight, idx) => (
                        <div key={idx} className="text-xs text-blue-600 flex items-center gap-1">
                          <div className="w-1 h-1 bg-blue-600 rounded-full" />
                          {insight}
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
                      <span>Last: {report.lastGenerated}</span>
                      <span>{report.downloadCount} downloads</span>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        disabled={report.status !== 'ready'}
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Preview
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        disabled={report.status !== 'ready'}
                      >
                        <Download className="w-3 h-3 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Complete Analytics Setup */}
      <Card className="border-dashed border-purple-200 bg-purple-50">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Layers className="w-8 h-8 text-purple-600" />
              <div>
                <h3 className="font-medium">Analytics Configuration Complete</h3>
                <p className="text-sm text-muted-foreground">
                  Enable advanced analytics features and automated reporting
                </p>
              </div>
            </div>
            <Button 
              onClick={handleCompleteSetup}
              className="bg-purple-600 hover:bg-purple-700"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Complete Performance Setup
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Generate Custom Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-[600px] max-w-[90vw] max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-purple-600" />
                Generate Custom Analytics Report
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Create a tailored analytics report with specific metrics and insights
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Report Type */}
                <div>
                  <Label className="text-sm font-medium">Report Type</Label>
                  <Select value={reportConfig.reportType} onValueChange={(value) => 
                    setReportConfig(prev => ({ ...prev, reportType: value }))
                  }>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select report type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="performance">Performance Analysis</SelectItem>
                      <SelectItem value="financial">Financial Summary</SelectItem>
                      <SelectItem value="compliance">Compliance Report</SelectItem>
                      <SelectItem value="predictive">Predictive Analytics</SelectItem>
                      <SelectItem value="comparative">Territory Comparison</SelectItem>
                      <SelectItem value="executive">Executive Dashboard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Time Range */}
                <div>
                  <Label className="text-sm font-medium">Time Range</Label>
                  <Select value={reportConfig.timeRange} onValueChange={(value) => 
                    setReportConfig(prev => ({ ...prev, timeRange: value }))
                  }>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select time range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="last7">Last 7 days</SelectItem>
                      <SelectItem value="last30">Last 30 days</SelectItem>
                      <SelectItem value="last90">Last 90 days</SelectItem>
                      <SelectItem value="quarter">This Quarter</SelectItem>
                      <SelectItem value="year">This Year</SelectItem>
                      <SelectItem value="custom">Custom Range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Metrics Selection */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">Include Metrics</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {availableMetrics.map((metric) => (
                      <div key={metric.id} className="flex items-center space-x-2">
                        <Checkbox 
                          id={metric.id}
                          checked={reportConfig.metrics.includes(metric.id)}
                          onCheckedChange={(checked) => handleMetricToggle(metric.id, checked as boolean)}
                        />
                        <Label htmlFor={metric.id} className="flex items-center gap-2 text-sm">
                          <metric.icon className="w-4 h-4" />
                          {metric.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Territory Selection */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">Include Territories</Label>
                  <div className="grid grid-cols-1 gap-2">
                    {availableTerritories.map((territory) => (
                      <div key={territory} className="flex items-center space-x-2">
                        <Checkbox 
                          id={territory}
                          checked={reportConfig.territories.includes(territory)}
                          onCheckedChange={(checked) => handleTerritoryToggle(territory, checked as boolean)}
                        />
                        <Label htmlFor={territory} className="text-sm">
                          {territory}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Output Format */}
                <div>
                  <Label className="text-sm font-medium">Output Format</Label>
                  <Select value={reportConfig.format} onValueChange={(value) => 
                    setReportConfig(prev => ({ ...prev, format: value }))
                  }>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF Document</SelectItem>
                      <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                      <SelectItem value="powerpoint">PowerPoint Presentation</SelectItem>
                      <SelectItem value="html">Interactive HTML</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => setShowReportModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button 
                    className="flex-1 bg-purple-600 hover:bg-purple-700"
                    onClick={handleReportSubmit}
                    disabled={!reportConfig.reportType || !reportConfig.timeRange}
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Complete Setup Modal */}
      {showCompleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-96">
            <CardContent className="pt-6">
              <div className="text-center">
                <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Analytics Setup Complete!</h3>
                <p className="text-sm text-muted-foreground">
                  Your advanced analytics dashboard is now fully configured and ready to provide insights.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
