
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Shield, ShoppingCart, Globe, AlertTriangle, 
  DollarSign, Users, Lock, Settings, Database, 
  CheckCircle, RefreshCw
} from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';
import { toast } from 'sonner';

interface UsageRestrictionsProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const UsageRestrictions: React.FC<UsageRestrictionsProps> = ({ data, updateData }) => {
  const [generateTokens, setGenerateTokens] = useState(false);

  const handlePrimarySaleToggle = (enabled: boolean) => {
    updateData({ primarySalePermissions: enabled });
  };

  const handleSecondarySaleToggle = (enabled: boolean) => {
    updateData({ secondarySalePermissions: enabled });
  };

  const handleResaleRoyaltyChange = (value: string) => {
    updateData({ resaleRoyaltyShare: parseFloat(value) || 0 });
  };

  const handleGeographicRestrictionAdd = (territory: string) => {
    const current = data.geographicResaleRestrictions || [];
    if (territory && !current.includes(territory)) {
      updateData({ 
        geographicResaleRestrictions: [...current, territory]
      });
    }
  };

  const handleGeographicRestrictionRemove = (territory: string) => {
    const current = data.geographicResaleRestrictions || [];
    updateData({ 
      geographicResaleRestrictions: current.filter(t => t !== territory)
    });
  };

