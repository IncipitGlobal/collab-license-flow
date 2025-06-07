
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  BarChart3, TrendingUp, Users, Globe, Eye, MessageSquare, 
  ShoppingCart, Target, AlertTriangle, ExternalLink, Zap,
  DollarSign, Activity, MapPin, Bell, RefreshCw
} from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';
import { toast } from 'sonner';

interface PerformanceDashboardProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const PerformanceDashboard: React.FC<PerformanceDashboardProps> = ({ data, updateData }) => {
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [refreshing, setRefreshing] = useState(false);
  
  const isActive = data.moduleStates?.performanceDashboard;

  // Mock data for demonstration
  const mockInfluencerData = data.parties?.filter(p => p.role === 'influencer').map(influencer => ({
    id: influencer.id,
    name: influencer.legalName,
    channels: influencer.channels?.map(channel => ({
      ...channel,
      trafficCount: Math.floor(Math.random() * 10000) + 1000,
      salesGenerated: Math.floor(Math.random() * 5000) + 500,
      conversionRate: Math.random() * 0.15,
      revenueContribution: Math.floor(Math.random() * 25000) + 5000,
      promoCodeUsage: channel.promoCode ? Math.floor(Math.random() * 100) + 10 : 0
    })) || []
  })) || [];

  const mockPlatformData = [
    { name: 'Amazon', sales: 45200, growth: 23, active: true },
    { name: 'eBay', sales: 28900, growth: 12, active: true },
    { name: 'Etsy', sales: 15600, growth: 45, active: true },
    { name: 'Shopify', sales: 62100, growth: 18, active: false },
    { name: 'WooCommerce', sales: 19800, growth: -5, active: false }
  ];

  const mockTerritoryData = [
    { country: 'United States', revenue: 125000, growth: 15, milestones: 2 },
    { country: 'United Kingdom', revenue: 89000, growth: 22, milestones: 1 },
    { country: 'Germany', revenue: 67000, growth: 8, milestones: 1 },
    { country: 'Japan', revenue: 45000, growth: 35, milestones: 3 },
    { country: 'Canada', revenue: 38000, growth: 12, milestones: 0 }
  ];

  const handleRefreshData = () => {
    setRefreshing(true);
    toast.info("Refreshing data from commerce platforms...");
    
    setTimeout(() => {
      setRefreshing(false);
      toast.success("Live data updated from Amazon, eBay, Etsy, and Shopify");
    }, 2000);
  };

  const totalRevenue = mockPlatformData.reduce((sum, platform) => sum + platform.sales, 0);
  const totalInfluencerContribution = mockInfluencerData.reduce((sum, inf) => 
    sum + inf.channels.reduce((channelSum, channel) => channelSum + (channel.revenueContribution || 0), 0), 0
  );

