
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Eye, 
  Download, 
  Mail, 
  Share,
  BarChart3,
  TrendingUp,
  DollarSign,
  Users,
  Globe,
  CheckCircle,
  AlertTriangle,
  Calendar,
  Filter,
  Maximize2
} from 'lucide-react';

interface ReportsPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedReports: string[];
  reportTypes: any[];
  frequency: string;
}

interface RevenueReportData {
  title: string;
  lastGenerated: string;
  summary: {
    totalRevenue: number;
    growth: number;
    projectedNext: number;
    territories: number;
  };
  charts: Array<{
    title: string;
    type: string;
    data: number[] | Array<{ name: string; value: number; color: string }>;
  }>;
}

interface ComplianceReportData {
  title: string;
  lastGenerated: string;
  summary: {
    overallScore: number;
    issues: number;
    resolved: number;
    upcoming: number;
  };
  alerts: Array<{
    type: string;
    message: string;
    priority: string;
  }>;
}

interface PerformanceReportData {
  title: string;
  lastGenerated: string;
  summary: {
    activeAssets: number;
    utilization: number;
    engagement: number;
    efficiency: number;
  };
  metrics: Array<{
    name: string;
    value: number;
    target: number;
    status: string;
  }>;
}

type ReportData = RevenueReportData | ComplianceReportData | PerformanceReportData;

