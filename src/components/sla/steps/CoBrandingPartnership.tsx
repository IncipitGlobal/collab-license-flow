import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Upload, CheckCircle, Plus, X } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';

interface CoBrandingPartnershipProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

const BRAND_USAGE_OPTIONS = [
  'Logo usage in marketing materials',
  'Co-branded product packaging',
  'Joint advertising campaigns',
  'Social media cross-promotion',
  'Event co-sponsorship',
  'Website collaboration',
  'Press releases and PR'
];

export const CoBrandingPartnership: React.FC<CoBrandingPartnershipProps> = ({ data, updateData }) => {
  const [newUsageRight, setNewUsageRight] = useState('');

  const toggleBrandUsageRight = (right: string) => {
    const current = data.brandUsageRights || [];
    const updated = current.includes(right)
      ? current.filter(r => r !== right)
      : [...current, right];
    updateData({ brandUsageRights: updated });
  };

  const addCustomUsageRight = () => {
    if (newUsageRight.trim()) {
      const current = data.brandUsageRights || [];
      updateData({ brandUsageRights: [...current, newUsageRight.trim()] });
      setNewUsageRight('');
    }
  };

  const removeCustomRight = (right: string) => {
    const updated = (data.brandUsageRights || []).filter(r => r !== right);
    updateData({ brandUsageRights: updated });
  };

  const customRights = (data.brandUsageRights || []).filter(
    right => !BRAND_USAGE_OPTIONS.includes(right)
  );

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            Brand Usage Rights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground mb-4">
            Define how parties can use each other's brands and trademarks
          </p>
          
          <div className="space-y-3">
            {BRAND_USAGE_OPTIONS.map(option => (
              <div key={option} className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-accent/50 transition-colors">
                <Checkbox
                  id={option}
                  checked={(data.brandUsageRights || []).includes(option)}
                  onCheckedChange={() => toggleBrandUsageRight(option)}
                />
                <Label htmlFor={option} className="text-sm cursor-pointer flex-1">
                  {option}
                </Label>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t">
            <Label className="text-sm font-medium mb-2 block">Add Custom Usage Right</Label>
            <div className="flex gap-2">
              <Input
                placeholder="e.g., In-store promotional displays"
                value={newUsageRight}
                onChange={(e) => setNewUsageRight(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addCustomUsageRight()}
              />
              <Button onClick={addCustomUsageRight} size="sm">
                <Plus className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>
          </div>

          {customRights.length > 0 && (
            <div className="space-y-2">
              <Label className="text-sm font-medium">Custom Rights:</Label>
              {customRights.map(right => (
                <div key={right} className="flex items-center justify-between p-2 bg-accent/30 rounded">
                  <span className="text-sm">{right}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeCustomRight(right)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Co-Marketing Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <Label className="text-sm font-medium">Enable Co-Marketing Activities</Label>
              <p className="text-xs text-muted-foreground mt-1">
                Allow joint marketing campaigns and promotional activities
              </p>
            </div>
            <Switch
              checked={data.coMarketingEnabled || false}
              onCheckedChange={(checked) => updateData({ coMarketingEnabled: checked })}
            />
          </div>

          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <Label className="text-sm font-medium">Require Approval for Brand Usage</Label>
              <p className="text-xs text-muted-foreground mt-1">
                All brand materials must be pre-approved before use
              </p>
            </div>
            <Switch
              checked={data.brandApprovalRequired || false}
              onCheckedChange={(checked) => updateData({ brandApprovalRequired: checked })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Brand Guidelines</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Brand Guidelines Document URL</Label>
            <div className="flex gap-2 mt-2">
              <Input
                placeholder="https://example.com/brand-guidelines.pdf"
                value={data.brandGuidelinesUrl || ''}
                onChange={(e) => updateData({ brandGuidelinesUrl: e.target.value })}
              />
              <Button variant="outline" size="sm">
                <Upload className="w-4 h-4 mr-1" />
                Upload
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Upload or link to official brand guidelines document
            </p>
          </div>
        </CardContent>
      </Card>

      {(data.brandUsageRights && data.brandUsageRights.length > 0) && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">
                Co-branding configuration complete ({data.brandUsageRights.length} usage rights defined)
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
