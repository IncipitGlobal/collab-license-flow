
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  TrendingDown,
  Activity,
  RefreshCw,
  Download,
  Globe,
  CheckCircle,
  DollarSign,
  Shield
} from 'lucide-react';

interface KPIMetric {
  id: string;
  name: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  status: 'good' | 'warning' | 'error';
  target: string;
  progress: number;
}

interface TerritoryData {
  region: string;
  revenue: number;
  growth: number;
  compliance: number;
  partners: number;
}

interface PerformanceDashboardProps {
  kpiMetrics: KPIMetric[];
  territoryPerformance: TerritoryData[];
}

export const PerformanceDashboard: React.FC<PerformanceDashboardProps> = ({
  kpiMetrics,
  territoryPerformance
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="text-green-600">
            <Activity className="w-3 h-3 mr-1" />
            Live Dashboard
          </Badge>
          <span className="text-sm text-muted-foreground">
            Last updated: {new Date().toLocaleTimeString()}
          </span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* KPI Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {kpiMetrics.map((kpi) => (
          <Card key={kpi.id} className="relative overflow-hidden">
            <div className={`absolute top-0 left-0 right-0 h-1 ${
              kpi.status === 'good' ? 'bg-green-500' : 
              kpi.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
            }`} />
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{kpi.name}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold">{kpi.value}</span>
                    <Badge variant={kpi.trend === 'up' ? 'default' : 'destructive'} className="text-xs">
                      {kpi.trend === 'up' ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                      {kpi.change}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Target: {kpi.target}</div>
                  <Progress value={kpi.progress} className="w-16 h-2 mt-1" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Territory Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-600" />
            Territory Performance Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {territoryPerformance.map((territory) => (
              <div key={territory.region} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div>
                    <h4 className="font-medium">{territory.region}</h4>
                    <p className="text-sm text-muted-foreground">{territory.partners} active partners</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-lg font-bold">${territory.revenue.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">Revenue</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-600">+{territory.growth}%</div>
                    <div className="text-xs text-muted-foreground">Growth</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold">{territory.compliance}%</div>
                    <div className="text-xs text-muted-foreground">Compliance</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Real-time Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-green-600" />
            Real-time Activity Feed
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <div className="flex-1">
                <p className="text-sm font-medium">New partnership activated in Germany</p>
                <p className="text-xs text-muted-foreground">2 minutes ago</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <DollarSign className="w-5 h-5 text-blue-600" />
              <div className="flex-1">
                <p className="text-sm font-medium">Revenue milestone reached: $280K</p>
                <p className="text-xs text-muted-foreground">15 minutes ago</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
              <Shield className="w-5 h-5 text-orange-600" />
              <div className="flex-1">
                <p className="text-sm font-medium">Compliance audit completed for EMEA region</p>
                <p className="text-xs text-muted-foreground">1 hour ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
