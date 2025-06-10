
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { 
  RefreshCw, Upload, Search, Link, Database, Brain, 
  ArrowRight, CheckCircle, AlertTriangle, Plus, X, FileText
} from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';
import { toast } from 'sonner';

interface LegacyAssetReplacementProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

interface LegacyAsset {
  id: string;
  originalId: string;
  title: string;
  type: 'photo' | 'video' | 'music' | 'document' | 'other';
  currentLocation: string;
  replacementStatus: 'pending' | 'mapped' | 'migrated' | 'failed';
  newAssetId?: string;
  migrationNotes?: string;
}

export const LegacyAssetReplacement: React.FC<LegacyAssetReplacementProps> = ({
  data,
  updateData
}) => {
  const [newLegacyAsset, setNewLegacyAsset] = useState<Partial<LegacyAsset>>({
    originalId: '',
    title: '',
    type: 'photo',
    currentLocation: '',
    replacementStatus: 'pending'
  });

  const [migrationStrategy, setMigrationStrategy] = useState('');
  const [selectedAssetForMapping, setSelectedAssetForMapping] = useState<string>('');

  const assetTypes = [
    { value: 'photo', label: 'Photo/Image' },
    { value: 'video', label: 'Video' },
    { value: 'music', label: 'Music/Audio' },
    { value: 'document', label: 'Document' },
    { value: 'other', label: 'Other' }
  ];

  const migrationStrategies = [
    'One-to-one direct replacement',
    'Bundle multiple legacy assets',
    'Split legacy asset into multiple tokens',
    'AI-assisted content upgrade',
    'Manual review and replacement'
  ];

  const addLegacyAsset = () => {
    if (!newLegacyAsset.originalId || !newLegacyAsset.title) {
      toast.error('Please fill in asset ID and title');
      return;
    }

    const asset: LegacyAsset = {
      id: Date.now().toString(),
      originalId: newLegacyAsset.originalId!,
      title: newLegacyAsset.title!,
      type: newLegacyAsset.type || 'photo',
      currentLocation: newLegacyAsset.currentLocation || '',
      replacementStatus: 'pending'
    };

    const currentAssets = (data as any).legacyAssets || [];
    updateData({ legacyAssets: [...currentAssets, asset] });
    
    setNewLegacyAsset({
      originalId: '',
      title: '',
      type: 'photo',
      currentLocation: '',
      replacementStatus: 'pending'
    });
    
    toast.success('Legacy asset added for migration');
  };

  const removeLegacyAsset = (assetId: string) => {
    const currentAssets = (data as any).legacyAssets || [];
    const updatedAssets = currentAssets.filter((asset: LegacyAsset) => asset.id !== assetId);
    updateData({ legacyAssets: updatedAssets });
    toast.success('Legacy asset removed');
  };

  const updateAssetStatus = (assetId: string, status: LegacyAsset['replacementStatus']) => {
    const currentAssets = (data as any).legacyAssets || [];
    const updatedAssets = currentAssets.map((asset: LegacyAsset) => 
      asset.id === assetId ? { ...asset, replacementStatus: status } : asset
    );
    updateData({ legacyAssets: updatedAssets });
  };

  const legacyAssets = (data as any).legacyAssets || [];

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-orange-600" />
            Legacy Asset Replacement Logic
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure migration rules and AI mapping assistance for transitioning 
            existing IP assets to the new tokenized system.
          </p>
        </CardHeader>
      </Card>

      {/* Migration Strategy */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-purple-600" />
            Migration Strategy & AI Assistance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="migration-strategy">Default Migration Strategy</Label>
              <Select 
                value={migrationStrategy} 
                onValueChange={setMigrationStrategy}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select migration strategy" />
                </SelectTrigger>
                <SelectContent>
                  {migrationStrategies.map(strategy => (
                    <SelectItem key={strategy} value={strategy}>
                      {strategy}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ai-confidence">AI Mapping Confidence Threshold</Label>
              <Select 
                value={(data as any).aiMappingThreshold || ''} 
                onValueChange={(value) => updateData({ aiMappingThreshold: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select threshold" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">High (90%+)</SelectItem>
                  <SelectItem value="medium">Medium (70%+)</SelectItem>
                  <SelectItem value="low">Low (50%+)</SelectItem>
                  <SelectItem value="manual">Manual Review Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="auto-migration"
                checked={Boolean((data as any).autoMigrationEnabled)}
                onCheckedChange={(checked) => updateData({ autoMigrationEnabled: Boolean(checked) })}
              />
              <Label htmlFor="auto-migration" className="text-sm">
                Enable automatic migration for high-confidence matches
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="backup-originals"
                checked={Boolean((data as any).backupOriginals)}
                onCheckedChange={(checked) => updateData({ backupOriginals: Boolean(checked) })}
              />
              <Label htmlFor="backup-originals" className="text-sm">
                Backup original assets before migration
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="preserve-metadata"
                checked={Boolean((data as any).preserveMetadata)}
                onCheckedChange={(checked) => updateData({ preserveMetadata: Boolean(checked) })}
              />
              <Label htmlFor="preserve-metadata" className="text-sm">
                Preserve original metadata and timestamps
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="ai-enhancement"
                checked={Boolean((data as any).aiEnhancementEnabled)}
                onCheckedChange={(checked) => updateData({ aiEnhancementEnabled: Boolean(checked) })}
              />
              <Label htmlFor="ai-enhancement" className="text-sm">
                Apply AI enhancement during migration
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add Legacy Asset */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-blue-600" />
            Add Legacy Asset for Migration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="original-id">Original Asset ID</Label>
              <Input
                id="original-id"
                placeholder="e.g., IMG_001, VID_2023_01"
                value={newLegacyAsset.originalId || ''}
                onChange={(e) => setNewLegacyAsset(prev => ({ ...prev, originalId: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="asset-title">Asset Title</Label>
              <Input
                id="asset-title"
                placeholder="Enter asset title"
                value={newLegacyAsset.title || ''}
                onChange={(e) => setNewLegacyAsset(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="asset-type">Asset Type</Label>
              <Select 
                value={newLegacyAsset.type || ''} 
                onValueChange={(value) => setNewLegacyAsset(prev => ({ ...prev, type: value as any }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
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
          </div>

          <div className="space-y-2">
            <Label htmlFor="current-location">Current Location/System</Label>
            <Input
              id="current-location"
              placeholder="e.g., Legacy CMS, File Server, Cloud Storage"
              value={newLegacyAsset.currentLocation || ''}
              onChange={(e) => setNewLegacyAsset(prev => ({ ...prev, currentLocation: e.target.value }))}
            />
          </div>

          <Button onClick={addLegacyAsset} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Legacy Asset
          </Button>
        </CardContent>
      </Card>

      {/* Legacy Assets List */}
      {legacyAssets.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5 text-green-600" />
              Legacy Assets Migration Queue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {legacyAssets.map((asset: LegacyAsset) => (
                <div key={asset.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <FileText className="w-5 h-5 mt-1 text-blue-600" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-medium">{asset.title}</h4>
                          <Badge variant="outline">{asset.type}</Badge>
                          <Badge 
                            variant={
                              asset.replacementStatus === 'migrated' ? 'default' :
                              asset.replacementStatus === 'mapped' ? 'secondary' :
                              asset.replacementStatus === 'failed' ? 'destructive' : 'outline'
                            }
                          >
                            {asset.replacementStatus}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">
                          <strong>Original ID:</strong> {asset.originalId}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          <strong>Location:</strong> {asset.currentLocation}
                        </p>
                        {asset.newAssetId && (
                          <p className="text-sm text-green-600 mt-1">
                            <strong>New Asset ID:</strong> {asset.newAssetId}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Select 
                        value={asset.replacementStatus} 
                        onValueChange={(value) => updateAssetStatus(asset.id, value as any)}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="mapped">Mapped</SelectItem>
                          <SelectItem value="migrated">Migrated</SelectItem>
                          <SelectItem value="failed">Failed</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeLegacyAsset(asset.id)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Fallback Rules */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
            Fallback Logic & Error Handling
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fallback-action">Default Action for Unmapped Assets</Label>
            <Select 
              value={(data as any).fallbackAction || ''} 
              onValueChange={(value) => updateData({ fallbackAction: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select fallback action" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="manual-review">Send for manual review</SelectItem>
                <SelectItem value="placeholder">Create placeholder token</SelectItem>
                <SelectItem value="skip">Skip and maintain legacy reference</SelectItem>
                <SelectItem value="archive">Archive and notify stakeholders</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="fallback-notes">Fallback Instructions</Label>
            <Textarea
              id="fallback-notes"
              placeholder="Specify what should happen when automatic migration fails..."
              value={(data as any).fallbackInstructions || ''}
              onChange={(e) => updateData({ fallbackInstructions: e.target.value })}
              rows={3}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="notify-failures"
              checked={Boolean((data as any).notifyFailures)}
              onCheckedChange={(checked) => updateData({ notifyFailures: Boolean(checked) })}
            />
            <Label htmlFor="notify-failures" className="text-sm">
              Send notifications for failed migrations
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      {legacyAssets.length > 0 && (
        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-orange-600" />
              <span className="font-medium text-orange-900">Migration Summary</span>
            </div>
            <div className="text-sm text-orange-700 space-y-1">
              <p>• Total legacy assets: {legacyAssets.length}</p>
              <p>• Pending migration: {legacyAssets.filter((a: LegacyAsset) => a.replacementStatus === 'pending').length}</p>
              <p>• Successfully migrated: {legacyAssets.filter((a: LegacyAsset) => a.replacementStatus === 'migrated').length}</p>
              <p>• Auto-migration: {(data as any).autoMigrationEnabled ? 'Enabled' : 'Disabled'}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
