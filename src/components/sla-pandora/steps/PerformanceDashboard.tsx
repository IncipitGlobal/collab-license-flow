
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { 
  BarChart3, TrendingUp, DollarSign, Users, Target, 
  Globe, Eye, RefreshCw, Download, AlertTriangle,
  CheckCircle, Clock, Zap
} from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface PerformanceDashboardProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const PerformanceDashboard: React.FC<PerformanceDashboardProps> = ({
  data,
  updateData
}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');

  // Mock real-time data
  const realtimeKPIs = {
    totalRevenue: 234567,
    royaltiesDistributed: 28148,
    activeAssets: data.assets?.length || 0,
    territoryPerformance: 85,
    fanEngagement: 92,
    complianceScore: 96
  };

  const territoryData = [
    { name: 'North America', revenue: 125000, performance: 92, color: 'bg-green-500' },
    { name: 'Europe', revenue: 89000, performance: 88, color: 'bg-blue-500' },
    { name: 'Asia Pacific', revenue: 67000, performance: 78, color: 'bg-purple-500' },
    { name: 'Latin America', revenue: 34000, performance: 65, color: 'bg-orange-500' },
    { name: 'Middle East', revenue: 12000, performance: 45, color: 'bg-red-500' }
  ];

  const influencerActivity = data.parties?.filter(p => p.role === 'influencer') || [];

  const handleRefreshDashboard = async () => {
    setIsRefreshing(true);
    toast.info('Refreshing real-time data...');
    
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success('Dashboard updated with latest data');
    }, 2000);
  };

  const exportReport = () => {
    toast.success('Performance report will be exported to PDF');
  };

  return (
    <div className="space-y-6">
      {/* Dashboard Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                Real-time Performance Dashboard
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Post-tokenization analytics and KPI monitoring
              </p>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleRefreshDashboard} variant="outline" size="sm" disabled={isRefreshing}>
                <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              <Button onClick={exportReport} variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Real-time KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Total Revenue</p>
            <p className="font-bold text-xl">${realtimeKPIs.totalRevenue.toLocaleString()}</p>
            <Badge variant="default" className="mt-1">+15.2%</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Royalties Paid</p>
            <p className="font-bold text-xl">${realtimeKPIs.royaltiesDistributed.toLocaleString()}</p>
            <Badge variant="default" className="mt-1">Real-time</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <Target className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Active Assets</p>
            <p className="font-bold text-xl">{realtimeKPIs.activeAssets}</p>
            <Badge variant="outline" className="mt-1">Tracked</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <Globe className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Territory Perf.</p>
            <p className="font-bold text-xl">{realtimeKPIs.territoryPerformance}%</p>
            <Badge variant="default" className="mt-1">Strong</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <Users className="w-8 h-8 text-pink-600 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Fan Engagement</p>
            <p className="font-bold text-xl">{realtimeKPIs.fanEngagement}%</p>
            <Badge variant="default" className="mt-1">Excellent</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Compliance</p>
            <p className="font-bold text-xl">{realtimeKPIs.complianceScore}%</p>
            <Badge variant="default" className="mt-1">Compliant</Badge>
          </CardContent>
        </Card>
      </div>

      {/* Territory Performance Heatmap */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-600" />
            Territory Performance Heatmap
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Real-time revenue and performance tracking by region
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {territoryData.map((territory, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">{territory.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    ${territory.revenue.toLocaleString()}
                  </span>
                  <Badge variant={territory.performance >= 80 ? "default" : territory.performance >= 60 ? "secondary" : "destructive"}>
                    {territory.performance}%
                  </Badge>
                </div>
              </div>
              <Progress value={territory.performance} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Influencer & Attribution Events */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-600" />
            Influencer Performance & Attribution
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Track influencer activity and attribution events
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {influencerActivity.length > 0 ? (
            influencerActivity.map((influencer, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <h4 className="font-medium">{influencer.legalName}</h4>
                    <p className="text-sm text-muted-foreground">
                      {influencer.channels?.length || 0} active channels
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">AI Score: {influencer.aiContributionScore || 0}</Badge>
                    <Badge variant="default">{influencer.revenueShare}% share</Badge>
                  </div>
                </div>

                {influencer.channels?.map((channel, channelIndex) => (
                  <div key={channelIndex} className="p-2 bg-gray-50 rounded mb-2">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-medium text-sm">{channel.platformName}</span>
                        <p className="text-xs text-gray-600">{channel.channelUrl}</p>
                      </div>
                      <div className="text-xs text-right">
                        <p>Engagement: {channel.aiEngagementScore || 0}%</p>
                        <p>Conversion: {channel.conversionRate || 0}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))
          ) : (
            <div className="text-center p-8 text-muted-foreground">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No influencer data available</p>
              <p className="text-sm">Add influencers in Entity Management to track performance</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* SKU Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-green-600" />
            SKU Performance Tracking
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Asset-level performance and sales tracking
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {data.assets && data.assets.length > 0 ? (
            data.assets.map((asset, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <div>
                    <h4 className="font-medium">Asset {index + 1}</h4>
                    <p className="text-sm text-muted-foreground capitalize">{asset.type}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">SKU-{asset.id}</Badge>
                    <Badge variant="default">Active</Badge>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Sales:</span>
                    <p className="font-medium">${(Math.random() * 50000 + 10000).toFixed(0)}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Units:</span>
                    <p className="font-medium">{(Math.random() * 1000 + 100).toFixed(0)}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Performance:</span>
                    <p className="font-medium">{(Math.random() * 30 + 70).toFixed(0)}%</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center p-8 text-muted-foreground">
              <Target className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No asset data available</p>
              <p className="text-sm">Upload assets in IP Asset Management to track SKUs</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Live Activity Feed */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-600" />
            Live Activity & Events
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { time: '2 minutes ago', event: 'Royalty payment processed: $1,247', type: 'payment' },
            { time: '5 minutes ago', event: 'New sales data received from Amazon', type: 'data' },
            { time: '12 minutes ago', event: 'Influencer campaign milestone reached', type: 'milestone' },
            { time: '18 minutes ago', event: 'Territory performance alert: EU +23%', type: 'alert' },
            { time: '25 minutes ago', event: 'Compliance check completed successfully', type: 'compliance' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="flex-shrink-0">
                {activity.type === 'payment' && <DollarSign className="w-4 h-4 text-green-600" />}
                {activity.type === 'data' && <BarChart3 className="w-4 h-4 text-blue-600" />}
                {activity.type === 'milestone' && <Target className="w-4 h-4 text-purple-600" />}
                {activity.type === 'alert' && <TrendingUp className="w-4 h-4 text-orange-600" />}
                {activity.type === 'compliance' && <CheckCircle className="w-4 h-4 text-green-600" />}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{activity.event}</p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};
