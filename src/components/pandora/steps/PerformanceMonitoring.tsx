
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  BarChart3,
  Zap,
  Settings
} from 'lucide-react';
import { StepProps } from '@/types/pandora';
import { PerformanceDashboard } from './performance/PerformanceDashboard';
import { PerformanceAnalytics } from './performance/PerformanceAnalytics';
import { PerformanceAlerts } from './performance/PerformanceAlerts';
import { PerformanceSettings } from './performance/PerformanceSettings';

export const PerformanceMonitoring: React.FC<StepProps> = ({ data, updateData }) => {
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [showCompleteModal, setShowCompleteModal] = useState(false);

  const updateMonitoringData = (updates: any) => {
    updateData({
      performanceMonitoring: {
        ...data.performanceMonitoring,
        ...updates
      }
    });
  };

  // Mock data for demonstration
  const kpiMetrics = [
    {
      id: 'revenue',
      name: 'Revenue Performance',
      value: '$284,750',
      change: '+12.5%',
      trend: 'up' as const,
      status: 'good' as const,
      target: '$300,000',
      progress: 95
    },
    {
      id: 'compliance',
      name: 'Compliance Score',
      value: '94%',
      change: '+2.1%',
      trend: 'up' as const,
      status: 'good' as const,
      target: '95%',
      progress: 99
    },
    {
      id: 'territories',
      name: 'Active Territories',
      value: '23',
      change: '+3',
      trend: 'up' as const,
      status: 'good' as const,
      target: '25',
      progress: 92
    },
    {
      id: 'partnerships',
      name: 'Active Partnerships',
      value: '47',
      change: '+5',
      trend: 'up' as const,
      status: 'good' as const,
      target: '50',
      progress: 94
    },
    {
      id: 'engagement',
      name: 'Engagement Rate',
      value: '87%',
      change: '-1.2%',
      trend: 'down' as const,
      status: 'warning' as const,
      target: '90%',
      progress: 97
    },
    {
      id: 'satisfaction',
      name: 'Partner Satisfaction',
      value: '4.7/5',
      change: '+0.2',
      trend: 'up' as const,
      status: 'good' as const,
      target: '4.8/5',
      progress: 98
    }
  ];

  const realTimeAlerts = [
    {
      id: '1',
      type: 'performance',
      severity: 'high' as const,
      title: 'Revenue Milestone Achieved',
      message: 'Q2 revenue target exceeded by 15% - consider scaling operations',
      timestamp: '2 minutes ago',
      resolved: false
    },
    {
      id: '2',
      type: 'compliance',
      severity: 'medium' as const,
      title: 'Compliance Review Due',
      message: 'GDPR compliance review scheduled for European territories',
      timestamp: '15 minutes ago',
      resolved: false
    },
    {
      id: '3',
      type: 'partnership',
      severity: 'low' as const,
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

  const handleComplete = () => {
    setShowCompleteModal(true);
    setTimeout(() => {
      setShowCompleteModal(false);
      updateMonitoringData({ completed: true });
    }, 2000);
  };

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
              <PerformanceDashboard 
                kpiMetrics={kpiMetrics}
                territoryPerformance={territoryPerformance}
              />
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <PerformanceAnalytics territoryPerformance={territoryPerformance} />
            </TabsContent>

            <TabsContent value="alerts" className="space-y-6">
              <PerformanceAlerts 
                alerts={realTimeAlerts}
                alertsEnabled={alertsEnabled}
                onToggleAlerts={setAlertsEnabled}
              />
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
              <PerformanceSettings data={data} />
            </TabsContent>
          </Tabs>

          {/* Complete Button */}
          <div className="flex justify-end mt-6 pt-4 border-t">
            <Button onClick={handleComplete} className="bg-green-600 hover:bg-green-700">
              Complete Performance Setup
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Complete Modal */}
      {showCompleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-96">
            <CardContent className="pt-6">
              <div className="text-center">
                <BarChart3 className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Performance Monitoring Configured!</h3>
                <p className="text-sm text-muted-foreground">
                  Your performance monitoring dashboard is now active and tracking all key metrics.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
