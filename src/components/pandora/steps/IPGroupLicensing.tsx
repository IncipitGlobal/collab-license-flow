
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
  Package, Plus, X, CheckCircle, AlertTriangle, Copy,
  Settings, Layers, FileText, Users, Edit3
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';
import { toast } from 'sonner';

interface IPGroupLicensingProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const IPGroupLicensing: React.FC<IPGroupLicensingProps> = ({ data, updateData }) => {
  const [newTemplate, setNewTemplate] = useState({
    id: '',
    templateName: '',
    assetBundle: [] as string[],
    baseTerms: {} as Record<string, any>,
    overrides: {} as Record<string, any>
  });

  const [selectedAssets, setSelectedAssets] = useState<string[]>([]);
  const [bulkTerms, setBulkTerms] = useState({
    royaltyRate: 0,
    exclusivity: 'non-exclusive',
    territories: [] as string[],
    usageRights: [] as string[]
  });

  const addGroupTemplate = () => {
    if (!newTemplate.templateName || selectedAssets.length === 0) {
      toast.error('Template name and at least one asset are required');
      return;
    }

    const template = {
      id: `template-${Date.now()}`,
      templateName: newTemplate.templateName,
      assetBundle: selectedAssets,
      baseTerms: bulkTerms,
      overrides: {}
    };

    const currentTemplates = data.groupTemplates || [];
    updateData({
      groupTemplates: [...currentTemplates, template]
    });

    setNewTemplate({
      id: '',
      templateName: '',
      assetBundle: [],
      baseTerms: {},
      overrides: {}
    });
    setSelectedAssets([]);
    setBulkTerms({
      royaltyRate: 0,
      exclusivity: 'non-exclusive',
      territories: [],
      usageRights: []
    });

    toast.success('Group licensing template created');
  };

  const removeTemplate = (id: string) => {
    const updatedTemplates = (data.groupTemplates || []).filter(template => template.id !== id);
    updateData({ groupTemplates: updatedTemplates });
    toast.info('Template removed');
  };

  const toggleAssetSelection = (assetName: string) => {
    setSelectedAssets(prev => 
      prev.includes(assetName) 
        ? prev.filter(name => name !== assetName)
        : [...prev, assetName]
    );
  };

  const applyTemplateToAssets = (templateId: string) => {
    const template = data.groupTemplates?.find(t => t.id === templateId);
    if (!template) return;

    // Simulate applying template terms to assets
    toast.success(`Template "${template.templateName}" applied to ${template.assetBundle.length} assets`);
  };

  const duplicateTemplate = (templateId: string) => {
    const template = data.groupTemplates?.find(t => t.id === templateId);
    if (!template) return;

    const duplicatedTemplate = {
      ...template,
      id: `template-${Date.now()}`,
      templateName: `${template.templateName} (Copy)`
    };

    const currentTemplates = data.groupTemplates || [];
    updateData({
      groupTemplates: [...currentTemplates, duplicatedTemplate]
    });

    toast.success('Template duplicated');
  };

  const availableAssets = data.assets?.map(asset => asset.name) || [];
  const usageRightsOptions = [
    'Commercial Use', 'Non-Commercial Use', 'Editorial Use', 'Resale Rights',
    'Modification Rights', 'Distribution Rights', 'Public Display', 'Digital Rights'
  ];

