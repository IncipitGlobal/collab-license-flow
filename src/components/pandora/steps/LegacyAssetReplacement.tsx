
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  RefreshCw, ArrowRight, Brain, Calendar, 
  Plus, X, CheckCircle, AlertTriangle, FileText
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';
import { toast } from 'sonner';

interface LegacyAssetReplacementProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const LegacyAssetReplacement: React.FC<LegacyAssetReplacementProps> = ({ data, updateData }) => {
  const [newLegacyAsset, setNewLegacyAsset] = useState({
    currentAsset: '',
    replacementAsset: '',
    migrationDate: '',
    fallbackLogic: ''
  });

  const [aiMappingEnabled, setAiMappingEnabled] = useState(false);

  const addLegacyAsset = () => {
    if (!newLegacyAsset.currentAsset || !newLegacyAsset.replacementAsset || !newLegacyAsset.migrationDate) {
      toast.error('Please fill in all required legacy asset fields');
      return;
    }

    const asset = {
      id: `legacy-${Date.now()}`,
      ...newLegacyAsset
    };

    const currentAssets = data.legacyAssets || [];
    updateData({
      legacyAssets: [...currentAssets, asset]
    });

    setNewLegacyAsset({
      currentAsset: '',
      replacementAsset: '',
      migrationDate: '',
      fallbackLogic: ''
    });

    toast.success('Legacy asset mapping added');
  };

  const removeLegacyAsset = (id: string) => {
    const updatedAssets = (data.legacyAssets || []).filter(asset => asset.id !== id);
    updateData({ legacyAssets: updatedAssets });
    toast.info('Legacy asset mapping removed');
  };

  const generateAIMapping = () => {
    setAiMappingEnabled(true);
    toast.info('AI is analyzing assets for optimal replacement mapping...');
    
    setTimeout(() => {
      const aiGeneratedMappings = [
        {
          id: `ai-legacy-${Date.now()}`,
          currentAsset: 'Vintage Brand Logo (1990s)',
          replacementAsset: 'Modernized Brand Logo (2024)',
          migrationDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          fallbackLogic: 'If modern logo unavailable, use intermediate 2015 version'
        },
        {
          id: `ai-legacy-${Date.now() + 1}`,
          currentAsset: 'Low-res Product Images',
          replacementAsset: 'AI-Enhanced 4K Product Images',
          migrationDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          fallbackLogic: 'Progressive enhancement: upgrade resolution incrementally'
        }
      ];

      const currentAssets = data.legacyAssets || [];
      updateData({
        legacyAssets: [...currentAssets, ...aiGeneratedMappings]
      });

      setAiMappingEnabled(false);
      toast.success('AI generated 2 optimized asset replacement mappings');
    }, 3000);
  };

  const fallbackLogicOptions = [
    'Use previous version if replacement fails',
    'Maintain current asset until manual review',
    'Progressive enhancement over time',
    'Auto-select highest quality alternative',
    'Require manual approval for replacement',
    'Temporary placeholder until resolution'
  ];

