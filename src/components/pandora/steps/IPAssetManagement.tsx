import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Shield, Upload, Plus, X, CheckCircle, AlertTriangle, 
  FileText, Image, Camera, Video, Users, Edit3, Eye
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';
import { toast } from 'sonner';

interface IPAssetManagementProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const IPAssetManagement: React.FC<IPAssetManagementProps> = ({
  data,
  updateData
}) => {
  const [newAsset, setNewAsset] = useState({
    id: '',
    name: '',
    type: 'image',
    description: '',
    file: null as File | null,
    usageRights: [] as string[],
    territories: [] as string[],
    exclusivity: 'non-exclusive',
    aiGenerated: false,
    chainOfTitle: [] as File[],
    metadataExtracted: false
  });

  const assetTypes = [
    { value: 'image', label: 'Image/Photo', icon: Camera, description: 'Photos, illustrations, graphics' },
    { value: 'video', label: 'Video Content', icon: Video, description: 'Videos, animations, footage' },
    { value: 'audio', label: 'Audio Content', icon: FileText, description: 'Music, sound effects, podcasts' },
    { value: 'text', label: 'Text/Written', icon: FileText, description: 'Articles, scripts, copy' },
    { value: 'brand', label: 'Brand Assets', icon: Users, description: 'Logos, trademarks, brand elements' }
  ];

  const addAsset = () => {
    if (!newAsset.name || !newAsset.type) {
      toast.error('Asset name and type are required');
      return;
    }

    const currentAssets = data.assets || [];
    const uniqueId = `asset-${Date.now()}`;
    
    updateData({
      assets: [...currentAssets, { ...newAsset, id: uniqueId }]
    });
    
    setNewAsset({
      id: '',
      name: '',
      type: 'image',
      description: '',
      file: null,
      usageRights: [],
      territories: [],
      exclusivity: 'non-exclusive',
      aiGenerated: false,
      chainOfTitle: [],
      metadataExtracted: false
    });
    
    toast.success('Asset added successfully');
  };

  const removeAsset = (id: string) => {
    const updatedAssets = (data.assets || []).filter(asset => asset.id !== id);
    updateData({ assets: updatedAssets });
    toast.info('Asset removed');
  };

  const usageRightsOptions = [
    'Commercial Use', 'Non-Commercial Use', 'Editorial Use', 'Resale Rights',
    'Modification Rights', 'Distribution Rights', 'Public Display', 'Digital Rights',
    'Print Rights', 'Broadcasting Rights', 'Streaming Rights', 'Social Media'
  ];

  const exclusivityOptions = [
    { value: 'exclusive', label: 'Exclusive', description: 'Only this licensee can use' },
    { value: 'non-exclusive', label: 'Non-Exclusive', description: 'Multiple licensees allowed' },
    { value: 'semi-exclusive', label: 'Semi-Exclusive', description: 'Limited number of licensees' }
  ];

  const addUsageRight = (right: string) => {
    if (!newAsset.usageRights.includes(right)) {
      setNewAsset({
        ...newAsset,
        usageRights: [...newAsset.usageRights, right]
      });
    }
  };

  const removeUsageRight = (right: string) => {
    setNewAsset({
      ...newAsset,
      usageRights: newAsset.usageRights.filter(r => r !== right)
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-600" />
            IP Asset Management
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Add and configure intellectual property assets for this licensing agreement
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="add-asset" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="add-asset">Add Asset</TabsTrigger>
              <TabsTrigger value="asset-list">Asset List</TabsTrigger>
              <TabsTrigger value="bulk-upload">Bulk Upload</TabsTrigger>
            </TabsList>

            <TabsContent value="add-asset" className="space-y-4">
              <div className="space-y-4 p-4 border rounded-lg">
                <h3 className="font-medium">Add New IP Asset</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="asset-name">
                      Asset Name <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
                    </Label>
                    <Input
                      id="asset-name"
                      value={newAsset.name}
                      onChange={(e) => setNewAsset({ ...newAsset, name: e.target.value })}
                      placeholder="Enter asset name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="asset-type">
                      Asset Type <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
                    </Label>
                    <Select 
                      value={newAsset.type} 
                      onValueChange={(value) => setNewAsset({ ...newAsset, type: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {assetTypes.map(type => (
                          <SelectItem key={type.value} value={type.value}>
                            <div className="flex items-center gap-2">
                              <type.icon className="w-4 h-4" />
                              <div>
                                <div className="font-medium">{type.label}</div>
                                <div className="text-sm text-muted-foreground">{type.description}</div>
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="asset-description">Asset Description</Label>
                  <Textarea
                    id="asset-description"
                    value={newAsset.description}
                    onChange={(e) => setNewAsset({ ...newAsset, description: e.target.value })}
                    placeholder="Describe the asset, its features, and intended use..."
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Usage Rights</Label>
                  <div className="flex flex-wrap gap-2">
                    {usageRightsOptions.map(right => (
                      <Button
                        key={right}
                        variant={newAsset.usageRights.includes(right) ? "default" : "outline"}
                        size="sm"
                        onClick={() => 
                          newAsset.usageRights.includes(right) 
                            ? removeUsageRight(right)
                            : addUsageRight(right)
                        }
                      >
                        {right}
                      </Button>
                    ))}
                  </div>
                  {newAsset.usageRights.length > 0 && (
                    <p className="text-xs text-muted-foreground">
                      Selected: {newAsset.usageRights.join(', ')}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="exclusivity">Exclusivity Level</Label>
                  <Select 
                    value={newAsset.exclusivity} 
                    onValueChange={(value) => setNewAsset({ ...newAsset, exclusivity: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {exclusivityOptions.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                          <div>
                            <div className="font-medium">{option.label}</div>
                            <div className="text-sm text-muted-foreground">{option.description}</div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="ai-generated"
                    checked={newAsset.aiGenerated}
                    onCheckedChange={(checked) => setNewAsset({ ...newAsset, aiGenerated: Boolean(checked) })}
                  />
                  <Label htmlFor="ai-generated" className="text-sm">
                    This asset was generated using AI tools
                  </Label>
                </div>

                <div className="flex justify-between items-center pt-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Upload files and complete chain of title verification</span>
                  </div>
                  
                  <Button onClick={addAsset}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Asset
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="asset-list" className="space-y-4">
              {data.assets && data.assets.length > 0 ? (
                <div className="space-y-4">
                  <h3 className="font-medium">IP Assets ({data.assets.length})</h3>
                  <div className="space-y-4">
                    {data.assets.map((asset) => (
                      <div key={asset.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                              {assetTypes.find(t => t.value === asset.type)?.icon && (
                                React.createElement(assetTypes.find(t => t.value === asset.type)!.icon, {
                                  className: "w-6 h-6 text-gray-600"
                                })
                              )}
                            </div>
                            <div>
                              <div className="font-medium">{asset.name}</div>
                              <div className="text-sm text-muted-foreground capitalize">
                                {asset.type} • {asset.exclusivity}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">
                              <Edit3 className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeAsset(asset.id)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        {asset.description && (
                          <p className="text-sm text-gray-600 mb-3">{asset.description}</p>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <div className="text-sm font-medium">Usage Rights</div>
                            <div className="text-sm text-gray-600">
                              {asset.usageRights?.join(', ') || 'Not specified'}
                            </div>
                          </div>
                          <div>
                            <div className="text-sm font-medium">AI Generated</div>
                            <div className="text-sm">
                              {asset.aiGenerated ? (
                                <Badge variant="secondary">AI Generated</Badge>
                              ) : (
                                <Badge variant="outline">Human Created</Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Shield className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No IP assets added yet</p>
                  <p className="text-sm">Add your first asset to get started</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="bulk-upload" className="space-y-4">
              <div className="p-8 border-2 border-dashed border-gray-300 rounded-lg text-center">
                <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium mb-2">Bulk Asset Upload</h3>
                <p className="text-muted-foreground mb-4">
                  Upload multiple assets at once with batch metadata extraction
                </p>
                <Button variant="outline">
                  <Upload className="w-4 h-4 mr-2" />
                  Select Files
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {data.assets && data.assets.length > 0 && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-900">IP Assets Configured</span>
            </div>
            <p className="text-sm text-green-600 mt-1">
              {data.assets.length} IP asset{data.assets.length !== 1 ? 's' : ''} ready for licensing
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {data.assets.map(asset => (
                <Badge key={asset.id} variant="outline" className="text-green-700">
                  {asset.name}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
