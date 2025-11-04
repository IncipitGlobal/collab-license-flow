import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Coins, TrendingDown, Plus, Trash2, CheckCircle, AlertCircle } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';
import { Progress } from '@/components/ui/progress';

interface RoyaltyDistributionProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

export const RoyaltyDistribution: React.FC<RoyaltyDistributionProps> = ({ data, updateData }) => {
  const [newPriority, setNewPriority] = useState({ partyId: '', priority: 1, percentage: 0 });

  const parties = data.parties || [];
  const distributions = data.distributionPriorities || [];

  const addDistribution = () => {
    if (newPriority.partyId && newPriority.percentage > 0) {
      updateData({
        distributionPriorities: [...distributions, { ...newPriority }]
      });
      setNewPriority({ partyId: '', priority: 1, percentage: 0 });
    }
  };

  const removeDistribution = (index: number) => {
    const updated = distributions.filter((_, i) => i !== index);
    updateData({ distributionPriorities: updated });
  };

  const updateDistribution = (index: number, field: string, value: any) => {
    const updated = [...distributions];
    updated[index] = { ...updated[index], [field]: value };
    updateData({ distributionPriorities: updated });
  };

  const totalPercentage = distributions.reduce((sum, dist) => sum + dist.percentage, 0);
  const isValid = Math.abs(totalPercentage - 100) < 0.01;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Coins className="w-5 h-5 text-yellow-600" />
            Multi-Party Revenue Distribution
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Configure how royalty payments are split among all parties involved in the licensing agreement.
          </p>

          <div className="flex items-center justify-between p-4 border rounded-lg bg-accent/30">
            <div>
              <Label className="text-sm font-medium">Enable Waterfall Distribution</Label>
              <p className="text-xs text-muted-foreground mt-1">
                Pay parties in priority order until thresholds are met
              </p>
            </div>
            <Switch
              checked={data.waterfallEnabled || false}
              onCheckedChange={(checked) => updateData({ waterfallEnabled: checked })}
            />
          </div>

          {data.waterfallEnabled && (
            <div>
              <Label>Minimum Distribution Amount (USD)</Label>
              <Input
                type="number"
                placeholder="1000"
                value={data.minimumDistributionAmount || ''}
                onChange={(e) => updateData({ minimumDistributionAmount: parseFloat(e.target.value) })}
                className="mt-2"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Minimum amount before distribution is triggered
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-green-600" />
            Distribution Configuration
            <Badge variant={isValid ? "default" : "destructive"} className="ml-auto">
              {totalPercentage.toFixed(1)}% Allocated
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Progress value={Math.min(totalPercentage, 100)} className="h-2" />

          {distributions.length > 0 && (
            <div className="space-y-3">
              {distributions.map((dist, index) => {
                const party = parties.find(p => p.id === dist.partyId);
                return (
                  <div key={index} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="font-medium">
                          {party?.legalName || dist.partyId}
                        </Label>
                        <Badge variant="outline" className="ml-2">
                          Priority {dist.priority}
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeDistribution(index)}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label className="text-xs">Priority Level</Label>
                        <Input
                          type="number"
                          min="1"
                          value={dist.priority}
                          onChange={(e) => updateDistribution(index, 'priority', parseInt(e.target.value))}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Percentage</Label>
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          value={dist.percentage}
                          onChange={(e) => updateDistribution(index, 'percentage', parseFloat(e.target.value))}
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <Card className="bg-accent/30">
            <CardHeader>
              <CardTitle className="text-sm">Add Distribution Rule</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label className="text-xs">Select Party</Label>
                <select
                  className="w-full mt-1 p-2 border rounded-md bg-background"
                  value={newPriority.partyId}
                  onChange={(e) => setNewPriority({ ...newPriority, partyId: e.target.value })}
                >
                  <option value="">Choose a party...</option>
                  {parties.map(party => (
                    <option key={party.id} value={party.id}>
                      {party.legalName} ({party.role})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs">Priority</Label>
                  <Input
                    type="number"
                    min="1"
                    value={newPriority.priority}
                    onChange={(e) => setNewPriority({ ...newPriority, priority: parseInt(e.target.value) })}
                  />
                </div>
                <div>
                  <Label className="text-xs">Percentage</Label>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={newPriority.percentage}
                    onChange={(e) => setNewPriority({ ...newPriority, percentage: parseFloat(e.target.value) })}
                  />
                </div>
              </div>
              <Button onClick={addDistribution} className="w-full" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Distribution Rule
              </Button>
            </CardContent>
          </Card>

          {!isValid && distributions.length > 0 && (
            <Card className="bg-amber-50 border-amber-200">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 text-amber-700">
                  <AlertCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">
                    Distribution percentages must total 100%. Current total: {totalPercentage.toFixed(1)}%
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          {isValid && distributions.length > 0 && (
            <Card className="bg-green-50 border-green-200">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 text-green-700">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">
                    Distribution configuration is valid ({distributions.length} parties)
                  </span>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
