
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Coins, Plus, X, CheckCircle } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface RoyaltyDistributionProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const RoyaltyDistribution: React.FC<RoyaltyDistributionProps> = ({ data, updateData }) => {
  const [newLevel, setNewLevel] = useState({ description: '', percentage: 0, recipient: '' });

  const addWaterfallLevel = () => {
    if (!newLevel.description || !newLevel.percentage || !newLevel.recipient) {
      toast.error('Please fill all waterfall level fields');
      return;
    }

    const currentLevels = data.waterfallLevels || [];
    const waterfallLevel = {
      id: Date.now().toString(),
      priority: currentLevels.length + 1,
      description: newLevel.description,
      percentage: newLevel.percentage,
      recipient: newLevel.recipient
    };

    updateData({ waterfallLevels: [...currentLevels, waterfallLevel] });
    setNewLevel({ description: '', percentage: 0, recipient: '' });
    toast.success('Waterfall level added');
  };

  const removeWaterfallLevel = (index: number) => {
    const currentLevels = data.waterfallLevels || [];
    const updatedLevels = currentLevels.filter((_, i) => i !== index);
    updateData({ waterfallLevels: updatedLevels });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Coins className="w-5 h-5 text-green-600" />
            Royalty Distribution
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="annually">Annually</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="platform-fee">Platform Fee (%)</Label>
              <Input
                id="platform-fee"
                type="number"
                max="100"
                placeholder="e.g., 2.5"
                value={data.platformFeePercentage || ''}
                onChange={(e) => updateData({ platformFeePercentage: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="automatic-distribution"
              checked={Boolean(data.automaticDistribution)}
              onCheckedChange={(checked) => updateData({ automaticDistribution: Boolean(checked) })}
            />
            <Label htmlFor="automatic-distribution">Enable automatic distribution</Label>
          </div>

          <div className="border-t pt-4">
            <Label className="text-base font-medium">Waterfall Distribution Levels</Label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2">
              <Input
                placeholder="Description"
                value={newLevel.description}
                onChange={(e) => setNewLevel({ ...newLevel, description: e.target.value })}
              />
              <Input
                type="number"
                placeholder="Percentage"
                value={newLevel.percentage || ''}
                onChange={(e) => setNewLevel({ ...newLevel, percentage: Number(e.target.value) })}
              />
              <Input
                placeholder="Recipient"
                value={newLevel.recipient}
                onChange={(e) => setNewLevel({ ...newLevel, recipient: e.target.value })}
              />
            </div>
            <Button onClick={addWaterfallLevel} className="mt-2 w-full" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Waterfall Level
            </Button>
          </div>

          {data.waterfallLevels && data.waterfallLevels.length > 0 && (
            <div className="space-y-2">
              <Label>Current Waterfall Levels</Label>
              {data.waterfallLevels.map((level, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <span className="font-medium">{level.description}</span>
                    <div className="text-sm text-gray-500">
                      {level.percentage}% → {level.recipient}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeWaterfallLevel(index)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {data.distributionFrequency && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-900">
                {data.distributionFrequency} distribution configured
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
