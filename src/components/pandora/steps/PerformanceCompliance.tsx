
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { 
  Target, Brain, TrendingUp, Shield, Globe, Zap,
  CheckCircle, AlertTriangle, Settings, BarChart3
} from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';
import { toast } from 'sonner';

interface PerformanceComplianceProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const PerformanceCompliance: React.FC<PerformanceComplianceProps> = ({
  data,
  updateData
}) => {
  const [showAIForecast, setShowAIForecast] = useState(false);

  const jurisdictions = [
    'United States', 'European Union', 'United Kingdom', 'Canada', 'Australia',
    'Japan', 'Singapore', 'Hong Kong', 'Switzerland', 'New Zealand'
  ];

  const complianceTokens = [
    'GDPR Compliance', 'CCPA Compliance', 'SOX Compliance', 'HIPAA Compliance',
    'PCI DSS', 'ISO 27001', 'SOC 2', 'Privacy Shield'
  ];

  const generateAIForecast = () => {
    setShowAIForecast(true);
    toast.success("AI performance forecast generated");
  };

  const mockForecastData = {
    revenueTarget: data.revenueTarget || 500000,
    marketExpansion: 75,
    complianceScore: 92,
    territoryExpansion: ['Germany', 'France', 'Japan']
  };

  return (
    <div className="space-y-6">
      {/* AI Forecast Targets */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-600" />
              AI Forecast Targets
            </div>
            <Button onClick={generateAIForecast} variant="outline">
              <BarChart3 className="w-4 h-4 mr-2" />
              Generate Forecast
            </Button>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Set performance targets with AI-powered forecasting
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="revenue-target">Revenue Target ($)</Label>
              <Input
                id="revenue-target"
                type="number"
                value={data.revenueTarget || ''}
                onChange={(e) => updateData({ revenueTarget: Number(e.target.value) })}
                placeholder="500000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="growth-rate">Expected Growth Rate (%)</Label>
              <div className="space-y-3">
                <Slider
                  value={[data.expectedGrowthRate || 15]}
                  onValueChange={(value) => updateData({ expectedGrowthRate: value[0] })}
                  max={100}
                  step={1}
                  className="w-full"
                />
                <div className="text-center text-sm font-medium">
                  {data.expectedGrowthRate || 15}% annually
                </div>
              </div>
            </div>
          </div>

          {showAIForecast && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg bg-blue-50">
                  <div className="text-sm text-blue-600 font-medium">Forecasted Revenue</div>
                  <div className="text-2xl font-bold text-blue-900">
                    ${mockForecastData.revenueTarget.toLocaleString()}
                  </div>
                  <Progress value={85} className="mt-2" />
                </div>
                <div className="p-4 border rounded-lg bg-green-50">
                  <div className="text-sm text-green-600 font-medium">Market Expansion</div>
                  <div className="text-2xl font-bold text-green-900">
                    {mockForecastData.marketExpansion}%
                  </div>
                  <Progress value={mockForecastData.marketExpansion} className="mt-2" />
                </div>
                <div className="p-4 border rounded-lg bg-purple-50">
                  <div className="text-sm text-purple-600 font-medium">Compliance Score</div>
                  <div className="text-2xl font-bold text-purple-900">
                    {mockForecastData.complianceScore}%
                  </div>
                  <Progress value={mockForecastData.complianceScore} className="mt-2" />
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Automated Monitoring */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-600" />
            Automated Monitoring Hooks
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="revenue-monitoring"
                checked={Boolean(data.revenueMonitoring)}
                onCheckedChange={(checked) => updateData({ revenueMonitoring: Boolean(checked) })}
              />
              <Label htmlFor="revenue-monitoring" className="text-sm">
                Revenue Performance Monitoring
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="compliance-monitoring"
                checked={Boolean(data.complianceMonitoring)}
                onCheckedChange={(checked) => updateData({ complianceMonitoring: Boolean(checked) })}
              />
              <Label htmlFor="compliance-monitoring" className="text-sm">
                Compliance Status Monitoring
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="territory-monitoring"
                checked={Boolean(data.territoryMonitoring)}
                onCheckedChange={(checked) => updateData({ territoryMonitoring: Boolean(checked) })}
              />
              <Label htmlFor="territory-monitoring" className="text-sm">
                Territory Expansion Monitoring
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="performance-alerts"
                checked={Boolean(data.performanceAlerts)}
                onCheckedChange={(checked) => updateData({ performanceAlerts: Boolean(checked) })}
              />
              <Label htmlFor="performance-alerts" className="text-sm">
                Real-time Performance Alerts
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Compliance Tokens */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-600" />
            Compliance Tokens
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Select compliance standards required for this agreement
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {complianceTokens.map((token) => (
              <div key={token} className="flex items-center space-x-2">
                <Checkbox
                  id={`compliance-${token}`}
                  checked={Boolean(data.selectedComplianceTokens?.includes(token))}
                  onCheckedChange={(checked) => {
                    const current = data.selectedComplianceTokens || [];
                    if (checked) {
                      updateData({ selectedComplianceTokens: [...current, token] });
                    } else {
                      updateData({ selectedComplianceTokens: current.filter(t => t !== token) });
                    }
                  }}
                />
                <Label htmlFor={`compliance-${token}`} className="text-sm">
                  {token}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Territory Expansion */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-600" />
            Territory Expansion Triggers
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="expansion-threshold">Performance Threshold for Expansion (%)</Label>
            <div className="space-y-3">
              <Slider
                value={[data.expansionThreshold || 80]}
                onValueChange={(value) => updateData({ expansionThreshold: value[0] })}
                max={100}
                step={5}
                className="w-full"
              />
              <div className="text-center text-sm font-medium">
                {data.expansionThreshold || 80}% target achievement
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="auto-expansion"
              checked={Boolean(data.autoExpansion)}
              onCheckedChange={(checked) => updateData({ autoExpansion: Boolean(checked) })}
            />
            <Label htmlFor="auto-expansion" className="text-sm">
              Enable automatic territory expansion upon target achievement
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Jurisdictional Compliance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Real-time Legal Compliance Verification
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {jurisdictions.map((jurisdiction) => (
              <div key={jurisdiction} className="flex items-center justify-between p-3 border rounded-lg">
                <span className="font-medium">{jurisdiction}</span>
                <Badge variant="default" className="text-green-600">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Verified
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card className="bg-purple-50 border-purple-200">
        <CardContent className="pt-6">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-5 h-5 text-purple-600" />
            <span className="font-medium text-purple-900">Performance & Compliance Summary</span>
          </div>
          <div className="text-sm text-purple-700 space-y-1">
            <p>• Revenue target: ${data.revenueTarget?.toLocaleString() || 'Not set'}</p>
            <p>• Growth rate: {data.expectedGrowthRate || 15}% annually</p>
            <p>• {data.selectedComplianceTokens?.length || 0} compliance standards selected</p>
            <p>• Territory expansion: {data.autoExpansion ? 'Automated' : 'Manual'}</p>
            <p>• Monitoring: {[data.revenueMonitoring, data.complianceMonitoring, data.territoryMonitoring, data.performanceAlerts].filter(Boolean).length}/4 enabled</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
