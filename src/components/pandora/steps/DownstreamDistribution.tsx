
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { 
  TrendingUp, Users, Globe, MapPin, Plus, X, 
  CheckCircle, Network, Target, BarChart3, Settings
} from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';
import { toast } from 'sonner';

interface DownstreamDistributionProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const DownstreamDistribution: React.FC<DownstreamDistributionProps> = ({
  data,
  updateData
}) => {
  const [newDistributor, setNewDistributor] = useState({
    name: '',
    type: '',
    territory: '',
    marketShare: 0,
    exclusivity: ''
  });

  const [newChannel, setNewChannel] = useState({
    type: '',
    name: '',
    region: '',
    minimumCommitment: 0
  });

  const regions = [
    'North America', 'Europe', 'Asia Pacific', 'Latin America', 
    'Middle East & Africa', 'Global', 'Custom Territory'
  ];

  const distributionChannels = [
    'Retail Stores', 'E-commerce', 'Streaming Platforms', 'Social Media',
    'Wholesale', 'Direct Sales', 'Subscription Services', 'Marketplaces'
  ];

  const addDownstreamDistributor = () => {
    if (!newDistributor.name || !newDistributor.type || !newDistributor.territory) {
      toast.error('Please fill all distributor fields');
      return;
    }
    
    const currentDistributors = data.downstreamDistributors || [];
    updateData({ 
      downstreamDistributors: [...currentDistributors, { 
        ...newDistributor, 
        id: Date.now().toString() 
      }] 
    });
    
    setNewDistributor({ name: '', type: '', territory: '', marketShare: 0, exclusivity: '' });
    toast.success('Downstream distributor added');
  };

  const removeDownstreamDistributor = (id: string) => {
    const currentDistributors = data.downstreamDistributors || [];
    const updatedDistributors = currentDistributors.filter(d => d.id !== id);
    updateData({ downstreamDistributors: updatedDistributors });
  };

  const addDistributionChannel = () => {
    if (!newChannel.type || !newChannel.name) {
      toast.error('Please fill all channel fields');
      return;
    }
    
    const currentChannels = data.distributionChannels || [];
    updateData({ 
      distributionChannels: [...currentChannels, { 
        ...newChannel, 
        id: Date.now().toString() 
      }] 
    });
    
    setNewChannel({ type: '', name: '', region: '', minimumCommitment: 0 });
    toast.success('Distribution channel added');
  };

  const removeDistributionChannel = (id: string) => {
    const currentChannels = data.distributionChannels || [];
    const updatedChannels = currentChannels.filter(c => c.id !== id);
    updateData({ distributionChannels: updatedChannels });
  };

  return (
    <div className="space-y-6">
      {/* Distribution Strategy */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Network className="w-5 h-5 text-blue-600" />
            Distribution Strategy
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Define your multi-tier distribution approach and channel strategy
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="distribution-model">Distribution Model</Label>
              <Select 
                value={data.distributionModel || ''} 
                onValueChange={(value) => updateData({ distributionModel: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select model" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="exclusive">Exclusive Distribution</SelectItem>
                  <SelectItem value="selective">Selective Distribution</SelectItem>
                  <SelectItem value="intensive">Intensive Distribution</SelectItem>
                  <SelectItem value="hybrid">Hybrid Model</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="market-approach">Market Approach</Label>
              <Select 
                value={data.marketApproach || ''} 
                onValueChange={(value) => updateData({ marketApproach: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select approach" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="direct">Direct to Consumer</SelectItem>
                  <SelectItem value="b2b">Business to Business</SelectItem>
                  <SelectItem value="multi-tier">Multi-tier Distribution</SelectItem>
                  <SelectItem value="platform">Platform-based</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="exclusive-distribution"
              checked={Boolean(data.exclusiveDistribution)}
              onCheckedChange={(checked) => updateData({ exclusiveDistribution: Boolean(checked) })}
            />
            <Label htmlFor="exclusive-distribution" className="text-sm">
              Grant exclusive distribution rights
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Downstream Distributors */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-green-600" />
            Downstream Distributors
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="distributor-name">Distributor Name</Label>
              <Input
                id="distributor-name"
                placeholder="Enter distributor name"
                value={newDistributor.name}
                onChange={(e) => setNewDistributor(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="distributor-type">Type</Label>
              <Select 
                value={newDistributor.type} 
                onValueChange={(value) => setNewDistributor(prev => ({ ...prev, type: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="regional">Regional Distributor</SelectItem>
                  <SelectItem value="national">National Distributor</SelectItem>
                  <SelectItem value="specialty">Specialty Distributor</SelectItem>
                  <SelectItem value="online">Online Platform</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="distributor-territory">Territory</Label>
              <Select 
                value={newDistributor.territory} 
                onValueChange={(value) => setNewDistributor(prev => ({ ...prev, territory: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select territory" />
                </SelectTrigger>
                <SelectContent>
                  {regions.map(region => (
                    <SelectItem key={region} value={region}>
                      {region}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="market-share">Market Share (%)</Label>
              <Input
                id="market-share"
                type="number"
                max="100"
                placeholder="Enter market share"
                value={newDistributor.marketShare}
                onChange={(e) => setNewDistributor(prev => ({ ...prev, marketShare: Number(e.target.value) }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="exclusivity">Exclusivity Level</Label>
              <Select 
                value={newDistributor.exclusivity} 
                onValueChange={(value) => setNewDistributor(prev => ({ ...prev, exclusivity: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select exclusivity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="exclusive">Exclusive</SelectItem>
                  <SelectItem value="semi-exclusive">Semi-Exclusive</SelectItem>
                  <SelectItem value="non-exclusive">Non-Exclusive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button onClick={addDownstreamDistributor} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Downstream Distributor
          </Button>

          {data.downstreamDistributors && data.downstreamDistributors.length > 0 && (
            <div className="space-y-2">
              <Label>Current Distributors ({data.downstreamDistributors.length})</Label>
              {data.downstreamDistributors.map((distributor) => (
                <div key={distributor.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{distributor.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {distributor.type} • {distributor.territory} • {distributor.marketShare}% market share
                      </p>
                      <Badge variant="outline" className="text-xs mt-1">
                        {distributor.exclusivity}
                      </Badge>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => removeDownstreamDistributor(distributor.id)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Distribution Channels */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-purple-600" />
            Distribution Channels
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="channel-type">Channel Type</Label>
              <Select 
                value={newChannel.type} 
                onValueChange={(value) => setNewChannel(prev => ({ ...prev, type: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select channel" />
                </SelectTrigger>
                <SelectContent>
                  {distributionChannels.map(channel => (
                    <SelectItem key={channel} value={channel}>
                      {channel}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="channel-name">Channel Name</Label>
              <Input
                id="channel-name"
                placeholder="Enter channel name"
                value={newChannel.name}
                onChange={(e) => setNewChannel(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="channel-region">Region</Label>
              <Select 
                value={newChannel.region} 
                onValueChange={(value) => setNewChannel(prev => ({ ...prev, region: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select region" />
                </SelectTrigger>
                <SelectContent>
                  {regions.map(region => (
                    <SelectItem key={region} value={region}>
                      {region}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="minimum-commitment">Minimum Commitment</Label>
              <Input
                id="minimum-commitment"
                type="number"
                placeholder="Enter amount"
                value={newChannel.minimumCommitment}
                onChange={(e) => setNewChannel(prev => ({ ...prev, minimumCommitment: Number(e.target.value) }))}
              />
            </div>
          </div>

          <Button onClick={addDistributionChannel} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Distribution Channel
          </Button>

          {data.distributionChannels && data.distributionChannels.length > 0 && (
            <div className="space-y-2">
              <Label>Active Channels ({data.distributionChannels.length})</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {data.distributionChannels.map((channel) => (
                  <div key={channel.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <span className="font-medium">{channel.name}</span>
                      <p className="text-xs text-muted-foreground">{channel.type} • {channel.region}</p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => removeDistributionChannel(channel.id)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Performance Targets */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-orange-600" />
            Performance Targets & Monitoring
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="sales-target">Minimum Sales Target</Label>
              <Input
                id="sales-target"
                type="number"
                placeholder="Enter target amount"
                value={data.minimumSalesTarget || ''}
                onChange={(e) => updateData({ minimumSalesTarget: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="target-currency">Currency</Label>
              <Select 
                value={data.targetCurrency || ''} 
                onValueChange={(value) => updateData({ targetCurrency: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="GBP">GBP</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="market-penetration">Market Penetration Target (%)</Label>
              <span className="text-sm font-medium">{data.marketPenetrationTarget || 0}%</span>
            </div>
            <Slider
              id="market-penetration"
              min={0}
              max={100}
              step={1}
              value={[data.marketPenetrationTarget || 0]}
              onValueChange={([value]) => updateData({ marketPenetrationTarget: value })}
              className="w-full"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="reporting-frequency">Performance Reporting Frequency</Label>
              <Select 
                value={data.performanceReportingFrequency || ''} 
                onValueChange={(value) => updateData({ performanceReportingFrequency: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="review-period">Performance Review Period</Label>
              <Select 
                value={data.performanceReviewPeriod || ''} 
                onValueChange={(value) => updateData({ performanceReviewPeriod: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="annual">Annual</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="performance-bonuses"
              checked={Boolean(data.performanceBonusesEnabled)}
              onCheckedChange={(checked) => updateData({ performanceBonusesEnabled: Boolean(checked) })}
            />
            <Label htmlFor="performance-bonuses" className="text-sm">
              Enable performance-based bonuses
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Territory Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-red-600" />
            Territory Management
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="conflict-resolution">Territory Conflict Resolution</Label>
            <Textarea
              id="conflict-resolution"
              placeholder="Define how territorial conflicts between distributors will be resolved..."
              value={data.territoryConflictResolution || ''}
              onChange={(e) => updateData({ territoryConflictResolution: e.target.value })}
              rows={2}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="territory-protection"
                checked={Boolean(data.territoryProtection)}
                onCheckedChange={(checked) => updateData({ territoryProtection: Boolean(checked) })}
              />
              <Label htmlFor="territory-protection" className="text-sm">
                Enable territorial protection
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="cross-territory-sales"
                checked={Boolean(data.crossTerritorySalesAllowed)}
                onCheckedChange={(checked) => updateData({ crossTerritorySalesAllowed: Boolean(checked) })}
              />
              <Label htmlFor="cross-territory-sales" className="text-sm">
                Allow cross-territory sales
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      {(data.distributionModel || data.distributionChannels?.length) && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">Distribution Summary</span>
            </div>
            <div className="text-sm text-blue-700 space-y-1">
              <p>• Distribution model: {data.distributionModel || 'Not set'}</p>
              <p>• Active channels: {data.distributionChannels?.length || 0}</p>
              <p>• Sales target: {data.minimumSalesTarget ? `${data.minimumSalesTarget} ${data.targetCurrency || 'USD'}` : 'Not set'}</p>
              <p>• Performance bonuses: {data.performanceBonusesEnabled ? 'Enabled' : 'Disabled'}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
