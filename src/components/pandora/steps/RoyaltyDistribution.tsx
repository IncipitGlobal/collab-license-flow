
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Coins, TrendingUp, Users, Star, 
  Plus, X, CheckCircle, ArrowDown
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

  const addWaterfallEntry = () => {
    if (!newWaterfallEntry.party || newWaterfallEntry.percentage <= 0) {
      toast.error('Please fill in all waterfall entry fields');
      return;
    }

    const currentWaterfall = data.distributionWaterfall || [];
    const newEntry = { ...newWaterfallEntry };
    
    updateData({
      distributionWaterfall: [...currentWaterfall, newEntry].sort((a, b) => a.priority - b.priority)
    });

    setNewWaterfallEntry({
      priority: Math.max(...currentWaterfall.map(w => w.priority), 0) + 1,
      party: '',
      percentage: 0,
      description: ''
    });

    toast.success('Waterfall entry added');
  };

  const removeWaterfallEntry = (index: number) => {
    const updatedWaterfall = (data.distributionWaterfall || []).filter((_, i) => i !== index);
    updateData({ distributionWaterfall: updatedWaterfall });
    toast.info('Waterfall entry removed');
  };

  const updatePlatformFee = (field: string, value: any) => {
    updateData({
      platformFeeStructure: {
        ...data.platformFeeStructure,
        [field]: value
      }
    });
  };

  const updateInfluencerRewards = (field: string, value: number) => {
    updateData({
      influencerRewards: {
        ...data.influencerRewards,
        [field]: value
      }
    });
  };

  const partyOptions = data.parties?.map(party => party.legalName) || [];
  const totalWaterfallPercentage = data.distributionWaterfall?.reduce((sum, entry) => sum + entry.percentage, 0) || 0;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Coins className="w-5 h-5 text-green-600" />
            Multi-Party Royalty Distribution
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure revenue waterfall, platform fees, and influencer reward structures
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="waterfall" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="waterfall">Revenue Waterfall</TabsTrigger>
              <TabsTrigger value="platform">Platform Fees</TabsTrigger>
              <TabsTrigger value="influencer">Influencer Rewards</TabsTrigger>
            </TabsList>

            <TabsContent value="waterfall" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Priority-Based Revenue Distribution</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Define the order and percentage for revenue distribution among parties
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 border rounded-lg space-y-4">
                    <h3 className="font-medium">Add Waterfall Entry</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <Label>Priority Level</Label>
                        <Input
                          type="number"
                          min="1"
                          value={newWaterfallEntry.priority}
                          onChange={(e) => setNewWaterfallEntry({ 
                            ...newWaterfallEntry, 
                            priority: parseInt(e.target.value) || 1 
                          })}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Party</Label>
                        <Select
                          value={newWaterfallEntry.party}
                          onValueChange={(value) => setNewWaterfallEntry({ ...newWaterfallEntry, party: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select party" />
                          </SelectTrigger>
                          <SelectContent>
                            {partyOptions.map(party => (
                              <SelectItem key={party} value={party}>
                                {party}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Percentage (%)</Label>
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          value={newWaterfallEntry.percentage}
                          onChange={(e) => setNewWaterfallEntry({ 
                            ...newWaterfallEntry, 
                            percentage: parseFloat(e.target.value) || 0 
                          })}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Description</Label>
                        <Input
                          value={newWaterfallEntry.description}
                          onChange={(e) => setNewWaterfallEntry({ 
                            ...newWaterfallEntry, 
                            description: e.target.value 
                          })}
                          placeholder="e.g., Platform fees, Creator share"
                        />
                      </div>
                    </div>
                    
                    <Button onClick={addWaterfallEntry}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add to Waterfall
                    </Button>
                  </div>

                  {data.distributionWaterfall && data.distributionWaterfall.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium">Revenue Waterfall Priority</h3>
                        <Badge 
                          variant={Math.abs(totalWaterfallPercentage - 100) < 0.01 ? "default" : "destructive"}
                        >
                          Total: {totalWaterfallPercentage.toFixed(1)}%
                        </Badge>
                      </div>
                      
                      <div className="space-y-3">
                        {data.distributionWaterfall.map((entry, index) => (
                          <div key={index} className="p-4 border rounded-lg">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline">#{entry.priority}</Badge>
                                  <ArrowDown className="w-4 h-4 text-gray-400" />
                                </div>
                                <div>
                                  <div className="font-medium">{entry.party}</div>
                                  <div className="text-sm text-gray-600">{entry.description}</div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge className="bg-green-100 text-green-800">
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
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="platform" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Platform Fee Structure</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Base Platform Fee Rate (%)</Label>
                    <Input
                      type="number"
                      min="0"
                      max="50"
                      step="0.1"
                      value={data.platformFeeStructure?.baseRate || ''}
                      onChange={(e) => updatePlatformFee('baseRate', parseFloat(e.target.value) || 0)}
                      placeholder="Enter base platform fee percentage"
                    />
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-blue-600" />
                      <span className="font-medium text-blue-900">Volume-Based Fee Tiers</span>
                    </div>
                    <p className="text-sm text-blue-700 mb-4">
                      Platform fees decrease as transaction volume increases
                    </p>
                    
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-4 text-sm font-medium">
                        <span>Monthly Volume</span>
                        <span>Fee Rate</span>
                        <span>Savings</span>
                      </div>
                      
                      {[
                        { threshold: 10000, rate: 2.5, savings: 'Base rate' },
                        { threshold: 50000, rate: 2.0, savings: '0.5% reduction' },
                        { threshold: 100000, rate: 1.5, savings: '1.0% reduction' },
                        { threshold: 500000, rate: 1.0, savings: '1.5% reduction' }
                      ].map((tier, index) => (
                        <div key={index} className="grid grid-cols-3 gap-4 text-sm">
                          <span>${tier.threshold.toLocaleString()}+</span>
                          <span>{tier.rate}%</span>
                          <span className="text-green-600">{tier.savings}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {data.platformFeeStructure?.baseRate && (
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="font-medium text-green-900">Platform Fee Configuration</span>
                      </div>
                      <p className="text-sm text-green-700">
                        Base platform fee set to {data.platformFeeStructure.baseRate}% with volume-based reductions
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="influencer" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Influencer Reward Logic</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Engagement Bonus (%)</Label>
                      <Input
                        type="number"
                        min="0"
                        max="10"
                        step="0.1"
                        value={data.influencerRewards?.engagementBonus || ''}
                        onChange={(e) => updateInfluencerRewards('engagementBonus', parseFloat(e.target.value) || 0)}
                        placeholder="Bonus for high engagement"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Conversion Bonus (%)</Label>
                      <Input
                        type="number"
                        min="0"
                        max="10"
                        step="0.1"
                        value={data.influencerRewards?.conversionBonus || ''}
                        onChange={(e) => updateInfluencerRewards('conversionBonus', parseFloat(e.target.value) || 0)}
                        placeholder="Bonus for sales conversion"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Loyalty Multiplier (x)</Label>
                      <Input
                        type="number"
                        min="1"
                        max="5"
                        step="0.1"
                        value={data.influencerRewards?.loyaltyMultiplier || ''}
                        onChange={(e) => updateInfluencerRewards('loyaltyMultiplier', parseFloat(e.target.value) || 1)}
                        placeholder="Long-term partnership multiplier"
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <Star className="w-4 h-4 text-purple-600" />
                      <span className="font-medium text-purple-900">AI-Powered Reward Calculation</span>
                    </div>
                    
                    <div className="space-y-3 text-sm">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="font-medium">Engagement Score:</span>
                          <p className="text-purple-700">Likes, shares, comments, view time</p>
                        </div>
                        <div>
                          <span className="font-medium">Conversion Tracking:</span>
                          <p className="text-purple-700">Click-through, purchase attribution</p>
                        </div>
                        <div>
                          <span className="font-medium">Audience Quality:</span>
                          <p className="text-purple-700">Demographics, interest alignment</p>
                        </div>
                        <div>
                          <span className="font-medium">Brand Safety:</span>
                          <p className="text-purple-700">Content moderation, compliance</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {(data.influencerRewards?.engagementBonus || data.influencerRewards?.conversionBonus) && (
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="w-4 h-4 text-green-600" />
                        <span className="font-medium text-green-900">Influencer Rewards Active</span>
                      </div>
                      <div className="text-sm text-green-700 space-y-1">
                        {data.influencerRewards?.engagementBonus && (
                          <p>• {data.influencerRewards.engagementBonus}% engagement bonus</p>
                        )}
                        {data.influencerRewards?.conversionBonus && (
                          <p>• {data.influencerRewards.conversionBonus}% conversion bonus</p>
                        )}
                        {data.influencerRewards?.loyaltyMultiplier && (
                          <p>• {data.influencerRewards.loyaltyMultiplier}x loyalty multiplier</p>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Summary Card */}
      <Card className="bg-green-50 border-green-200">
        <CardContent className="pt-6">
          <div className="flex items-center gap-2 mb-2">
            <Coins className="w-5 h-5 text-green-600" />
            <span className="font-medium text-green-900">Distribution Summary</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-medium">Waterfall Entries:</span>
              <p className="text-green-700">{data.distributionWaterfall?.length || 0} configured</p>
            </div>
            <div>
              <span className="font-medium">Platform Fee:</span>
              <p className="text-green-700">
                {data.platformFeeStructure?.baseRate ? `${data.platformFeeStructure.baseRate}%` : 'Not set'}
              </p>
            </div>
            <div>
              <span className="font-medium">Total Allocation:</span>
              <p className={totalWaterfallPercentage === 100 ? 'text-green-700' : 'text-red-600'}>
                {totalWaterfallPercentage.toFixed(1)}%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
