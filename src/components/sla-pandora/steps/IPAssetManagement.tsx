
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Shield, Upload, Plus, X, CheckCircle } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface IPAssetManagementProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const IPAssetManagement: React.FC<IPAssetManagementProps> = ({ data, updateData }) => {
  const [newAssetType, setNewAssetType] = useState<string>('');

  const addAsset = () => {
    if (!newAssetType) {
      toast.error('Please select asset type');
      return;
    }

    const newAsset = {
      id: Date.now().toString(),
      type: newAssetType as any,
      hash: `hash_${Date.now()}`,
      certificateId: `CERT_${Date.now()}`,
      metadata: {},
      usageRights: [],
      contributors: [],
      technicalFormats: []
    };

    const currentAssets = data.assets || [];
    updateData({ assets: [...currentAssets, newAsset] });
    setNewAssetType('');
    toast.success('Asset added successfully');
  };

  const removeAsset = (index: number) => {
    const currentAssets = data.assets || [];
    const updatedAssets = currentAssets.filter((_, i) => i !== index);
    updateData({ assets: updatedAssets });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            IP Asset Management
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="asset-type">Asset Type</Label>
            <Select value={newAssetType} onValueChange={setNewAssetType}>
              <SelectTrigger>
                <SelectValue placeholder="Select asset type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="photo">Photo</SelectItem>
                <SelectItem value="video">Video</SelectItem>
                <SelectItem value="music">Music</SelectItem>
                <SelectItem value="character">Character</SelectItem>
                <SelectItem value="bundle">Bundle</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button onClick={addAsset} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Asset
          </Button>

          {data.assets && data.assets.length > 0 && (
            <div className="space-y-2">
              <Label>Current Assets</Label>
              {data.assets.map((asset, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <span className="font-medium capitalize">{asset.type}</span>
                    <Badge variant="outline" className="ml-2">{asset.id}</Badge>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeAsset(index)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {data.assets && data.assets.length > 0 && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">
                {data.assets.length} assets configured
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
