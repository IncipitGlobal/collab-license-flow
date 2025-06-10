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
  Link, Package, Copy, Settings, Users, Crown, 
  Plus, X, CheckCircle, Edit, DollarSign, Layers
} from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';
import { toast } from 'sonner';

interface IPGroupLicensingProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

interface IPGroupTemplate {
  id: string;
  name: string;
  description: string;
  assetIds: string[];
  bundleType: 'standard' | 'premium' | 'exclusive' | 'custom';
  baseRoyaltyRate: number;
  minimumCommitment: number;
  allowIndividualOverrides: boolean;
  restrictionLevel: 'low' | 'medium' | 'high';
  geographicScope: string[];
  usageRights: string[];
}

interface AssetOverride {
  assetId: string;
  customRate?: number;
  customRestrictions?: string;
  exclusiveRights?: boolean;
}

export const IPGroupLicensing: React.FC<IPGroupLicensingProps> = ({
  data,
  updateData
}) => {
  const [newTemplate, setNewTemplate] = useState<Partial<IPGroupTemplate>>({
    name: '',
    description: '',
    bundleType: 'standard',
    baseRoyaltyRate: 5,
    minimumCommitment: 1000,
    allowIndividualOverrides: true,
    restrictionLevel: 'medium',
    assetIds: [],
    geographicScope: [],
    usageRights: []
  });

  const [selectedAssets, setSelectedAssets] = useState<string[]>([]);
  const [newAssetOverride, setNewAssetOverride] = useState<Partial<AssetOverride>>({});

  const bundleTypes = [
    { value: 'standard', label: 'Standard Bundle', icon: Package },
    { value: 'premium', label: 'Premium Bundle', icon: Crown },
    { value: 'exclusive', label: 'Exclusive Bundle', icon: Settings },
    { value: 'custom', label: 'Custom Bundle', icon: Edit }
  ];

  const usageRightOptions = [
    'Commercial Use',
    'Editorial Use',
    'Social Media',
    'Print Media',
    'Digital Marketing',
    'Merchandise',
    'Resale Rights',
    'Modification Rights'
  ];

  const geographicOptions = [
    'North America',
    'Europe',
    'Asia Pacific',
    'Latin America',
    'Middle East',
    'Africa',
    'Worldwide'
  ];

  const addTemplate = () => {
    if (!newTemplate.name || !newTemplate.description) {
      toast.error('Please fill in template name and description');
      return;
    }

    const template: IPGroupTemplate = {
      id: Date.now().toString(),
      name: newTemplate.name!,
      description: newTemplate.description!,
      assetIds: selectedAssets,
      bundleType: newTemplate.bundleType || 'standard',
      baseRoyaltyRate: newTemplate.baseRoyaltyRate || 5,
      minimumCommitment: newTemplate.minimumCommitment || 1000,
      allowIndividualOverrides: Boolean(newTemplate.allowIndividualOverrides),
      restrictionLevel: newTemplate.restrictionLevel || 'medium',
      geographicScope: newTemplate.geographicScope || [],
      usageRights: newTemplate.usageRights || []
    };

    const currentTemplates = (data as any).ipGroupTemplates || [];
    updateData({ ipGroupTemplates: [...currentTemplates, template] });
    
    setNewTemplate({
      name: '',
      description: '',
      bundleType: 'standard',
      baseRoyaltyRate: 5,
      minimumCommitment: 1000,
      allowIndividualOverrides: true,
      restrictionLevel: 'medium',
      assetIds: [],
      geographicScope: [],
      usageRights: []
    });
    setSelectedAssets([]);
    
    toast.success('IP group template created');
  };

  const removeTemplate = (templateId: string) => {
    const currentTemplates = (data as any).ipGroupTemplates || [];
    const updatedTemplates = currentTemplates.filter((t: IPGroupTemplate) => t.id !== templateId);
    updateData({ ipGroupTemplates: updatedTemplates });
    toast.success('Template removed');
  };

  const duplicateTemplate = (template: IPGroupTemplate) => {
    const newTemplate: IPGroupTemplate = {
      ...template,
      id: Date.now().toString(),
      name: `${template.name} (Copy)`
    };

    const currentTemplates = (data as any).ipGroupTemplates || [];
    updateData({ ipGroupTemplates: [...currentTemplates, newTemplate] });
    toast.success('Template duplicated');
  };

  const toggleUsageRight = (right: string) => {
    const currentRights = newTemplate.usageRights || [];
    const updatedRights = currentRights.includes(right)
      ? currentRights.filter(r => r !== right)
      : [...currentRights, right];
    setNewTemplate(prev => ({ ...prev, usageRights: updatedRights }));
  };

  const toggleGeographicScope = (scope: string) => {
    const currentScope = newTemplate.geographicScope || [];
    const updatedScope = currentScope.includes(scope)
      ? currentScope.filter(s => s !== scope)
      : [...currentScope, scope];
    setNewTemplate(prev => ({ ...prev, geographicScope: updatedScope }));
  };

  const addAssetToSelection = (assetId: string) => {
    if (!selectedAssets.includes(assetId)) {
      setSelectedAssets(prev => [...prev, assetId]);
    }
  };

  const removeAssetFromSelection = (assetId: string) => {
    setSelectedAssets(prev => prev.filter(id => id !== assetId));
  };

  const currentTemplates = (data as any).ipGroupTemplates || [];
  const availableAssets = data.assets || [];

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Link className="w-5 h-5 text-blue-600" />
            IP Group Licensing Templates
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Create reusable bundle templates for group licensing with standardized terms, 
            pricing, and individual asset override capabilities.
          </p>
        </CardHeader>
      </Card>

      {/* Create New Template */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-green-600" />
            Create New Bundle Template
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="template-name">Template Name</Label>
              <Input
                id="template-name"
                placeholder="e.g., Photography Essentials"
                value={newTemplate.name || ''}
                onChange={(e) => setNewTemplate(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bundle-type">Bundle Type</Label>
              <Select 
                value={newTemplate.bundleType || ''} 
                onValueChange={(value) => setNewTemplate(prev => ({ ...prev, bundleType: value as any }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select bundle type" />
                </SelectTrigger>
                <SelectContent>
                  {bundleTypes.map(type => (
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
          </div>

          <div className="space-y-2">
            <Label htmlFor="template-description">Description</Label>
            <Textarea
              id="template-description"
              placeholder="Describe this bundle template and its intended use..."
              value={newTemplate.description || ''}
              onChange={(e) => setNewTemplate(prev => ({ ...prev, description: e.target.value }))}
              rows={2}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="base-royalty">Base Royalty Rate (%)</Label>
              <Input
                id="base-royalty"
                type="number"
                step="0.1"
                value={newTemplate.baseRoyaltyRate || ''}
                onChange={(e) => setNewTemplate(prev => ({ ...prev, baseRoyaltyRate: Number(e.target.value) }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="min-commitment">Minimum Commitment ($)</Label>
              <Input
                id="min-commitment"
                type="number"
                value={newTemplate.minimumCommitment || ''}
                onChange={(e) => setNewTemplate(prev => ({ ...prev, minimumCommitment: Number(e.target.value) }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="restriction-level">Restriction Level</Label>
              <Select 
                value={newTemplate.restrictionLevel || ''} 
                onValueChange={(value) => setNewTemplate(prev => ({ ...prev, restrictionLevel: value as any }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Asset Selection */}
          <div className="space-y-2">
            <Label>Select Assets for Bundle</Label>
            <div className="border rounded-lg p-4 max-h-40 overflow-y-auto">
              {availableAssets.length > 0 ? (
                availableAssets.map((asset: any) => (
                  <div key={asset.id} className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        checked={selectedAssets.includes(asset.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            addAssetToSelection(asset.id);
                          } else {
                            removeAssetFromSelection(asset.id);
                          }
                        }}
                      />
                      <span className="font-medium">{asset.id}</span>
                      <Badge variant="outline">{asset.type}</Badge>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No assets available. Add assets in Step 3 first.</p>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              Selected: {selectedAssets.length} asset(s)
            </p>
          </div>

          {/* Usage Rights */}
          <div className="space-y-2">
            <Label>Usage Rights Included</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {usageRightOptions.map(right => (
                <div key={right} className="flex items-center space-x-2">
                  <Checkbox
                    checked={newTemplate.usageRights?.includes(right) || false}
                    onCheckedChange={() => toggleUsageRight(right)}
                  />
                  <Label className="text-sm">{right}</Label>
                </div>
              ))}
            </div>
          </div>

          {/* Geographic Scope */}
          <div className="space-y-2">
            <Label>Geographic Scope</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {geographicOptions.map(scope => (
                <div key={scope} className="flex items-center space-x-2">
                  <Checkbox
                    checked={newTemplate.geographicScope?.includes(scope) || false}
                    onCheckedChange={() => toggleGeographicScope(scope)}
                  />
                  <Label className="text-sm">{scope}</Label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              checked={Boolean(newTemplate.allowIndividualOverrides)}
              onCheckedChange={(checked) => setNewTemplate(prev => ({ ...prev, allowIndividualOverrides: Boolean(checked) }))}
            />
            <Label className="text-sm">
              Allow individual asset overrides in this template
            </Label>
          </div>

          <Button onClick={addTemplate} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Create Bundle Template
          </Button>
        </CardContent>
      </Card>

      {/* Existing Templates */}
      {currentTemplates.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-purple-600" />
              Existing Bundle Templates
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {currentTemplates.map((template: IPGroupTemplate) => {
                const BundleIcon = bundleTypes.find(t => t.value === template.bundleType)?.icon || Package;
                return (
                  <div key={template.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        <BundleIcon className="w-5 h-5 mt-1 text-blue-600" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-medium">{template.name}</h4>
                            <Badge variant="outline">{template.bundleType}</Badge>
                            <Badge variant="secondary">{template.restrictionLevel} restrictions</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {template.description}
                          </p>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                            <div>
                              <span className="font-medium">Assets:</span> {template.assetIds.length}
                            </div>
                            <div>
                              <span className="font-medium">Royalty:</span> {template.baseRoyaltyRate}%
                            </div>
                            <div>
                              <span className="font-medium">Min Commitment:</span> ${template.minimumCommitment.toLocaleString()}
                            </div>
                            <div>
                              <span className="font-medium">Overrides:</span> {template.allowIndividualOverrides ? 'Allowed' : 'Disabled'}
                            </div>
                          </div>
                          {template.usageRights.length > 0 && (
                            <div className="mt-2">
                              <span className="text-xs font-medium">Usage Rights: </span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {template.usageRights.map(right => (
                                  <Badge key={right} variant="outline" className="text-xs">
                                    {right}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => duplicateTemplate(template)}
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeTemplate(template.id)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Template Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-gray-600" />
            Global Template Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="auto-apply-updates"
                checked={Boolean((data as any).autoApplyTemplateUpdates)}
                onCheckedChange={(checked) => updateData({ autoApplyTemplateUpdates: Boolean(checked) })}
              />
              <Label htmlFor="auto-apply-updates" className="text-sm">
                Auto-apply template updates to existing licenses
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="version-templates"
                checked={Boolean((data as any).versionTemplates)}
                onCheckedChange={(checked) => updateData({ versionTemplates: Boolean(checked) })}
              />
              <Label htmlFor="version-templates" className="text-sm">
                Maintain template version history
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="template-analytics"
                checked={Boolean((data as any).enableTemplateAnalytics)}
                onCheckedChange={(checked) => updateData({ enableTemplateAnalytics: Boolean(checked) })}
              />
              <Label htmlFor="template-analytics" className="text-sm">
                Enable template usage analytics
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="template-sharing"
                checked={Boolean((data as any).allowTemplateSharing)}
                onCheckedChange={(checked) => updateData({ allowTemplateSharing: Boolean(checked) })}
              />
              <Label htmlFor="template-sharing" className="text-sm">
                Allow template sharing between agreements
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      {currentTemplates.length > 0 && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">Templates Summary</span>
            </div>
            <div className="text-sm text-blue-700 space-y-1">
              <p>• Total templates: {currentTemplates.length}</p>
              <p>• Standard bundles: {currentTemplates.filter((t: IPGroupTemplate) => t.bundleType === 'standard').length}</p>
              <p>• Premium bundles: {currentTemplates.filter((t: IPGroupTemplate) => t.bundleType === 'premium').length}</p>
              <p>• Exclusive bundles: {currentTemplates.filter((t: IPGroupTemplate) => t.bundleType === 'exclusive').length}</p>
              <p>• Templates with overrides: {currentTemplates.filter((t: IPGroupTemplate) => t.allowIndividualOverrides).length}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
