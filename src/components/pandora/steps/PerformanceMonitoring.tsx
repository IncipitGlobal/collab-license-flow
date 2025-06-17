
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  BarChart3, 
  TrendingUp, 
  AlertTriangle, 
  Users, 
  Settings,
  Plus,
  X,
  Eye,
  Edit,
  Shield,
  Bell,
  Database,
  Monitor,
  Activity,
  DollarSign,
  Calendar,
  Target
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';

interface PerformanceMonitoringProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const PerformanceMonitoring: React.FC<PerformanceMonitoringProps> = ({ data, updateData }) => {
  const [newKPI, setNewKPI] = useState('');
  const [newMetricName, setNewMetricName] = useState('');
  const [newMetricFormula, setNewMetricFormula] = useState('');
  const [newMetricTarget, setNewMetricTarget] = useState('');
  const [newIntegrationName, setNewIntegrationName] = useState('');
  const [newIntegrationEndpoint, setNewIntegrationEndpoint] = useState('');

  const updatePerformanceData = (updates: any) => {
    updateData({
      performanceMonitoring: {
        ...data.performanceMonitoring,
        ...updates
      }
    });
  };

  const predefinedKPIs = [
    'Revenue Growth Rate',
    'License Utilization',
    'Royalty Collection Rate',
    'Agreement Compliance Score',
    'Asset Performance Index',
    'Territory Expansion Rate',
    'Partner Satisfaction Score',
    'Payment Timeliness',
    'Usage Rights Violations',
    'Market Penetration Rate'
  ];

  const addKPI = (kpi?: string) => {
    const kpiToAdd = kpi || newKPI.trim();
    if (kpiToAdd) {
      const currentKPIs = data.performanceMonitoring?.kpiTracking || [];
      if (!currentKPIs.includes(kpiToAdd)) {
        updatePerformanceData({
          kpiTracking: [...currentKPIs, kpiToAdd]
        });
      }
      setNewKPI('');
    }
  };

  const removeKPI = (index: number) => {
    const currentKPIs = data.performanceMonitoring?.kpiTracking || [];
    updatePerformanceData({
      kpiTracking: currentKPIs.filter((_, i) => i !== index)
    });
  };

  const addCustomMetric = () => {
    if (newMetricName.trim() && newMetricFormula.trim()) {
      const newMetric = {
        id: Date.now().toString(),
        name: newMetricName.trim(),
        formula: newMetricFormula.trim(),
        target: Number(newMetricTarget) || 0
      };
      
      const currentMetrics = data.performanceMonitoring?.customMetrics || [];
      updatePerformanceData({
        customMetrics: [...currentMetrics, newMetric]
      });
      
      setNewMetricName('');
      setNewMetricFormula('');
      setNewMetricTarget('');
    }
  };

  const addStakeholderAccess = () => {
    const newAccess = {
      party: data.parties?.[0]?.legalName || 'New Stakeholder',
      accessLevel: 'view' as const,
      dashboardSections: ['revenue', 'performance']
    };
    
    const currentAccess = data.performanceMonitoring?.stakeholderAccess || [];
    updatePerformanceData({
      stakeholderAccess: [...currentAccess, newAccess]
    });
  };

  const addIntegrationAPI = () => {
    if (newIntegrationName.trim() && newIntegrationEndpoint.trim()) {
      const newIntegration = {
        name: newIntegrationName.trim(),
        endpoint: newIntegrationEndpoint.trim(),
        authType: 'api-key' as const,
        dataMapping: {
          revenue: 'total_revenue',
          users: 'active_users',
          transactions: 'transaction_count'
        }
      };
      
      const currentIntegrations = data.performanceMonitoring?.integrationApis || [];
      updatePerformanceData({
        integrationApis: [...currentIntegrations, newIntegration]
      });
      
      setNewIntegrationName('');
      setNewIntegrationEndpoint('');
    }
  };

