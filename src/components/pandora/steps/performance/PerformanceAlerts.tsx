
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Eye, 
  Check,
  X,
  Bell,
  Settings,
  Filter,
  Search
} from 'lucide-react';
import { Input } from '@/components/ui/input';

interface PerformanceAlertsProps {
  alerts: any[];
  alertsEnabled: boolean;
  onToggleAlerts: (enabled: boolean) => void;
}

export const PerformanceAlerts: React.FC<PerformanceAlertsProps> = ({ 
  alerts, 
  alertsEnabled, 
  onToggleAlerts 
}) => {
  const [selectedAlert, setSelectedAlert] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('all');

  const handleViewAlert = (alert: any) => {
    setSelectedAlert(alert);
  };

  const handleResolveAlert = (alertId: string) => {
    // Mock resolution logic
    console.log('Resolving alert:', alertId);
    setSelectedAlert(null);
  };

  const handleDismissAlert = (alertId: string) => {
    // Mock dismiss logic
    console.log('Dismissing alert:', alertId);
    setSelectedAlert(null);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-50 border-red-200 text-red-700';
      case 'medium': return 'bg-yellow-50 border-yellow-200 text-yellow-700';
      case 'low': return 'bg-blue-50 border-blue-200 text-blue-700';
      default: return 'bg-gray-50 border-gray-200 text-gray-700';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'medium': return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'low': return <CheckCircle className="w-4 h-4 text-blue-600" />;
      default: return <Bell className="w-4 h-4 text-gray-600" />;
    }
  };

  const alertTypes = [
    { id: 'performance', name: 'Performance', count: 3, color: 'text-green-600' },
    { id: 'compliance', name: 'Compliance', count: 2, color: 'text-yellow-600' },
    { id: 'partnership', name: 'Partnership', count: 1, color: 'text-blue-600' },
    { id: 'financial', name: 'Financial', count: 4, color: 'text-purple-600' }
  ];

  return (
    <div className="space-y-6">
      {/* Alert Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium">Real-time Alerts</span>
            <Switch checked={alertsEnabled} onCheckedChange={onToggleAlerts} />
          </div>
          <Badge variant="outline">
            {alerts.filter(a => !a.resolved).length} Active
          </Badge>
        </div>
        <Button variant="outline" size="sm">
          <Settings className="w-4 h-4 mr-2" />
          Alert Settings
        </Button>
      </div>

      {/* Alert Type Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {alertTypes.map((type) => (
          <Card key={type.id} className="text-center">
            <CardContent className="pt-6">
              <div className={`text-2xl font-bold ${type.color}`}>{type.count}</div>
              <div className="text-sm text-muted-foreground">{type.name}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search and Filter */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
          <Input
            placeholder="Search alerts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <select 
          value={filterSeverity} 
          onChange={(e) => setFilterSeverity(e.target.value)}
          className="px-3 py-2 border rounded-md"
        >
          <option value="all">All Severities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      {/* Alerts List */}
      <div className="space-y-3">
        {alerts.map((alert) => (
          <Card key={alert.id} className={`${getSeverityColor(alert.severity)} transition-all hover:shadow-md`}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {getSeverityIcon(alert.severity)}
                    <h4 className="font-medium">{alert.title}</h4>
                    <Badge variant="outline" className="text-xs">
                      {alert.type}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {alert.message}
                  </p>
                  <div className="text-xs text-muted-foreground">
                    {alert.timestamp}
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleViewAlert(alert)}
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    View
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleResolveAlert(alert.id)}
                  >
                    <Check className="w-3 h-3 mr-1" />
                    Resolve
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Alert Detail Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {getSeverityIcon(selectedAlert.severity)}
                Alert Details
                <Badge variant="outline" className="ml-auto">
                  {selectedAlert.severity} priority
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">{selectedAlert.title}</h3>
                  <p className="text-muted-foreground">{selectedAlert.message}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <strong>Type:</strong> {selectedAlert.type}
                  </div>
                  <div>
                    <strong>Severity:</strong> {selectedAlert.severity}
                  </div>
                  <div>
                    <strong>Timestamp:</strong> {selectedAlert.timestamp}
                  </div>
                  <div>
                    <strong>Status:</strong> {selectedAlert.resolved ? 'Resolved' : 'Active'}
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Recommended Actions:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Review the affected performance metrics</li>
                    <li>Check partner engagement levels</li>
                    <li>Consider adjusting licensing terms if needed</li>
                    <li>Schedule follow-up review in 7 days</li>
                  </ul>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium mb-2">Related Data:</h4>
                  <div className="text-sm space-y-1">
                    <div>Affected Territories: North America, Europe</div>
                    <div>Impact Level: Medium</div>
                    <div>Expected Resolution: 2-3 business days</div>
                  </div>
                </div>

                <div className="flex justify-between pt-4 border-t">
                  <Button 
                    variant="outline"
                    onClick={() => setSelectedAlert(null)}
                  >
                    Close
                  </Button>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline"
                      onClick={() => handleDismissAlert(selectedAlert.id)}
                    >
                      <X className="w-4 h-4 mr-2" />
                      Dismiss
                    </Button>
                    <Button 
                      onClick={() => handleResolveAlert(selectedAlert.id)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Mark Resolved
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
