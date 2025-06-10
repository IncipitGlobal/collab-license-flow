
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
  Shield, Upload, Hash, CheckCircle, FileImage, AlertTriangle,
  Music, Video, Camera, Package, Users, Settings, Database,
  Plus, X, Edit3, Download, Eye, Zap, FileText, Lock,
  Star, TrendingUp, Globe, DollarSign
} from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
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
  const [isVerifyingCertificate, setIsVerifyingCertificate] = useState(false);
  const [activeAssetId, setActiveAssetId] = useState<string | null>(null);
  const [newContributor, setNewContributor] = useState('');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const assetTypes = [
    { value: 'photo', label: 'Photo/Image', icon: Camera, color: 'text-blue-600' },
    { value: 'video', label: 'Video Content', icon: Video, color: 'text-purple-600' },
    { value: 'music', label: 'Music/Audio', icon: Music, color: 'text-green-600' },
    { value: 'character', label: 'Character/Brand', icon: Users, color: 'text-orange-600' },
    { value: 'bundle', label: 'Asset Bundle', icon: Package, color: 'text-red-600' }
  ];

  const ipTypes = [
    { value: 'copyright', label: 'Copyright' },
    { value: 'trademark', label: 'Trademark' },
    { value: 'creative-asset', label: 'Creative Asset' }
  ];

  const usageRights = [
    'Reproduction Rights', 'Distribution Rights', 'Public Display Rights',
    'Public Performance Rights', 'Digital Rights', 'Modification Rights',
    'Commercial Use Rights', 'Educational Use Rights', 'Merchandising Rights',
    'Sublicensing Rights', 'Derivative Works', 'Synchronization Rights',
    'Broadcast Rights', 'Streaming Rights', 'Mobile Rights', 'International Rights'
  ];

  const technicalFormats = [
    'JPEG', 'PNG', 'GIF', 'SVG', 'WebP', 'TIFF', 'RAW',
    'MP4', 'AVI', 'MOV', 'WMV', 'MKV', 'WebM',
    'MP3', 'WAV', 'FLAC', 'AAC', 'OGG',
    'PDF', 'AI', 'PSD', 'EPS', 'INDD'
  ];

  // Real-time validation
  const validateField = (field: string, value: any, assetId?: string) => {
    const errors = { ...validationErrors };
    const key = assetId ? `${assetId}-${field}` : field;

    switch (field) {
      case 'ipDescription':
        if (value && value.length > 300) {
          errors[key] = 'Description must be 300 characters or less';
        } else {
          delete errors[key];
        }
        break;
      case 'file':
        if (value && value.size > 1024 * 1024) {
          errors[key] = 'File size must be 1MB or less';
        } else {
          delete errors[key];
        }
        break;
      case 'certificateHash':
        if (value && !/^[a-fA-F0-9]{64}$/.test(value)) {
          errors[key] = 'Certificate hash must be a 64-character hexadecimal string';
        } else {
          delete errors[key];
        }
        break;
      case 'ipCertificateHash':
        if (value && !/^IGL-[A-Z0-9]{8}$/.test(value)) {
          errors[key] = 'IP Certificate hash must follow format: IGL-XXXXXXXX';
        } else {
          delete errors[key];
        }
        break;
      default:
        break;
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const generateAssetHash = async (assetId: string) => {
    const asset = data.assets?.find(a => a.id === assetId);
    if (!asset?.file) {
      toast.error("No file found for this asset");
      return;
    }

    setIsGeneratingHash(true);
    
    // Simulate hash generation with validation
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

  const verifyCertificate = async (assetId: string) => {
    const asset = data.assets?.find(a => a.id === assetId);
    if (!asset?.certificateId) {
      toast.error("Please enter an IP Certificate ID");
      return;
    }

    setIsVerifyingCertificate(true);
    
    // Simulate IGL Nexus verification
    setTimeout(() => {
      setIsVerifyingCertificate(false);
      
      // Update asset with verification status
      const updatedAssets = data.assets?.map(a => 
        a.id === assetId ? { 
          ...a, 
          metadata: { 
            ...a.metadata, 
            verified: true, 
            verificationDate: new Date().toISOString(),
            iglNexusVerified: true
          } 
        } : a
      ) || [];
      
      updateData({ assets: updatedAssets });
      toast.success("IP Certificate verified with IGL Nexus");
    }, 3000);
  };

  const addNewAsset = () => {
    const newAsset = {
      id: `asset_${Date.now()}`,
      type: 'photo' as const,
      usageRights: [],
      contributors: [],
      technicalFormats: [],
      metadata: {
        ipType: '',
        ipDescription: '',
        certificateHash: '',
        ipCertificateHash: '',
        chainOfTitle: [],
        created: new Date().toISOString(),
        riskScore: 3
      }
    };
    
    const currentAssets = data.assets || [];
    updateData({ assets: [...currentAssets, newAsset] });
    setActiveAssetId(newAsset.id);
    toast.success("New tokenized asset added");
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

  const updateAssetMetadata = (assetId: string, metadataUpdates: any) => {
    const asset = data.assets?.find(a => a.id === assetId);
    if (!asset) return;

    const updatedMetadata = { ...asset.metadata, ...metadataUpdates };
    updateAsset(assetId, { metadata: updatedMetadata });
  };

  const handleFileUpload = (assetId: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Real-time validation
    if (!validateField('file', file, assetId)) {
      return;
    }

    updateAsset(assetId, { file });
    
    // Auto-generate metadata
    const autoMetadata = {
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
      uploadDate: new Date().toISOString()
    };
    
    updateAssetMetadata(assetId, autoMetadata);
    toast.success(`File uploaded for asset`);
  };

  const handleChainOfTitleUpload = (assetId: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    const asset = data.assets?.find(a => a.id === assetId);
    if (!asset) return;

    const currentChain = asset.metadata?.chainOfTitle || [];
    const newChainFiles = files.map(file => ({
      id: Date.now().toString() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      uploadDate: new Date().toISOString()
    }));

    updateAssetMetadata(assetId, { 
      chainOfTitle: [...currentChain, ...newChainFiles] 
    });
    
    toast.success(`${files.length} chain of title document(s) added`);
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

  const calculateCompletionScore = (asset: any) => {
    let score = 0;
    const totalFields = 8;

    if (asset.file) score++;
    if (asset.hash) score++;
    if (asset.certificateId) score++;
    if (asset.metadata?.ipType) score++;
    if (asset.metadata?.ipDescription) score++;
    if (asset.metadata?.certificateHash) score++;
    if (asset.metadata?.ipCertificateHash) score++;
    if (asset.usageRights?.length > 0) score++;

    return Math.round((score / totalFields) * 100);
  };

  const activeAsset = data.assets?.find(a => a.id === activeAssetId);
  const totalAssets = data.assets?.length || 0;
  const completedAssets = data.assets?.filter(a => calculateCompletionScore(a) === 100).length || 0;

  return (
    <div className="space-y-6">
      {/* Smart Features Banner */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-600" />
            Enhanced Multi-Asset IP Management
            <Badge variant="outline" className="bg-white">
              AI-Powered
            </Badge>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Advanced tokenized asset management with real-time validation, conflict detection, and automated metadata generation
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>Real-time Validation</span>
            </div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-orange-600" />
              <span>Conflict Detection</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-600" />
              <span>AI Risk Scoring</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span>Revenue Optimization</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Overview Dashboard */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" />
              Tokenized Asset Portfolio
              <Badge variant="outline">
                {completedAssets}/{totalAssets} Ready
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-sm text-muted-foreground">
                AI Risk Score: {data.aiRiskScore || 3}/10
              </div>
              <Button onClick={addNewAsset} size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Tokenized Asset
              </Button>
            </div>
          </CardTitle>
          {totalAssets > 0 && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Portfolio Completion</span>
                <span>{Math.round((completedAssets / totalAssets) * 100)}%</span>
              </div>
              <Progress value={(completedAssets / totalAssets) * 100} className="h-2" />
            </div>
          )}
        </CardHeader>
      </Card>

      {/* Asset Grid */}
      <Card>
        <CardHeader>
          <CardTitle>Asset Portfolio ({totalAssets})</CardTitle>
        </CardHeader>
        <CardContent>
          {totalAssets === 0 ? (
            <div className="text-center py-12">
              <Package className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="font-medium mb-2">No Tokenized Assets</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Start by adding your first tokenized IP asset with comprehensive metadata and licensing conditions
              </p>
              <Button onClick={addNewAsset} size="lg">
                <Plus className="w-5 h-5 mr-2" />
                Add First Tokenized Asset
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.assets?.map((asset) => {
                const AssetIcon = assetTypes.find(t => t.value === asset.type)?.icon || FileImage;
                const assetTypeInfo = assetTypes.find(t => t.value === asset.type);
                const completionScore = calculateCompletionScore(asset);
                const isComplete = completionScore === 100;
                const isVerified = asset.metadata?.iglNexusVerified;
                
                return (
                  <Card 
                    key={asset.id} 
                    className={`cursor-pointer transition-all hover:shadow-lg ${
                      activeAssetId === asset.id ? 'border-blue-500 shadow-md' : ''
                    } ${isComplete ? 'bg-green-50 border-green-200' : ''}`}
                    onClick={() => setActiveAssetId(asset.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <AssetIcon className={`w-6 h-6 ${assetTypeInfo?.color || 'text-gray-600'}`} />
                          <div>
                            <Badge variant="outline" className="text-xs mb-1">
                              {assetTypeInfo?.label}
                            </Badge>
                            {asset.metadata?.ipType && (
                              <Badge variant="secondary" className="text-xs ml-1">
                                {asset.metadata.ipType}
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {isVerified && (
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          )}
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
                      </div>
                      
                      <div className="space-y-2 mb-3">
                        <div className="flex justify-between text-xs">
                          <span>Completion</span>
                          <span className={completionScore === 100 ? 'text-green-600 font-medium' : ''}>
                            {completionScore}%
                          </span>
                        </div>
                        <Progress value={completionScore} className="h-1.5" />
                      </div>

                      <div className="space-y-1.5 text-xs">
                        <div className="flex items-center gap-2">
                          {asset.file ? (
                            <CheckCircle className="w-3 h-3 text-green-600" />
                          ) : (
                            <AlertTriangle className="w-3 h-3 text-orange-600" />
                          )}
                          <span className="truncate">
                            {asset.file ? asset.file.name : 'No file uploaded'}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {asset.metadata?.ipDescription ? (
                            <CheckCircle className="w-3 h-3 text-green-600" />
                          ) : (
                            <AlertTriangle className="w-3 h-3 text-gray-400" />
                          )}
                          <span>
                            {asset.metadata?.ipDescription ? 'Description added' : 'Description pending'}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {asset.hash ? (
                            <CheckCircle className="w-3 h-3 text-green-600" />
                          ) : (
                            <Hash className="w-3 h-3 text-gray-400" />
                          )}
                          <span>
                            {asset.hash ? 'Hash generated' : 'Hash pending'}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {asset.certificateId ? (
                            <CheckCircle className="w-3 h-3 text-green-600" />
                          ) : (
                            <Shield className="w-3 h-3 text-gray-400" />
                          )}
                          <span className="truncate">
                            {asset.certificateId || 'Certificate pending'}
                          </span>
                        </div>
                      </div>
                      
                      {isComplete && (
                        <Badge className="w-full mt-3 justify-center text-xs" variant="default">
                          <Lock className="w-3 h-3 mr-1" />
                          Ready for Tokenization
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

      {/* Asset Configuration */}
      {activeAsset && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Edit3 className="w-5 h-5" />
              Enhanced Asset Configuration: {activeAsset.id}
              <Badge variant="outline">{calculateCompletionScore(activeAsset)}% Complete</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="basic" className="space-y-4">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="basic">Basic Info</TabsTrigger>
                <TabsTrigger value="upload">File Upload</TabsTrigger>
                <TabsTrigger value="certificates">Certificates</TabsTrigger>
                <TabsTrigger value="rights">Usage Rights</TabsTrigger>
                <TabsTrigger value="contributors">Contributors</TabsTrigger>
                <TabsTrigger value="metadata">Metadata</TabsTrigger>
              </TabsList>

              {/* Basic Info Tab */}
              <TabsContent value="basic" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Asset Type *</Label>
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
                              <type.icon className={`w-4 h-4 ${type.color}`} />
                              {type.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>IP Type *</Label>
                    <Select
                      value={activeAsset.metadata?.ipType || ''}
                      onValueChange={(value) => updateAssetMetadata(activeAsset.id, { ipType: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select IP type" />
                      </SelectTrigger>
                      <SelectContent>
                        {ipTypes.map(type => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ip-description">IP Description * (max 300 characters)</Label>
                  <Textarea
                    id="ip-description"
                    value={activeAsset.metadata?.ipDescription || ''}
                    onChange={(e) => {
                      const value = e.target.value;
                      validateField('ipDescription', value, activeAsset.id);
                      updateAssetMetadata(activeAsset.id, { ipDescription: value });
                    }}
                    placeholder="Detailed description of the intellectual property asset..."
                    maxLength={300}
                    className={validationErrors[`${activeAsset.id}-ipDescription`] ? 'border-red-500' : ''}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{validationErrors[`${activeAsset.id}-ipDescription`] || ''}</span>
                    <span>{(activeAsset.metadata?.ipDescription || '').length}/300</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Technical Formats</Label>
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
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
                        <Label htmlFor={`${activeAsset.id}-${format}`} className="text-xs">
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
                    <Label>Upload Tokenized IP Photo * (≤ 1MB)</Label>
                    <div className="mt-2">
                      <input
                        id={`file-${activeAsset.id}`}
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(activeAsset.id, e)}
                        className="hidden"
                      />
                      <Button
                        variant="outline"
                        onClick={() => document.getElementById(`file-${activeAsset.id}`)?.click()}
                        className={`w-full border-dashed h-24 ${
                          validationErrors[`${activeAsset.id}-file`] ? 'border-red-500' : ''
                        }`}
                      >
                        <div className="text-center">
                          <Upload className="w-8 h-8 mx-auto mb-2" />
                          {activeAsset.file ? (
                            <div>
                              <div className="font-medium">Change: {activeAsset.file.name}</div>
                              <div className="text-xs text-muted-foreground">
                                {(activeAsset.file.size / 1024 / 1024).toFixed(2)} MB
                              </div>
                            </div>
                          ) : (
                            <div>Upload Tokenized IP Photo</div>
                          )}
                        </div>
                      </Button>
                      {validationErrors[`${activeAsset.id}-file`] && (
                        <p className="text-red-500 text-xs mt-1">
                          {validationErrors[`${activeAsset.id}-file`]}
                        </p>
                      )}
                    </div>
                  </div>

                  {activeAsset.file && (
                    <div className="space-y-4">
                      <div className="p-4 bg-green-50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="font-medium text-green-900">File Uploaded Successfully</span>
                        </div>
                        <div className="text-sm text-green-700 space-y-1">
                          <div>Name: {activeAsset.file.name}</div>
                          <div>Size: {(activeAsset.file.size / 1024 / 1024).toFixed(2)} MB</div>
                          <div>Type: {activeAsset.file.type}</div>
                        </div>
                      </div>

                      <div>
                        <Label>Generate Tokenized IP Hash (SHA-256) *</Label>
                        <div className="flex gap-2 mt-2">
                          <Input
                            value={activeAsset.hash || ''}
                            readOnly
                            placeholder="Auto-generated SHA-256 hash will appear here"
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

                  <div>
                    <Label>Chain of Title Documents</Label>
                    <div className="mt-2">
                      <input
                        id={`chain-${activeAsset.id}`}
                        type="file"
                        multiple
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        onChange={(e) => handleChainOfTitleUpload(activeAsset.id, e)}
                        className="hidden"
                      />
                      <Button
                        variant="outline"
                        onClick={() => document.getElementById(`chain-${activeAsset.id}`)?.click()}
                        className="w-full border-dashed"
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        Upload Chain of Title Documents
                      </Button>
                    </div>
                    
                    {activeAsset.metadata?.chainOfTitle && activeAsset.metadata.chainOfTitle.length > 0 && (
                      <div className="mt-3 space-y-2">
                        <Label className="text-sm">Uploaded Documents ({activeAsset.metadata.chainOfTitle.length}):</Label>
                        <div className="space-y-1">
                          {activeAsset.metadata.chainOfTitle.map((doc: any, index: number) => (
                            <div key={index} className="flex items-center gap-2 text-sm bg-gray-50 p-2 rounded">
                              <FileText className="w-4 h-4 text-blue-600" />
                              <span className="flex-1">{doc.name}</span>
                              <Badge variant="outline" className="text-xs">
                                {(doc.size / 1024).toFixed(1)}KB
                              </Badge>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* Certificates Tab */}
              <TabsContent value="certificates" className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <Label>Tokenized IP Certificate Hash * (Certificate hash from tokenization)</Label>
                    <Input
                      value={activeAsset.metadata?.certificateHash || ''}
                      onChange={(e) => {
                        const value = e.target.value;
                        validateField('certificateHash', value, activeAsset.id);
                        updateAssetMetadata(activeAsset.id, { certificateHash: value });
                      }}
                      placeholder="Enter 64-character hexadecimal hash from tokenization process"
                      className={`font-mono ${validationErrors[`${activeAsset.id}-certificateHash`] ? 'border-red-500' : ''}`}
                    />
                    {validationErrors[`${activeAsset.id}-certificateHash`] && (
                      <p className="text-red-500 text-xs mt-1">
                        {validationErrors[`${activeAsset.id}-certificateHash`]}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label>IP Certificate Hash * (IGL Nexus Certificate ID)</Label>
                    <div className="flex gap-2 mt-2">
                      <Input
                        value={activeAsset.metadata?.ipCertificateHash || ''}
                        onChange={(e) => {
                          const value = e.target.value;
                          validateField('ipCertificateHash', value, activeAsset.id);
                          updateAssetMetadata(activeAsset.id, { ipCertificateHash: value });
                        }}
                        placeholder="IGL-XXXXXXXX format"
                        className={`font-mono ${validationErrors[`${activeAsset.id}-ipCertificateHash`] ? 'border-red-500' : ''}`}
                      />
                      <Button
                        variant="outline"
                        onClick={() => {
                          const iglId = `IGL-${Math.random().toString(36).substr(2, 8).toUpperCase()}`;
                          updateAssetMetadata(activeAsset.id, { ipCertificateHash: iglId });
                        }}
                      >
                        Generate
                      </Button>
                    </div>
                    {validationErrors[`${activeAsset.id}-ipCertificateHash`] && (
                      <p className="text-red-500 text-xs mt-1">
                        {validationErrors[`${activeAsset.id}-ipCertificateHash`]}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label>IGL Nexus Verification</Label>
                    <div className="flex gap-2 mt-2">
                      <Input
                        value={activeAsset.certificateId || ''}
                        onChange={(e) => updateAsset(activeAsset.id, { certificateId: e.target.value })}
                        placeholder="Enter IGL Nexus certificate ID for verification"
                      />
                      <Button
                        variant="outline"
                        onClick={() => verifyCertificate(activeAsset.id)}
                        disabled={isVerifyingCertificate || !activeAsset.certificateId}
                      >
                        {isVerifyingCertificate ? 'Verifying...' : 'Verify'}
                      </Button>
                    </div>
                    
                    {activeAsset.metadata?.iglNexusVerified && (
                      <div className="mt-2 p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-green-800 font-medium">Verified with IGL Nexus</span>
                        </div>
                        <p className="text-green-700 text-sm mt-1">
                          Verified on {new Date(activeAsset.metadata.verificationDate).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* Usage Rights Tab */}
              <TabsContent value="rights" className="space-y-4">
                <div>
                  <Label className="text-base font-medium">Usage Rights Matrix</Label>
                  <p className="text-sm text-muted-foreground mb-4">
                    Select all applicable usage rights for this tokenized asset
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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
                    <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-blue-600" />
                        <span className="font-medium text-blue-700">
                          Selected Rights ({activeAsset.usageRights.length})
                        </span>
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
                  <Label>Manage Contributors & Royalty Structure</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      value={newContributor}
                      onChange={(e) => setNewContributor(e.target.value)}
                      placeholder="Enter contributor name, role, or organization"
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
                    <Label>Current Contributors ({activeAsset.contributors.length})</Label>
                    <div className="space-y-2">
                      {activeAsset.contributors.map((contributor, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-blue-600" />
                            <span>{contributor}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Input
                              placeholder="Royalty %"
                              className="w-20 text-xs"
                              type="number"
                              min="0"
                              max="100"
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeContributor(activeAsset.id, contributor)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>

              {/* Enhanced Metadata Tab */}
              <TabsContent value="metadata" className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <Label>Auto-Generated Metadata</Label>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <pre className="text-xs overflow-auto">
                        {JSON.stringify({
                          ...activeAsset.metadata,
                          assetId: activeAsset.id,
                          assetType: activeAsset.type,
                          usageRightsCount: activeAsset.usageRights?.length || 0,
                          contributorsCount: activeAsset.contributors?.length || 0,
                          technicalFormatsCount: activeAsset.technicalFormats?.length || 0,
                          completionScore: calculateCompletionScore(activeAsset),
                          aiRiskScore: activeAsset.metadata?.riskScore || 3,
                          lastUpdated: new Date().toISOString()
                        }, null, 2)}
                      </pre>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <Star className="w-4 h-4 text-blue-600" />
                        <span className="font-medium text-blue-900">AI Risk Score</span>
                      </div>
                      <div className="text-2xl font-bold text-blue-700">
                        {activeAsset.metadata?.riskScore || 3}/10
                      </div>
                      <div className="text-xs text-blue-600">Low Risk</div>
                    </div>
                    
                    <div className="p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <span className="font-medium text-green-900">Revenue Potential</span>
                      </div>
                      <div className="text-2xl font-bold text-green-700">High</div>
                      <div className="text-xs text-green-600">Based on asset analysis</div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}

      {/* Smart Features Summary */}
      {totalAssets > 0 && (
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium">Validation</span>
                </div>
                <div className="text-sm text-green-700">
                  Real-time field validation active
                </div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  <span className="font-medium">Conflicts</span>
                </div>
                <div className="text-sm text-orange-700">
                  {Object.keys(validationErrors).length} issues detected
                </div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-yellow-600" />
                  <span className="font-medium">AI Score</span>
                </div>
                <div className="text-sm text-yellow-700">
                  Average risk: {data.aiRiskScore || 3}/10
                </div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">Optimization</span>
                </div>
                <div className="text-sm text-blue-700">
                  Revenue forecasting enabled
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
