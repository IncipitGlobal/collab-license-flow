
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart3, TrendingUp, DollarSign, Users, 
  Eye, MapPin, Bell, Globe, RefreshCw, Zap
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';
import { toast } from 'sonner';

interface PerformanceDashboardProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const PerformanceDashboard: React.FC<PerformanceDashboardProps> = ({ data, updateData }) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [activeAlerts, setActiveAlerts] = useState(3);

  const isActive = data.moduleStates?.performanceDashboard;

  const refreshDashboard = () => {
    setIsRefreshing(true);
    toast.info("Refreshing performance data...");
    
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success("Dashboard updated with latest data");
    }, 2000);
  };

  const dismissAlert = () => {
    setActiveAlerts(prev => Math.max(0, prev - 1));
    toast.success("Alert dismissed");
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
        </CardHeader>
        <CardContent>
          {isActive ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p>Real-time performance monitoring is now active for all IP assets.</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={refreshDashboard}
                  disabled={isRefreshing}
                >
                  {isRefreshing ? (
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <RefreshCw className="w-4 h-4 mr-2" />
                  )}
                  {isRefreshing ? 'Refreshing...' : 'Refresh Data'}
                </Button>
              </div>

              <Tabs defaultValue="overview" className="space-y-4">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="revenue">Revenue</TabsTrigger>
                  <TabsTrigger value="usage">Usage</TabsTrigger>
                  <TabsTrigger value="geographic">Geographic</TabsTrigger>
                  <TabsTrigger value="alerts">Alerts</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-green-600" />
                          <span className="text-sm font-medium">Total Revenue</span>
                        </div>
                        <div className="text-2xl font-bold">$24,562</div>
                        <div className="text-xs text-green-600">+12.5% from last month</div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-blue-600" />
                          <span className="text-sm font-medium">Active Licenses</span>
                        </div>
                        <div className="text-2xl font-bold">347</div>
                        <div className="text-xs text-blue-600">+23 new this month</div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2">
                          <Globe className="w-4 h-4 text-purple-600" />
                          <span className="text-sm font-medium">Territories</span>
                        </div>
                        <div className="text-2xl font-bold">12</div>
                        <div className="text-xs text-purple-600">Across 4 continents</div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-orange-600" />
                          <span className="text-sm font-medium">Growth Rate</span>
                        </div>
                        <div className="text-2xl font-bold">18.2%</div>
                        <div className="text-xs text-orange-600">Year over year</div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                          <Bell className="w-5 h-5 text-green-600" />
                          <div>
                            <div className="font-medium">New License Agreement</div>
                            <div className="text-sm text-gray-600">Fashion brand XYZ signed exclusive rights</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="revenue" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Revenue Analytics</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">
                        Detailed revenue breakdown and forecasting would be displayed here.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 border rounded-lg">
                          <div className="font-medium">Monthly Recurring Revenue</div>
                          <div className="text-2xl font-bold text-green-600">$8,420</div>
                        </div>
                        <div className="p-4 border rounded-lg">
                          <div className="font-medium">One-time Payments</div>
                          <div className="text-2xl font-bold text-blue-600">$16,142</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="usage" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Usage Analytics</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 border rounded-lg text-center">
                          <Eye className="w-8 h-8 mx-auto text-blue-600 mb-2" />
                          <div className="font-medium">Total Views</div>
                          <div className="text-xl font-bold">2.3M</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="geographic" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Geographic Distribution</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-600" />
                          <span className="font-medium">Top Performing Regions</span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center p-2 border rounded">
                            <span>North America</span>
                            <span className="font-medium">45%</span>
                          </div>
                          <div className="flex justify-between items-center p-2 border rounded">
                            <span>Europe</span>
                            <span className="font-medium">32%</span>
                          </div>
                          <div className="flex justify-between items-center p-2 border rounded">
                            <span>Asia Pacific</span>
                            <span className="font-medium">23%</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="alerts" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Active Alerts ({activeAlerts})</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {activeAlerts > 0 && (
                          <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                            <div className="flex items-center gap-2">
                              <Bell className="w-4 h-4 text-yellow-600" />
                              <span className="font-medium">Payment Due Reminder</span>
                            </div>
                            <Button variant="outline" size="sm" onClick={dismissAlert}>
                              Dismiss
                            </Button>
                          </div>
                        )}
                        {activeAlerts === 0 && (
                          <p className="text-muted-foreground text-center py-4">
                            No active alerts at this time
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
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