  const mockRealtimeData = {
    revenue: { current: 125430, target: 150000, growth: '+12.5%' },
    compliance: { current: 96, target: 95, status: 'healthy' },
    utilization: { current: 78, target: 80, trend: 'up' },
    violations: { current: 2, target: 0, severity: 'low' }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-purple-600" />
            Performance Monitoring Dashboard
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure real-time monitoring, KPI tracking, and automated reporting for your PANDORA agreement
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="dashboard" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
              <TabsTrigger value="kpis">KPIs</TabsTrigger>
              <TabsTrigger value="alerts">Alerts</TabsTrigger>
              <TabsTrigger value="access">Access</TabsTrigger>
              <TabsTrigger value="integrations">Integrations</TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard" className="space-y-6">
              {/* Dashboard Configuration */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Dashboard Settings</h3>
                  <Switch
                    checked={data.performanceMonitoring?.dashboardEnabled || false}
                    onCheckedChange={(checked) => updatePerformanceData({ dashboardEnabled: checked })}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Reporting Frequency</Label>
                    <Select
                      value={data.performanceMonitoring?.reportingFrequency || ''}
                      onValueChange={(value) => updatePerformanceData({ reportingFrequency: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="real-time">Real-time</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-2">
                    <Switch
                      checked={data.performanceMonitoring?.automatedReports || false}
                      onCheckedChange={(checked) => updatePerformanceData({ automatedReports: checked })}
                    />
                    <Label>Enable Automated Reports</Label>
                  </div>
                </div>
              </div>

              {/* Real-time Performance Overview */}
              {data.performanceMonitoring?.dashboardEnabled && (
                <div className="space-y-4">
                  <h3 className="font-medium">Live Performance Metrics</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-4 h-4 text-green-600" />
                        <span className="font-medium">Revenue</span>
                      </div>
                      <div className="text-2xl font-bold">${mockRealtimeData.revenue.current.toLocaleString()}</div>
                      <div className="text-sm text-green-600">{mockRealtimeData.revenue.growth}</div>
                      <Progress 
                        value={(mockRealtimeData.revenue.current / mockRealtimeData.revenue.target) * 100} 
                        className="h-2 mt-2" 
                      />
                    </Card>

                    <Card className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="w-4 h-4 text-blue-600" />
                        <span className="font-medium">Compliance</span>
                      </div>
                      <div className="text-2xl font-bold">{mockRealtimeData.compliance.current}%</div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                        {mockRealtimeData.compliance.status}
                      </Badge>
                      <Progress 
                        value={mockRealtimeData.compliance.current} 
                        className="h-2 mt-2" 
                      />
                    </Card>

                    <Card className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Activity className="w-4 h-4 text-purple-600" />
                        <span className="font-medium">Utilization</span>
                      </div>
                      <div className="text-2xl font-bold">{mockRealtimeData.utilization.current}%</div>
                      <div className="text-sm text-purple-600">↗ Trending {mockRealtimeData.utilization.trend}</div>
                      <Progress 
                        value={mockRealtimeData.utilization.current} 
                        className="h-2 mt-2" 
                      />
                    </Card>

                    <Card className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="w-4 h-4 text-orange-600" />
                        <span className="font-medium">Violations</span>
                      </div>
                      <div className="text-2xl font-bold">{mockRealtimeData.violations.current}</div>
                      <Badge variant="outline" className="text-xs">
                        {mockRealtimeData.violations.severity} severity
                      </Badge>
                    </Card>
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="kpis" className="space-y-6">
              {/* Predefined KPIs */}
              <div className="space-y-4">
                <h3 className="font-medium">Predefined KPIs</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {predefinedKPIs.map((kpi) => (
                    <Button
                      key={kpi}
                      variant="outline"
                      size="sm"
                      onClick={() => addKPI(kpi)}
                      className="justify-start"
                      disabled={data.performanceMonitoring?.kpiTracking?.includes(kpi)}
                    >
                      <Plus className="w-3 h-3 mr-2" />
                      {kpi}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Custom KPI Input */}
              <div className="space-y-4">
                <h3 className="font-medium">Custom KPIs</h3>
                <div className="flex gap-2">
                  <Input
                    placeholder="Add custom KPI..."
                    value={newKPI}
                    onChange={(e) => setNewKPI(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addKPI()}
                  />
                  <Button onClick={() => addKPI()} size="sm">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Selected KPIs */}
              {data.performanceMonitoring?.kpiTracking && data.performanceMonitoring.kpiTracking.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-medium">Active KPIs ({data.performanceMonitoring.kpiTracking.length})</h3>
                  <div className="flex flex-wrap gap-2">
                    {data.performanceMonitoring.kpiTracking.map((kpi, index) => (
                      <Badge key={index} variant="outline" className="flex items-center gap-1">
                        <Target className="w-3 h-3" />
                        {kpi}
                        <X 
                          className="w-3 h-3 cursor-pointer" 
                          onClick={() => removeKPI(index)}
                        />
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Custom Metrics */}
              <div className="space-y-4">
                <h3 className="font-medium">Custom Metrics</h3>
                
                <Card className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label>Metric Name</Label>
                      <Input
                        placeholder="e.g., ROI"
                        value={newMetricName}
                        onChange={(e) => setNewMetricName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Formula</Label>
                      <Input
                        placeholder="e.g., revenue/investment"
                        value={newMetricFormula}
                        onChange={(e) => setNewMetricFormula(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Target</Label>
                      <Input
                        type="number"
                        placeholder="Target value"
                        value={newMetricTarget}
                        onChange={(e) => setNewMetricTarget(e.target.value)}
                      />
                    </div>
                    <div className="flex items-end">
                      <Button onClick={addCustomMetric} className="w-full">
                        Add Metric
                      </Button>
                    </div>
                  </div>
                </Card>

                {data.performanceMonitoring?.customMetrics && data.performanceMonitoring.customMetrics.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {data.performanceMonitoring.customMetrics.map((metric) => (
                      <Card key={metric.id} className="p-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{metric.name}</span>
                            <Badge variant="outline">Target: {metric.target}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground font-mono">
                            {metric.formula}
                          </p>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="alerts" className="space-y-6">
              {/* Alert Thresholds */}
              <div className="space-y-4">
                <h3 className="font-medium">Alert Thresholds</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      <span className="font-medium">Revenue Alert</span>
                    </div>
                    <Input
                      type="number"
                      placeholder="Alert threshold ($)"
                      value={data.performanceMonitoring?.alertThresholds?.revenue || ''}
                      onChange={(e) => updatePerformanceData({
                        alertThresholds: {
                          ...data.performanceMonitoring?.alertThresholds,
                          revenue: Number(e.target.value)
                        }
                      })}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Alert when revenue drops below this amount
                    </p>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-4 h-4 text-blue-600" />
                      <span className="font-medium">Compliance Alert</span>
                    </div>
                    <Input
                      type="number"
                      placeholder="Minimum score (%)"
                      value={data.performanceMonitoring?.alertThresholds?.compliance || ''}
                      onChange={(e) => updatePerformanceData({
                        alertThresholds: {
                          ...data.performanceMonitoring?.alertThresholds,
                          compliance: Number(e.target.value)
                        }
                      })}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Alert when compliance score drops below this percentage
                    </p>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="w-4 h-4 text-purple-600" />
                      <span className="font-medium">Performance Alert</span>
                    </div>
                    <Input
                      type="number"
                      placeholder="Performance threshold"
                      value={data.performanceMonitoring?.alertThresholds?.performance || ''}
                      onChange={(e) => updatePerformanceData({
                        alertThresholds: {
                          ...data.performanceMonitoring?.alertThresholds,
                          performance: Number(e.target.value)
                        }
                      })}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Alert when performance drops below this level
                    </p>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-orange-600" />
                      <span className="font-medium">Violation Alert</span>
                    </div>
                    <Input
                      type="number"
                      placeholder="Max violations"
                      value={data.performanceMonitoring?.alertThresholds?.violations || ''}
                      onChange={(e) => updatePerformanceData({
                        alertThresholds: {
                          ...data.performanceMonitoring?.alertThresholds,
                          violations: Number(e.target.value)
                        }
                      })}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Alert when violations exceed this number
                    </p>
                  </Card>
                </div>
              </div>

              {/* Notification Settings */}
              <div className="space-y-4">
                <h3 className="font-medium">Notification Preferences</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Bell className="w-5 h-5 text-blue-600" />
                      <div>
                        <span className="font-medium">Email Alerts</span>
                        <p className="text-sm text-muted-foreground">Send alerts via email</p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Monitor className="w-5 h-5 text-green-600" />
                      <div>
                        <span className="font-medium">Dashboard Alerts</span>
                        <p className="text-sm text-muted-foreground">Show in dashboard</p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Database className="w-5 h-5 text-purple-600" />
                      <div>
                        <span className="font-medium">Webhook Alerts</span>
                        <p className="text-sm text-muted-foreground">Send to external systems</p>
                      </div>
                    </div>
                    <Switch />
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="access" className="space-y-6">
              {/* Stakeholder Access Management */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Stakeholder Dashboard Access</h3>
                  <Button onClick={addStakeholderAccess} variant="outline" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Access
                  </Button>
                </div>

                {data.performanceMonitoring?.stakeholderAccess && data.performanceMonitoring.stakeholderAccess.length > 0 && (
                  <div className="space-y-3">
                    {data.performanceMonitoring.stakeholderAccess.map((access, index) => (
                      <Card key={index} className="p-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label>Party</Label>
                            <Select
                              value={access.party}
                              onValueChange={(value) => {
                                const updatedAccess = [...(data.performanceMonitoring?.stakeholderAccess || [])];
                                updatedAccess[index] = { ...access, party: value };
                                updatePerformanceData({ stakeholderAccess: updatedAccess });
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {data.parties?.map(party => (
                                  <SelectItem key={party.id} value={party.legalName}>
                                    {party.legalName}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Access Level</Label>
                            <Select
                              value={access.accessLevel}
                              onValueChange={(value) => {
                                const updatedAccess = [...(data.performanceMonitoring?.stakeholderAccess || [])];
                                updatedAccess[index] = { ...access, accessLevel: value as any };
                                updatePerformanceData({ stakeholderAccess: updatedAccess });
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="view">
                                  <div className="flex items-center gap-2">
                                    <Eye className="w-4 h-4" />
                                    View Only
                                  </div>
                                </SelectItem>
                                <SelectItem value="edit">
                                  <div className="flex items-center gap-2">
                                    <Edit className="w-4 h-4" />
                                    Edit Access
                                  </div>
                                </SelectItem>
                                <SelectItem value="admin">
                                  <div className="flex items-center gap-2">
                                    <Shield className="w-4 h-4" />
                                    Admin Access
                                  </div>
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Dashboard Sections</Label>
                            <div className="flex flex-wrap gap-1">
                              {access.dashboardSections.map(section => (
                                <Badge key={section} variant="outline" className="text-xs">
                                  {section}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="integrations" className="space-y-6">
              {/* API Integrations */}
              <div className="space-y-4">
                <h3 className="font-medium">External System Integrations</h3>
                
                <Card className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Integration Name</Label>
                      <Input
                        placeholder="e.g., Sales CRM"
                        value={newIntegrationName}
                        onChange={(e) => setNewIntegrationName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>API Endpoint</Label>
                      <Input
                        placeholder="https://api.example.com/data"
                        value={newIntegrationEndpoint}
                        onChange={(e) => setNewIntegrationEndpoint(e.target.value)}
                      />
                    </div>
                    <div className="flex items-end">
                      <Button onClick={addIntegrationAPI} className="w-full">
                        Add Integration
                      </Button>
                    </div>
                  </div>
                </Card>

                {data.performanceMonitoring?.integrationApis && data.performanceMonitoring.integrationApis.length > 0 && (
                  <div className="space-y-3">
                    {data.performanceMonitoring.integrationApis.map((integration, index) => (
                      <Card key={index} className="p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="font-medium">{integration.name}</div>
                            <div className="text-sm text-muted-foreground font-mono">
                              {integration.endpoint}
                            </div>
                            <Badge variant="outline" className="mt-2">
                              {integration.authType}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="bg-green-100 text-green-800">
                              Connected
                            </Badge>
                            <Button variant="ghost" size="sm">
                              <Settings className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>

              {/* Data Sync Status */}
              <div className="space-y-4">
                <h3 className="font-medium">Data Synchronization</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Database className="w-4 h-4 text-blue-600" />
                      <span className="font-medium">IGL Nexus</span>
                    </div>
                    <div className="text-sm text-muted-foreground">Asset data sync</div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800 mt-2">
                      Active
                    </Badge>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-purple-600" />
                      <span className="font-medium">Revenue Tracking</span>
                    </div>
                    <div className="text-sm text-muted-foreground">Payment data sync</div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800 mt-2">
                      Active
                    </Badge>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-4 h-4 text-orange-600" />
                      <span className="font-medium">Party Management</span>
                    </div>
                    <div className="text-sm text-muted-foreground">Stakeholder data sync</div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800 mt-2">
                      Active
                    </Badge>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {data.performanceMonitoring?.dashboardEnabled && (
        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-purple-900">Performance Monitoring Active</span>
            </div>
            <p className="text-sm text-purple-600 mt-1">
              Real-time dashboard monitoring is enabled with {data.performanceMonitoring.kpiTracking?.length || 0} active KPIs
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
