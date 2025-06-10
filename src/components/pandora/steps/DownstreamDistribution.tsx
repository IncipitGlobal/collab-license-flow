
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Network, Users, MapPin, Plus, X, CheckCircle, TrendingDown } from 'lucide-react';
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
  const [newChannel, setNewChannel] = useState({
    name: '',
    type: '',
    commission: 0,
    exclusivity: false
  });

  const addDistributionChannel = () => {
    if (!newChannel.name || !newChannel.type) {
      toast.error('Please fill required fields');
      return;
    }

    const channel = {
      id: Date.now().toString(),
      name: newChannel.name,
      type: newChannel.type as any,
      commission: newChannel.commission,
      exclusivity: newChannel.exclusivity,
      territory: 'global',
      performanceMetrics: {},
      contractTerms: {}
    };

    const currentChannels = data.distributionChannels || [];
    updateData({ distributionChannels: [...currentChannels, channel] });
    setNewChannel({ name: '', type: '', commission: 0, exclusivity: false });
    toast.success('Distribution channel added');
  };

  const removeChannel = (index: number) => {
    const currentChannels = data.distributionChannels || [];
    const updatedChannels = currentChannels.filter((_, i) => i !== index);
    updateData({ distributionChannels: updatedChannels });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Network className="w-5 h-5 text-blue-600" />
            Downstream Distribution Network
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure distribution channels and downstream licensing
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="multi-tier"
                checked={Boolean(data.multiTierDistribution)}
                onCheckedChange={(checked) => updateData({ multiTierDistribution: Boolean(checked) })}
              />
              <Label htmlFor="multi-tier">Enable multi-tier distribution</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="sub-licensing"
                checked={Boolean(data.subLicensingEnabled)}
                onCheckedChange={(checked) => updateData({ subLicensingEnabled: Boolean(checked) })}
              />
              <Label htmlFor="sub-licensing">Allow sub-licensing</Label>
            </div>
          </div>

          <div className="border-t pt-4">
            <Label className="text-base font-medium">Add Distribution Channel</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
              <Input
                placeholder="Channel Name"
                value={newChannel.name}
                onChange={(e) => setNewChannel({ ...newChannel, name: e.target.value })}
              />
              <Select 
                value={newChannel.type} 
                onValueChange={(value) => setNewChannel({ ...newChannel, type: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Channel type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="streaming">Streaming Platform</SelectItem>
                  <SelectItem value="retail">Retail Store</SelectItem>
                  <SelectItem value="digital">Digital Marketplace</SelectItem>
                  <SelectItem value="broadcast">Broadcast Network</SelectItem>
                  <SelectItem value="distributor">Third-party Distributor</SelectItem>
                </SelectContent>
              </Select>
              <div className="space-y-1">
                <Label className="text-sm">Commission Rate (%)</Label>
                <Slider
                  value={[newChannel.commission]}
                  onValueChange={(value) => setNewChannel({ ...newChannel, commission: value[0] })}
                  max={50}
                  step={1}
                />
                <div className="text-sm text-center">{newChannel.commission}%</div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="exclusive-channel"
                  checked={newChannel.exclusivity}
                  onCheckedChange={(checked) => setNewChannel({ ...newChannel, exclusivity: Boolean(checked) })}
                />
                <Label htmlFor="exclusive-channel" className="text-sm">Exclusive channel</Label>
              </div>
            </div>
            <Button onClick={addDistributionChannel} className="mt-2 w-full" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Channel
            </Button>
          </div>

          {data.distributionChannels && data.distributionChannels.length > 0 && (
            <div className="space-y-2">
              <Label>Distribution Channels ({data.distributionChannels.length})</Label>
              {data.distributionChannels.map((channel, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <span className="font-medium">{channel.name}</span>
                    <div className="text-sm text-gray-500 flex items-center gap-2">
                      <span>{channel.type}</span>
                      <span>{channel.commission}% commission</span>
                      {channel.exclusivity && <Badge variant="outline">Exclusive</Badge>}
                    </div>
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

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-green-600" />
            Channel Performance Tracking
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <TrendingDown className="w-8 h-8 mx-auto text-blue-600 mb-2" />
              <div className="font-medium">Total Channels</div>
              <div className="text-sm text-gray-600">{data.distributionChannels?.length || 0}</div>
            </div>
            
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <MapPin className="w-8 h-8 mx-auto text-green-600 mb-2" />
              <div className="font-medium">Territory Coverage</div>
              <div className="text-sm text-gray-600">{data.territories?.length || 0} regions</div>
            </div>
            
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <Network className="w-8 h-8 mx-auto text-orange-600 mb-2" />
              <div className="font-medium">Avg Commission</div>
              <div className="text-sm text-gray-600">
                {data.distributionChannels?.length ? 
                  Math.round(data.distributionChannels.reduce((sum, ch) => sum + ch.commission, 0) / data.distributionChannels.length) : 0}%
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="performance-metrics">Performance Tracking Requirements</Label>
            <Textarea
              id="performance-metrics"
              placeholder="Define KPIs, reporting requirements, and performance benchmarks for distribution channels..."
              value={data.distributionMetrics || ''}
              onChange={(e) => updateData({ distributionMetrics: e.target.value })}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
