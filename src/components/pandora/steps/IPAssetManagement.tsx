import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Shield, Upload, Plus, X, CheckCircle, FileText, Image, Video, Music, Users, Hash, Award, Zap } from 'lucide-react';
import { toast } from 'sonner';
import { PANDORAData } from '@/hooks/usePANDORAData';

interface IPAssetManagementProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const IPAssetManagement: React.FC<IPAssetManagementProps> = ({
  data,
  updateData
}) => {
  const [newAsset, setNewAsset] = useState({
    type: '',
    file: null as File | null,
    hash: '',
    certificateId: ''
  });

  const assetTypes = [
    'photo', 'video', 'music', 'character', 'bundle'
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      setNewAsset({ ...newAsset, file });
    }
  };

  const addAsset = () => {
    if (!newAsset.type || !newAsset.file) {
      toast.error('Please select asset type and upload a file');
      return;
    }

    const asset = {
      id: Date.now().toString(),
      type: newAsset.type as any,
      file: newAsset.file,
      hash: newAsset.hash,
      certificateId: newAsset.certificateId,
      metadata: {},
      usageRights: [],
      royaltyStructure: {},
      contributors: [],
      technicalFormats: []
    };

    const currentAssets = data.assets || [];
    updateData({ assets: [...currentAssets, asset] });
    setNewAsset({ type: '', file: null, hash: '', certificateId: '' });
    toast.success('Asset added successfully');
  };

  const removeAsset = (index: number) => {
    const currentAssets = data.assets || [];
    const updatedAssets = currentAssets.filter((_, i) => i !== index);
    updateData({ assets: updatedAssets });
  };

  return (
    <div className="space-y-6">
      {/* Asset Upload & Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            IP Asset Management
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Upload and configure intellectual property assets
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="asset-type">Asset Type</Label>
              <Select 
                value={newAsset.type} 
                onValueChange={(value) => setNewAsset({ ...newAsset, type: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select asset type" />
                </SelectTrigger>
                <SelectContent>
                  {assetTypes.map(type => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="asset-file">Upload Asset</Label>
              <Input
                id="asset-file"
                type="file"
                onChange={handleFileChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="asset-hash">Asset Hash</Label>
              <Input
                id="asset-hash"
                placeholder="Enter asset hash"
                value={newAsset.hash}
                onChange={(e) => setNewAsset({ ...newAsset, hash: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="certificate-id">Certificate ID</Label>
              <Input
                id="certificate-id"
                placeholder="Enter certificate ID"
                value={newAsset.certificateId}
                onChange={(e) => setNewAsset({ ...newAsset, certificateId: e.target.value })}
              />
            </div>
          </div>

          <Button onClick={addAsset} disabled={!newAsset.type || !newAsset.file}>
            <Plus className="w-4 h-4 mr-2" />
            Add Asset
          </Button>
        </CardContent>
      </Card>

      {/* Current Assets */}
      {data.assets && data.assets.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Current Assets ({data.assets.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.assets.map((asset, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <span className="font-medium">{asset.file?.name}</span>
                  <div className="text-sm text-gray-500 flex items-center gap-2">
                    <span>{asset.type}</span>
                    <Badge variant="outline">Verified</Badge>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => removeAsset(index)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
};
