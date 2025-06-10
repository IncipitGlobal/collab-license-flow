
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { RefreshCw, Plus, X, CheckCircle } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface LegacyAssetReplacementProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const LegacyAssetReplacement: React.FC<LegacyAssetReplacementProps> = ({ data, updateData }) => {
  const [newAsset, setNewAsset] = useState({
    originalId: '',
    title: '',
    type: '',
    currentLocation: ''
  });

  const addLegacyAsset = () => {
    if (!newAsset.originalId || !newAsset.title || !newAsset.type) {
      toast.error('Please fill required fields');
      return;
    }

    const asset = {
      id: Date.now().toString(),
      originalId: newAsset.originalId,
      title: newAsset.title,
      type: newAsset.type as any,
      currentLocation: newAsset.currentLocation,
      replacementStatus: 'pending' as const,
      migrationNotes: ''
    };

    const currentAssets = data.legacyAssets || [];
    updateData({ legacyAssets: [...currentAssets, asset] });
    setNewAsset({ originalId: '', title: '', type: '', currentLocation: '' });
    toast.success('Legacy asset added');
  };

  const removeLegacyAsset = (index: number) => {
    const currentAssets = data.legacyAssets || [];
    const updatedAssets = currentAssets.filter((_, i) => i !== index);
    updateData({ legacyAssets: updatedAssets });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-purple-600" />
            Legacy Asset Replacement
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="auto-migration"
                checked={Boolean(data.autoMigrationEnabled)}
                onCheckedChange={(checked) => updateData({ autoMigrationEnabled: Boolean(checked) })}
              />
              <Label htmlFor="auto-migration">Auto-migration enabled</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="backup-originals"
                checked={Boolean(data.backupOriginals)}
                onCheckedChange={(checked) => updateData({ backupOriginals: Boolean(checked) })}
              />
              <Label htmlFor="backup-originals">Backup originals</Label>
            </div>
          </div>

          <div className="border-t pt-4">
            <Label className="text-base font-medium">Add Legacy Asset</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
              <Input
                placeholder="Original Asset ID"
                value={newAsset.originalId}
                onChange={(e) => setNewAsset({ ...newAsset, originalId: e.target.value })}
              />
              <Input
                placeholder="Asset Title"
                value={newAsset.title}
                onChange={(e) => setNewAsset({ ...newAsset, title: e.target.value })}
              />
              <Select 
                value={newAsset.type} 
                onValueChange={(value) => setNewAsset({ ...newAsset, type: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Asset type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="photo">Photo</SelectItem>
                  <SelectItem value="video">Video</SelectItem>
                  <SelectItem value="music">Music</SelectItem>
                  <SelectItem value="document">Document</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              <Input
                placeholder="Current Location/Path"
                value={newAsset.currentLocation}
                onChange={(e) => setNewAsset({ ...newAsset, currentLocation: e.target.value })}
              />
            </div>
            <Button onClick={addLegacyAsset} className="mt-2 w-full" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Legacy Asset
            </Button>
          </div>

          {data.legacyAssets && data.legacyAssets.length > 0 && (
            <div className="space-y-2">
              <Label>Legacy Assets ({data.legacyAssets.length})</Label>
              {data.legacyAssets.map((asset, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <span className="font-medium">{asset.title}</span>
                    <div className="text-sm text-gray-500 flex items-center gap-2">
                      <span>{asset.type}</span>
                      <Badge variant="outline" className="capitalize">
                        {asset.replacementStatus}
                      </Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeLegacyAsset(index)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