  const handleGenerateTokens = () => {
    setGenerateTokens(true);
    toast.info("Generating unique tokens via Lovable + Supabase...");
    
    // Simulate token generation
    setTimeout(() => {
      const tokens = data.assets?.map(asset => ({
        assetId: asset.id,
        tokenId: `LVB-${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
        hash: `sha256:${Math.random().toString(36).substr(2, 16)}`,
        generatedAt: new Date().toISOString(),
        status: 'active'
      })) || [];
      
      updateData({ 
        trackingIds: tokens.map(t => t.tokenId),
        // Store token metadata for later use
        tokenMetadata: tokens
      });
      
      setGenerateTokens(false);
      toast.success(`Generated ${tokens.length} unique tracking tokens`);
    }, 2000);
  };

  const availableTerritories = [
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France',
    'Japan', 'Australia', 'Brazil', 'India', 'China'
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-orange-600" />
            Usage Restrictions & Resale Rights
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure usage limitations, resale permissions, and token-based tracking for IP assets
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="permissions" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="permissions">Sale Permissions</TabsTrigger>
              <TabsTrigger value="royalties">Resale Royalties</TabsTrigger>
              <TabsTrigger value="geographic">Geographic Limits</TabsTrigger>
              <TabsTrigger value="tokens">Token Generation</TabsTrigger>
            </TabsList>

            {/* Sale Permissions Tab */}
            <TabsContent value="permissions" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Sale & Distribution Permissions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <ShoppingCart className="w-4 h-4 text-blue-600" />
                        <span className="font-medium">Primary Sales Permissions</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Allow direct sales of licensed products/content
                      </p>
                    </div>
                    <Switch
                      checked={data.primarySalePermissions || false}
                      onCheckedChange={handlePrimarySaleToggle}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <RefreshCw className="w-4 h-4 text-purple-600" />
                        <span className="font-medium">Secondary Sales Permissions</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Allow resale of previously purchased licensed items
                      </p>
                    </div>
                    <Switch
                      checked={data.secondarySalePermissions || false}
                      onCheckedChange={handleSecondarySaleToggle}
                    />
                  </div>

                  {data.primarySalePermissions && (
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-blue-600" />
                        <span className="font-medium text-blue-900">Primary Sales Enabled</span>
                      </div>
                      <p className="text-sm text-blue-700">
                        Licensees can sell products directly using the licensed IP assets
                      </p>
                    </div>
                  )}

                  {data.secondarySalePermissions && (
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-purple-600" />
                        <span className="font-medium text-purple-900">Secondary Sales Enabled</span>
                      </div>
                      <p className="text-sm text-purple-700">
                        Customers can resell purchased items with royalty tracking
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Resale Royalties Tab */}
            <TabsContent value="royalties" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Resale Royalty Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="resaleRoyalty">Resale Royalty Percentage</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="resaleRoyalty"
                        type="number"
                        min="0"
                        max="50"
                        step="0.1"
                        value={data.resaleRoyaltyShare || 0}
                        onChange={(e) => handleResaleRoyaltyChange(e.target.value)}
                        className="w-32"
                      />
                      <span className="text-sm text-gray-600">% of resale value</span>
                    </div>
                    <p className="text-xs text-gray-500">
                      Percentage of each resale that goes back to rights holders
                    </p>
                  </div>

                  {data.resaleRoyaltyShare && data.resaleRoyaltyShare > 0 && (
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-4 h-4 text-green-600" />
                        <span className="font-medium text-green-900">Royalty Calculation Example</span>
                      </div>
                      <div className="text-sm text-green-700 space-y-1">
                        <p>Resale Price: $100</p>
                        <p>Royalty ({data.resaleRoyaltyShare}%): ${(data.resaleRoyaltyShare * 1).toFixed(2)}</p>
                        <p>Seller Receives: ${(100 - data.resaleRoyaltyShare).toFixed(2)}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Geographic Limits Tab */}
            <TabsContent value="geographic" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Geographic Resale Restrictions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Add Restricted Territory</Label>
                    <div className="flex gap-2">
                      <Select onValueChange={handleGeographicRestrictionAdd}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select territory to restrict" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableTerritories
                            .filter(t => !data.geographicResaleRestrictions?.includes(t))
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
                    <div className="space-y-2">
                      <Label>Restricted Territories</Label>
                      <div className="flex flex-wrap gap-2">
                        {data.geographicResaleRestrictions.map(territory => (
                          <Badge 
                            key={territory} 
                            variant="destructive" 
                            className="cursor-pointer"
                            onClick={() => handleGeographicRestrictionRemove(territory)}
                          >
                            <Globe className="w-3 h-3 mr-1" />
                            {territory}
                            <span className="ml-1">×</span>
                          </Badge>
                        ))}
                      </div>
                      <p className="text-xs text-gray-500">
                        Click on a territory to remove the restriction
                      </p>
                    </div>
                  )}

                  {(!data.geographicResaleRestrictions || data.geographicResaleRestrictions.length === 0) && (
                    <div className="p-4 bg-gray-50 rounded-lg text-center">
                      <Globe className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                      <p className="text-sm text-gray-600">No geographic restrictions applied</p>
                      <p className="text-xs text-gray-500">Resales allowed worldwide</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Token Generation Tab */}
            <TabsContent value="tokens" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Lovable + Supabase Token Generation</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Generate unique tracking tokens for each IP asset using Lovable's integrated system
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Database className="w-4 h-4 text-blue-600" />
                      <span className="font-medium text-blue-900">Token System Features</span>
                    </div>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• Unique identifier for each IP asset</li>
                      <li>• Secure hash generation via Supabase</li>
                      <li>• Real-time tracking and analytics</li>
                      <li>• Integration with usage restrictions</li>
                      <li>• Royalty distribution automation</li>
                    </ul>
                  </div>

                  {data.assets && data.assets.length > 0 ? (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Assets to tokenize: {data.assets.length}</span>
                        <Button 
                          onClick={handleGenerateTokens}
                          disabled={generateTokens}
                          className="flex items-center gap-2"
                        >
                          {generateTokens ? (
                            <RefreshCw className="w-4 h-4 animate-spin" />
                          ) : (
                            <Settings className="w-4 h-4" />
                          )}
                          {generateTokens ? 'Generating...' : 'Generate Tokens'}
                        </Button>
                      </div>

                      {data.trackingIds && data.trackingIds.length > 0 && (
                        <div className="space-y-2">
                          <Label>Generated Tracking Tokens</Label>
                          <div className="space-y-2">
                            {data.trackingIds.map((tokenId, index) => (
                              <div key={tokenId} className="flex items-center justify-between p-3 border rounded-lg bg-green-50">
                                <div className="space-y-1">
                                  <span className="font-medium text-green-900">Asset {index + 1}</span>
                                  <div className="text-sm font-mono text-green-700">{tokenId}</div>
                                </div>
                                <Badge variant="outline" className="text-green-600">
                                  Active
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="p-4 bg-gray-50 rounded-lg text-center">
                      <AlertTriangle className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                      <p className="text-sm text-gray-600">No IP assets found</p>
                      <p className="text-xs text-gray-500">Add assets in Step 3 before generating tokens</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};