  const currentAssetOptions = data.assets?.map(asset => asset.name) || [];
  const replacementAssetOptions = [...currentAssetOptions, 'AI-Enhanced Version', 'Modernized Version', 'High-Resolution Version'];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-blue-600" />
            Legacy Asset Replacement Logic
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure automated migration rules and AI-assisted mapping for asset upgrades
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* AI Mapping Assistant */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-blue-900">AI-Powered Asset Mapping</span>
                  </div>
                  <p className="text-sm text-blue-700">
                    Let AI analyze your assets and suggest optimal replacement strategies
                  </p>
                </div>
                <Button 
                  onClick={generateAIMapping}
                  disabled={aiMappingEnabled}
                  variant="outline"
                  className="border-blue-300"
                >
                  {aiMappingEnabled ? (
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Brain className="w-4 h-4 mr-2" />
                  )}
                  {aiMappingEnabled ? 'Analyzing...' : 'Generate AI Mappings'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Manual Asset Mapping */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Asset Migration Rules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border rounded-lg space-y-4">
                <h3 className="font-medium">Add New Asset Replacement Rule</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Current Asset</Label>
                    <Select
                      value={newLegacyAsset.currentAsset}
                      onValueChange={(value) => setNewLegacyAsset({ ...newLegacyAsset, currentAsset: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select current asset" />
                      </SelectTrigger>
                      <SelectContent>
                        {currentAssetOptions.map(asset => (
                          <SelectItem key={asset} value={asset}>
                            {asset}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Replacement Asset</Label>
                    <Select
                      value={newLegacyAsset.replacementAsset}
                      onValueChange={(value) => setNewLegacyAsset({ ...newLegacyAsset, replacementAsset: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select replacement asset" />
                      </SelectTrigger>
                      <SelectContent>
                        {replacementAssetOptions.map(asset => (
                          <SelectItem key={asset} value={asset}>
                            {asset}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Migration Date</Label>
                    <Input
                      type="date"
                      value={newLegacyAsset.migrationDate}
                      onChange={(e) => setNewLegacyAsset({ ...newLegacyAsset, migrationDate: e.target.value })}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Fallback Logic</Label>
                    <Select
                      value={newLegacyAsset.fallbackLogic}
                      onValueChange={(value) => setNewLegacyAsset({ ...newLegacyAsset, fallbackLogic: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select fallback strategy" />
                      </SelectTrigger>
                      <SelectContent>
                        {fallbackLogicOptions.map(logic => (
                          <SelectItem key={logic} value={logic}>
                            {logic}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <Button onClick={addLegacyAsset}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Replacement Rule
                </Button>
              </div>

              {data.legacyAssets && data.legacyAssets.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-medium">Active Replacement Rules</h3>
                  {data.legacyAssets.map((asset) => (
                    <div key={asset.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-blue-600" />
                            <span className="font-medium">{asset.currentAsset}</span>
                            <ArrowRight className="w-4 h-4 text-gray-400" />
                            <span className="font-medium text-green-600">{asset.replacementAsset}</span>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-3 h-3" />
                              <span>Migration: {new Date(asset.migrationDate).toLocaleDateString()}</span>
                            </div>
                            <Badge variant="outline" className="w-fit">
                              {asset.fallbackLogic}
                            </Badge>
                          </div>
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeLegacyAsset(asset.id)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Migration Timeline */}
          {data.legacyAssets && data.legacyAssets.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Migration Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {data.legacyAssets
                    .sort((a, b) => new Date(a.migrationDate).getTime() - new Date(b.migrationDate).getTime())
                    .map((asset, index) => {
                      const migrationDate = new Date(asset.migrationDate);
                      const isUpcoming = migrationDate > new Date();
                      const daysDiff = Math.ceil((migrationDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                      
                      return (
                        <div key={asset.id} className={`p-3 rounded-lg border ${isUpcoming ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'}`}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Badge variant={isUpcoming ? "default" : "secondary"}>
                                {migrationDate.toLocaleDateString()}
                              </Badge>
                              <span className="text-sm">{asset.currentAsset} → {asset.replacementAsset}</span>
                            </div>
                            <div className="text-xs text-gray-600">
                              {isUpcoming ? `${daysDiff} days remaining` : 'Completed'}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      {/* Summary Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-center gap-2 mb-2">
            <RefreshCw className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-blue-900">Asset Replacement Summary</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-medium">Total Mappings:</span>
              <p className="text-blue-700">{data.legacyAssets?.length || 0} configured</p>
            </div>
            <div>
              <span className="font-medium">Upcoming Migrations:</span>
              <p className="text-blue-700">
                {data.legacyAssets?.filter(asset => new Date(asset.migrationDate) > new Date()).length || 0}
              </p>
            </div>
            <div>
              <span className="font-medium">AI Assistance:</span>
              <p className="text-blue-700">{aiMappingEnabled ? 'Active' : 'Available'}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
