
import React, { useState } from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Tag, Users, Shield, DollarSign } from 'lucide-react';

interface CoBrandingProvisionsProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const CoBrandingProvisions = ({ data, updateData, onComplete }: CoBrandingProvisionsProps) => {
  const [coBrandingEnabled, setCoBrandingEnabled] = useState(
    data.coBranding?.enabled || false
  );

  const [scope, setScope] = useState({
    allowedProducts: data.coBranding?.scope?.allowedProducts || '',
    restrictions: data.coBranding?.scope?.restrictions || '',
    approvalRequired: data.coBranding?.scope?.approvalRequired || true,
    qualityStandards: data.coBranding?.scope?.qualityStandards || ''
  });

  const [royaltyStructure, setRoyaltyStructure] = useState({
    baseRate: data.coBranding?.royaltyStructure?.baseRate || 0,
    partnerShare: data.coBranding?.royaltyStructure?.partnerShare || 0,
    splitMethod: data.coBranding?.royaltyStructure?.splitMethod || 'equal',
    minimumThreshold: data.coBranding?.royaltyStructure?.minimumThreshold || 0
  });

  const [brandingGuidelines, setBrandingGuidelines] = useState({
    logoUsage: data.coBranding?.brandingGuidelines?.logoUsage || '',
    brandPositioning: data.coBranding?.brandingGuidelines?.brandPositioning || '',
    marketingMaterials: data.coBranding?.brandingGuidelines?.marketingMaterials || '',
    socialMediaGuidelines: data.coBranding?.brandingGuidelines?.socialMediaGuidelines || ''
  });

  const [territories, setTerritories] = useState({
    allowedRegions: data.coBranding?.territories?.allowedRegions || '',
    exclusions: data.coBranding?.territories?.exclusions || '',
    expansionRights: data.coBranding?.territories?.expansionRights || false
  });

  const handleScopeChange = (field: string, value: any) => {
    setScope(prev => ({ ...prev, [field]: value }));
  };

  const handleRoyaltyChange = (field: string, value: any) => {
    setRoyaltyStructure(prev => ({ ...prev, [field]: value }));
  };

  const handleBrandingChange = (field: string, value: any) => {
    setBrandingGuidelines(prev => ({ ...prev, [field]: value }));
  };

  const handleTerritoriesChange = (field: string, value: any) => {
    setTerritories(prev => ({ ...prev, [field]: value }));
  };

  const handleCompleteStep = () => {
    updateData({
      coBranding: {
        enabled: coBrandingEnabled,
        scope,
        royaltyStructure,
        brandingGuidelines,
        territories
      }
    });

    onComplete();
    toast.success("Co-branding provisions defined successfully");
  };

