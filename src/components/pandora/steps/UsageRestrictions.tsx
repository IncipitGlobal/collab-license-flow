
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { 
  Shield, Lock, RefreshCw, AlertTriangle, Plus, X, 
  CheckCircle, Globe, Users, ShoppingCart, Eye
} from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';
import { toast } from 'sonner';

interface UsageRestrictionsProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const UsageRestrictions: React.FC<UsageRestrictionsProps> = ({
  data,
  updateData
}) => {
  const [newUsageType, setNewUsageType] = useState('');
  const [newRestriction, setNewRestriction] = useState('');

  const usageTypes = [
    'Commercial Use', 'Editorial Use', 'Educational Use', 'Personal Use',
    'Merchandise', 'Digital Marketing', 'Print Media', 'Broadcast',
    'Social Media', 'Website/App', 'Packaging', 'Advertising'
  ];

  const restrictionTypes = [
    'Geographic Limitations', 'Time-based Restrictions', 'Media Type Exclusions',
    'Audience Restrictions', 'Resolution Limitations', 'Modification Restrictions',
    'Competitive Use Restrictions', 'Attribution Requirements'
  ];

  const addUsageType = () => {
    if (!newUsageType) return;
    const currentTypes = data.allowedUsageTypes || [];
    updateData({ allowedUsageTypes: [...currentTypes, newUsageType] });
    setNewUsageType('');
    toast.success('Usage type added');
  };

  const removeUsageType = (index: number) => {
    const currentTypes = data.allowedUsageTypes || [];
    const updatedTypes = currentTypes.filter((_, i) => i !== index);
    updateData({ allowedUsageTypes: updatedTypes });
  };

  const addRestriction = () => {
    if (!newRestriction) return;
    const currentRestrictions = data.usageRestrictions || [];
    updateData({ usageRestrictions: [...currentRestrictions, newRestriction] });
    setNewRestriction('');
    toast.success('Restriction added');
  };

  const removeRestriction = (index: number) => {
    const currentRestrictions = data.usageRestrictions || [];
    const updatedRestrictions = currentRestrictions.filter((_, i) => i !== index);
    updateData({ usageRestrictions: updatedRestrictions });
  };

  return (
    <div className="space-y-6">
      {/* Primary Usage Rights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-blue-600" />
            Permitted Usage Types
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Define what types of usage are allowed for the licensed IP assets
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Select value={newUsageType} onValueChange={setNewUsageType}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Select usage type" />
              </SelectTrigger>
              <SelectContent>
                {usageTypes.map(type => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={addUsageType} disabled={!newUsageType}>
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>

          {data.allowedUsageTypes && data.allowedUsageTypes.length > 0 && (
            <div className="space-y-2">
              <Label>Allowed Usage Types ({data.allowedUsageTypes.length})</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {data.allowedUsageTypes.map((type, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="font-medium">{type}</span>
                    <Button variant="ghost" size="sm" onClick={() => removeUsageType(index)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="exclusive-usage"
                checked={Boolean(data.exclusiveUsage)}
                onCheckedChange={(checked) => updateData({ exclusiveUsage: Boolean(checked) })}
              />
              <Label htmlFor="exclusive-usage" className="text-sm">
                Grant exclusive usage rights
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="sublicensing-allowed"
                checked={Boolean(data.sublicensingAllowed)}
                onCheckedChange={(checked) => updateData({ sublicensingAllowed: Boolean(checked) })}
              />
              <Label htmlFor="sublicensing-allowed" className="text-sm">
                Allow sublicensing to third parties
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Usage Restrictions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-red-600" />
            Usage Restrictions & Limitations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Select value={newRestriction} onValueChange={setNewRestriction}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Select restriction type" />
              </SelectTrigger>
              <SelectContent>
                {restrictionTypes.map(type => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={addRestriction} disabled={!newRestriction}>
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>

          {data.usageRestrictions && data.usageRestrictions.length > 0 && (
            <div className="space-y-2">
              <Label>Active Restrictions ({data.usageRestrictions.length})</Label>
              <div className="space-y-2">
                {data.usageRestrictions.map((restriction, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="font-medium">{restriction}</span>
                    <Button variant="ghost" size="sm" onClick={() => removeRestriction(index)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="custom-restrictions">Custom Restrictions</Label>
            <Textarea
              id="custom-restrictions"
              placeholder="Describe any specific usage restrictions or limitations..."
              value={data.customRestrictions || ''}
              onChange={(e) => updateData({ customRestrictions: e.target.value })}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Resale Rights Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-green-600" />
            Resale Rights & Secondary Markets
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="primary-sale-permissions"
                checked={Boolean(data.primarySalePermissions)}
                onCheckedChange={(checked) => updateData({ primarySalePermissions: Boolean(checked) })}
              />
              <Label htmlFor="primary-sale-permissions" className="text-sm">
                Allow primary sales (original licensing)
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="secondary-sale-permissions"
                checked={Boolean(data.secondarySalePermissions)}
                onCheckedChange={(checked) => updateData({ secondarySalePermissions: Boolean(checked) })}
              />
              <Label htmlFor="secondary-sale-permissions" className="text-sm">
                Allow secondary sales (resale of rights)
              </Label>
            </div>
          </div>

          {data.secondarySalePermissions && (
            <div className="space-y-4 p-4 border rounded-lg bg-gray-50">
              <Label>Secondary Sale Configuration</Label>
              
              <div className="space-y-2">
                <Label htmlFor="resale-royalty">Resale Royalty Share (%)</Label>
                <div className="space-y-2">
                  <Slider
                    value={[data.resaleRoyaltyShare || 0]}
                    onValueChange={(value) => updateData({ resaleRoyaltyShare: value[0] })}
                    max={25}
                    step={0.5}
                    className="w-full"
                  />
                  <div className="text-sm text-muted-foreground">
                    {data.resaleRoyaltyShare || 0}% royalty on resales
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="resale-restrictions">Geographic Resale Restrictions</Label>
                <Select 
                  value={data.resaleGeographicRestrictions || ''} 
                  onValueChange={(value) => updateData({ resaleGeographicRestrictions: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select restriction level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No geographic restrictions</SelectItem>
                    <SelectItem value="same-territory">Same territory only</SelectItem>
                    <SelectItem value="approved-territories">Approved territories only</SelectItem>
                    <SelectItem value="custom">Custom restrictions</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="resale-approval-required"
                  checked={Boolean(data.resaleApprovalRequired)}
                  onCheckedChange={(checked) => updateData({ resaleApprovalRequired: Boolean(checked) })}
                />
                <Label htmlFor="resale-approval-required" className="text-sm">
                  Require approval for all resales
                </Label>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Attribution Requirements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-600" />
            Attribution & Credit Requirements
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="attribution-text">Required Attribution Text</Label>
            <Textarea
              id="attribution-text"
              placeholder="e.g., © 2024 Company Name. Licensed under agreement XYZ."
              value={data.attributionText || ''}
              onChange={(e) => updateData({ attributionText: e.target.value })}
              rows={2}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="attribution-placement">Attribution Placement</Label>
              <Select 
                value={data.attributionPlacement || ''} 
                onValueChange={(value) => updateData({ attributionPlacement: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select placement" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="prominent">Prominent/Visible</SelectItem>
                  <SelectItem value="adjacent">Adjacent to content</SelectItem>
                  <SelectItem value="credits">In credits/footer</SelectItem>
                  <SelectItem value="metadata">In metadata only</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="attribution-size">Minimum Attribution Size</Label>
              <Select 
                value={data.attributionSize || ''} 
                onValueChange={(value) => updateData({ attributionSize: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="large">Large (prominent)</SelectItem>
                  <SelectItem value="medium">Medium (readable)</SelectItem>
                  <SelectItem value="small">Small (minimum)</SelectItem>
                  <SelectItem value="flexible">Flexible</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="attribution-required"
              checked={Boolean(data.attributionRequired)}
              onCheckedChange={(checked) => updateData({ attributionRequired: Boolean(checked) })}
            />
            <Label htmlFor="attribution-required" className="text-sm">
              Attribution is mandatory for all usage
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Quality & Technical Restrictions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            Quality & Technical Restrictions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="max-resolution">Maximum Resolution</Label>
              <Select 
                value={data.maxResolution || ''} 
                onValueChange={(value) => updateData({ maxResolution: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select max resolution" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="web">Web Resolution (72 DPI)</SelectItem>
                  <SelectItem value="print">Print Resolution (300 DPI)</SelectItem>
                  <SelectItem value="hd">HD (1920x1080)</SelectItem>
                  <SelectItem value="4k">4K (3840x2160)</SelectItem>
                  <SelectItem value="unlimited">Unlimited</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="modification-rights">Modification Rights</Label>
              <Select 
                value={data.modificationRights || ''} 
                onValueChange={(value) => updateData({ modificationRights: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select modification level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No modifications allowed</SelectItem>
                  <SelectItem value="minor">Minor edits only</SelectItem>
                  <SelectItem value="substantial">Substantial modifications</SelectItem>
                  <SelectItem value="derivative">Derivative works allowed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="watermark-removal"
                checked={Boolean(data.watermarkRemovalAllowed)}
                onCheckedChange={(checked) => updateData({ watermarkRemovalAllowed: Boolean(checked) })}
              />
              <Label htmlFor="watermark-removal" className="text-sm">
                Allow watermark removal
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="ai-training-prohibited"
                checked={Boolean(data.aiTrainingProhibited)}
                onCheckedChange={(checked) => updateData({ aiTrainingProhibited: Boolean(checked) })}
              />
              <Label htmlFor="ai-training-prohibited" className="text-sm">
                Prohibit use for AI training
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      {(data.allowedUsageTypes?.length || data.primarySalePermissions || data.secondarySalePermissions) && (
        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-orange-600" />
              <span className="font-medium text-orange-900">Usage Restrictions Summary</span>
            </div>
            <div className="text-sm text-orange-700 space-y-1">
              <p>• Allowed usage types: {data.allowedUsageTypes?.length || 0}</p>
              <p>• Primary sales: {data.primarySalePermissions ? 'Permitted' : 'Not permitted'}</p>
              <p>• Secondary sales: {data.secondarySalePermissions ? 'Permitted' : 'Not permitted'}</p>
              <p>• Resale royalty: {data.resaleRoyaltyShare || 0}%</p>
              <p>• Attribution required: {data.attributionRequired ? 'Yes' : 'No'}</p>
              <p>• Restrictions: {data.usageRestrictions?.length || 0} active</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
