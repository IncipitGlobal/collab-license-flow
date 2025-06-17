
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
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
  Shield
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

  const updatePerformanceData = (updates: any) => {
    updateData({
      performanceMonitoring: {
        ...data.performanceMonitoring,
        ...updates
      }
    });
  };

  const addKPI = () => {
    if (newKPI.trim()) {
      const currentKPIs = data.performanceMonitoring?.kpiTracking || [];
      updatePerformanceData({
        kpiTracking: [...currentKPIs, newKPI.trim()]
      });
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

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-purple-600" />
            Performance Monitoring Dashboard
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure real-time monitoring, KPI tracking, and automated reporting for your agreement
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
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

          {/* KPI Tracking */}
          <div className="space-y-4">
            <h3 className="font-medium">Key Performance Indicators</h3>
            
            <div className="flex gap-2">
              <Input
                placeholder="Add new KPI..."
                value={newKPI}
                onChange={(e) => setNewKPI(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addKPI()}
              />
              <Button onClick={addKPI} size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {data.performanceMonitoring?.kpiTracking && data.performanceMonitoring.kpiTracking.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {data.performanceMonitoring.kpiTracking.map((kpi, index) => (
                  <Badge key={index} variant="outline" className="flex items-center gap-1">
                    {kpi}
                    <X 
                      className="w-3 h-3 cursor-pointer" 
                      onClick={() => removeKPI(index)}
                    />
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Alert Thresholds */}
          <div className="space-y-4">
            <h3 className="font-medium">Alert Thresholds</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="font-medium">Revenue Target</span>
                </div>
                <Input
                  type="number"
                  placeholder="Alert threshold"
                  value={data.performanceMonitoring?.alertThresholds?.revenue || ''}
                  onChange={(e) => updatePerformanceData({
                    alertThresholds: {
                      ...data.performanceMonitoring?.alertThresholds,
                      revenue: Number(e.target.value)
                    }
                  })}
                />
              </Card>

              <Card className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-yellow-600" />
                  <span className="font-medium">Compliance Score</span>
                </div>
                <Input
                  type="number"
                  placeholder="Minimum score"
                  value={data.performanceMonitoring?.alertThresholds?.compliance || ''}
                  onChange={(e) => updatePerformanceData({
                    alertThresholds: {
                      ...data.performanceMonitoring?.alertThresholds,
                      compliance: Number(e.target.value)
                    }
                  })}
                />
              </Card>

              <Card className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="w-4 h-4 text-blue-600" />
                  <span className="font-medium">Performance</span>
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
              </Card>
            </div>
          </div>

          {/* Stakeholder Access */}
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
        </CardContent>
      </Card>
    </div>
  );
};
