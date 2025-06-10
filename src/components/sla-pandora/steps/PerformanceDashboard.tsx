
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, DollarSign, Globe, Users, Target, 
  BarChart3, Activity, AlertCircle, CheckCircle
} from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';

interface PerformanceDashboardProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const PerformanceDashboard: React.FC<PerformanceDashboardProps> = ({ data, updateData }) => {
  const isActive = data.moduleStates?.performanceDashboard;

  // Mock performance data
  const performanceData = {
    totalRevenue: 245600,
    monthlyGrowth: 12.5,
    activeMarkets: 8,
    topTerritory: 'North America',
    territoryPerformance: [
      { territory: 'North America', revenue: 98240, percentage: 40 },
      { territory: 'Europe', revenue: 73680, percentage: 30 },
      { territory: 'Asia Pacific', revenue: 49120, percentage: 20 },
      { territory: 'Others', revenue: 24560, percentage: 10 }
    ],
    influencerActivity: [
      { name: 'Sarah Music', platform: 'Instagram', engagement: 95, revenue: 15600 },
      { name: 'DJ Alex', platform: 'TikTok', engagement: 87, revenue: 12400 },
      { name: 'Creative Studio', platform: 'YouTube', engagement: 92, revenue: 18900 }
    ],
    assetPerformance: [
      { name: 'Summer Hit 2024', sku: 'SH2024-001', sales: 25600, royalties: 5120 },
      { name: 'Logo Design Pack', sku: 'LDP-2024-02', sales: 18900, royalties: 3780 },
      { name: 'Brand Identity Set', sku: 'BIS-2024-03', sales: 31200, royalties: 6240 }
    ]
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Performance Dashboard Module
            <Badge variant={isActive ? "default" : "secondary"}>
              {isActive ? "Active" : "Inactive"}
            </Badge>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Real-time licensing performance tracking and analytics
          </p>
        </CardHeader>
        <CardContent>
          {isActive ? (
            <div className="space-y-6">
              {/* KPI Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-green-50 border-green-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-8 h-8 text-green-600" />
                      <div>
                        <p className="text-sm text-green-600">Total Revenue</p>
                        <p className="text-2xl font-bold text-green-800">
                          ${performanceData.totalRevenue.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-blue-50 border-blue-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-8 h-8 text-blue-600" />
                      <div>
                        <p className="text-sm text-blue-600">Monthly Growth</p>
                        <p className="text-2xl font-bold text-blue-800">
                          +{performanceData.monthlyGrowth}%
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-purple-50 border-purple-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2">
                      <Globe className="w-8 h-8 text-purple-600" />
                      <div>
                        <p className="text-sm text-purple-600">Active Markets</p>
                        <p className="text-2xl font-bold text-purple-800">
                          {performanceData.activeMarkets}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-orange-50 border-orange-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2">
                      <Target className="w-8 h-8 text-orange-600" />
                      <div>
                        <p className="text-sm text-orange-600">Top Territory</p>
                        <p className="text-lg font-bold text-orange-800">
                          {performanceData.topTerritory}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Territory Performance Heatmap */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    Territory Performance Heatmap
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {performanceData.territoryPerformance.map((territory, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{territory.territory}</span>
                          <span className="text-sm text-muted-foreground">
                            ${territory.revenue.toLocaleString()} ({territory.percentage}%)
                          </span>
                        </div>
                        <Progress value={territory.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Influencer & Attribution Events */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Fan/Media Activity & Influencer Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {performanceData.influencerActivity.map((influencer, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <Activity className="w-5 h-5 text-blue-600" />
                          <div>
                            <p className="font-medium">{influencer.name}</p>
                            <p className="text-sm text-muted-foreground">{influencer.platform}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{influencer.engagement}% engagement</Badge>
                            <span className="font-medium">${influencer.revenue.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* SKU Performance */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    SKU Performance & AI Scoring
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {performanceData.assetPerformance.map((asset, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{asset.name}</p>
                          <p className="text-sm text-muted-foreground">SKU: {asset.sku}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">${asset.sales.toLocaleString()} sales</p>
                          <p className="text-sm text-green-600">${asset.royalties.toLocaleString()} royalties</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Real-time Alerts */}
              <Card className="bg-yellow-50 border-yellow-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-yellow-800">
                    <AlertCircle className="w-5 h-5" />
                    Real-time Alerts & Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-yellow-700">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm">New high-performing territory detected: Latin America (+25% growth)</span>
                    </div>
                    <div className="flex items-center gap-2 text-yellow-700">
                      <AlertCircle className="w-4 h-4" />
                      <span className="text-sm">Influencer Sarah Music exceeded performance threshold</span>
                    </div>
                    <div className="flex items-center gap-2 text-yellow-700">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm">SKU SH2024-001 trending in social media mentions</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Performance Dashboard will be activated after agreement tokenization (Step 16)</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
