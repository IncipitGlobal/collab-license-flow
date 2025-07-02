
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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
  Zap
} from 'lucide-react';

interface PerformanceAnalyticsProps {
  territoryPerformance: any[];
}

export const PerformanceAnalytics: React.FC<PerformanceAnalyticsProps> = ({ territoryPerformance }) => {
  const [selectedMetric, setSelectedMetric] = useState('revenue');
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  const [showReportModal, setShowReportModal] = useState(false);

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
      description: 'Comprehensive analysis of quarterly performance metrics',
      lastGenerated: '2024-06-15',
      status: 'ready'
    },
    {
      id: 'territory-comparison',
      name: 'Territory Comparison Analysis',
      description: 'Side-by-side comparison of all active territories',
      lastGenerated: '2024-06-10',
      status: 'ready'
    },
    {
      id: 'predictive-forecast',
      name: 'Predictive Revenue Forecast',
      description: 'AI-powered revenue predictions for next 12 months',
      lastGenerated: '2024-06-12',
      status: 'generating'
    }
  ];

  const currentData = analyticsData[selectedMetric as keyof typeof analyticsData];

  const handleGenerateCustomReport = () => {
    setShowReportModal(true);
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
          <CardTitle>Custom Reports</CardTitle>
          <p className="text-sm text-muted-foreground">
            Generate and manage custom analytics reports
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {customReports.map((report) => (
              <Card key={report.id} className="border-dashed">
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{report.name}</h4>
                      <Badge variant={report.status === 'ready' ? 'default' : 'secondary'}>
                        {report.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{report.description}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Last: {report.lastGenerated}</span>
                      <Button variant="outline" size="sm" disabled={report.status !== 'ready'}>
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

      {/* Custom Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-96 max-w-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-purple-600" />
                Generate Custom Report
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Report Type</label>
                  <Select>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select report type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="performance">Performance Analysis</SelectItem>
                      <SelectItem value="financial">Financial Summary</SelectItem>
                      <SelectItem value="compliance">Compliance Report</SelectItem>
                      <SelectItem value="predictive">Predictive Analytics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Time Range</label>
                  <Select>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select time range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="last30">Last 30 days</SelectItem>
                      <SelectItem value="last90">Last 90 days</SelectItem>
                      <SelectItem value="quarter">This Quarter</SelectItem>
                      <SelectItem value="year">This Year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => setShowReportModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button 
                    className="flex-1 bg-purple-600 hover:bg-purple-700"
                    onClick={() => setShowReportModal(false)}
                  >
                    Generate Report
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
