
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Link, Package, Settings, Copy, 
  Plus, X, CheckCircle, FileText, Edit
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';
import { toast } from 'sonner';

interface IPGroupLicensingProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const IPGroupLicensing: React.FC<IPGroupLicensingProps> = ({ data, updateData }) => {
  const [newTemplate, setNewTemplate] = useState({
    templateName: '',
    assetBundle: [] as string[],
    baseTerms: {},
    overrides: {}
  });

  const [selectedAssets, setSelectedAssets] = useState<string[]>([]);
  const [customTerm, setCustomTerm] = useState({ key: '', value: '' });
  const [customOverride, setCustomOverride] = useState({ key: '', value: '' });

  const addGroupTemplate = () => {
    if (!newTemplate.templateName || newTemplate.assetBundle.length === 0) {
      toast.error('Please provide template name and select at least one asset');
      return;
    }

    const template = {
      id: `template-${Date.now()}`,
      ...newTemplate,
      assetBundle: selectedAssets
    };

    const currentTemplates = data.groupTemplates || [];
    updateData({
      groupTemplates: [...currentTemplates, template]
    });

    setNewTemplate({
      templateName: '',
      assetBundle: [],
      baseTerms: {},
      overrides: {}
    });
    setSelectedAssets([]);
    setCustomTerm({ key: '', value: '' });
    setCustomOverride({ key: '', value: '' });

    toast.success('IP group template created');
  };

  const removeTemplate = (id: string) => {
    const updatedTemplates = (data.groupTemplates || []).filter(template => template.id !== id);
    updateData({ groupTemplates: updatedTemplates });
    toast.info('Template removed');
  };

  const duplicateTemplate = (template: any) => {
    const duplicated = {
      ...template,
      id: `template-${Date.now()}`,
      templateName: `${template.templateName} (Copy)`
    };

    const currentTemplates = data.groupTemplates || [];
    updateData({
      groupTemplates: [...currentTemplates, duplicated]
    });

    toast.success('Template duplicated');
  };

  const addBaseTerm = () => {
    if (!customTerm.key || !customTerm.value) return;
    
    setNewTemplate({
      ...newTemplate,
      baseTerms: {
        ...newTemplate.baseTerms,
        [customTerm.key]: customTerm.value
      }
    });
    
    setCustomTerm({ key: '', value: '' });
  };

  const addOverride = () => {
    if (!customOverride.key || !customOverride.value) return;
    
    setNewTemplate({
      ...newTemplate,
      overrides: {
        ...newTemplate.overrides,
        [customOverride.key]: customOverride.value
      }
    });
    
    setCustomOverride({ key: '', value: '' });
  };

  const toggleAssetSelection = (assetName: string) => {
    setSelectedAssets(prev => 
      prev.includes(assetName) 
        ? prev.filter(name => name !== assetName)
        : [...prev, assetName]
    );
  };

  const availableAssets = data.assets?.map(asset => asset.name) || [];

