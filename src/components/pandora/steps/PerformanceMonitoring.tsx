import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  BarChart3,
  Zap,
  Settings,
  CheckCircle,
  ArrowRight,
  Monitor,
  TrendingUp,
  Link
} from 'lucide-react';
import { StepProps } from '@/types/pandora';
import { PerformanceDashboard } from './performance/PerformanceDashboard';
import { PerformanceAnalytics } from './performance/PerformanceAnalytics';
import { PerformanceAlerts } from './performance/PerformanceAlerts';
import { PerformanceSettings } from './performance/PerformanceSettings';

export const PerformanceMonitoring: React.FC<StepProps> = ({ data, updateData }) => {
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [setupProgress, setSetupProgress] = useState({
    dashboardConfigured: false,
    integrationsConnected: false,
    alertsConfigured: false,
    analyticsEnabled: false
  });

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
      type: 'performance' as const,
      severity: 'high' as const,
      title: 'Revenue Milestone Achieved',
      message: 'Q2 revenue target exceeded by 15% - consider scaling operations',
      timestamp: '2 minutes ago',
      resolved: false
    },
    {
      id: '2',
      type: 'compliance' as const,
      severity: 'medium' as const,
      title: 'Compliance Review Due',
      message: 'GDPR compliance review scheduled for European territories',
      timestamp: '15 minutes ago',
      resolved: false
    },
    {
      id: '3',
      type: 'partnership' as const,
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

  const suggestedIntegrations = [
    { 
      name: 'Salesforce CRM', 
      category: 'Customer Relationship Management',
      description: 'Sync partner data and manage relationships',
      status: 'available', 
      popularity: 95,
      setupTime: '5 minutes'
    },
    { 
      name: 'HubSpot Marketing', 
      category: 'Marketing Automation',
      description: 'Track marketing campaigns and lead generation',
      status: 'available', 
      popularity: 87,
      setupTime: '10 minutes'
    },
    { 
      name: 'Stripe Payments', 
      category: 'Payment Processing',
      description: 'Monitor payment flows and transaction data',
      status: 'connected', 
      popularity: 92,
      setupTime: '3 minutes'
    },
    { 
      name: 'Google Analytics', 
      category: 'Web Analytics',
      description: 'Track website performance and user behavior',
      status: 'connected', 
      popularity: 89,
      setupTime: '5 minutes'
    },
    { 
      name: 'Slack Notifications', 
      category: 'Communication',
      description: 'Receive real-time alerts and updates',
      status: 'connected', 
      popularity: 78,
      setupTime: '2 minutes'
    },
    { 
      name: 'Zapier Automation', 
      category: 'Workflow Automation',
      description: 'Connect 5000+ apps and automate workflows',
      status: 'available', 
      popularity: 85,
      setupTime: '15 minutes'
    },
    { 
      name: 'QuickBooks Accounting', 
      category: 'Financial Management',
      description: 'Sync financial data and automate bookkeeping',
      status: 'available', 
      popularity: 82,
      setupTime: '20 minutes'
    },
    { 
      name: 'Microsoft Power BI', 
      category: 'Business Intelligence',
      description: 'Create advanced analytics and custom reports',
      status: 'available', 
      popularity: 76,
      setupTime: '30 minutes'
    }
  ];

  const integrationApis = [
    { name: 'Salesforce CRM', status: 'connected', lastSync: '5 min ago', dataPoints: 1247 },
    { name: 'Google Analytics', status: 'connected', lastSync: '12 min ago', dataPoints: 892 },
    { name: 'Stripe Payments', status: 'connected', lastSync: '3 min ago', dataPoints: 456 },
    { name: 'Slack Notifications', status: 'connected', lastSync: '1 min ago', dataPoints: 23 },
    { name: 'HubSpot Marketing', status: 'pending', lastSync: 'Never', dataPoints: 0 }
  ];

  const handleComplete = () => {
    // Check if all essential components are configured
    const allConfigured = setupProgress.dashboardConfigured && 
                         setupProgress.integrationsConnected && 
                         setupProgress.alertsConfigured;
    
    if (!allConfigured) {
      setShowCompleteModal(true);
      return;
    }

    // Complete the setup
    updateMonitoringData({ 
      completed: true,
      setupDate: new Date().toISOString(),
      configuration: setupProgress
    });
  };

  const handleConfigureIntegration = (integrationName: string) => {
    console.log('Configuring integration:', integrationName);
    // This would open integration-specific configuration
  };

  const [showBrowseIntegrationsModal, setShowBrowseIntegrationsModal] = useState(false);

  const handleBrowseIntegrations = () => {
    setShowBrowseIntegrationsModal(true);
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
          
          {/* Setup Progress Indicator */}
          <div className="flex items-center gap-4 mt-4 p-4 bg-blue-50 rounded-lg">
            <Monitor className="w-8 h-8 text-blue-600" />
            <div className="flex-1">
              <h3 className="font-medium">Performance Monitoring Setup</h3>
              <p className="text-sm text-muted-foreground">
                Configure your monitoring dashboard, connect integrations, and set up alerts
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">
                {Object.values(setupProgress).filter(Boolean).length}/4 Complete
              </Badge>
              <ArrowRight className="w-4 h-4 text-muted-foreground" />
            </div>
          </div>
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
              
              {/* Complete Dashboard Setup Call-to-Action */}
              <Card className="border-dashed border-blue-200 bg-blue-50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-8 h-8 text-blue-600" />
                      <div>
                        <h3 className="font-medium">Dashboard Configuration</h3>
                        <p className="text-sm text-muted-foreground">
                          Customize your KPIs, set targets, and configure real-time monitoring
                        </p>
                      </div>
                    </div>
                    <Button 
                      onClick={() => setSetupProgress(prev => ({ ...prev, dashboardConfigured: true }))}
                      disabled={setupProgress.dashboardConfigured}
                    >
                      {setupProgress.dashboardConfigured ? (
                        <>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Configured
                        </>
                      ) : (
                        'Configure Dashboard'
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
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
              
              {/* Alerts Configuration Call-to-Action */}
              <Card className="border-dashed border-yellow-200 bg-yellow-50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Zap className="w-8 h-8 text-yellow-600" />
                      <div>
                        <h3 className="font-medium">Smart Alerts Setup</h3>
                        <p className="text-sm text-muted-foreground">
                          Configure intelligent alerts for performance issues and opportunities
                        </p>
                      </div>
                    </div>
                    <Button 
                      onClick={() => setSetupProgress(prev => ({ ...prev, alertsConfigured: true }))}
                      disabled={setupProgress.alertsConfigured}
                      className="bg-yellow-600 hover:bg-yellow-700"
                    >
                      {setupProgress.alertsConfigured ? (
                        <>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Configured
                        </>
                      ) : (
                        'Configure Alerts'
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="integrations" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">API Integrations</h3>
                  <p className="text-sm text-muted-foreground">
                    Connect external systems and data sources for comprehensive monitoring
                  </p>
                </div>
                <Button onClick={handleBrowseIntegrations} className="bg-purple-600 hover:bg-purple-700">
                  <Link className="w-4 h-4 mr-2" />
                  Browse Integrations
                </Button>
              </div>

              {/* Current Integrations */}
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
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="mt-2"
                            onClick={() => handleConfigureIntegration(integration.name)}
                          >
                            {integration.status === 'connected' ? 'Configure' : 'Connect'}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Suggested Integrations */}
              <Card>
                <CardHeader>
                  <CardTitle>Recommended Integrations</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Popular integrations that enhance your performance monitoring
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {suggestedIntegrations.filter(i => i.status === 'available').slice(0, 4).map((integration) => (
                      <Card key={integration.name} className="border-dashed">
                        <CardContent className="pt-6">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <h4 className="font-medium">{integration.name}</h4>
                              <Badge variant="outline">{integration.category}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{integration.description}</p>
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <span>Setup: {integration.setupTime}</span>
                              <span>{integration.popularity}% use this</span>
                            </div>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="w-full"
                              onClick={() => handleConfigureIntegration(integration.name)}
                            >
                              Connect Integration
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Integration Setup Call-to-Action */}
              <Card className="border-dashed border-green-200 bg-green-50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Link className="w-8 h-8 text-green-600" />
                      <div>
                        <h3 className="font-medium">Integration Setup</h3>
                        <p className="text-sm text-muted-foreground">
                          Connect at least 3 key integrations for comprehensive monitoring
                        </p>
                      </div>
                    </div>
                    <Button 
                      onClick={() => setSetupProgress(prev => ({ ...prev, integrationsConnected: true }))}
                      disabled={setupProgress.integrationsConnected}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      {setupProgress.integrationsConnected ? (
                        <>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Connected
                        </>
                      ) : (
                        'Mark as Connected'
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <PerformanceSettings data={data} />
            </TabsContent>
          </Tabs>

          {/* Complete Performance Setup Button */}
          <div className="flex justify-end mt-6 pt-4 border-t">
            <Button 
              onClick={handleComplete} 
              className="bg-green-600 hover:bg-green-700"
              size="lg"
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Complete Performance Setup
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Setup Completion Modal */}
      {showCompleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-96">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-orange-600" />
                Complete Setup Required
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Please complete the following setup steps before finalizing your performance monitoring:
                </p>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    {setupProgress.dashboardConfigured ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                    )}
                    <span className="text-sm">Configure Dashboard KPIs</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {setupProgress.integrationsConnected ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                    )}
                    <span className="text-sm">Connect Key Integrations</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {setupProgress.alertsConfigured ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                    )}
                    <span className="text-sm">Configure Smart Alerts</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => setShowCompleteModal(false)}
                  >
                    Continue Setup
                  </Button>
                  <Button 
                    className="flex-1"
                    onClick={() => {
                      setShowCompleteModal(false);
                      updateMonitoringData({ completed: true, partialSetup: true });
                    }}
                  >
                    Complete Anyway
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Browse Integrations Modal */}
      {showBrowseIntegrationsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Link className="w-5 h-5 text-purple-600" />
                Integration Marketplace
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {suggestedIntegrations.map((integration) => (
                  <Card key={integration.name} className="hover:shadow-md transition-shadow">
                    <CardContent className="pt-4">
                      <div className="space-y-3">
                        <h4 className="font-medium">{integration.name}</h4>
                        <Badge variant="secondary" className="text-xs">
                          {integration.category}
                        </Badge>
                        <p className="text-sm text-muted-foreground">{integration.description}</p>
                        <Button 
                          variant="outline"
                          size="sm" 
                          className="w-full"
                        >
                          Connect
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="flex gap-3 mt-6 pt-4 border-t">
                <Button variant="outline" onClick={() => setShowBrowseIntegrationsModal(false)} className="flex-1">
                  Close
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
