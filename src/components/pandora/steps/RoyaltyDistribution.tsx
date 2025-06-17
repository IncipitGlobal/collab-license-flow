
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { 
  Coins, Plus, X, ArrowDown, Users, TrendingUp, 
  DollarSign, Percent, CheckCircle, AlertTriangle
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';
import { toast } from 'sonner';

interface RoyaltyDistributionProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const RoyaltyDistribution: React.FC<RoyaltyDistributionProps> = ({ data, updateData }) => {
  const [newWaterfallEntry, setNewWaterfallEntry] = useState({
    priority: 1,
    party: '',
    percentage: 0,
    description: ''
  });

  const [platformFee, setPlatformFee] = useState({
    baseRate: data.platformFeeStructure?.baseRate || 0,
    volumeTiers: data.platformFeeStructure?.volumeTiers || []
  });

  const [newVolumeTier, setNewVolumeTier] = useState({
    threshold: 0,
    rate: 0
  });

  const addWaterfallEntry = () => {
    if (!newWaterfallEntry.party || newWaterfallEntry.percentage <= 0) {
      toast.error('Party name and percentage are required');
      return;
    }

    const currentWaterfall = data.distributionWaterfall || [];
    const totalPercentage = currentWaterfall.reduce((sum, entry) => sum + entry.percentage, 0);
    
    if (totalPercentage + newWaterfallEntry.percentage > 100) {
      toast.error('Total percentage cannot exceed 100%');
      return;
    }

    const newEntry = {
      ...newWaterfallEntry,
      priority: currentWaterfall.length + 1
    };

    updateData({
      distributionWaterfall: [...currentWaterfall, newEntry]
    });

    setNewWaterfallEntry({
      priority: 1,
      party: '',
      percentage: 0,
      description: ''
    });

    toast.success('Waterfall entry added');
  };

  const removeWaterfallEntry = (index: number) => {
    const updatedWaterfall = (data.distributionWaterfall || []).filter((_, i) => i !== index);
    // Reorder priorities
    const reorderedWaterfall = updatedWaterfall.map((entry, i) => ({
      ...entry,
      priority: i + 1
    }));
    
    updateData({ distributionWaterfall: reorderedWaterfall });
    toast.info('Waterfall entry removed');
  };

  const addVolumeTier = () => {
    if (newVolumeTier.threshold <= 0 || newVolumeTier.rate <= 0) {
      toast.error('Valid threshold and rate are required');
      return;
    }

    const updatedTiers = [...(platformFee.volumeTiers || []), newVolumeTier].sort((a, b) => a.threshold - b.threshold);
    
    setPlatformFee({
      ...platformFee,
      volumeTiers: updatedTiers
    });

    updateData({
      platformFeeStructure: {
        ...platformFee,
        volumeTiers: updatedTiers
      }
    });

    setNewVolumeTier({ threshold: 0, rate: 0 });
    toast.success('Volume tier added');
  };

  const removeVolumeTier = (index: number) => {
    const updatedTiers = platformFee.volumeTiers?.filter((_, i) => i !== index) || [];
    
    setPlatformFee({
      ...platformFee,
      volumeTiers: updatedTiers
    });

    updateData({
      platformFeeStructure: {
        ...platformFee,
        volumeTiers: updatedTiers
      }
    });

    toast.info('Volume tier removed');
  };

  const updatePlatformBaseRate = (rate: number) => {
    const updatedStructure = {
      baseRate: rate,
      volumeTiers: platformFee.volumeTiers || []
    };

    setPlatformFee(updatedStructure);
    updateData({ platformFeeStructure: updatedStructure });
  };

  const availableParties = data.parties?.map(party => party.legalName) || [];
  const totalWaterfallPercentage = data.distributionWaterfall?.reduce((sum, entry) => sum + entry.percentage, 0) || 0;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Coins className="w-5 h-5 text-yellow-600" />
            Multi-Party Royalty Distribution
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure revenue splitting waterfall and platform fee structures
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Distribution Waterfall */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Revenue Distribution Waterfall</h3>
              <Badge variant={totalWaterfallPercentage === 100 ? "default" : "secondary"}>
                {totalWaterfallPercentage}% Allocated
              </Badge>
            </div>

            <div className="p-4 border rounded-lg space-y-4">
              <h4 className="font-medium">Add Distribution Entry</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="waterfall-party">
                    Party <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
                  </Label>
                  <Select
                    value={newWaterfallEntry.party}
                    onValueChange={(value) => setNewWaterfallEntry({ ...newWaterfallEntry, party: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select party" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableParties.map(party => (
                        <SelectItem key={party} value={party}>
                          {party}
                        </SelectItem>
                      ))}
                      <SelectItem value="Platform">Platform</SelectItem>
                      <SelectItem value="Escrow">Escrow Account</SelectItem>
                      <SelectItem value="Reserve">Reserve Fund</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="waterfall-percentage">
                    Percentage <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
                  </Label>
                  <Input
                    id="waterfall-percentage"
                    type="number"
                    min="0"
                    max={100 - totalWaterfallPercentage}
                    value={newWaterfallEntry.percentage || ''}
                    onChange={(e) => setNewWaterfallEntry({ ...newWaterfallEntry, percentage: Number(e.target.value) })}
                    placeholder="0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="waterfall-description">Description</Label>
                  <Input
                    id="waterfall-description"
                    value={newWaterfallEntry.description}
                    onChange={(e) => setNewWaterfallEntry({ ...newWaterfallEntry, description: e.target.value })}
                    placeholder="e.g., Primary royalty share"
                  />
                </div>
              </div>

              <Button onClick={addWaterfallEntry} disabled={totalWaterfallPercentage >= 100}>
                <Plus className="w-4 h-4 mr-2" />
                Add Entry
              </Button>
            </div>

            {data.distributionWaterfall && data.distributionWaterfall.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-medium">Distribution Waterfall</h4>
                {data.distributionWaterfall
                  .sort((a, b) => a.priority - b.priority)
                  .map((entry, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-medium">
                            {entry.priority}
                          </div>
                          <div>
                            <div className="font-medium">{entry.party}</div>
                            <div className="text-sm text-gray-600">{entry.description}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className="font-mono">
                            {entry.percentage}%
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeWaterfallEntry(index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      {index < data.distributionWaterfall!.length - 1 && (
                        <div className="flex justify-center mt-2">
                          <ArrowDown className="w-4 h-4 text-gray-400" />
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* Platform Fee Structure */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Platform Fee Structure</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="platform-base-rate">Base Platform Fee (%)</Label>
                  <Input
                    id="platform-base-rate"
                    type="number"
                    min="0"
                    max="50"
                    step="0.1"
                    value={platformFee.baseRate || ''}
                    onChange={(e) => updatePlatformBaseRate(Number(e.target.value))}
                    placeholder="2.5"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Volume-Based Tier Discounts</h4>
                
                <div className="p-4 border rounded-lg space-y-4">
                  <h5 className="font-medium">Add Volume Tier</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="tier-threshold">Revenue Threshold</Label>
                      <Input
                        id="tier-threshold"
                        type="number"
                        min="0"
                        value={newVolumeTier.threshold || ''}
                        onChange={(e) => setNewVolumeTier({ ...newVolumeTier, threshold: Number(e.target.value) })}
                        placeholder="100000"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tier-rate">Discounted Rate (%)</Label>
                      <Input
                        id="tier-rate"
                        type="number"
                        min="0"
                        max="50"
                        step="0.1"
                        value={newVolumeTier.rate || ''}
                        onChange={(e) => setNewVolumeTier({ ...newVolumeTier, rate: Number(e.target.value) })}
                        placeholder="1.5"
                      />
                    </div>
                  </div>
                  <Button onClick={addVolumeTier}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Tier
                  </Button>
                </div>

                {platformFee.volumeTiers && platformFee.volumeTiers.length > 0 && (
                  <div className="space-y-2">
                    <h5 className="font-medium">Volume Tiers</h5>
                    {platformFee.volumeTiers.map((tier, index) => (
                      <div key={index} className="p-3 border rounded-lg flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <TrendingUp className="w-4 h-4 text-green-600" />
                          <span>Revenue ≥ ${tier.threshold.toLocaleString()}</span>
                          <ArrowDown className="w-3 h-3 text-gray-400" />
                          <span className="font-medium">{tier.rate}% fee</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeVolumeTier(index)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Influencer Rewards */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Influencer & Affiliate Rewards</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="engagement-bonus">Engagement Bonus (%)</Label>
                  <Input
                    id="engagement-bonus"
                    type="number"
                    min="0"
                    max="10"
                    step="0.1"
                    value={data.influencerRewards?.engagementBonus || ''}
                    onChange={(e) => updateData({
                      influencerRewards: {
                        ...data.influencerRewards,
                        engagementBonus: Number(e.target.value),
                        conversionBonus: data.influencerRewards?.conversionBonus || 0,
                        loyaltyMultiplier: data.influencerRewards?.loyaltyMultiplier || 1
                      }
                    })}
                    placeholder="1.0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="conversion-bonus">Conversion Bonus (%)</Label>
                  <Input
                    id="conversion-bonus"
                    type="number"
                    min="0"
                    max="10"
                    step="0.1"
                    value={data.influencerRewards?.conversionBonus || ''}
                    onChange={(e) => updateData({
                      influencerRewards: {
                        ...data.influencerRewards,
                        engagementBonus: data.influencerRewards?.engagementBonus || 0,
                        conversionBonus: Number(e.target.value),
                        loyaltyMultiplier: data.influencerRewards?.loyaltyMultiplier || 1
                      }
                    })}
                    placeholder="2.0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="loyalty-multiplier">Loyalty Multiplier</Label>
                  <Input
                    id="loyalty-multiplier"
                    type="number"
                    min="1"
                    max="5"
                    step="0.1"
                    value={data.influencerRewards?.loyaltyMultiplier || ''}
                    onChange={(e) => updateData({
                      influencerRewards: {
                        ...data.influencerRewards,
                        engagementBonus: data.influencerRewards?.engagementBonus || 0,
                        conversionBonus: data.influencerRewards?.conversionBonus || 0,
                        loyaltyMultiplier: Number(e.target.value)
                      }
                    })}
                    placeholder="1.5"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>

      {/* Summary */}
      {data.distributionWaterfall && data.distributionWaterfall.length > 0 && (
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Coins className="w-5 h-5 text-yellow-600" />
              <span className="font-medium text-yellow-900">Distribution Summary</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium">Waterfall Entries:</span>
                <p className="text-yellow-700">{data.distributionWaterfall.length}</p>
              </div>
              <div>
                <span className="font-medium">Total Allocated:</span>
                <p className="text-yellow-700">{totalWaterfallPercentage}%</p>
              </div>
              <div>
                <span className="font-medium">Platform Fee:</span>
                <p className="text-yellow-700">{platformFee.baseRate}%</p>
              </div>
            </div>
            {totalWaterfallPercentage !== 100 && (
              <div className="mt-2 p-2 bg-yellow-100 rounded text-yellow-800 text-sm">
                <AlertTriangle className="w-4 h-4 inline mr-1" />
                Warning: Total allocation is {totalWaterfallPercentage}%. Consider allocating the remaining {100 - totalWaterfallPercentage}%.
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};