  const predefinedBaseTerms = [
    { key: 'royaltyRate', label: 'Royalty Rate (%)', type: 'number' },
    { key: 'exclusivity', label: 'Exclusivity Type', type: 'select', options: ['Exclusive', 'Non-exclusive', 'Co-exclusive'] },
    { key: 'territory', label: 'Territory', type: 'text' },
    { key: 'duration', label: 'Duration (months)', type: 'number' },
    { key: 'minimumGuarantee', label: 'Minimum Guarantee ($)', type: 'number' }
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Link className="w-5 h-5 text-purple-600" />
            IP Group Licensing Templates
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Create reusable bundle templates with standardized terms and per-item overrides
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="create" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="create">Create Template</TabsTrigger>
              <TabsTrigger value="manage">Manage Templates</TabsTrigger>
            </TabsList>

            <TabsContent value="create" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">New Group Template</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Template Name</Label>
                    <Input
                      value={newTemplate.templateName}
                      onChange={(e) => setNewTemplate({ ...newTemplate, templateName: e.target.value })}
                      placeholder="e.g., Premium Character Bundle, Music Collection Pro"
                    />
                  </div>

                  <div className="space-y-4">
                    <Label>Select Assets for Bundle</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-60 overflow-y-auto border rounded p-3">
                      {availableAssets.map(asset => (
                        <div
                          key={asset}
                          className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                            selectedAssets.includes(asset) ? 'bg-blue-50 border-blue-200' : 'hover:bg-gray-50'
                          }`}
                          onClick={() => toggleAssetSelection(asset)}
                        >
                          <div className="flex items-center gap-2">
                            <Checkbox checked={selectedAssets.includes(asset)} />
                            <span className="text-sm font-medium">{asset}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    {selectedAssets.length > 0 && (
                      <p className="text-sm text-blue-600">
                        {selectedAssets.length} asset{selectedAssets.length > 1 ? 's' : ''} selected
                      </p>
                    )}
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-medium">Base Terms (Apply to All Assets)</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {predefinedBaseTerms.map(term => (
                        <div key={term.key} className="space-y-2">
                          <Label>{term.label}</Label>
                          {term.type === 'select' ? (
                            <Select onValueChange={(value) => setNewTemplate({
                              ...newTemplate,
                              baseTerms: { ...newTemplate.baseTerms, [term.key]: value }
                            })}>
                              <SelectTrigger>
                                <SelectValue placeholder={`Select ${term.label.toLowerCase()}`} />
                              </SelectTrigger>
                              <SelectContent>
                                {term.options?.map(option => (
                                  <SelectItem key={option} value={option}>
                                    {option}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          ) : (
                            <Input
                              type={term.type}
                              onChange={(e) => setNewTemplate({
                                ...newTemplate,
                                baseTerms: { ...newTemplate.baseTerms, [term.key]: e.target.value }
                              })}
                              placeholder={`Enter ${term.label.toLowerCase()}`}
                            />
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <Label>Add Custom Base Term</Label>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Term name"
                          value={customTerm.key}
                          onChange={(e) => setCustomTerm({ ...customTerm, key: e.target.value })}
                        />
                        <Input
                          placeholder="Term value"
                          value={customTerm.value}
                          onChange={(e) => setCustomTerm({ ...customTerm, value: e.target.value })}
                        />
                        <Button variant="outline" onClick={addBaseTerm}>
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {Object.keys(newTemplate.baseTerms).length > 0 && (
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <h4 className="text-sm font-medium mb-2">Current Base Terms:</h4>
                        <div className="space-y-1">
                          {Object.entries(newTemplate.baseTerms).map(([key, value]) => (
                            <div key={key} className="text-sm">
                              <span className="font-medium">{key}:</span> {value}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-medium">Asset-Specific Overrides</h3>
                    <p className="text-sm text-gray-600">
                      Define terms that override base terms for specific assets
                    </p>
                    
                    <div className="space-y-2">
                      <Label>Add Override Rule</Label>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Asset-specific term"
                          value={customOverride.key}
                          onChange={(e) => setCustomOverride({ ...customOverride, key: e.target.value })}
                        />
                        <Input
                          placeholder="Override value"
                          value={customOverride.value}
                          onChange={(e) => setCustomOverride({ ...customOverride, value: e.target.value })}
                        />
                        <Button variant="outline" onClick={addOverride}>
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {Object.keys(newTemplate.overrides).length > 0 && (
                      <div className="p-3 bg-orange-50 rounded-lg">
                        <h4 className="text-sm font-medium mb-2">Override Rules:</h4>
                        <div className="space-y-1">
                          {Object.entries(newTemplate.overrides).map(([key, value]) => (
                            <div key={key} className="text-sm">
                              <span className="font-medium">{key}:</span> {value}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <Button onClick={addGroupTemplate} disabled={!newTemplate.templateName || selectedAssets.length === 0}>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Template
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="manage" className="space-y-4">
              {data.groupTemplates && data.groupTemplates.length > 0 ? (
                <div className="space-y-4">
                  {data.groupTemplates.map(template => (
                    <Card key={template.id}>
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between">
                          <div className="space-y-3 flex-1">
                            <div className="flex items-center gap-2">
                              <Package className="w-5 h-5 text-purple-600" />
                              <span className="font-medium text-lg">{template.templateName}</span>
                              <Badge variant="outline">
                                {template.assetBundle.length} asset{template.assetBundle.length > 1 ? 's' : ''}
                              </Badge>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <h4 className="font-medium text-sm mb-2">Bundled Assets:</h4>
                                <div className="flex flex-wrap gap-1">
                                  {template.assetBundle.map(asset => (
                                    <Badge key={asset} variant="secondary" className="text-xs">
                                      {asset}
                                    </Badge>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h4 className="font-medium text-sm mb-2">Base Terms:</h4>
                                <div className="text-xs text-gray-600 space-y-1">
                                  {Object.entries(template.baseTerms).slice(0, 3).map(([key, value]) => (
                                    <div key={key}>
                                      <span className="font-medium">{key}:</span> {value}
                                    </div>
                                  ))}
                                  {Object.keys(template.baseTerms).length > 3 && (
                                    <div className="text-blue-600">
                                      +{Object.keys(template.baseTerms).length - 3} more terms
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>

                            {Object.keys(template.overrides).length > 0 && (
                              <div>
                                <h4 className="font-medium text-sm mb-2">Override Rules:</h4>
                                <div className="text-xs text-orange-600">
                                  {Object.keys(template.overrides).length} asset-specific override{Object.keys(template.overrides).length > 1 ? 's' : ''} defined
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="flex gap-2 ml-4">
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
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No group templates created yet</p>
                  <p className="text-sm">Create your first template to bundle IP assets with standardized terms</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Summary Card */}
      <Card className="bg-purple-50 border-purple-200">
        <CardContent className="pt-6">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-5 h-5 text-purple-600" />
            <span className="font-medium text-purple-900">Group Licensing Summary</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-medium">Active Templates:</span>
              <p className="text-purple-700">{data.groupTemplates?.length || 0} created</p>
            </div>
            <div>
              <span className="font-medium">Total Bundled Assets:</span>
              <p className="text-purple-700">
                {data.groupTemplates?.reduce((sum, template) => sum + template.assetBundle.length, 0) || 0}
              </p>
            </div>
            <div>
              <span className="font-medium">Reusability:</span>
              <p className="text-purple-700">Templates can be applied to new agreements</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
