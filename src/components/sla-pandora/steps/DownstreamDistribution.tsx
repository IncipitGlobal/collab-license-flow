
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { 
  TrendingUp, Plus, X, CheckCircle, Globe, Store, 
  Target, BarChart3, ShoppingCart, Smartphone
} from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface DownstreamDistributionProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const DownstreamDistribution: React.FC<DownstreamDistributionProps> = ({
  data,
  updateData
}) => {
  const [newDistributorName, setNewDistributorName] = useState('');
  const [newChannelName, setNewChannelName] = useState('');
  const [newChannelType, setNewChannelType] = useState('');

  const distributorTypes = [
    'Exclusive Retailer', 'Regional Distributor', 'Online Marketplace', 
    'Specialty Store', 'Mass Market', 'Digital Platform'
  ];

  const channelTypes = [
    'Amazon', 'eBay', 'Etsy', 'Shopify', 'WooCommerce', 'Walmart', 
    'POS System', 'Social Commerce', 'Mobile App', 'Direct Sales'
  ];

  const addDownstreamDistributor = () => {
    if (!newDistributorName) {
      toast.error('Please enter distributor name');
      return;
    }
    
    const currentDistributors = data.downstreamDistributors || [];
    const newDistributor = {
      id: Date.now().toString(),
      name: newDistributorName,
      type: 'Regional Distributor',
      territory: 'Global',
      marketShare: 0,
      exclusivity: 'Non-exclusive'
    };
    
    updateData({ downstreamDistributors: [...currentDistributors, newDistributor] });
    setNewDistributorName('');
    toast.success('Downstream distributor added');
  };

  const removeDownstreamDistributor = (index: number) => {
    const currentDistributors = data.downstreamDistributors || [];
    const updatedDistributors = currentDistributors.filter((_, i) => i !== index);
    updateData({ downstreamDistributors: updatedDistributors });
  };

  const addDistributionChannel = () => {
    if (!newChannelName || !newChannelType) {
      toast.error('Please enter channel name and type');
      return;
    }
    
    const currentChannels = data.distributionChannels || [];
    const newChannel = {
      id: Date.now().toString(),
      type: newChannelType,
      name: newChannelName,
      region: 'Global',
      minimumCommitment: 0,
      platformUrl: '',
      shopUrl: ''
    };
    
    updateData({ distributionChannels: [...currentChannels, newChannel] });
    setNewChannelName('');
    setNewChannelType('');
    toast.success('Distribution channel added');
  };

  const removeDistributionChannel = (index: number) => {
    const currentChannels = data.distributionChannels || [];
    const updatedChannels = currentChannels.filter((_, i) => i !== index);
    updateData({ distributionChannels: updatedChannels });
  };

  return (
    <div className="space-y-6">
      {/* Distribution Model */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            Distribution Model & Strategy
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Define how your IP will be distributed and marketed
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
                  <SelectItem value="b2b">B2B (Business to Business)</SelectItem>
                  <SelectItem value="b2c">B2C (Business to Consumer)</SelectItem>
                  <SelectItem value="b2b2c">B2B2C (Hybrid)</SelectItem>
                  <SelectItem value="marketplace">Marketplace</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

            <div className="flex items-center space-x-2">
              <Checkbox
                id="physical-distribution"
                checked={Boolean(data.physicalDistribution)}
                onCheckedChange={(checked) => updateData({ physicalDistribution: Boolean(checked) })}
              />
              <Label htmlFor="physical-distribution" className="text-sm">
                Allow physical distribution
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Downstream Distributors */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-green-600" />
            Downstream Distributors
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Enter distributor name"
              value={newDistributorName}
              onChange={(e) => setNewDistributorName(e.target.value)}
              className="flex-1"
            />
            <Button onClick={addDownstreamDistributor} disabled={!newDistributorName}>
              <Plus className="w-4 h-4 mr-2" />
              Add Downstream Distributor
            </Button>
          </div>

          {data.downstreamDistributors && data.downstreamDistributors.length > 0 && (
            <div className="space-y-2">
              <Label>Current Distributors ({data.downstreamDistributors.length})</Label>
              <div className="grid grid-cols-1 gap-2">
                {data.downstreamDistributors.map((distributor, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-2">
                      <Store className="w-4 h-4 text-green-600" />
                      <div>
                        <span className="font-medium">{distributor.name}</span>
                        <div className="text-sm text-gray-500">
                          {distributor.type} • {distributor.territory}
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => removeDownstreamDistributor(index)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Distribution Channels */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-purple-600" />
            Distribution Channels & Platforms
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Add sales channels with SKU tracking and secondary sales data integration
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <Select value={newChannelType} onValueChange={setNewChannelType}>
              <SelectTrigger>
                <SelectValue placeholder="Select channel type" />
              </SelectTrigger>
              <SelectContent>
                {channelTypes.map(type => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              placeholder="Enter channel/store name"
              value={newChannelName}
              onChange={(e) => setNewChannelName(e.target.value)}
            />
          </div>
          
          <Button 
            onClick={addDistributionChannel} 
            disabled={!newChannelName || !newChannelType}
            className="w-full"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Distribution Channel
          </Button>

          {data.distributionChannels && data.distributionChannels.length > 0 && (
            <div className="space-y-2">
              <Label>Active Channels ({data.distributionChannels.length})</Label>
              <div className="grid grid-cols-1 gap-2">
                {data.distributionChannels.map((channel, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Smartphone className="w-4 h-4 text-purple-600" />
                        <div>
                          <span className="font-medium">{channel.name}</span>
                          <Badge variant="outline" className="ml-2 text-xs">
                            {channel.type}
                          </Badge>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => removeDistributionChannel(index)}>
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                      <Input
                        placeholder="Platform URL"
                        value={channel.platformUrl || ''}
                        onChange={(e) => {
                          const updatedChannels = [...(data.distributionChannels || [])];
                          updatedChannels[index] = { ...channel, platformUrl: e.target.value };
                          updateData({ distributionChannels: updatedChannels });
                        }}
                      />
                      <Input
                        placeholder="Shop/Store URL"
                        value={channel.shopUrl || ''}
                        onChange={(e) => {
                          const updatedChannels = [...(data.distributionChannels || [])];
                          updatedChannels[index] = { ...channel, shopUrl: e.target.value };
                          updateData({ distributionChannels: updatedChannels });
                        }}
                      />
                    </div>
                    
                    <div className="mt-2 text-xs text-gray-500">
                      • SKU tracking enabled • Secondary sales data integration
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Performance Requirements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-orange-600" />
            Performance Requirements
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="minimum-sales">Minimum Sales Target</Label>
              <Input
                id="minimum-sales"
                type="number"
                placeholder="Enter amount"
                value={data.minimumSalesTarget || ''}
                onChange={(e) => updateData({ minimumSalesTarget: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="market-penetration">Market Penetration Target (%)</Label>
              <Input
                id="market-penetration"
                type="number"
                max="100"
                placeholder="e.g., 15"
                value={data.marketPenetrationTarget || ''}
                onChange={(e) => updateData({ marketPenetrationTarget: Number(e.target.value) })}
              />
            </div>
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

            <div className="flex items-center space-x-2">
              <Checkbox
                id="performance-bonuses"
                checked={Boolean(data.performanceBonusesEnabled)}
                onCheckedChange={(checked) => updateData({ performanceBonusesEnabled: Boolean(checked) })}
              />
              <Label htmlFor="performance-bonuses" className="text-sm">
                Enable performance bonuses
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      {(data.distributionModel || data.downstreamDistributors?.length || data.distributionChannels?.length) && (
        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-purple-900">Distribution Summary</span>
            </div>
            <div className="text-sm text-purple-700 space-y-1">
              <p>• Distribution model: {data.distributionModel || 'Not set'}</p>
              <p>• Downstream distributors: {data.downstreamDistributors?.length || 0}</p>
              <p>• Distribution channels: {data.distributionChannels?.length || 0}</p>
              <p>• Online distribution: {data.onlineDistributionAllowed ? 'Enabled' : 'Disabled'}</p>
              <p>• Physical distribution: {data.physicalDistribution ? 'Enabled' : 'Disabled'}</p>
              <p>• Sales target: {data.minimumSalesTarget ? `$${data.minimumSalesTarget}` : 'Not set'}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
