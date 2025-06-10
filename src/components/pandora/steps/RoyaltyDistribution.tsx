import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { 
  Coins, TrendingUp, Users, PieChart, Calculator, 
  Plus, X, CheckCircle, ArrowDown, DollarSign
} from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';
import { toast } from 'sonner';

interface RoyaltyDistributionProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const RoyaltyDistribution: React.FC<RoyaltyDistributionProps> = ({
  data,
  updateData
}) => {
  const [newWaterfallLevel, setNewWaterfallLevel] = useState({
    priority: 1,
    description: '',
    percentage: 0,
    recipient: ''
  });

  const distributionMethods = [
    { value: 'waterfall', label: 'Waterfall Distribution' },
    { value: 'proportional', label: 'Proportional Split' },
    { value: 'tiered', label: 'Tiered Distribution' },
    { value: 'performance-based', label: 'Performance-Based' }
  ];

  const addWaterfallLevel = () => {
    if (!newWaterfallLevel.description || !newWaterfallLevel.recipient) {
      toast.error('Please fill all waterfall level fields');
      return;
    }
    
    const currentLevels = data.waterfallLevels || [];
    updateData({ 
      waterfallLevels: [...currentLevels, { 
        ...newWaterfallLevel, 
        id: Date.now().toString() 
      }] 
    });
    
    setNewWaterfallLevel({
      priority: currentLevels.length + 2,
      description: '',
      percentage: 0,
      recipient: ''
    });
    
    toast.success('Waterfall level added');
  };

  const removeWaterfallLevel = (id: string) => {
    const currentLevels = data.waterfallLevels || [];
    const updatedLevels = currentLevels.filter(level => level.id !== id);
    updateData({ waterfallLevels: updatedLevels });
  };

  const calculateRemainingPercentage = () => {
    const currentLevels = data.waterfallLevels || [];
    const totalAllocated = currentLevels.reduce((sum, level) => sum + level.percentage, 0);
    return Math.max(0, 100 - totalAllocated);
  };

  const parties = data.parties || [];
  const platformParties = parties.filter(party => party.role === 'platform');
  const influencerParties = parties.filter(party => party.role === 'influencer');

  return (
    <div className="space-y-6">
      {/* Distribution Method */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PieChart className="w-5 h-5 text-blue-600" />
            Distribution Method & Structure
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure how royalties are distributed among parties
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="distribution-method">Distribution Method</Label>
              <Select 
                value={data.distributionMethod || ''} 
                onValueChange={(value) => updateData({ distributionMethod: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  {distributionMethods.map(method => (
                    <SelectItem key={method.value} value={method.value}>
                      {method.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="distribution-frequency">Distribution Frequency</Label>
              <Select 
                value={data.distributionFrequency || ''} 
                onValueChange={(value) => updateData({ distributionFrequency: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="real-time">Real-time</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="auto-distribution"
              checked={Boolean(data.automaticDistribution)}
              onCheckedChange={(checked) => updateData({ automaticDistribution: Boolean(checked) })}
            />
            <Label htmlFor="auto-distribution" className="text-sm">
              Enable automatic distribution based on smart contract rules
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Platform Fee Configuration */}
      {platformParties.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-green-600" />
              Platform Fee Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="platform-fee">Platform Fee Percentage</Label>
                <div className="space-y-2">
                  <Slider
                    value={[data.platformFeePercentage || 0]}
                    onValueChange={(value) => updateData({ platformFeePercentage: value[0] })}
                    max={30}
                    step={0.5}
                    className="w-full"
                  />
                  <div className="text-sm text-muted-foreground">
                    {data.platformFeePercentage || 0}% platform fee
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fee-priority">Fee Priority</Label>
                <Select 
                  value={data.feePriority || ''} 
                  onValueChange={(value) => updateData({ feePriority: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="first">First Priority (off the top)</SelectItem>
                    <SelectItem value="proportional">Proportional with others</SelectItem>
                    <SelectItem value="last">Last Priority (after costs)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Waterfall Distribution Levels */}
      {data.distributionMethod === 'waterfall' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-600" />
              Waterfall Distribution Levels
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Configure priority-based distribution levels. Remaining: {calculateRemainingPercentage()}%
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Add New Level */}
            <div className="grid grid-cols-12 gap-2 p-4 border-2 border-dashed rounded-lg">
              <div className="col-span-2">
                <Label className="text-xs">Priority</Label>
                <Input
                  type="number"
                  value={newWaterfallLevel.priority}
                  onChange={(e) => setNewWaterfallLevel(prev => ({ 
                    ...prev, 
                    priority: Number(e.target.value) 
                  }))}
                />
              </div>
              <div className="col-span-4">
                <Label className="text-xs">Description</Label>
                <Input
                  placeholder="e.g., Platform costs"
                  value={newWaterfallLevel.description}
                  onChange={(e) => setNewWaterfallLevel(prev => ({ 
                    ...prev, 
                    description: e.target.value 
                  }))}
                />
              </div>
              <div className="col-span-3">
                <Label className="text-xs">Recipient</Label>
                <Select 
                  value={newWaterfallLevel.recipient} 
                  onValueChange={(value) => setNewWaterfallLevel(prev => ({ 
                    ...prev, 
                    recipient: value 
                  }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {parties.map(party => (
                      <SelectItem key={party.id} value={party.id}>
                        {party.legalName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-2">
                <Label className="text-xs">Percentage</Label>
                <Input
                  type="number"
                  max={calculateRemainingPercentage()}
                  value={newWaterfallLevel.percentage}
                  onChange={(e) => setNewWaterfallLevel(prev => ({ 
                    ...prev, 
                    percentage: Number(e.target.value) 
                  }))}
                />
              </div>
              <div className="col-span-1 flex items-end">
                <Button onClick={addWaterfallLevel} size="sm">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Existing Levels */}
            {data.waterfallLevels && data.waterfallLevels.length > 0 && (
              <div className="space-y-2">
                <Label>Distribution Waterfall ({data.waterfallLevels.length} levels)</Label>
                {data.waterfallLevels
                  .sort((a, b) => a.priority - b.priority)
                  .map((level, index) => (
                    <div key={level.id} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{level.priority}</Badge>
                        <ArrowDown className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{level.description}</div>
                        <div className="text-sm text-muted-foreground">
                          {parties.find(p => p.id === level.recipient)?.legalName} - {level.percentage}%
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => removeWaterfallLevel(level.id)}>
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Influencer Revenue Sharing */}
      {influencerParties.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-orange-600" />
              Influencer Revenue Allocation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="influencer-base-rate">Base Influencer Rate (%)</Label>
                <div className="space-y-2">
                  <Slider
                    value={[data.influencerBaseRate || 0]}
                    onValueChange={(value) => updateData({ influencerBaseRate: value[0] })}
                    max={50}
                    step={1}
                    className="w-full"
                  />
                  <div className="text-sm text-muted-foreground">
                    {data.influencerBaseRate || 0}% base rate
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="performance-bonus">Performance Bonus Cap (%)</Label>
                <div className="space-y-2">
                  <Slider
                    value={[data.performanceBonusCap || 0]}
                    onValueChange={(value) => updateData({ performanceBonusCap: value[0] })}
                    max={20}
                    step={1}
                    className="w-full"
                  />
                  <div className="text-sm text-muted-foreground">
                    Up to {data.performanceBonusCap || 0}% bonus
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="ai-attribution"
                checked={Boolean(data.aiAttributionEnabled)}
                onCheckedChange={(checked) => updateData({ aiAttributionEnabled: Boolean(checked) })}
              />
              <Label htmlFor="ai-attribution" className="text-sm">
                Enable AI-powered attribution scoring for influencer contributions
              </Label>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Distribution Rules */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-indigo-600" />
            Advanced Distribution Rules
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="minimum-threshold">Minimum Distribution Threshold</Label>
              <Input
                id="minimum-threshold"
                type="number"
                placeholder="Minimum amount to trigger distribution"
                value={data.minimumDistributionThreshold || ''}
                onChange={(e) => updateData({ minimumDistributionThreshold: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="holdback-percentage">Holdback Percentage</Label>
              <Input
                id="holdback-percentage"
                type="number"
                max="20"
                placeholder="% held for disputes/returns"
                value={data.holdbackPercentage || ''}
                onChange={(e) => updateData({ holdbackPercentage: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="escrow-enabled"
                checked={Boolean(data.escrowEnabled)}
                onCheckedChange={(checked) => updateData({ escrowEnabled: Boolean(checked) })}
              />
              <Label htmlFor="escrow-enabled" className="text-sm">
                Use escrow for high-value transactions
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="real-time-tracking"
                checked={Boolean(data.realTimeTracking)}
                onCheckedChange={(checked) => updateData({ realTimeTracking: Boolean(checked) })}
              />
              <Label htmlFor="real-time-tracking" className="text-sm">
                Enable real-time revenue tracking
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      {data.distributionMethod && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-900">Royalty Distribution Summary</span>
            </div>
            <div className="text-sm text-green-700 space-y-1">
              <p>• Distribution method: {data.distributionMethod}</p>
              <p>• Platform fee: {data.platformFeePercentage || 0}%</p>
              <p>• Waterfall levels: {data.waterfallLevels?.length || 0}</p>
              <p>• Influencer base rate: {data.influencerBaseRate || 0}%</p>
              <p>• Automatic distribution: {data.automaticDistribution ? 'Enabled' : 'Disabled'}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
