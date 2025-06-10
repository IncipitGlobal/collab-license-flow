
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Target, Plus, X, CheckCircle } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface IPGroupLicensingProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const IPGroupLicensing: React.FC<IPGroupLicensingProps> = ({ data, updateData }) => {
  const [newTemplate, setNewTemplate] = useState({
    name: '',
    description: '',
    bundleType: '',
    baseRoyaltyRate: 0
  });

  const addTemplate = () => {
    if (!newTemplate.name || !newTemplate.bundleType) {
      toast.error('Please fill required fields');
      return;
    }

    const template = {
      id: Date.now().toString(),
      name: newTemplate.name,
      description: newTemplate.description,
      assetIds: [],
      bundleType: newTemplate.bundleType as any,
      baseRoyaltyRate: newTemplate.baseRoyaltyRate,
      minimumCommitment: 0,
      allowIndividualOverrides: false,
      restrictionLevel: 'medium' as const,
      geographicScope: [],
      usageRights: []
    };

    const currentTemplates = data.ipGroupTemplates || [];
    updateData({ ipGroupTemplates: [...currentTemplates, template] });
    setNewTemplate({ name: '', description: '', bundleType: '', baseRoyaltyRate: 0 });
    toast.success('IP group template added');
  };

  const removeTemplate = (index: number) => {
    const currentTemplates = data.ipGroupTemplates || [];
    const updatedTemplates = currentTemplates.filter((_, i) => i !== index);
    updateData({ ipGroupTemplates: updatedTemplates });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-green-600" />
            IP Group Licensing
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="auto-apply-updates"
                checked={Boolean(data.autoApplyTemplateUpdates)}
                onCheckedChange={(checked) => updateData({ autoApplyTemplateUpdates: Boolean(checked) })}
              />
              <Label htmlFor="auto-apply-updates">Auto-apply template updates</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="version-templates"
                checked={Boolean(data.versionTemplates)}
                onCheckedChange={(checked) => updateData({ versionTemplates: Boolean(checked) })}
              />
              <Label htmlFor="version-templates">Version templates</Label>
            </div>
          </div>

          <div className="border-t pt-4">
            <Label className="text-base font-medium">Create Bundle Template</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
              <Input
                placeholder="Template Name"
                value={newTemplate.name}
                onChange={(e) => setNewTemplate({ ...newTemplate, name: e.target.value })}
              />
              <Select 
                value={newTemplate.bundleType} 
                onValueChange={(value) => setNewTemplate({ ...newTemplate, bundleType: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Bundle type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                  <SelectItem value="exclusive">Exclusive</SelectItem>
                  <SelectItem value="custom">Custom</SelectItem>
                </SelectContent>
              </Select>
              <Input
                placeholder="Description"
                value={newTemplate.description}
                onChange={(e) => setNewTemplate({ ...newTemplate, description: e.target.value })}
              />
              <Input
                type="number"
                placeholder="Base Royalty Rate (%)"
                value={newTemplate.baseRoyaltyRate || ''}
                onChange={(e) => setNewTemplate({ ...newTemplate, baseRoyaltyRate: Number(e.target.value) })}
              />
            </div>
            <Button onClick={addTemplate} className="mt-2 w-full" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Create Template
            </Button>
          </div>

          {data.ipGroupTemplates && data.ipGroupTemplates.length > 0 && (
            <div className="space-y-2">
              <Label>Bundle Templates ({data.ipGroupTemplates.length})</Label>
              {data.ipGroupTemplates.map((template, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <span className="font-medium">{template.name}</span>
                    <div className="text-sm text-gray-500">
                      {template.bundleType} • {template.baseRoyaltyRate}% royalty
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeTemplate(index)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