export const ReportsPreviewModal: React.FC<ReportsPreviewModalProps> = ({
  isOpen,
  onClose,
  selectedReports,
  reportTypes,
  frequency
}) => {
  const [activeReport, setActiveReport] = useState(selectedReports[0] || '');

  const mockReportData: Record<string, ReportData> = {
    revenue: {
      title: 'Revenue Analytics Report',
      lastGenerated: '2024-06-20 14:30:00',
      summary: {
        totalRevenue: 347000,
        growth: 12.5,
        projectedNext: 389000,
        territories: 12
      },
      charts: [
        {
          title: 'Monthly Revenue Trend',
          type: 'line',
          data: [45000, 52000, 48000, 61000, 55000, 67000]
        },
        {
          title: 'Revenue by Territory',
          type: 'pie',
          data: [
            { name: 'North America', value: 45, color: '#3b82f6' },
            { name: 'Europe', value: 30, color: '#10b981' },
            { name: 'Asia Pacific', value: 20, color: '#f59e0b' },
            { name: 'Others', value: 5, color: '#ef4444' }
          ]
        }
      ]
    } as RevenueReportData,
    compliance: {
      title: 'Compliance Monitoring Report',
      lastGenerated: '2024-06-20 09:15:00',
      summary: {
        overallScore: 94,
        issues: 2,
        resolved: 18,
        upcoming: 3
      },
      alerts: [
        { type: 'warning', message: 'EU GDPR compliance review due in 15 days', priority: 'medium' },
        { type: 'info', message: 'US patent renewal completed successfully', priority: 'low' }
      ]
    } as ComplianceReportData,
    performance: {
      title: 'Performance Insights Report',
      lastGenerated: '2024-06-20 11:45:00',
      summary: {
        activeAssets: 23,
        utilization: 87,
        engagement: 92,
        efficiency: 78
      },
      metrics: [
        { name: 'Asset Utilization', value: 87, target: 85, status: 'above' },
        { name: 'Engagement Rate', value: 92, target: 90, status: 'above' },
        { name: 'Operational Efficiency', value: 78, target: 80, status: 'below' }
      ]
    } as PerformanceReportData
  };

  const selectedReportData = mockReportData[activeReport];
  const selectedReportType = reportTypes.find(r => r.id === activeReport);

  const isRevenueReport = (data: ReportData): data is RevenueReportData => {
    return 'charts' in data && 'totalRevenue' in data.summary;
  };

  const isComplianceReport = (data: ReportData): data is ComplianceReportData => {
    return 'alerts' in data && 'overallScore' in data.summary;
  };

  const isPerformanceReport = (data: ReportData): data is PerformanceReportData => {
    return 'metrics' in data && 'activeAssets' in data.summary;
  };

  const renderRevenueReport = () => {
    if (!selectedReportData || !isRevenueReport(selectedReportData)) return null;
    
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <DollarSign className="w-8 h-8 text-green-600 bg-green-100 rounded-lg p-2" />
              <div>
                <p className="text-2xl font-bold">${(selectedReportData.summary.totalRevenue / 1000).toFixed(0)}K</p>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <Badge variant="secondary" className="text-green-600">+{selectedReportData.summary.growth}%</Badge>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-blue-600 bg-blue-100 rounded-lg p-2" />
              <div>
                <p className="text-2xl font-bold">${(selectedReportData.summary.projectedNext / 1000).toFixed(0)}K</p>
                <p className="text-sm text-muted-foreground">Projected Next</p>
                <Badge variant="secondary" className="text-blue-600">Forecast</Badge>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <Globe className="w-8 h-8 text-purple-600 bg-purple-100 rounded-lg p-2" />
              <div>
                <p className="text-2xl font-bold">{selectedReportData.summary.territories}</p>
                <p className="text-sm text-muted-foreground">Active Territories</p>
                <Badge variant="secondary" className="text-purple-600">Global</Badge>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-8 h-8 text-orange-600 bg-orange-100 rounded-lg p-2" />
              <div>
                <p className="text-2xl font-bold">6</p>
                <p className="text-sm text-muted-foreground">Months Data</p>
                <Badge variant="secondary" className="text-orange-600">Period</Badge>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Revenue Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48 flex items-end justify-between gap-2">
                {Array.isArray(selectedReportData.charts[0].data) && 
                 (selectedReportData.charts[0].data as number[]).map((value, index) => (
                  <div key={index} className="flex flex-col items-center gap-2">
                    <div 
                      className="w-8 bg-blue-500 rounded-t"
                      style={{ height: `${(value / 70000) * 160}px` }}
                    />
                    <span className="text-xs text-muted-foreground">
                      {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][index]}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Territory Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Array.isArray(selectedReportData.charts[1].data) && 
                 !selectedReportData.charts[1].data.every(item => typeof item === 'number') &&
                 (selectedReportData.charts[1].data as Array<{ name: string; value: number; color: string }>).map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{item.value}%</div>
                      <Progress value={item.value} className="w-16 h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  };

  const renderComplianceReport = () => {
    if (!selectedReportData || !isComplianceReport(selectedReportData)) return null;

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-8 h-8 text-green-600 bg-green-100 rounded-lg p-2" />
              <div>
                <p className="text-2xl font-bold">{selectedReportData.summary.overallScore}%</p>
                <p className="text-sm text-muted-foreground">Overall Score</p>
                <Badge variant="secondary" className="text-green-600">Excellent</Badge>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-yellow-600 bg-yellow-100 rounded-lg p-2" />
              <div>
                <p className="text-2xl font-bold">{selectedReportData.summary.issues}</p>
                <p className="text-sm text-muted-foreground">Open Issues</p>
                <Badge variant="secondary" className="text-yellow-600">Action Required</Badge>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-8 h-8 text-blue-600 bg-blue-100 rounded-lg p-2" />
              <div>
                <p className="text-2xl font-bold">{selectedReportData.summary.resolved}</p>
                <p className="text-sm text-muted-foreground">Resolved</p>
                <Badge variant="secondary" className="text-blue-600">This Month</Badge>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <Calendar className="w-8 h-8 text-purple-600 bg-purple-100 rounded-lg p-2" />
              <div>
                <p className="text-2xl font-bold">{selectedReportData.summary.upcoming}</p>
                <p className="text-sm text-muted-foreground">Upcoming</p>
                <Badge variant="secondary" className="text-purple-600">Next 30 days</Badge>
              </div>
            </div>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Compliance Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {selectedReportData.alerts.map((alert, index) => (
                <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    alert.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm">{alert.message}</p>
                    <Badge variant="outline" className="mt-1">
                      {alert.priority} priority
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderPerformanceReport = () => {
    if (!selectedReportData || !isPerformanceReport(selectedReportData)) return null;

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {Object.entries(selectedReportData.summary).map(([key, value]) => (
            <Card key={key} className="p-4">
              <div className="text-center">
                <p className="text-2xl font-bold">{value}{key === 'activeAssets' ? '' : '%'}</p>
                <p className="text-sm text-muted-foreground capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
              </div>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Performance Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {selectedReportData.metrics.map((metric, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{metric.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{metric.value}%</span>
                      <Badge variant={metric.status === 'above' ? 'default' : 'secondary'}>
                        {metric.status === 'above' ? 'Above Target' : 'Below Target'}
                      </Badge>
                    </div>
                  </div>
                  <Progress value={metric.value} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Target: {metric.target}%</span>
                    <span>{metric.status === 'above' ? '+' : '-'}{Math.abs(metric.value - metric.target)}% vs target</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderReportContent = () => {
    if (!selectedReportData) return <div>No data available</div>;

    switch (activeReport) {
      case 'revenue':
        return renderRevenueReport();
      case 'compliance':
        return renderComplianceReport();
      case 'performance':
        return renderPerformanceReport();
      default:
        return (
          <div className="text-center py-12">
            <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Report Preview</h3>
            <p className="text-muted-foreground">
              {selectedReportType?.name} report preview will be displayed here
            </p>
          </div>
        );
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-blue-600" />
            Reports Preview
          </DialogTitle>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>{selectedReports.length} reports selected</span>
            <Badge variant="outline">{frequency} generation</Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Report Selection Tabs */}
          <div className="flex flex-wrap gap-2">
            {selectedReports.map((reportId) => {
              const reportType = reportTypes.find(r => r.id === reportId);
              if (!reportType) return null;
              
              const IconComponent = reportType.icon;
              return (
                <Button
                  key={reportId}
                  variant={activeReport === reportId ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveReport(reportId)}
                  className="flex items-center gap-2"
                >
                  <IconComponent className="w-4 h-4" />
                  {reportType.name}
                </Button>
              );
            })}
          </div>

          {/* Report Header */}
          {selectedReportData && (
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <h3 className="text-lg font-semibold">{selectedReportData.title}</h3>
                <p className="text-sm text-muted-foreground">
                  Last generated: {selectedReportData.lastGenerated}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Maximize2 className="w-4 h-4 mr-2" />
                  Full Screen
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          )}

          {/* Report Content */}
          <div className="min-h-[400px]">
            {renderReportContent()}
          </div>
        </div>

        <div className="flex justify-between pt-6 border-t">
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Mail className="w-4 h-4 mr-2" />
              Schedule Email
            </Button>
            <Button variant="outline" size="sm">
              <Share className="w-4 h-4 mr-2" />
              Share Report
            </Button>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button>
              <Download className="w-4 h-4 mr-2" />
              Download All Reports
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