  return (
    <div className="space-y-6">
      {/* Enable Co-Branding */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Tag size={20} className="text-purple-600" />
              Co-Branded Products
            </CardTitle>
            <Switch
              checked={coBrandingEnabled}
              onCheckedChange={setCoBrandingEnabled}
            />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            {coBrandingEnabled 
              ? "Co-branding is enabled. Configure the provisions below."
              : "Enable co-branding to allow products that feature both brands."
            }
          </p>
        </CardContent>
      </Card>

      {coBrandingEnabled && (
        <>
          {/* Scope Definition */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield size={20} className="text-blue-600" />
                Co-Branding Scope
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="allowed-products">Allowed Products/Services</Label>
                <Textarea
                  id="allowed-products"
                  value={scope.allowedProducts}
                  onChange={(e) => handleScopeChange('allowedProducts', e.target.value)}
                  placeholder="Specify which products or services can be co-branded..."
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="restrictions">Restrictions & Limitations</Label>
                <Textarea
                  id="restrictions"
                  value={scope.restrictions}
                  onChange={(e) => handleScopeChange('restrictions', e.target.value)}
                  placeholder="Define any restrictions on co-branded products..."
                  rows={3}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="approval-required">Prior Approval Required</Label>
                <Switch
                  id="approval-required"
                  checked={scope.approvalRequired}
                  onCheckedChange={(value) => handleScopeChange('approvalRequired', value)}
                />
              </div>

              <div>
                <Label htmlFor="quality-standards">Quality Standards</Label>
                <Textarea
                  id="quality-standards"
                  value={scope.qualityStandards}
                  onChange={(e) => handleScopeChange('qualityStandards', e.target.value)}
                  placeholder="Define quality standards for co-branded products..."
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>

          {/* Royalty Structure */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign size={20} className="text-green-600" />
                Co-Brand Royalty Structure
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="base-rate">Base Royalty Rate (%)</Label>
                  <Input
                    id="base-rate"
                    type="number"
                    step="0.1"
                    value={royaltyStructure.baseRate}
                    onChange={(e) => handleRoyaltyChange('baseRate', parseFloat(e.target.value) || 0)}
                  />
                </div>

                <div>
                  <Label htmlFor="partner-share">Partner Share (%)</Label>
                  <Input
                    id="partner-share"
                    type="number"
                    step="0.1"
                    value={royaltyStructure.partnerShare}
                    onChange={(e) => handleRoyaltyChange('partnerShare', parseFloat(e.target.value) || 0)}
                  />
                </div>
              </div>

              <div>
                <Label>Revenue Split Method</Label>
                <Select 
                  value={royaltyStructure.splitMethod} 
                  onValueChange={(value) => handleRoyaltyChange('splitMethod', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="equal">Equal Split (50/50)</SelectItem>
                    <SelectItem value="primary-majority">Primary Brand Majority (60/40)</SelectItem>
                    <SelectItem value="custom">Custom Split</SelectItem>
                    <SelectItem value="performance-based">Performance-Based</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="minimum-threshold">Minimum Revenue Threshold</Label>
                <Input
                  id="minimum-threshold"
                  type="number"
                  value={royaltyStructure.minimumThreshold}
                  onChange={(e) => handleRoyaltyChange('minimumThreshold', parseFloat(e.target.value) || 0)}
                  placeholder="Minimum revenue before co-brand royalties apply"
                />
              </div>
            </CardContent>
          </Card>

          {/* Branding Guidelines */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users size={20} className="text-orange-600" />
                Branding Guidelines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="logo-usage">Logo Usage Guidelines</Label>
                <Textarea
                  id="logo-usage"
                  value={brandingGuidelines.logoUsage}
                  onChange={(e) => handleBrandingChange('logoUsage', e.target.value)}
                  placeholder="Define how logos should be used in co-branded materials..."
                  rows={2}
                />
              </div>

              <div>
                <Label htmlFor="brand-positioning">Brand Positioning</Label>
                <Textarea
                  id="brand-positioning"
                  value={brandingGuidelines.brandPositioning}
                  onChange={(e) => handleBrandingChange('brandPositioning', e.target.value)}
                  placeholder="Define brand positioning and hierarchy..."
                  rows={2}
                />
              </div>

              <div>
                <Label htmlFor="marketing-materials">Marketing Materials</Label>
                <Textarea
                  id="marketing-materials"
                  value={brandingGuidelines.marketingMaterials}
                  onChange={(e) => handleBrandingChange('marketingMaterials', e.target.value)}
                  placeholder="Guidelines for marketing and promotional materials..."
                  rows={2}
                />
              </div>

              <div>
                <Label htmlFor="social-media">Social Media Guidelines</Label>
                <Textarea
                  id="social-media"
                  value={brandingGuidelines.socialMediaGuidelines}
                  onChange={(e) => handleBrandingChange('socialMediaGuidelines', e.target.value)}
                  placeholder="Social media usage guidelines..."
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>

          {/* Geographic Scope */}
          <Card>
            <CardHeader>
              <CardTitle>Geographic Scope</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="allowed-regions">Allowed Regions/Territories</Label>
                <Input
                  id="allowed-regions"
                  value={territories.allowedRegions}
                  onChange={(e) => handleTerritoriesChange('allowedRegions', e.target.value)}
                  placeholder="e.g., North America, Europe"
                />
              </div>

              <div>
                <Label htmlFor="exclusions">Territorial Exclusions</Label>
                <Input
                  id="exclusions"
                  value={territories.exclusions}
                  onChange={(e) => handleTerritoriesChange('exclusions', e.target.value)}
                  placeholder="Territories where co-branding is not allowed"
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="expansion-rights">Future Expansion Rights</Label>
                <Switch
                  id="expansion-rights"
                  checked={territories.expansionRights}
                  onCheckedChange={(value) => handleTerritoriesChange('expansionRights', value)}
                />
              </div>
            </CardContent>
          </Card>
        </>
      )}

      <div className="flex justify-end">
        <Button onClick={handleCompleteStep} className="px-8">
          Complete Co-Branding Setup
        </Button>
      </div>
    </div>
  );
};

export default CoBrandingProvisions;
