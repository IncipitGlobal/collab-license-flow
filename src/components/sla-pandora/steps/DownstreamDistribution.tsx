
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { TrendingUp, Plus, X, CheckCircle } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface DownstreamDistributionProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const DownstreamDistribution: React.FC<DownstreamDistributionProps> = ({ data, updateData }) => {
  const [newDistributor, setNewDistributor] = useState({
    name: '',
    type: '',
    terms: ''
  });

  const [newChannel, setNewChannel] = useState({
    platform: '',
    shopUrl: ''
  });

  const addDistributor = () => {
    if (!newDistributor.name || !newDistributor.type) {
      toast.error('Please fill distributor name and type');
      return;
    }

    const distributor = {
      id: Date.now().toString(),
      name: newDistributor.name,
      type: newDistributor.type,
      terms: newDistributor.terms || 'Standard terms'
    };

    const currentDistributors = data.downstreamDistributors || [];
    updateData({ downstreamDistributors: [...currentDistributors, distributor] });
    setNewDistributor({ name: '', type: '', terms: '' });
    toast.success('Distributor added');
  };

  const removeDistributor = (index: number) => {
    const currentDistributors = data.downstreamDistributors || [];
    const updatedDistributors = currentDistributors.filter((_, i) => i !== index);
    updateData({ downstreamDistributors: updatedDistributors });
  };

  const addChannel = () => {
    if (!newChannel.platform) {
      toast.error('Please select a platform');
      return;
    }

    const channel = {
      id: Date.now().toString(),
      platform: newChannel.platform,
      shopUrl: newChannel.shopUrl || '',
      skuMapping: '',
      salesDataIntegration: true
    };

    const currentChannels = data.distributionChannels || [];
    updateData({ distributionChannels: [...currentChannels, channel] });
    setNewChannel({ platform: '', shopUrl: '' });
    toast.success('Distribution channel added');
  };

  const removeChannel = (index: number) => {
    const currentChannels = data.distributionChannels || [];
    const updatedChannels = currentChannels.filter((_, i) => i !== index);
    updateData({ distributionChannels: updatedChannels });
  };

  const platformOptions = [
    'Amazon', 'eBay', 'Etsy', 'Shopify', 'WooCommerce', 'Walmart', 'POS'
  ];

  return (
    <div className="space-y-6">
      {/* Distribution Model */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            Distribution Model
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="distribution-model">Distribution Model</Label>
            <Select 
              value={data.distributionModel || ''} 
              onValueChange={(value) => updateData({ distributionModel: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select distribution model" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="exclusive">Exclusive Distribution</SelectItem>
                <SelectItem value="selective">Selective Distribution</SelectItem>
                <SelectItem value="intensive">Intensive Distribution</SelectItem>
                <SelectItem value="direct">Direct Distribution</SelectItem>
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
                <SelectValue placeholder="Select market approach" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="b2b">B2B</SelectItem>
                <SelectItem value="b2c">B2C</SelectItem>
                <SelectItem value="b2b2c">B2B2C</SelectItem>
                <SelectItem value="marketplace">Marketplace</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="online-distribution"
                checked={Boolean(data.onlineDistributionAllowed)}
                onCheckedChange={(checked) => updateData({ onlineDistributionAllowed: Boolean(checked) })}
              />
              <Label htmlFor="online-distribution">Allow online distribution</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="physical-distribution"
                checked={Boolean(data.physicalDistribution)}
                onCheckedChange={(checked) => updateData({ physicalDistribution: Boolean(checked) })}
              />
              <Label htmlFor="physical-distribution">Allow physical distribution</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Downstream Distributors */}
      <Card>
        <CardHeader>
          <CardTitle>Downstream Distributors</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <Input
              placeholder="Distributor name"
              value={newDistributor.name}
              onChange={(e) => setNewDistributor({ ...newDistributor, name: e.target.value })}
            />
            <Select 
              value={newDistributor.type} 
              onValueChange={(value) => setNewDistributor({ ...newDistributor, type: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="retailer">Retailer</SelectItem>
                <SelectItem value="wholesaler">Wholesaler</SelectItem>
                <SelectItem value="reseller">Reseller</SelectItem>
                <SelectItem value="agent">Agent</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={addDistributor} disabled={!newDistributor.name || !newDistributor.type}>
              <Plus className="w-4 h-4 mr-2" />
              Add Distributor
            </Button>
          </div>

          {data.downstreamDistributors && data.downstreamDistributors.length > 0 && (
            <div className="space-y-2">
              {data.downstreamDistributors.map((distributor, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <span className="font-medium">{distributor.name}</span>
                    <span className="ml-2 text-sm text-gray-600">({distributor.type})</span>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeDistributor(index)}>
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
          <CardTitle>Distribution Channels</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <Select 
              value={newChannel.platform} 
              onValueChange={(value) => setNewChannel({ ...newChannel, platform: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select platform" />
              </SelectTrigger>
              <SelectContent>
                {platformOptions.map(platform => (
                  <SelectItem key={platform} value={platform}>
                    {platform}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              placeholder="Shop URL (optional)"
              value={newChannel.shopUrl}
              onChange={(e) => setNewChannel({ ...newChannel, shopUrl: e.target.value })}
            />
            <Button onClick={addChannel} disabled={!newChannel.platform}>
              <Plus className="w-4 h-4 mr-2" />
              Add Channel
            </Button>
          </div>

          {data.distributionChannels && data.distributionChannels.length > 0 && (
            <div className="space-y-2">
              {data.distributionChannels.map((channel, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <span className="font-medium">{channel.platform}</span>
                    {channel.shopUrl && (
                      <a href={channel.shopUrl} target="_blank" rel="noopener noreferrer" className="ml-2 text-sm text-blue-600">
                        View Shop
                      </a>
                    )}
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeChannel(index)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Summary */}
      {(data.distributionModel || data.downstreamDistributors?.length || data.distributionChannels?.length) && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">Distribution Summary</span>
            </div>
            <div className="text-sm text-blue-700 space-y-1">
              <p>• Distribution model: {data.distributionModel || 'Not set'}</p>
              <p>• Distributors: {data.downstreamDistributors?.length || 0}</p>
              <p>• Channels: {data.distributionChannels?.length || 0}</p>
              <p>• Online allowed: {data.onlineDistributionAllowed ? 'Yes' : 'No'}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
