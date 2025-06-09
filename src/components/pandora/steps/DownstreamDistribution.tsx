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
    region: '',
    distributorName: '',
    royaltyTier: 0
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
    if (!newDistributor.region || !newDistributor.distributorName) {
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
    
    setNewDistributor({ region: '', distributorName: '', royaltyTier: 0 });
    toast.success('Downstream distributor added');
  };

  const removeDownstreamDistributor = (id: string) => {
    const currentDistributors = data.downstreamDistributors || [];
    const updatedDistributors = currentDistributors.filter(dist => dist.id !== id);
    updateData({ downstreamDistributors: updatedDistributors });
  };

  const addDistributionChannel = () => {
    if (!newChannel.type || !newChannel.name) {
      toast.error('Please fill channel type and name');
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
    const updatedChannels = currentChannels.filter(channel => channel.id !== id);
    updateData({ distributionChannels: updatedChannels });
  };

  return (
    <div className="space-y-6">
      {/* Distribution Strategy */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Network className="w-5 h-5 text-blue-600" />
            Distribution Strategy & Model
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure how licensed IP will be distributed to end markets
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
                  <SelectItem value="direct">Direct Distribution</SelectItem>
                  <SelectItem value="partner">Partner Network</SelectItem>
                  <SelectItem value="hybrid">Hybrid Model</SelectItem>
                  <SelectItem value="franchise">Franchise System</SelectItem>
                  <SelectItem value="marketplace">Marketplace Platform</SelectItem>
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
                  <SelectItem value="mass-market">Mass Market</SelectItem>
                  <SelectItem value="premium">Premium/Luxury</SelectItem>
                  <SelectItem value="niche">Niche Segments</SelectItem>
                  <SelectItem value="multi-tier">Multi-Tier</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="exclusive-distribution"
                checked={Boolean(data.exclusiveDistribution)}
                onCheckedChange={(checked) => updateData({ exclusiveDistribution: Boolean(checked) })}
              />
              <Label htmlFor="exclusive-distribution" className="text-sm">
                Exclusive distribution rights
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="online-distribution"
                checked={Boolean(data.onlineDistributionAllowed)}
                onCheckedChange={(checked) => updateData({ onlineDistributionAllowed: Boolean(checked) })}
              />
              <Label htmlFor="online-distribution" className="text-sm">
                Allow online distribution
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Downstream Distributors */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-green-600" />
            Downstream Distributors & Partners
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add New Distributor */}
          <div className="grid grid-cols-12 gap-2 p-4 border-2 border-dashed rounded-lg">
            <div className="col-span-4">
              <Label className="text-xs">Region</Label>
              <Select 
                value={newDistributor.region} 
                onValueChange={(value) => setNewDistributor(prev => ({ ...prev, region: value }))}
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
            
            <div className="col-span-4">
              <Label className="text-xs">Distributor Name</Label>
              <Input
                placeholder="Company name"
                value={newDistributor.distributorName}
                onChange={(e) => setNewDistributor(prev => ({ 
                  ...prev, 
                  distributorName: e.target.value 
                }))}
              />
            </div>
            
            <div className="col-span-3">
              <Label className="text-xs">Royalty Tier (%)</Label>
              <Input
                type="number"
                max="50"
                placeholder="0"
                value={newDistributor.royaltyTier}
                onChange={(e) => setNewDistributor(prev => ({ 
                  ...prev, 
                  royaltyTier: Number(e.target.value) 
                }))}
              />
            </div>
            
            <div className="col-span-1 flex items-end">
              <Button onClick={addDownstreamDistributor} size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Existing Distributors */}
          {data.downstreamDistributors && data.downstreamDistributors.length > 0 && (
            <div className="space-y-2">
              <Label>Configured Distributors ({data.downstreamDistributors.length})</Label>
              {data.downstreamDistributors.map((distributor) => (
                <div key={distributor.id} className="flex items-center gap-3 p-3 border rounded-lg">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="font-medium">{distributor.distributorName}</div>
                    <div className="text-sm text-muted-foreground">
                      {distributor.region} • {distributor.royaltyTier}% royalty
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeDownstreamDistributor(distributor.id)}>
                    <X className="w-4 h-4" />
                  </Button>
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
            Distribution Channels & Platforms
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add New Channel */}
          <div className="grid grid-cols-12 gap-2 p-4 border-2 border-dashed rounded-lg">
            <div className="col-span-3">
              <Label className="text-xs">Channel Type</Label>
              <Select 
                value={newChannel.type} 
                onValueChange={(value) => setNewChannel(prev => ({ ...prev, type: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Type" />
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
            
            <div className="col-span-3">
              <Label className="text-xs">Channel Name</Label>
              <Input
                placeholder="Channel/Platform name"
                value={newChannel.name}
                onChange={(e) => setNewChannel(prev => ({ 
                  ...prev, 
                  name: e.target.value 
                }))}
              />
            </div>
            
            <div className="col-span-3">
              <Label className="text-xs">Region</Label>
              <Select 
                value={newChannel.region} 
                onValueChange={(value) => setNewChannel(prev => ({ ...prev, region: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Region" />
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
            
            <div className="col-span-2">
              <Label className="text-xs">Min. Commitment</Label>
              <Input
                type="number"
                placeholder="0"
                value={newChannel.minimumCommitment}
                onChange={(e) => setNewChannel(prev => ({ 
                  ...prev, 
                  minimumCommitment: Number(e.target.value) 
                }))}
              />
            </div>
            
            <div className="col-span-1 flex items-end">
              <Button onClick={addDistributionChannel} size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Existing Channels */}
          {data.distributionChannels && data.distributionChannels.length > 0 && (
            <div className="space-y-2">
              <Label>Active Channels ({data.distributionChannels.length})</Label>
              {data.distributionChannels.map((channel) => (
                <div key={channel.id} className="flex items-center gap-3 p-3 border rounded-lg">
                  <Target className="w-4 h-4 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="font-medium">{channel.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {channel.type} • {channel.region} • Min: ${channel.minimumCommitment}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeDistributionChannel(channel.id)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Performance Requirements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-orange-600" />
            Performance Requirements & KPIs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="min-sales-target">Minimum Sales Target</Label>
              <Input
                id="min-sales-target"
                type="number"
                placeholder="Enter amount"
                value={data.minimumSalesTarget || ''}
                onChange={(e) => updateData({ minimumSalesTarget: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="target-currency">Target Currency</Label>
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

          <div className="space-y-2">
            <Label htmlFor="market-penetration">Market Penetration Target (%)</Label>
            <div className="space-y-2">
              <Slider
                value={[data.marketPenetrationTarget || 0]}
                onValueChange={(value) => updateData({ marketPenetrationTarget: value[0] })}
                max={100}
                step={1}
                className="w-full"
              />
              <div className="text-sm text-muted-foreground">
                Target: {data.marketPenetrationTarget || 0}% market penetration
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="reporting-frequency">Performance Reporting</Label>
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
                  <SelectItem value="annual">Annual</SelectItem>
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
                  <SelectItem value="6-months">6 Months</SelectItem>
                  <SelectItem value="annual">Annual</SelectItem>
                  <SelectItem value="bi-annual">Bi-Annual</SelectItem>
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
              Enable performance-based bonuses for distributors
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Territory Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-indigo-600" />
            Territory Management & Conflicts
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="territory-conflicts">Territory Conflict Resolution</Label>
            <Select 
              value={data.territoryConflictResolution || ''} 
              onValueChange={(value) => updateData({ territoryConflictResolution: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select resolution method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="first-come">First Come, First Served</SelectItem>
                <SelectItem value="performance">Performance-Based Priority</SelectItem>
                <SelectItem value="negotiation">Negotiated Resolution</SelectItem>
                <SelectItem value="revenue-share">Revenue Sharing</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="territory-protection"
                checked={Boolean(data.territoryProtection)}
                onCheckedChange={(checked) => updateData({ territoryProtection: Boolean(checked) })}
              />
              <Label htmlFor="territory-protection" className="text-sm">
                Provide territory protection for distributors
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="cross-territory-sales"
                checked={Boolean(data.crossTerritorySalesAllowed)}
                onCheckedChange={(checked) => updateData({ crossTerritorySalesAllowed: Boolean(checked) })}
              />
              <Label htmlFor="cross-territory-sales" className="text-sm">
                Allow cross-territory sales with royalty sharing
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      {(data.distributionModel || data.downstreamDistributors?.length) && (
        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-purple-900">Downstream Distribution Summary</span>
            </div>
            <div className="text-sm text-purple-700 space-y-1">
              <p>• Distribution model: {data.distributionModel || 'Not selected'}</p>
              <p>• Downstream distributors: {data.downstreamDistributors?.length || 0}</p>
              <p>• Distribution channels: {data.distributionChannels?.length || 0}</p>
              <p>• Market approach: {data.marketApproach || 'Not specified'}</p>
              <p>• Minimum sales target: {data.minimumSalesTarget ? `${data.minimumSalesTarget} ${data.targetCurrency}` : 'Not set'}</p>
              <p>• Performance bonuses: {data.performanceBonusesEnabled ? 'Enabled' : 'Disabled'}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