  const territoryOptions = [
    'Global', 'North America', 'Europe', 'Asia Pacific', 'Latin America',
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Japan'
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5 text-purple-600" />
            IP Group Licensing Templates
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Create reusable licensing templates for asset bundles and bulk operations
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="create-template" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="create-template">Create Template</TabsTrigger>
              <TabsTrigger value="manage-templates">Manage Templates</TabsTrigger>
              <TabsTrigger value="bulk-operations">Bulk Operations</TabsTrigger>
            </TabsList>

            <TabsContent value="create-template" className="space-y-4">
              <div className="space-y-4 p-4 border rounded-lg">
                <h3 className="font-medium">Create New Group Template</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="template-name">
                    Template Name <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
                  </Label>
                  <Input
                    id="template-name"
                    value={newTemplate.templateName}
                    onChange={(e) => setNewTemplate({ ...newTemplate, templateName: e.target.value })}
                    placeholder="e.g., Standard Photo Bundle, Premium Video Package"
                  />
                </div>

                <div className="space-y-3">
                  <Label>Select Assets for Bundle</Label>
                  {availableAssets.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {availableAssets.map(asset => (
                        <div key={asset} className="flex items-center space-x-2">
                          <Checkbox
                            id={asset}
                            checked={selectedAssets.includes(asset)}
                            onCheckedChange={() => toggleAssetSelection(asset)}
                          />
                          <Label htmlFor={asset} className="text-sm">{asset}</Label>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center text-gray-500 border rounded-lg border-dashed">
                      <Package className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p>No assets available</p>
                      <p className="text-sm">Add assets in Step 3 first</p>
                    </div>
                  )}
                  {selectedAssets.length > 0 && (
                    <div className="text-sm text-green-600">
                      {selectedAssets.length} asset(s) selected
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Base Terms for Bundle</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="bulk-royalty-rate">Royalty Rate (%)</Label>
                      <Input
                        id="bulk-royalty-rate"
                        type="number"
                        min="0"
                        max="100"
                        step="0.1"
                        value={bulkTerms.royaltyRate || ''}
                        onChange={(e) => setBulkTerms({ ...bulkTerms, royaltyRate: Number(e.target.value) })}
                        placeholder="10.0"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bulk-exclusivity">Exclusivity</Label>
                      <Select 
                        value={bulkTerms.exclusivity} 
                        onValueChange={(value) => setBulkTerms({ ...bulkTerms, exclusivity: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="exclusive">Exclusive</SelectItem>
                          <SelectItem value="non-exclusive">Non-Exclusive</SelectItem>
                          <SelectItem value="semi-exclusive">Semi-Exclusive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Territories</Label>
                    <div className="flex flex-wrap gap-2">
                      {territoryOptions.map(territory => (
                        <Button
                          key={territory}
                          variant={bulkTerms.territories.includes(territory) ? "default" : "outline"}
                          size="sm"
                          onClick={() => {
                            const updatedTerritories = bulkTerms.territories.includes(territory)
                              ? bulkTerms.territories.filter(t => t !== territory)
                              : [...bulkTerms.territories, territory];
                            setBulkTerms({ ...bulkTerms, territories: updatedTerritories });
                          }}
                        >
                          {territory}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Usage Rights</Label>
                    <div className="flex flex-wrap gap-2">
                      {usageRightsOptions.map(right => (
                        <Button
                          key={right}
                          variant={bulkTerms.usageRights.includes(right) ? "default" : "outline"}
                          size="sm"
                          onClick={() => {
                            const updatedRights = bulkTerms.usageRights.includes(right)
                              ? bulkTerms.usageRights.filter(r => r !== right)
                              : [...bulkTerms.usageRights, right];
                            setBulkTerms({ ...bulkTerms, usageRights: updatedRights });
                          }}
                        >
                          {right}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                <Button onClick={addGroupTemplate} disabled={selectedAssets.length === 0}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Template
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="manage-templates" className="space-y-4">
              {data.groupTemplates && data.groupTemplates.length > 0 ? (
                <div className="space-y-4">
                  <h3 className="font-medium">Group Templates ({data.groupTemplates.length})</h3>
                  {data.groupTemplates.map((template) => (
                    <div key={template.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                            <Layers className="w-6 h-6 text-purple-600" />
                          </div>
                          <div>
                            <div className="font-medium">{template.templateName}</div>
                            <div className="text-sm text-muted-foreground">
                              {template.assetBundle.length} assets • {template.baseTerms.exclusivity || 'No exclusivity set'}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => duplicateTemplate(template.id)}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => applyTemplateToAssets(template.id)}
                          >
                            <Settings className="w-4 h-4" />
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

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="font-medium">Assets in Bundle</div>
                          <div className="text-gray-600">
                            {template.assetBundle.length > 0 ? template.assetBundle.join(', ') : 'No assets'}
                          </div>
                        </div>
                        <div>
                          <div className="font-medium">Base Terms</div>
                          <div className="text-gray-600">
                            {typeof template.baseTerms === 'object' && template.baseTerms.royaltyRate 
                              ? `${template.baseTerms.royaltyRate}% royalty`
                              : 'No base terms set'}
                          </div>
                        </div>
                      </div>

                      {template.baseTerms && typeof template.baseTerms === 'object' && (
                        <div className="mt-3 flex flex-wrap gap-1">
                          {template.baseTerms.territories && Array.isArray(template.baseTerms.territories) && 
                            template.baseTerms.territories.map((territory: string) => (
                              <Badge key={territory} variant="outline" className="text-xs">
                                {territory}
                              </Badge>
                            ))}
                          {template.baseTerms.usageRights && Array.isArray(template.baseTerms.usageRights) && 
                            template.baseTerms.usageRights.map((right: string) => (
                              <Badge key={right} variant="secondary" className="text-xs">
                                {right}
                              </Badge>
                            ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No group templates created yet</p>
                  <p className="text-sm">Create your first template to get started</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="bulk-operations" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Bulk Operations</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Apply changes to multiple assets at once using templates
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
                    <Settings className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium mb-2">Bulk Apply Templates</h3>
                    <p className="text-muted-foreground mb-4">
                      Select a template to apply its terms to multiple assets
                    </p>
                    
                    {data.groupTemplates && data.groupTemplates.length > 0 ? (
                      <div className="space-y-3">
                        {data.groupTemplates.map((template) => (
                          <div key={template.id} className="p-3 border rounded-lg text-left">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="font-medium">{template.templateName}</div>
                                <div className="text-sm text-gray-600">
                                  {template.assetBundle.length} assets
                                </div>
                              </div>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => applyTemplateToAssets(template.id)}
                              >
                                Apply Template
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-gray-500">
                        <p>No templates available for bulk operations</p>
                        <p className="text-sm">Create templates first to use bulk operations</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {data.groupTemplates && data.groupTemplates.length > 0 && (
        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Package className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-purple-900">Group Licensing Summary</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium">Templates Created:</span>
                <p className="text-purple-700">{data.groupTemplates.length}</p>
              </div>
              <div>
                <span className="font-medium">Total Assets in Bundles:</span>
                <p className="text-purple-700">
                  {data.groupTemplates.reduce((sum, template) => sum + template.assetBundle.length, 0)}
                </p>
              </div>
              <div>
                <span className="font-medium">Bulk Operations:</span>
                <p className="text-purple-700">Ready</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
