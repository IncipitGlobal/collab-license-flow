import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { BarChart3, Plus, Trash2, Bell, Activity, CheckCircle } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';
import { Progress } from '@/components/ui/progress';

interface MonitoringDashboardProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

export const MonitoringDashboard: React.FC<MonitoringDashboardProps> = ({ data, updateData }) => {
  const [newKPI, setNewKPI] = useState({ metric: '', target: 0 });
  const [newAlert, setNewAlert] = useState({ metric: '', threshold: 0 });

  const kpis = data.kpiTargets || [];
  const alerts = data.alertThresholds || {};

  const addKPI = () => {
    if (newKPI.metric && newKPI.target > 0) {
      updateData({
        kpiTargets: [...kpis, { ...newKPI, current: 0 }]
      });
      setNewKPI({ metric: '', target: 0 });
    }
  };

  const removeKPI = (index: number) => {
    const updated = kpis.filter((_, i) => i !== index);
    updateData({ kpiTargets: updated });
  };

  const addAlert = () => {
    if (newAlert.metric && newAlert.threshold > 0) {
      updateData({
        alertThresholds: { ...alerts, [newAlert.metric]: newAlert.threshold }
      });
      setNewAlert({ metric: '', threshold: 0 });
    }
  };

  const removeAlert = (metric: string) => {
    const updated = { ...alerts };
    delete updated[metric];
    updateData({ alertThresholds: updated });
  };

  const simulateCurrentValues = () => {
    const updated = kpis.map(kpi => ({
      ...kpi,
      current: Math.floor(Math.random() * kpi.target * 1.2)
    }));
    updateData({ kpiTargets: updated });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-600" />
            Post-Signature Monitoring Setup
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Configure real-time monitoring for agreement performance and compliance after execution.
          </p>

          <div className="flex items-center justify-between p-4 border rounded-lg bg-accent/30">
            <div>
              <Label className="text-sm font-medium">Enable Live Monitoring</Label>
              <p className="text-xs text-muted-foreground mt-1">
                Track KPIs and receive alerts on agreement performance
              </p>
            </div>
            <Switch
              checked={data.monitoringEnabled || false}
              onCheckedChange={(checked) => updateData({ monitoringEnabled: checked })}
            />
          </div>
        </CardContent>
      </Card>

      {data.monitoringEnabled && (
        <>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-green-600" />
                  Key Performance Indicators
                </CardTitle>
                <Button variant="outline" size="sm" onClick={simulateCurrentValues}>
                  Simulate Data
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {kpis.length > 0 && (
                <div className="space-y-3">
                  {kpis.map((kpi, index) => {
                    const percentage = kpi.current ? (kpi.current / kpi.target) * 100 : 0;
                    const status = percentage >= 100 ? 'success' : percentage >= 70 ? 'warning' : 'danger';
                    return (
                      <Card key={index} className="bg-accent/20">
                        <CardContent className="pt-4">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <Label className="font-medium">{kpi.metric}</Label>
                              <p className="text-xs text-muted-foreground">
                                Target: {kpi.target.toLocaleString()}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant={status === 'success' ? 'default' : 'secondary'}>
                                {kpi.current?.toLocaleString() || 0} / {kpi.target.toLocaleString()}
                              </Badge>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeKPI(index)}
                              >
                                <Trash2 className="w-4 h-4 text-destructive" />
                              </Button>
                            </div>
                          </div>
                          <Progress value={Math.min(percentage, 100)} className="h-2" />
                          <div className="flex justify-between text-xs text-muted-foreground mt-2">
                            <span>{percentage.toFixed(1)}% of target</span>
                            <span>
                              {percentage >= 100 ? '✓ Target achieved' : 
                               percentage >= 70 ? 'On track' : 
                               'Below target'}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}

              <Card className="bg-accent/30">
                <CardContent className="pt-4">
                  <Label className="text-sm font-medium mb-3 block">Add New KPI</Label>
                  <div className="space-y-3">
                    <Input
                      placeholder="KPI name (e.g., Monthly Sales Revenue)"
                      value={newKPI.metric}
                      onChange={(e) => setNewKPI({ ...newKPI, metric: e.target.value })}
                    />
                    <Input
                      type="number"
                      placeholder="Target value"
                      value={newKPI.target || ''}
                      onChange={(e) => setNewKPI({ ...newKPI, target: parseFloat(e.target.value) })}
                    />
                    <Button onClick={addKPI} className="w-full" size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Add KPI
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-orange-600" />
                Alert Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Set thresholds to trigger automatic alerts for critical metrics.
              </p>

              {Object.keys(alerts).length > 0 && (
                <div className="space-y-2">
                  {Object.entries(alerts).map(([metric, threshold]) => (
                    <Card key={metric} className="bg-orange-50 border-orange-200">
                      <CardContent className="pt-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="font-medium">{metric}</Label>
                            <p className="text-xs text-orange-600">
                              Alert when value {'<'} {threshold}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeAlert(metric)}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              <Card className="bg-accent/30">
                <CardContent className="pt-4">
                  <Label className="text-sm font-medium mb-3 block">Add Alert Threshold</Label>
                  <div className="space-y-3">
                    <Input
                      placeholder="Metric name"
                      value={newAlert.metric}
                      onChange={(e) => setNewAlert({ ...newAlert, metric: e.target.value })}
                    />
                    <Input
                      type="number"
                      placeholder="Threshold value"
                      value={newAlert.threshold || ''}
                      onChange={(e) => setNewAlert({ ...newAlert, threshold: parseFloat(e.target.value) })}
                    />
                    <Button onClick={addAlert} className="w-full" size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Alert
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>

          {(kpis.length > 0 || Object.keys(alerts).length > 0) && (
            <Card className="bg-green-50 border-green-200">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-green-700">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">
                    Monitoring dashboard configured ({kpis.length} KPIs, {Object.keys(alerts).length} alerts)
                  </span>
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
};
