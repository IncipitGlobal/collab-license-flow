import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { BarChart3, Plus, Trash2, Bell, Activity, CheckCircle, AlertTriangle, XCircle, RefreshCw, PlayCircle, Settings, FileText } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';
import { Progress } from '@/components/ui/progress';
import { useSLAMonitoring } from '@/hooks/useSLAMonitoring';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { NotificationPreferences } from '@/components/sla/NotificationPreferences';
import { WebhookConfiguration } from '@/components/sla/WebhookConfiguration';
import { ViolationResolution } from '@/components/sla/ViolationResolution';
import { EscalationWorkflows } from '@/components/sla/EscalationWorkflows';
import { NotificationStatistics } from '@/components/sla/NotificationStatistics';
import { SLAReportGenerator } from '@/components/sla/SLAReportGenerator';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface MonitoringDashboardProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

export const MonitoringDashboard: React.FC<MonitoringDashboardProps> = ({ data, updateData }) => {
  const [newKPI, setNewKPI] = useState({ metric: '', target: 0 });
  const [newAlert, setNewAlert] = useState({ metric: '', threshold: 0 });
  const [agreementId, setAgreementId] = useState<string | null>(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [isCheckingConditions, setIsCheckingConditions] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);

  const kpis = data.kpiTargets || [];
  const alerts = data.alertThresholds || {};

  const { violations, metrics, conditionStatuses, isLoading, recordMetric, resolveViolation, createCondition } = 
    useSLAMonitoring(agreementId);

  // Initialize agreement in database when monitoring is enabled
  useEffect(() => {
    if (data.monitoringEnabled && !agreementId && data.agreementHash) {
      initializeAgreement();
    }
  }, [data.monitoringEnabled, data.agreementHash]);

  const initializeAgreement = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data: agreement, error } = await supabase
      .from('sla_agreements')
      .insert({
        user_id: user.id,
        agreement_data: data as any,
        status: 'active',
        agreement_hash: data.agreementHash || null
      })
      .select()
      .single();

    if (agreement && !error) {
      setAgreementId(agreement.id);
      
      // Create initial conditions for KPIs
      kpis.forEach(kpi => {
        createCondition('kpi_target', {
          metric: kpi.metric,
          target: kpi.target
        });
      });

      toast.success('Live monitoring activated');
    }
  };

  const addKPI = () => {
    if (newKPI.metric && newKPI.target > 0) {
      updateData({
        kpiTargets: [...kpis, { ...newKPI, current: 0 }]
      });
      
      // Create monitoring condition
      if (agreementId) {
        createCondition('kpi_target', {
          metric: newKPI.metric,
          target: newKPI.target
        });
      }
      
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

  const checkConditionsNow = async () => {
    setIsCheckingConditions(true);
    try {
      const { data: result, error } = await supabase.functions.invoke('check-sla-conditions', {
        body: { manual: true, agreementId }
      });

      if (error) {
        throw error;
      }

      toast.success('Condition check completed', {
        description: `Checked ${result?.checked || 0} conditions`
      });
    } catch (error) {
      console.error('Error checking conditions:', error);
      toast.error('Failed to check conditions');
    } finally {
      setIsCheckingConditions(false);
    }
  };

  const simulateCurrentValues = async () => {
    const updated = kpis.map(kpi => ({
      ...kpi,
      current: Math.floor(Math.random() * kpi.target * 1.2)
    }));
    updateData({ kpiTargets: updated });

    // Record metrics in database
    if (agreementId) {
      for (const kpi of updated) {
        await recordMetric(kpi.metric, kpi.current || 0, 'simulated');
      }
    }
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

          {/* Manual Condition Check Button */}
          <div className="flex items-center gap-3 p-4 border rounded-lg bg-blue-50 border-blue-200">
            <div className="flex-1">
              <Label className="text-sm font-medium text-blue-900">Manual Compliance Check</Label>
              <p className="text-xs text-blue-700 mt-1">
                Trigger an immediate SLA compliance check on all active conditions
              </p>
            </div>
            <Button 
              onClick={checkConditionsNow} 
              disabled={isCheckingConditions}
              variant="default"
              className="gap-2"
            >
              {isCheckingConditions ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Checking...
                </>
              ) : (
                <>
                  <PlayCircle className="w-4 h-4" />
                  Check Now
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {data.monitoringEnabled && (
        <>
          {/* Live Violations Panel */}
          {violations.length > 0 && (
            <Card className="border-destructive bg-destructive/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                  <AlertTriangle className="w-5 h-5" />
                  Active Violations ({violations.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {violations.map((violation) => (
                  <Card key={violation.id} className="bg-background">
                    <CardContent className="pt-4">
                      <div className="flex flex-col gap-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant={
                                violation.severity === 'critical' ? 'destructive' :
                                violation.severity === 'material' ? 'secondary' : 'default'
                              }>
                                {violation.severity}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {new Date(violation.detected_at).toLocaleString()}
                              </span>
                            </div>
                            <p className="text-sm font-medium mb-1">{violation.violation_description}</p>
                            {violation.remediation_deadline && (
                              <p className="text-xs text-muted-foreground">
                                Remediation deadline: {new Date(violation.remediation_deadline).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                        </div>
                        <ViolationResolution 
                          violation={{
                            id: violation.id,
                            violation_description: violation.violation_description,
                            severity: violation.severity || 'minor',
                            detected_at: violation.detected_at || new Date().toISOString(),
                            remediation_deadline: violation.remediation_deadline,
                            is_resolved: violation.is_resolved || false
                          }}
                          onResolved={() => resolveViolation(violation.id)}
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-primary" />
                  Live Notifications
                </CardTitle>
                <Dialog open={showPreferences} onOpenChange={setShowPreferences}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Settings className="w-4 h-4" />
                      Preferences
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Notification Settings</DialogTitle>
                    </DialogHeader>
                    <Tabs defaultValue="preferences" className="w-full">
                      <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="preferences">Preferences</TabsTrigger>
                        <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
                        <TabsTrigger value="escalation">Escalation</TabsTrigger>
                        <TabsTrigger value="statistics">Statistics</TabsTrigger>
                      </TabsList>
                      <TabsContent value="preferences" className="mt-4">
                        <NotificationPreferences />
                      </TabsContent>
                      <TabsContent value="webhooks" className="mt-4">
                        <WebhookConfiguration />
                      </TabsContent>
                      <TabsContent value="escalation" className="mt-4">
                        <EscalationWorkflows />
                      </TabsContent>
                      <TabsContent value="statistics" className="mt-4">
                        <NotificationStatistics />
                      </TabsContent>
                    </Tabs>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <Label className="text-sm font-medium">Real-time Alerts</Label>
                  <p className="text-xs text-muted-foreground mt-1">
                    Receive instant notifications for violations and threshold breaches
                  </p>
                </div>
                <Switch
                  checked={notificationsEnabled}
                  onCheckedChange={setNotificationsEnabled}
                />
              </div>
              
              {notificationsEnabled && (
                <div className="space-y-2 p-3 bg-accent/30 rounded-lg">
                  <p className="text-xs font-medium">Active notification channels:</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      In-app toasts
                    </Badge>
                    <Badge variant="outline">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Real-time updates
                    </Badge>
                    <Badge variant="outline">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Live dashboard
                    </Badge>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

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

          {/* Live Condition Status */}
          {conditionStatuses.length > 0 && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-600" />
                    Live Condition Status
                  </CardTitle>
                  <Badge variant="outline" className="gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Live
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {conditionStatuses.map((check) => (
                  <div key={check.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium text-sm">
                        {check.sla_conditions?.condition_type || 'Condition'}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        Last checked: {new Date(check.check_time).toLocaleString()}
                      </div>
                      {check.actual_value !== null && check.expected_value !== null && (
                        <div className="text-xs mt-1">
                          Actual: {check.actual_value} / Expected: {check.expected_value}
                        </div>
                      )}
                    </div>
                    <Badge variant={
                      check.status === 'met' ? 'default' :
                      check.status === 'warning' ? 'secondary' :
                      check.status === 'not_met' ? 'destructive' : 'outline'
                    }>
                      {check.status === 'met' && <CheckCircle className="w-3 h-3 mr-1" />}
                      {check.status === 'warning' && <AlertTriangle className="w-3 h-3 mr-1" />}
                      {check.status === 'not_met' && <XCircle className="w-3 h-3 mr-1" />}
                      {check.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {(kpis.length > 0 || Object.keys(alerts).length > 0) && (
            <Card className="bg-green-50 border-green-200">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-green-700">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">
                    Monitoring dashboard configured ({kpis.length} KPIs, {Object.keys(alerts).length} alerts)
                  </span>
                </div>
                {agreementId && (
                  <p className="text-xs text-green-600 mt-2">
                    ✓ Live monitoring active • Real-time notifications enabled
                  </p>
                )}
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  );
};
