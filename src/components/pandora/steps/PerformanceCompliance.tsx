import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, Shield, AlertTriangle, Target, CheckCircle, 
  Bell, BarChart3, Plus, X, Eye, Globe, Users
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
  const [newComplianceToken, setNewComplianceToken] = useState('');

  const complianceTokens = [
    'GDPR Compliance', 'CCPA Compliance', 'SOX Compliance', 'HIPAA Compliance',
    'PCI DSS', 'ISO 27001', 'SOC 2', 'COPPA Compliance', 'Data Localization',
    'Financial Regulations', 'Content Standards', 'Age Verification',
    'Accessibility Standards', 'Environmental Standards', 'Labor Standards'
  ];

  const performanceMetricsList = [
    'Revenue Growth', 'Market Share', 'Customer Satisfaction', 'Brand Awareness',
    'Engagement Rate', 'Conversion Rate', 'Quality Score', 'Compliance Score'
  ];

  const addComplianceToken = () => {
    if (!newComplianceToken) return;
    const currentTokens = data.selectedComplianceTokens || [];
    if (currentTokens.includes(newComplianceToken)) {
      toast.error('Compliance token already added');
      return;
    }
    updateData({ selectedComplianceTokens: [...currentTokens, newComplianceToken] });
    setNewComplianceToken('');
    toast.success('Compliance token added');
  };

  const removeComplianceToken = (token: string) => {
    const currentTokens = data.selectedComplianceTokens || [];
    const updatedTokens = currentTokens.filter(t => t !== token);
    updateData({ selectedComplianceTokens: updatedTokens });
  };

  const calculateComplianceScore = () => {
    const tokens = data.selectedComplianceTokens?.length || 0;
    const monitoring = [
      data.revenueMonitoring,
      data.complianceMonitoring,
      data.territoryMonitoring,
      data.performanceAlerts
    ].filter(Boolean).length;
    
    return Math.min(100, (tokens * 10) + (monitoring * 15));
  };

  return (
    <div className="space-y-6">
      {/* Performance Targets */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-600" />
            Performance Targets & KPIs
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Set measurable performance targets and key performance indicators
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="revenue-target">Revenue Target</Label>
              <Input
                id="revenue-target"
                type="number"
                placeholder="Enter target amount"
                value={data.revenueTarget || ''}
                onChange={(e) => updateData({ revenueTarget: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="growth-rate">Expected Growth Rate (%)</Label>
              <Input
                id="growth-rate"
                type="number"
                max="100"
                placeholder="e.g., 15"
                value={data.expectedGrowthRate || ''}
                onChange={(e) => updateData({ expectedGrowthRate: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="performance-period">Performance Evaluation Period</Label>
            <Select 
              value={data.performanceEvaluationPeriod || ''} 
              onValueChange={(value) => updateData({ performanceEvaluationPeriod: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select evaluation period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="quarterly">Quarterly</SelectItem>
                <SelectItem value="semi-annual">Semi-Annual</SelectItem>
                <SelectItem value="annual">Annual</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="performance-metrics">Key Performance Metrics</Label>
            <Textarea
              id="performance-metrics"
              placeholder="Describe specific metrics to track (e.g., units sold, market penetration, customer satisfaction scores...)"
              value={Array.isArray(data.performanceMetrics) ? data.performanceMetrics.join(', ') : (data.performanceMetrics || '')}
              onChange={(e) => updateData({ performanceMetrics: e.target.value.split(', ').filter(m => m.trim()) })}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Monitoring & Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-green-600" />
            Real-time Monitoring & Alerts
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
                Enable real-time revenue monitoring
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="compliance-monitoring"
                checked={Boolean(data.complianceMonitoring)}
                onCheckedChange={(checked) => updateData({ complianceMonitoring: Boolean(checked) })}
              />
              <Label htmlFor="compliance-monitoring" className="text-sm">
                Enable compliance monitoring
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="territory-monitoring"
                checked={Boolean(data.territoryMonitoring)}
                onCheckedChange={(checked) => updateData({ territoryMonitoring: Boolean(checked) })}
              />
              <Label htmlFor="territory-monitoring" className="text-sm">
                Monitor territory restrictions
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="performance-alerts"
                checked={Boolean(data.performanceAlerts)}
                onCheckedChange={(checked) => updateData({ performanceAlerts: Boolean(checked) })}
              />
              <Label htmlFor="performance-alerts" className="text-sm">
                Enable performance alerts
              </Label>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="alert-thresholds">Alert Threshold Configuration</Label>
            <Textarea
              id="alert-thresholds"
              placeholder="Define when alerts should trigger (e.g., revenue drops 20%, compliance violations, territory breaches...)"
              value={data.alertThresholds || ''}
              onChange={(e) => updateData({ alertThresholds: e.target.value })}
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Compliance Tokens */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-purple-600" />
            Compliance Requirements & Tokens
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Select regulatory and compliance standards that must be maintained
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Select value={newComplianceToken} onValueChange={setNewComplianceToken}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Select compliance standard" />
              </SelectTrigger>
              <SelectContent>
                {complianceTokens.map(token => (
                  <SelectItem key={token} value={token}>
                    {token}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={addComplianceToken} disabled={!newComplianceToken}>
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>

          {data.selectedComplianceTokens && data.selectedComplianceTokens.length > 0 && (
            <div className="space-y-2">
              <Label>Required Compliance Standards ({data.selectedComplianceTokens.length})</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {data.selectedComplianceTokens.map((token, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-purple-600" />
                      <span className="font-medium">{token}</span>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => removeComplianceToken(token)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="p-4 bg-purple-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="w-4 h-4 text-purple-600" />
              <span className="font-medium text-purple-900">Compliance Score</span>
            </div>
            <Progress value={calculateComplianceScore()} className="mb-2" />
            <p className="text-sm text-purple-700">
              Current compliance coverage: {calculateComplianceScore()}%
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Territory Expansion */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-orange-600" />
            Territory Expansion Rules
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="expansion-threshold">Performance Threshold for Expansion (%)</Label>
              <Input
                id="expansion-threshold"
                type="number"
                max="100"
                placeholder="e.g., 80"
                value={data.expansionThreshold || ''}
                onChange={(e) => updateData({ expansionThreshold: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="expansion-review">Expansion Review Period</Label>
              <Select 
                value={data.expansionReviewPeriod || ''} 
                onValueChange={(value) => updateData({ expansionReviewPeriod: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="6-months">6 Months</SelectItem>
                  <SelectItem value="annual">Annual</SelectItem>
                  <SelectItem value="bi-annual">Bi-Annual</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="auto-expansion"
              checked={Boolean(data.autoExpansion)}
              onCheckedChange={(checked) => updateData({ autoExpansion: Boolean(checked) })}
            />
            <Label htmlFor="auto-expansion" className="text-sm">
              Enable automatic territory expansion based on performance
            </Label>
          </div>

          <div className="space-y-2">
            <Label htmlFor="expansion-criteria">Expansion Criteria</Label>
            <Textarea
              id="expansion-criteria"
              placeholder="Define specific criteria for territory expansion (e.g., revenue targets, market penetration, compliance scores...)"
              value={data.expansionCriteria || ''}
              onChange={(e) => updateData({ expansionCriteria: e.target.value })}
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Performance Incentives */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
            Performance Incentives & Penalties
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bonus-threshold">Performance Bonus Threshold (%)</Label>
              <Input
                id="bonus-threshold"
                type="number"
                max="100"
                placeholder="e.g., 110"
                value={data.bonusThreshold || ''}
                onChange={(e) => updateData({ bonusThreshold: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="penalty-threshold">Performance Penalty Threshold (%)</Label>
              <Input
                id="penalty-threshold"
                type="number"
                max="100"
                placeholder="e.g., 70"
                value={data.penaltyThreshold || ''}
                onChange={(e) => updateData({ penaltyThreshold: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="incentive-structure">Incentive Structure</Label>
            <Textarea
              id="incentive-structure"
              placeholder="Define bonus and penalty structures (e.g., +5% royalty for exceeding targets, -2% for underperformance...)"
              value={data.incentiveStructure || ''}
              onChange={(e) => updateData({ incentiveStructure: e.target.value })}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      {(data.revenueTarget || data.selectedComplianceTokens?.length) && (
        <Card className="bg-indigo-50 border-indigo-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-indigo-600" />
              <span className="font-medium text-indigo-900">Performance & Compliance Summary</span>
            </div>
            <div className="text-sm text-indigo-700 space-y-1">
              <p>• Revenue target: {data.revenueTarget ? `$${data.revenueTarget}` : 'Not set'}</p>
              <p>• Expected growth: {data.expectedGrowthRate || 0}%</p>
              <p>• Compliance tokens: {data.selectedComplianceTokens?.length || 0}</p>
              <p>• Auto expansion: {data.autoExpansion ? 'Enabled' : 'Disabled'}</p>
              <p>• Monitoring enabled: {[data.revenueMonitoring, data.complianceMonitoring, data.territoryMonitoring, data.performanceAlerts].filter(Boolean).length}/4</p>
              <p>• Compliance score: {calculateComplianceScore()}%</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