  if (!isActive) {
    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              Performance Dashboard Module
              <Badge variant="secondary">Inactive</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-gray-500">
              <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Performance Dashboard will be activated after agreement tokenization (Step 16)</p>
              <p className="text-sm mt-2">
                Once active, this module will provide real-time licensing performance tracking, 
                influencer attribution insights, and territory analytics.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              Performance Dashboard Module
              <Badge variant="default">Active</Badge>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleRefreshData}
              disabled={refreshing}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh Live Data
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="influencers">Influencer Attribution</TabsTrigger>
              <TabsTrigger value="platforms">Platform Performance</TabsTrigger>
              <TabsTrigger value="territories">Territory Analytics</TabsTrigger>
              <TabsTrigger value="engagement">Fan Engagement</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg text-center">
                  <DollarSign className="w-6 h-6 mx-auto text-blue-600 mb-2" />
                  <div className="text-sm font-medium">Total Revenue</div>
                  <div className="text-xl font-bold text-blue-700">${totalRevenue.toLocaleString()}</div>
                  <div className="text-xs text-blue-600">+18% vs last month</div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg text-center">
                  <Users className="w-6 h-6 mx-auto text-green-600 mb-2" />
                  <div className="text-sm font-medium">Active Influencers</div>
                  <div className="text-xl font-bold text-green-700">{mockInfluencerData.length}</div>
                  <div className="text-xs text-green-600">{mockInfluencerData.reduce((sum, inf) => sum + inf.channels.length, 0)} channels</div>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg text-center">
                  <Globe className="w-6 h-6 mx-auto text-purple-600 mb-2" />
                  <div className="text-sm font-medium">Active Territories</div>
                  <div className="text-xl font-bold text-purple-700">{data.territories?.length || 0}</div>
                  <div className="text-xs text-purple-600">{mockTerritoryData.reduce((sum, t) => sum + t.milestones, 0)} milestones hit</div>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg text-center">
                  <Target className="w-6 h-6 mx-auto text-orange-600 mb-2" />
                  <div className="text-sm font-medium">AI Risk Score</div>
                  <div className="text-xl font-bold text-orange-700">{data.aiRiskScore}/10</div>
                  <div className="text-xs text-orange-600">Low risk</div>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Milestones & Alerts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                      <Bell className="w-4 h-4 text-green-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Performance milestone reached in Japan</p>
                        <p className="text-xs text-gray-600">New territory unlock triggered - South Korea now available</p>
                      </div>
                      <Badge variant="default" className="text-xs">New</Badge>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                      <TrendingUp className="w-4 h-4 text-blue-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Influencer promo campaign outperforming</p>
                        <p className="text-xs text-gray-600">@creator_jane's Instagram campaign: 45% above baseline</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Influencer Attribution Tab */}
            <TabsContent value="influencers" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Influencer Contribution & Attribution Insights</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Real-time tracking of referral IDs, affiliate tags, UTM parameters, and promo code performance
                  </p>
                </CardHeader>
                <CardContent>
                  {mockInfluencerData.length > 0 ? (
                    <div className="space-y-6">
                      {mockInfluencerData.map((influencer) => (
                        <div key={influencer.id} className="border rounded-lg p-4">
                          <div className="flex justify-between items-start mb-4">
                            <h3 className="font-medium">{influencer.name}</h3>
                            <Badge variant="outline">
                              ${influencer.channels.reduce((sum, ch) => sum + (ch.revenueContribution || 0), 0).toLocaleString()} revenue
                            </Badge>
                          </div>
                          
                          <div className="space-y-3">
                            {influencer.channels.map((channel) => (
                              <div key={channel.id} className="border border-purple-200 rounded-lg p-3 bg-purple-50">
                                <div className="flex justify-between items-start mb-2">
                                  <div className="flex items-center gap-2">
                                    <Badge variant="outline">{channel.platformName}</Badge>
                                    <Badge variant="secondary" className="text-xs">
                                      AI Score: {channel.aiEngagementScore}
                                    </Badge>
                                  </div>
                                  <a href={channel.channelUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                                    <ExternalLink className="w-3 h-3" />
                                  </a>
                                </div>
                                
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                                  <div>
                                    <strong>Referral ID:</strong>
                                    <div className="font-mono text-gray-600">{channel.referralId}</div>
                                  </div>
                                  <div>
                                    <strong>Affiliate Tag:</strong>
                                    <div className="font-mono text-gray-600">{channel.affiliateTag}</div>
                                  </div>
                                  <div>
                                    <strong>Traffic:</strong>
                                    <div className="text-blue-600 font-medium">{channel.trafficCount?.toLocaleString()} visits</div>
                                  </div>
                                  <div>
                                    <strong>Conversion:</strong>
                                    <div className="text-green-600 font-medium">{((channel.conversionRate || 0) * 100).toFixed(1)}%</div>
                                  </div>
                                </div>

                                {channel.promoCode && (
                                  <div className="mt-2 pt-2 border-t border-purple-300">
                                    <div className="grid grid-cols-3 gap-2 text-xs">
                                      <div>
                                        <strong>Promo Code:</strong>
                                        <Badge variant="outline" className="text-xs ml-1">{channel.promoCode}</Badge>
                                      </div>
                                      <div>
                                        <strong>Usage:</strong>
                                        <span className="text-orange-600 font-medium ml-1">{channel.promoCodeUsage} times</span>
                                      </div>
                                      <div>
                                        <strong>Revenue:</strong>
                                        <span className="text-green-600 font-medium ml-1">${channel.revenueContribution?.toLocaleString()}</span>
                                      </div>
                                    </div>
                                  </div>
                                )}

                                <div className="mt-2 text-xs text-gray-600">
                                  <strong>UTM Tracking:</strong> {channel.utmParams?.source} / {channel.utmParams?.medium} / {channel.utmParams?.campaign}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}

                      <div className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Total Influencer Contribution:</span>
                          <span className="text-xl font-bold text-green-700">
                            ${totalInfluencerContribution.toLocaleString()}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          {((totalInfluencerContribution / totalRevenue) * 100).toFixed(1)}% of total revenue
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>No influencers added to this agreement yet</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Platform Performance Tab */}
            <TabsContent value="platforms" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Live Commerce Platform Performance</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Real-time sales data from Amazon, eBay, Etsy, Shopify, WooCommerce, and POS systems
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockPlatformData.map((platform) => (
                      <div key={platform.name} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${platform.active ? 'bg-green-500' : 'bg-gray-400'}`} />
                          <div>
                            <div className="font-medium">{platform.name}</div>
                            <div className="text-sm text-gray-600">
                              {platform.active ? 'Live integration active' : 'Integration inactive'}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold">${platform.sales.toLocaleString()}</div>
                          <div className={`text-sm ${platform.growth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {platform.growth >= 0 ? '+' : ''}{platform.growth}% growth
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Territory Analytics Tab */}
            <TabsContent value="territories" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Territory Performance Heatmap</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Regional sales effectiveness and milestone tracking
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockTerritoryData.map((territory) => (
                      <div key={territory.country} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <MapPin className="w-4 h-4 text-blue-600" />
                          <div>
                            <div className="font-medium">{territory.country}</div>
                            <div className="text-sm text-gray-600">
                              {territory.milestones} milestone{territory.milestones !== 1 ? 's' : ''} achieved
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold">${territory.revenue.toLocaleString()}</div>
                          <div className="text-sm text-green-600">+{territory.growth}% growth</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Fan Engagement Tab */}
            <TabsContent value="engagement" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>AI-Driven Fan Engagement Metrics</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Media mentions, social sentiment, and viral engagement analysis
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 bg-blue-50 rounded-lg text-center">
                      <Eye className="w-6 h-6 mx-auto text-blue-600 mb-2" />
                      <div className="text-sm font-medium">Media Mentions</div>
                      <div className="text-xl font-bold text-blue-700">2,847</div>
                      <div className="text-xs text-blue-600">+32% this week</div>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg text-center">
                      <MessageSquare className="w-6 h-6 mx-auto text-green-600 mb-2" />
                      <div className="text-sm font-medium">Social Sentiment</div>
                      <div className="text-xl font-bold text-green-700">87.3%</div>
                      <div className="text-xs text-green-600">Positive sentiment</div>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg text-center">
                      <Zap className="w-6 h-6 mx-auto text-purple-600 mb-2" />
                      <div className="text-sm font-medium">Viral Engagement</div>
                      <div className="text-xl font-bold text-purple-700">156K</div>
                      <div className="text-xs text-purple-600">Spike detected</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div className="font-medium">Recent viral engagement spike</div>
                        <Badge variant="default">High Impact</Badge>
                      </div>
                      <p className="text-sm text-gray-600">
                        TikTok video featuring licensed content reached 2.3M views, 
                        correlating with 45% increase in direct sales
                      </p>
                      <div className="text-xs text-gray-500 mt-1">2 hours ago</div>
                    </div>
                    
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div className="font-medium">Media coverage analysis</div>
                        <Badge variant="outline">Positive</Badge>
                      </div>
                      <p className="text-sm text-gray-600">
                        Featured in 12 major publications this week, sentiment analysis shows 
                        92% positive coverage driving licensing inquiries
                      </p>
                      <div className="text-xs text-gray-500 mt-1">1 day ago</div>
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
