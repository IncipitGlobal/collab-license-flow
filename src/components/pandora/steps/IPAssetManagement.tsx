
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
import { 
  Shield, Upload, Hash, CheckCircle, FileImage, AlertTriangle,
  Music, Video, Camera, Package, Users, Settings, Database,
  Plus, X, Edit3, Download, Eye
} from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';
import { toast } from 'sonner';

interface IPAssetManagementProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const IPAssetManagement: React.FC<IPAssetManagementProps> = ({
  data,
  updateData
}) => {
  const [isGeneratingHash, setIsGeneratingHash] = useState(false);
  const [activeAssetId, setActiveAssetId] = useState<string | null>(null);
  const [newContributor, setNewContributor] = useState('');

  const assetTypes = [
    { value: 'photo', label: 'Photo/Image', icon: Camera },
    { value: 'video', label: 'Video Content', icon: Video },
    { value: 'music', label: 'Music/Audio', icon: Music },
    { value: 'character', label: 'Character/Brand', icon: Users },
    { value: 'bundle', label: 'Asset Bundle', icon: Package }
  ];

  const usageRights = [
    'Reproduction Rights', 'Distribution Rights', 'Public Display Rights',
    'Public Performance Rights', 'Digital Rights', 'Modification Rights',
    'Commercial Use Rights', 'Educational Use Rights', 'Merchandising Rights',
    'Sublicensing Rights', 'Derivative Works', 'Synchronization Rights'
  ];

  const technicalFormats = [
    'JPEG', 'PNG', 'GIF', 'SVG', 'WebP', 'MP4', 'AVI', 'MOV',
    'MP3', 'WAV', 'FLAC', 'PDF', 'AI', 'PSD', 'RAW'
  ];

  const generateAssetHash = async (assetId: string) => {
    const asset = data.assets?.find(a => a.id === assetId);
    if (!asset?.file) {
      toast.error("No file found for this asset");
      return;
    }

    setIsGeneratingHash(true);
    
    // Simulate hash generation
    setTimeout(() => {
      const mockHash = `sha256_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
      
      const updatedAssets = data.assets?.map(a => 
        a.id === assetId ? { ...a, hash: mockHash } : a
      ) || [];
      
      updateData({ assets: updatedAssets });
      setIsGeneratingHash(false);
      toast.success("Asset hash generated successfully");
    }, 2000);
  };

  const addNewAsset = () => {
    const newAsset = {
      id: `asset_${Date.now()}`,
      type: 'photo' as const,
      usageRights: [],
      contributors: [],
      technicalFormats: [],
      metadata: {}
    };
    
    const currentAssets = data.assets || [];
    updateData({ assets: [...currentAssets, newAsset] });
    setActiveAssetId(newAsset.id);
    toast.success("New asset added");
  };

  const removeAsset = (assetId: string) => {
    const updatedAssets = data.assets?.filter(a => a.id !== assetId) || [];
    updateData({ assets: updatedAssets });
    if (activeAssetId === assetId) {
      setActiveAssetId(null);
    }
    toast.success("Asset removed");
  };

  const updateAsset = (assetId: string, updates: any) => {
    const updatedAssets = data.assets?.map(a => 
      a.id === assetId ? { ...a, ...updates } : a
    ) || [];
    updateData({ assets: updatedAssets });
  };

  const handleFileUpload = (assetId: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size must be less than 10MB");
      return;
    }

    updateAsset(assetId, { file });
    toast.success(`File uploaded for asset`);
  };

  const toggleUsageRight = (assetId: string, right: string) => {
    const asset = data.assets?.find(a => a.id === assetId);
    if (!asset) return;

    const currentRights = asset.usageRights || [];
    const updatedRights = currentRights.includes(right)
      ? currentRights.filter(r => r !== right)
      : [...currentRights, right];
    
    updateAsset(assetId, { usageRights: updatedRights });
  };

  const addContributor = (assetId: string) => {
    if (!newContributor.trim()) return;
    
    const asset = data.assets?.find(a => a.id === assetId);
    if (!asset) return;

    const currentContributors = asset.contributors || [];
    if (!currentContributors.includes(newContributor)) {
      updateAsset(assetId, { contributors: [...currentContributors, newContributor] });
      setNewContributor('');
      toast.success("Contributor added");
    }
  };

  const removeContributor = (assetId: string, contributor: string) => {
    const asset = data.assets?.find(a => a.id === assetId);
    if (!asset) return;

    const updatedContributors = (asset.contributors || []).filter(c => c !== contributor);
    updateAsset(assetId, { contributors: updatedContributors });
  };

  const generateCertificateId = (assetId: string) => {
    const certificateId = `IGL-${Math.random().toString(36).substr(2, 8).toUpperCase()}`;
    updateAsset(assetId, { certificateId });
    toast.success("Certificate ID generated");
  };

  const activeAsset = data.assets?.find(a => a.id === activeAssetId);
  const totalAssets = data.assets?.length || 0;
  const completedAssets = data.assets?.filter(a => a.file && a.hash && a.certificateId).length || 0;

  return (
    <div className="space-y-6">
      {/* Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" />
              Multi-Asset IP Management
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">
                {completedAssets}/{totalAssets} Complete
              </Badge>
              <Button onClick={addNewAsset} size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Asset
              </Button>
            </div>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Manage multiple IP assets with comprehensive metadata, contributor tracking, and licensing configurations
          </p>
        </CardHeader>
      </Card>

      {/* Asset List */}
      <Card>
        <CardHeader>
          <CardTitle>Asset Portfolio</CardTitle>
        </CardHeader>
        <CardContent>
          {totalAssets === 0 ? (
            <div className="text-center py-8">
              <Package className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <h3 className="font-medium mb-2">No Assets Added</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Start by adding your first IP asset to the portfolio
              </p>
              <Button onClick={addNewAsset}>
                <Plus className="w-4 h-4 mr-2" />
                Add First Asset
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.assets?.map((asset) => {
                const AssetIcon = assetTypes.find(t => t.value === asset.type)?.icon || FileImage;
                const isComplete = asset.file && asset.hash && asset.certificateId;
                
                return (
                  <Card 
                    key={asset.id} 
                    className={`cursor-pointer transition-colors ${
                      activeAssetId === asset.id ? 'border-blue-500 bg-blue-50' : ''
                    }`}
                    onClick={() => setActiveAssetId(asset.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <AssetIcon className="w-5 h-5 text-blue-600" />
                          <Badge variant="outline" className="text-xs">
                            {assetTypes.find(t => t.value === asset.type)?.label}
                          </Badge>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeAsset(asset.id);
                          }}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          {asset.file ? (
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 text-orange-600" />
                          )}
                          <span className="text-sm">
                            {asset.file ? asset.file.name : 'No file uploaded'}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {asset.hash ? (
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          ) : (
                            <Hash className="w-4 h-4 text-gray-400" />
                          )}
                          <span className="text-sm">
                            {asset.hash ? 'Hash generated' : 'Hash pending'}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {asset.certificateId ? (
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          ) : (
                            <Shield className="w-4 h-4 text-gray-400" />
                          )}
                          <span className="text-sm">
                            {asset.certificateId ? asset.certificateId : 'Certificate pending'}
                          </span>
                        </div>
                      </div>
                      
                      {isComplete && (
                        <Badge className="w-full mt-3 justify-center" variant="default">
                          Ready for Licensing
                        </Badge>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Asset Details */}
      {activeAsset && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Edit3 className="w-5 h-5" />
              Asset Configuration: {activeAsset.id}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="basic" className="space-y-4">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="basic">Basic Info</TabsTrigger>
                <TabsTrigger value="upload">File Upload</TabsTrigger>
                <TabsTrigger value="rights">Usage Rights</TabsTrigger>
                <TabsTrigger value="contributors">Contributors</TabsTrigger>
                <TabsTrigger value="metadata">Metadata</TabsTrigger>
              </TabsList>

              {/* Basic Info Tab */}
              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Asset Type</Label>
                    <Select
                      value={activeAsset.type}
                      onValueChange={(value: any) => updateAsset(activeAsset.id, { type: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {assetTypes.map(type => (
                          <SelectItem key={type.value} value={type.value}>
                            <div className="flex items-center gap-2">
                              <type.icon className="w-4 h-4" />
                              {type.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Certificate ID</Label>
                    <div className="flex gap-2">
                      <Input
                        value={activeAsset.certificateId || ''}
                        onChange={(e) => updateAsset(activeAsset.id, { certificateId: e.target.value })}
                        placeholder="IGL-XXXXXXXX"
                      />
                      <Button
                        variant="outline"
                        onClick={() => generateCertificateId(activeAsset.id)}
                      >
                        Generate
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Technical Formats</Label>
                  <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                    {technicalFormats.map(format => (
                      <div key={format} className="flex items-center space-x-2">
                        <Checkbox
                          id={`${activeAsset.id}-${format}`}
                          checked={activeAsset.technicalFormats?.includes(format) || false}
                          onCheckedChange={(checked) => {
                            const current = activeAsset.technicalFormats || [];
                            const updated = checked
                              ? [...current, format]
                              : current.filter(f => f !== format);
                            updateAsset(activeAsset.id, { technicalFormats: updated });
                          }}
                        />
                        <Label htmlFor={`${activeAsset.id}-${format}`} className="text-sm">
                          {format}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* File Upload Tab */}
              <TabsContent value="upload" className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <Label>Upload Asset File</Label>
                    <div className="mt-2">
                      <input
                        id={`file-${activeAsset.id}`}
                        type="file"
                        onChange={(e) => handleFileUpload(activeAsset.id, e)}
                        className="hidden"
                      />
                      <Button
                        variant="outline"
                        onClick={() => document.getElementById(`file-${activeAsset.id}`)?.click()}
                        className="w-full border-dashed h-20"
                      >
                        <Upload className="w-6 h-6 mr-2" />
                        {activeAsset.file ? `Change File: ${activeAsset.file.name}` : 'Upload Asset File (≤ 10MB)'}
                      </Button>
                    </div>
                  </div>

                  {activeAsset.file && (
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="font-medium text-green-900">File Uploaded</span>
                        </div>
                        <p className="text-sm text-green-700">
                          {activeAsset.file.name} ({(activeAsset.file.size / 1024 / 1024).toFixed(2)} MB)
                        </p>
                      </div>

                      <div>
                        <Label>Generate Asset Hash</Label>
                        <div className="flex gap-2 mt-2">
                          <Input
                            value={activeAsset.hash || ''}
                            readOnly
                            placeholder="Auto-generated SHA-256 hash"
                            className="font-mono text-sm"
                          />
                          <Button
                            variant="outline"
                            onClick={() => generateAssetHash(activeAsset.id)}
                            disabled={isGeneratingHash}
                          >
                            <Hash className="w-4 h-4 mr-2" />
                            {isGeneratingHash ? 'Generating...' : 'Generate'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>

              {/* Usage Rights Tab */}
              <TabsContent value="rights" className="space-y-4">
                <div>
                  <Label className="text-base font-medium">Select Usage Rights</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                    {usageRights.map((right) => (
                      <div key={right} className="flex items-center space-x-2">
                        <Checkbox
                          id={`${activeAsset.id}-right-${right}`}
                          checked={activeAsset.usageRights?.includes(right) || false}
                          onCheckedChange={() => toggleUsageRight(activeAsset.id, right)}
                        />
                        <Label htmlFor={`${activeAsset.id}-right-${right}`} className="text-sm">
                          {right}
                        </Label>
                      </div>
                    ))}
                  </div>
                  
                  {activeAsset.usageRights && activeAsset.usageRights.length > 0 && (
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-blue-600" />
                        <span className="font-medium text-blue-700">Selected Rights ({activeAsset.usageRights.length})</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {activeAsset.usageRights.map((right) => (
                          <Badge key={right} variant="outline" className="text-xs">
                            {right}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>

              {/* Contributors Tab */}
              <TabsContent value="contributors" className="space-y-4">
                <div>
                  <Label>Add Contributors</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      value={newContributor}
                      onChange={(e) => setNewContributor(e.target.value)}
                      placeholder="Enter contributor name or role"
                      onKeyPress={(e) => e.key === 'Enter' && addContributor(activeAsset.id)}
                    />
                    <Button
                      onClick={() => addContributor(activeAsset.id)}
                      disabled={!newContributor.trim()}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {activeAsset.contributors && activeAsset.contributors.length > 0 && (
                  <div className="space-y-2">
                    <Label>Current Contributors</Label>
                    <div className="space-y-2">
                      {activeAsset.contributors.map((contributor, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-blue-600" />
                            <span>{contributor}</span>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeContributor(activeAsset.id, contributor)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>

              {/* Metadata Tab */}
              <TabsContent value="metadata" className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <Label>Custom Metadata (JSON format)</Label>
                    <Textarea
                      value={JSON.stringify(activeAsset.metadata || {}, null, 2)}
                      onChange={(e) => {
                        try {
                          const metadata = JSON.parse(e.target.value);
                          updateAsset(activeAsset.id, { metadata });
                        } catch (error) {
                          // Invalid JSON, don't update
                        }
                      }}
                      placeholder='{"description": "Asset description", "tags": ["tag1", "tag2"]}'
                      className="font-mono text-sm h-32"
                    />
                  </div>
                  
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium mb-2">Metadata Examples:</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>• description: "Detailed asset description"</p>
                      <p>• tags: ["photography", "landscape", "commercial"]</p>
                      <p>• createdDate: "2024-01-01"</p>
                      <p>• location: "New York, USA"</p>
                      <p>• dimensions: "1920x1080"</p>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}

      {/* Validation Summary */}
      {totalAssets > 0 && (
        <Card className={completedAssets === totalAssets ? "bg-green-50 border-green-200" : "bg-orange-50 border-orange-200"}>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              {completedAssets === totalAssets ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-orange-600" />
              )}
              <span className="font-medium">
                {completedAssets === totalAssets ? 
                  "All Assets Ready for Licensing" : 
                  `${totalAssets - completedAssets} Asset(s) Need Completion`
                }
              </span>
            </div>
            <p className="text-sm mt-1">
              {completedAssets === totalAssets ? 
                "All IP assets have been uploaded, hashed, and certified. Ready to proceed to territory configuration." :
                "Please ensure all assets have files uploaded, hashes generated, and certificate IDs assigned."
              }
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
