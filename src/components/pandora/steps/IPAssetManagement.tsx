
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
  FileText, Camera, Video, Users, Edit3, Hash, Database,
  Link, Download, Search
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
    type: 'photo' as 'photo' | 'video' | 'music' | 'character' | 'bundle',
    description: '',
    file: null as File | null,
    hash: '',
    certificateId: '',
    usageRights: [] as string[],
    territories: [] as string[],
    exclusivity: 'non-exclusive',
    aiGenerated: false,
    chainOfTitle: [] as File[],
    metadataExtracted: false
  });

  const [isVerifying, setIsVerifying] = useState(false);
  const [bulkFiles, setBulkFiles] = useState<File[]>([]);
  const [bulkUploadProgress, setBulkUploadProgress] = useState(0);

  const assetTypes = [
    { value: 'photo', label: 'Image/Photo', icon: Camera, description: 'Photos, illustrations, graphics' },
    { value: 'video', label: 'Video Content', icon: Video, description: 'Videos, animations, footage' },
    { value: 'music', label: 'Audio Content', icon: FileText, description: 'Music, sound effects, podcasts' },
    { value: 'character', label: 'Character Assets', icon: Users, description: 'Characters, mascots, personalities' },
    { value: 'bundle', label: 'Asset Bundle', icon: FileText, description: 'Multiple related assets' }
  ];

  const verifyIGLCertificate = async () => {
    if (!newAsset.certificateId) {
      toast.error('Please enter an IGL Nexus certificate ID');
      return;
    }

    setIsVerifying(true);
    
    // Simulate IGL Nexus API call
    setTimeout(() => {
      // Mock response from IGL Nexus
      const mockAssetData = {
        name: `Asset_${newAsset.certificateId.split('_').pop()}`,
        hash: `sha256_${newAsset.certificateId}_verified`,
        type: 'photo' as const,
        description: 'Asset retrieved from IGL Nexus registry',
        usageRights: ['Commercial Use', 'Digital Rights'],
        territories: ['Global'],
        metadataExtracted: true
      };

      setNewAsset({
        ...newAsset,
        ...mockAssetData
      });

      setIsVerifying(false);
      toast.success('Asset data retrieved from IGL Nexus successfully');
    }, 2000);
  };

  const addAsset = () => {
    if (!newAsset.certificateId || !newAsset.hash) {
      toast.error('Please verify the IGL Nexus certificate first');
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
      type: 'photo',
      description: '',
      file: null,
      hash: '',
      certificateId: '',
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

  const handleOptionalFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setNewAsset({ ...newAsset, file });
      toast.success('Reference file attached');
    }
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
            IP Asset Management via IGL Nexus
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Retrieve and configure IP assets using IGL Nexus certificate IDs. Assets are automatically verified and metadata is fetched from the registry.
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="add-asset" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="add-asset">Add Asset via IGL Nexus</TabsTrigger>
              <TabsTrigger value="asset-list">Asset List</TabsTrigger>
            </TabsList>

            <TabsContent value="add-asset" className="space-y-4">
              {/* IGL Nexus Integration Notice */}
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Database className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <h3 className="font-medium text-blue-900">IGL Nexus Integration</h3>
                      <p className="text-sm text-blue-700 mt-1">
                        Enter your IGL Nexus certificate ID to automatically retrieve asset data, hash codes, and metadata. 
                        No manual file upload required - everything is fetched from the registry.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-4 p-4 border rounded-lg">
                <h3 className="font-medium">Retrieve Asset from IGL Nexus</h3>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="certificate-id">
                      IGL Nexus Certificate ID <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id="certificate-id"
                        value={newAsset.certificateId}
                        onChange={(e) => setNewAsset({ ...newAsset, certificateId: e.target.value })}
                        placeholder="IGL_NEXUS_2024_ABC123"
                        className="flex-1"
                      />
                      <Button
                        onClick={verifyIGLCertificate}
                        disabled={isVerifying || !newAsset.certificateId}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        {isVerifying ? (
                          <>
                            <Search className="w-4 h-4 mr-2 animate-spin" />
                            Verifying...
                          </>
                        ) : (
                          <>
                            <Database className="w-4 h-4 mr-2" />
                            Verify & Fetch
                          </>
                        )}
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Enter the certificate ID from your IP registration in IGL Nexus
                    </p>
                  </div>

                  {newAsset.hash && (
                    <Card className="bg-green-50 border-green-200">
                      <CardHeader>
                        <CardTitle className="text-green-800 flex items-center gap-2 text-base">
                          <CheckCircle className="w-5 h-5" />
                          Asset Retrieved Successfully
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label className="text-sm font-medium">Asset Name</Label>
                            <Input
                              value={newAsset.name}
                              onChange={(e) => setNewAsset({ ...newAsset, name: e.target.value })}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label className="text-sm font-medium">Asset Type</Label>
                            <Select 
                              value={newAsset.type} 
                              onValueChange={(value: 'photo' | 'video' | 'music' | 'character' | 'bundle') => 
                                setNewAsset({ ...newAsset, type: value })}
                            >
                              <SelectTrigger className="mt-1">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {assetTypes.map(type => (
                                  <SelectItem key={type.value} value={type.value}>
                                    {type.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="md:col-span-2">
                            <Label className="text-sm font-medium">Verified Hash</Label>
                            <Input
                              value={newAsset.hash}
                              readOnly
                              className="mt-1 font-mono text-xs bg-gray-50"
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {newAsset.hash && (
                    <>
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
                        <Label>Usage Rights (Retrieved from IGL Nexus)</Label>
                        <div className="flex flex-wrap gap-2">
                          {newAsset.usageRights.map(right => (
                            <Badge key={right} variant="secondary">
                              {right}
                              <X 
                                className="w-3 h-3 ml-1 cursor-pointer" 
                                onClick={() => removeUsageRight(right)}
                              />
                            </Badge>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {usageRightsOptions
                            .filter(right => !newAsset.usageRights.includes(right))
                            .map(right => (
                              <Button
                                key={right}
                                variant="outline"
                                size="sm"
                                onClick={() => addUsageRight(right)}
                              >
                                + {right}
                              </Button>
                            ))}
                        </div>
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

                      {/* Optional Reference File Upload */}
                      <div className="space-y-2">
                        <Label>Optional Reference File</Label>
                        <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
                          <input
                            type="file"
                            onChange={handleOptionalFileUpload}
                            className="hidden"
                            id="reference-file"
                            accept="image/*,video/*,audio/*,.pdf"
                          />
                          <Button 
                            variant="outline"
                            onClick={() => document.getElementById('reference-file')?.click()}
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            {newAsset.file ? 'Change Reference File' : 'Attach Reference File'}
                          </Button>
                          <p className="text-xs text-muted-foreground mt-2">
                            Optional: Attach a reference file for internal use (not required for licensing)
                          </p>
                          {newAsset.file && (
                            <p className="text-sm text-green-600 mt-2">
                              <CheckCircle className="w-4 h-4 inline mr-1" />
                              {newAsset.file.name} attached
                            </p>
                          )}
                        </div>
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

                      <div className="flex justify-end pt-4">
                        <Button onClick={addAsset}>
                          <Plus className="w-4 h-4 mr-2" />
                          Add Asset to Agreement
                        </Button>
                      </div>
                    </>
                  )}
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
                              {asset.certificateId && (
                                <div className="text-xs text-blue-600 flex items-center gap-1">
                                  <Link className="w-3 h-3" />
                                  IGL: {asset.certificateId}
                                </div>
                              )}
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

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                          <div>
                            <div className="text-sm font-medium">Verified Hash</div>
                            <div className="text-xs font-mono text-gray-500">
                              {asset.hash?.substring(0, 20)}...
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Database className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No IP assets added yet</p>
                  <p className="text-sm">Enter an IGL Nexus certificate ID to retrieve your first asset</p>
                </div>
              )}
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
              {data.assets.length} IP asset{data.assets.length !== 1 ? 's' : ''} retrieved from IGL Nexus and ready for licensing
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
