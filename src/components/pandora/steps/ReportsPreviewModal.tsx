
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  FileText, 
  Download, 
  Eye,
  BarChart3,
  TrendingUp,
  Users,
  DollarSign,
  Shield,
  Globe,
  Calendar,
  Target,
  PieChart,
  LineChart
} from 'lucide-react';

interface ReportsPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedReports: string[];
}

export const ReportsPreviewModal: React.FC<ReportsPreviewModalProps> = ({ 
  isOpen, 
  onClose, 
  selectedReports 
}) => {
  const [activeReport, setActiveReport] = useState(selectedReports[0] || 'revenue');

  const reportData = {
    revenue: {
      title: 'Revenue Analytics Report',
      icon: DollarSign,
      color: 'green',
      summary: {
        totalRevenue: '$284,750',
        growth: '+12.5%',
        forecast: '$325,000',
        topTerritory: 'North America'
      },
      charts: [
        { type: 'line', title: '6-Month Revenue Trend', data: 'Monthly progression' },
        { type: 'bar', title: 'Territory Comparison', data: 'Geographic breakdown' },
        { type: 'pie', title: 'Revenue Sources', data: 'Asset distribution' }
      ]
    },
    compliance: {
      title: 'Compliance & Legal Report',
      icon: Shield,
      color: 'blue',
      summary: {
        overallScore: '94%',
        riskLevel: 'Low',
        pendingIssues: '2',
        lastAudit: '15 days ago'
      },
      charts: [
        { type: 'gauge', title: 'Compliance Score', data: 'Overall performance' },
        { type: 'bar', title: 'Territory Compliance', data: 'Regional breakdown' },
        { type: 'timeline', title: 'Audit History', data: 'Historical compliance' }
      ]
    },
    performance: {
      title: 'Performance Insights Report',
      icon: Target,
      color: 'purple',
      summary: {
        activeAssets: '23',
        utilization: '87%',
        engagement: '4.7/5',
        efficiency: '+18%'
      },
      charts: [
        { type: 'donut', title: 'Asset Utilization', data: 'Performance metrics' },
        { type: 'line', title: 'Engagement Trends', data: 'User interaction data' },
        { type: 'bar', title: 'Efficiency Metrics', data: 'Operational performance' }
      ]
    },
    predictive: {
      title: 'Predictive Analytics Report',
      icon: TrendingUp,
      color: 'orange',
      summary: {
        forecast: '6 months',
        confidence: '89%',
        opportunities: '5',
        risks: '2'
      },
      charts: [
        { type: 'forecast', title: 'Revenue Projection', data: 'Future predictions' },
        { type: 'scatter', title: 'Risk Assessment', data: 'Risk analysis' },
        { type: 'heatmap', title: 'Opportunity Map', data: 'Growth potential' }
      ]
    },
    territory: {
      title: 'Territory Analysis Report',
      icon: Globe,
      color: 'cyan',
      summary: {
        activeRegions: '5',
        topPerformer: 'North America',
        expansion: '3 pending',
        coverage: '78%'
      },
      charts: [
        { type: 'map', title: 'Geographic Performance', data: 'Regional data' },
        { type: 'bar', title: 'Territory Revenue', data: 'Financial breakdown' },
        { type: 'line', title: 'Expansion Timeline', data: 'Growth history' }
      ]
    },
    stakeholder: {
      title: 'Stakeholder Performance Report',
      icon: Users,
      color: 'pink',
      summary: {
        totalStakeholders: '47',
        satisfaction: '4.6/5',
        activePartnerships: '34',
        newJoiners: '8'
      },
      charts: [
        { type: 'pie', title: 'Stakeholder Distribution', data: 'Role breakdown' },
        { type: 'line', title: 'Satisfaction Trends', data: 'Feedback analysis' },
        { type: 'bar', title: 'Partnership Performance', data: 'Individual metrics' }
      ]
    }
  };

  const getReportPreview = (reportId: string) => {
    const report = reportData[reportId as keyof typeof reportData];
    if (!report) return null;

    return (
      <div className="space-y-6">
        <Card className={`border-${report.color}-200 bg-${report.color}-50`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <report.icon className={`w-6 h-6 text-${report.color}-600`} />
              {report.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(report.summary).map(([key, value]) => (
                <div key={key} className="text-center">
                  <div className="text-2xl font-bold">{value}</div>
                  <div className="text-sm text-muted-foreground capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {report.charts.map((chart, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  {chart.type === 'line' && <LineChart className="w-4 h-4" />}
                  {chart.type === 'bar' && <BarChart3 className="w-4 h-4" />}
                  {chart.type === 'pie' && <PieChart className="w-4 h-4" />}
                  {chart.type === 'donut' && <PieChart className="w-4 h-4" />}
                  {chart.type === 'forecast' && <TrendingUp className="w-4 h-4" />}
                  {chart.type === 'gauge' && <Target className="w-4 h-4" />}
                  {chart.type === 'timeline' && <Calendar className="w-4 h-4" />}
                  {chart.type === 'scatter' && <BarChart3 className="w-4 h-4" />}
                  {chart.type === 'heatmap' && <BarChart3 className="w-4 h-4" />}
                  {chart.type === 'map' && <Globe className="w-4 h-4" />}
                  {chart.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">{chart.data}</p>
                  </div>
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  Interactive {chart.type} chart with real-time data
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Report Insights & Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-medium text-green-900">Key Insights</h4>
                <p className="text-sm text-green-700 mt-1">
                  Performance indicators show positive trends across all major metrics. 
                  Revenue growth is exceeding projections by 15%.
                </p>
              </div>
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-medium text-blue-900">Recommendations</h4>
                <p className="text-sm text-blue-700 mt-1">
                  Consider expanding operations in high-performing territories. 
                  Optimize resource allocation for maximum efficiency.
                </p>
              </div>
              <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <h4 className="font-medium text-orange-900">Action Items</h4>
                <p className="text-sm text-orange-700 mt-1">
                  Schedule quarterly review meeting. Update performance targets based on current trajectory.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-blue-600" />
            Reports Preview
          </DialogTitle>
          <div className="flex gap-2 mt-2">
            <Badge variant="outline">{selectedReports.length} reports selected</Badge>
            <Badge variant="secondary">Auto-generated monthly</Badge>
          </div>
        </DialogHeader>

        {selectedReports.length > 0 ? (
          <Tabs value={activeReport} onValueChange={setActiveReport} className="w-full">
            <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
              {selectedReports.map((reportId) => {
                const report = reportData[reportId as keyof typeof reportData];
                return (
                  <TabsTrigger key={reportId} value={reportId} className="text-xs">
                    {report?.icon && <report.icon className="w-3 h-3 mr-1" />}
                    {report?.title.split(' ')[0]}
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {selectedReports.map((reportId) => (
              <TabsContent key={reportId} value={reportId}>
                {getReportPreview(reportId)}
              </TabsContent>
            ))}
          </Tabs>
        ) : (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-8">
              <FileText className="w-12 h-12 text-gray-400 mb-4" />
              <h3 className="font-medium mb-2">No Reports Selected</h3>
              <p className="text-sm text-muted-foreground text-center">
                Please select at least one report type to preview
              </p>
            </CardContent>
          </Card>
        )}

        <div className="flex justify-between pt-6 border-t">
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export All
            </Button>
            <Button variant="outline">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Reports
            </Button>
          </div>
          <Button onClick={onClose}>Close Preview</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
