
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { 
  Bell,
  Eye,
  CheckCircle,
  Clock,
  Target
} from 'lucide-react';

interface Alert {
  id: string;
  type: string;
  severity: 'high' | 'medium' | 'low';
  title: string;
  message: string;
  timestamp: string;
  resolved: boolean;
}

interface PerformanceAlertsProps {
  alerts: Alert[];
  alertsEnabled: boolean;
  onToggleAlerts: (enabled: boolean) => void;
}

export const PerformanceAlerts: React.FC<PerformanceAlertsProps> = ({
  alerts,
  alertsEnabled,
  onToggleAlerts
}) => {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);

  const handleResolveAlert = (alertId: string) => {
    console.log('Resolving alert:', alertId);
    // Implementation for resolving alert
  };

  const handleViewAlert = (alert: Alert) => {
    setSelectedAlert(alert);
    console.log('Viewing alert:', alert);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Alert Management</h3>
          <p className="text-sm text-muted-foreground">
            Configure intelligent alerts and notifications for key performance indicators
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Label>Real-time Alerts</Label>
          <Switch checked={alertsEnabled} onCheckedChange={onToggleAlerts} />
        </div>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <Card key={alert.id} className={`border-l-4 ${
            alert.severity === 'high' ? 'border-l-red-500' :
            alert.severity === 'medium' ? 'border-l-yellow-500' : 'border-l-blue-500'
          }`}>
            <CardContent className="pt-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant={
                      alert.severity === 'high' ? 'destructive' :
                      alert.severity === 'medium' ? 'secondary' : 'default'
                    }>
                      {alert.severity}
                    </Badge>
                    <h4 className="font-medium">{alert.title}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">{alert.message}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {alert.timestamp}
                    </span>
                    <span className="flex items-center gap-1">
                      <Target className="w-3 h-3" />
                      {alert.type}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleViewAlert(alert)}>
                    <Eye className="w-3 h-3 mr-1" />
                    View
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleResolveAlert(alert.id)}>
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Resolve
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Alert Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Revenue Threshold Alert</Label>
              <div className="flex gap-2">
                <Input placeholder="Amount" type="number" />
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Condition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="above">Above</SelectItem>
                    <SelectItem value="below">Below</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Compliance Score Alert</Label>
              <div className="flex gap-2">
                <Input placeholder="Percentage" type="number" />
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Condition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="above">Above</SelectItem>
                    <SelectItem value="below">Below</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <Button>
            <Bell className="w-4 h-4 mr-2" />
            Save Alert Settings
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
