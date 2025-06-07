
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Shield, AlertTriangle, Globe, CheckCircle, DollarSign } from 'lucide-react';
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
  const territories = [
    'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 
    'France', 'Japan', 'South Korea', 'Brazil', 'India', 'China', 'Mexico',
    'Italy', 'Spain', 'Netherlands', 'Sweden', 'Norway', 'Denmark'
  ];

  const runConflictDetection = () => {
    toast.info("Running AI conflict detection...");
    
    setTimeout(() => {
      const conflicts = [];
      
      // Check for territory conflicts
      if (data.geographicResaleRestrictions?.some(territory => 
        data.territories?.includes(territory))) {
        conflicts.push("Geographic resale restrictions overlap with licensed territories");
      }
      
      // Check for revenue conflicts
      if (data.resaleRoyaltyShare && data.resaleRoyaltyShare > 15) {
        conflicts.push("High resale royalty may impact secondary market liquidity");
      }
      
      if (conflicts.length > 0) {
        toast.error(`Conflicts detected: ${conflicts.join(', ')}`);
      } else {
        toast.success("No conflicts detected in usage restrictions");
      }
    }, 2000);
  };

  const addGeographicRestriction = (territory: string) => {
    if (!data.geographicResaleRestrictions?.includes(territory)) {
      updateData({
        geographicResaleRestrictions: [...(data.geographicResaleRestrictions || []), territory]
      });
    }
  };

  const removeGeographicRestriction = (territory: string) => {
    updateData({
      geographicResaleRestrictions: (data.geographicResaleRestrictions || []).filter(t => t !== territory)
    });
  };

  return (
    <div className="space-y-6">
      {/* Primary vs Secondary Sales */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-600" />
            Sale Permissions & Rights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">Primary Sale Permissions</Label>
                  <p className="text-sm text-muted-foreground">Allow initial sales of licensed content</p>
                </div>
                <Switch
                  checked={data.primarySalePermissions || false}
                  onCheckedChange={(checked) => updateData({ primarySalePermissions: checked })}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">Secondary Sale Permissions</Label>
                  <p className="text-sm text-muted-foreground">Allow resale by purchasers</p>
                </div>
                <Switch
                  checked={data.secondarySalePermissions || false}
                  onCheckedChange={(checked) => updateData({ secondarySalePermissions: checked })}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">NFT-Style Authenticity</h4>
                <p className="text-sm text-blue-700">
                  Enable blockchain-like verification for genuine licensed products.
                  Each sale generates a unique authenticity token.
                </p>
                <Button variant="outline" size="sm" className="mt-2">
                  Configure Authentication
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Resale Royalty Configuration */}
      {data.secondarySalePermissions && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-green-600" />
              Resale Royalty Structure
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="resale-royalty">
                  Resale Royalty Share (%) <Badge variant="outline" className="ml-1">Recommended: 5-10%</Badge>
                </Label>
                <Input
                  id="resale-royalty"
                  type="number"
                  min="0"
                  max="25"
                  step="0.1"
                  value={data.resaleRoyaltyShare || ''}
                  onChange={(e) => updateData({ resaleRoyaltyShare: parseFloat(e.target.value) || 0 })}
                  placeholder="e.g., 7.5"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Percentage of each resale that goes to original licensors
                </p>
              </div>

              <div className="space-y-2">
                <Label>Projected Resale Impact</Label>
                <div className="p-3 bg-gray-50 rounded-lg text-sm">
                  <div className="flex justify-between">
                    <span>Estimated resale volume:</span>
                    <span className="font-medium">
                      {data.resaleRoyaltyShare ? `${(data.resaleRoyaltyShare * 2).toFixed(1)}% of primary` : 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Secondary market capture:</span>
                    <span className="font-medium text-green-600">
                      {data.resaleRoyaltyShare ? `+${(data.resaleRoyaltyShare * 15).toFixed(0)}% revenue` : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-yellow-800">Resale Royalty Guidelines</h4>
                  <ul className="text-sm text-yellow-700 mt-1 space-y-1">
                    <li>• 5-10%: Standard for digital content and creative works</li>
                    <li>• 2-5%: Physical products with high manufacturing costs</li>
                    <li>• 10-15%: Luxury or limited edition items</li>
                    <li>• Above 15%: May reduce secondary market liquidity</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Geographic Resale Restrictions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-600" />
            Geographic Resale Limitations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Add Restricted Territory</Label>
            <div className="flex gap-2 mt-2">
              <Select onValueChange={(value) => addGeographicRestriction(value)}>
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Select territory to restrict" />
                </SelectTrigger>
                <SelectContent>
                  {territories
                    .filter(territory => !data.geographicResaleRestrictions?.includes(territory))
                    .map(territory => (
                      <SelectItem key={territory} value={territory}>
                        {territory}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {data.geographicResaleRestrictions && data.geographicResaleRestrictions.length > 0 && (
            <div>
              <Label>Restricted Territories</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {data.geographicResaleRestrictions.map((territory) => (
                  <Badge
                    key={territory}
                    variant="secondary"
                    className="cursor-pointer"
                    onClick={() => removeGeographicRestriction(territory)}
                  >
                    {territory} ×
                  </Badge>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Click on a territory to remove the restriction
              </p>
            </div>
          )}

          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Anti-Piracy Protection</h4>
            <p className="text-sm text-blue-700 mb-3">
              Territories with high piracy rates may benefit from resale restrictions to protect IP value.
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 bg-white rounded border">
                <div className="font-medium text-red-600">High Risk</div>
                <div>China, Russia, Brazil</div>
              </div>
              <div className="p-2 bg-white rounded border">
                <div className="font-medium text-green-600">Low Risk</div>
                <div>US, UK, Germany, Japan</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Conflict Detection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            AI-Assisted Conflict Detection
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              AI analysis can detect potential conflicts between usage restrictions, 
              territorial limitations, and revenue structures.
            </p>
            
            <Button
              onClick={runConflictDetection}
              variant="outline"
              className="w-full"
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Run AI Conflict Detection
            </Button>

            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium mb-2">Common Conflict Types</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Overlapping territorial restrictions and licensing zones</li>
                <li>• High resale royalties conflicting with market liquidity</li>
                <li>• Secondary sale permissions without proper tracking</li>
                <li>• Geographic restrictions conflicting with platform policies</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Validation Summary */}
      {(data.primarySalePermissions || data.secondarySalePermissions) && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Usage Restrictions Configured</span>
            </div>
            <div className="mt-2 text-sm text-green-600">
              <p>✓ Sale permissions defined</p>
              {data.resaleRoyaltyShare && <p>✓ Resale royalty: {data.resaleRoyaltyShare}%</p>}
              {data.geographicResaleRestrictions && data.geographicResaleRestrictions.length > 0 && (
                <p>✓ Geographic restrictions: {data.geographicResaleRestrictions.length} territories</p>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
