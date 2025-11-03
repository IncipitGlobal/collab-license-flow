import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calculator, DollarSign, TrendingUp, Plus, Trash2, CheckCircle, Info } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';
import { toast } from 'sonner';

interface FinancialTermsProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

export const FinancialTerms: React.FC<FinancialTermsProps> = ({ data, updateData }) => {
  const [newTier, setNewTier] = useState({ threshold: 0, rate: 0 });

  const addRoyaltyTier = () => {
    if (newTier.threshold <= 0 || newTier.rate <= 0) {
      toast.error("Please enter valid threshold and rate");
      return;
    }

    const currentTiers = data.royaltyTiers || [];
    const updatedTiers = [...currentTiers, newTier].sort((a, b) => a.threshold - b.threshold);
    
    updateData({ royaltyTiers: updatedTiers });
    setNewTier({ threshold: 0, rate: 0 });
    toast.success("Royalty tier added");
  };

  const removeTier = (index: number) => {
    const updatedTiers = (data.royaltyTiers || []).filter((_, i) => i !== index);
    updateData({ royaltyTiers: updatedTiers });
    toast.success("Tier removed");
  };

  const calculateTieredExample = () => {
    if (!data.royaltyTiers || data.royaltyTiers.length === 0) return null;
    
    const exampleRevenue = 100000;
    let totalRoyalty = 0;
    let remainingRevenue = exampleRevenue;
    
    for (let i = 0; i < data.royaltyTiers.length; i++) {
      const tier = data.royaltyTiers[i];
      const nextTier = data.royaltyTiers[i + 1];
      const tierCap = nextTier ? nextTier.threshold : Infinity;
      const tierRevenue = Math.min(remainingRevenue, tierCap - tier.threshold);
      
      if (tierRevenue > 0) {
        totalRoyalty += tierRevenue * (tier.rate / 100);
        remainingRevenue -= tierRevenue;
      }
    }
    
    return { revenue: exampleRevenue, royalty: totalRoyalty, rate: (totalRoyalty / exampleRevenue) * 100 };
  };

  const example = calculateTieredExample();

  return (
    <div className="space-y-6">
      {/* Base Royalty Rate */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-blue-600" />
            Base Royalty Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="royalty-rate">
                Base Royalty Rate (%) <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Input
                id="royalty-rate"
                type="number"
                min="0"
                max="100"
                step="0.01"
                value={data.royaltyRate || ''}
                onChange={(e) => updateData({ royaltyRate: parseFloat(e.target.value) || 0 })}
                placeholder="e.g., 10.5"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Standard percentage applied to gross revenue
              </p>
            </div>

            <div>
              <Label htmlFor="currency">
                Currency <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Select 
                value={data.currency || 'USD'} 
                onValueChange={(value) => updateData({ currency: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD ($)</SelectItem>
                  <SelectItem value="EUR">EUR (€)</SelectItem>
                  <SelectItem value="GBP">GBP (£)</SelectItem>
                  <SelectItem value="JPY">JPY (¥)</SelectItem>
                  <SelectItem value="CNY">CNY (¥)</SelectItem>
                  <SelectItem value="CAD">CAD ($)</SelectItem>
                  <SelectItem value="AUD">AUD ($)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="minimum-guarantee">Minimum Guarantee ({data.currency || 'USD'})</Label>
              <Input
                id="minimum-guarantee"
                type="number"
                min="0"
                step="1000"
                value={data.minimumGuarantee || ''}
                onChange={(e) => updateData({ minimumGuarantee: parseFloat(e.target.value) || 0 })}
                placeholder="e.g., 50000"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Minimum payment regardless of performance
              </p>
            </div>

            <div>
              <Label htmlFor="maximum-cap">Maximum Cap ({data.currency || 'USD'})</Label>
              <Input
                id="maximum-cap"
                type="number"
                min="0"
                step="1000"
                value={data.maximumCap || ''}
                onChange={(e) => updateData({ maximumCap: parseFloat(e.target.value) || 0 })}
                placeholder="e.g., 1000000"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Maximum royalty payment per period
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 border rounded-lg">
            <div>
              <Label htmlFor="cpi-escalator" className="text-sm">Enable CPI Escalator</Label>
              <p className="text-xs text-muted-foreground">Automatic rate adjustment for inflation</p>
            </div>
            <Switch
              id="cpi-escalator"
              checked={data.cpiEscalator || false}
              onCheckedChange={(checked) => updateData({ cpiEscalator: checked })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Tiered Royalty Rates */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            Tiered Royalty Structure
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-blue-700">
              Define different royalty rates based on revenue thresholds. Higher volumes can have different rates.
            </p>
          </div>

          {/* Existing Tiers */}
          {data.royaltyTiers && data.royaltyTiers.length > 0 && (
            <div className="space-y-2">
              {data.royaltyTiers.map((tier, index) => (
                <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                  <div className="flex-1 grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs">Revenue Threshold</Label>
                      <p className="font-medium">{tier.threshold.toLocaleString()} {data.currency || 'USD'}</p>
                    </div>
                    <div>
                      <Label className="text-xs">Royalty Rate</Label>
                      <p className="font-medium">{tier.rate}%</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeTier(index)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          {/* Add New Tier */}
          <div className="border-t pt-4">
            <Label className="mb-3 block">Add New Tier</Label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <Label className="text-sm">Threshold ({data.currency || 'USD'})</Label>
                <Input
                  type="number"
                  min="0"
                  step="1000"
                  value={newTier.threshold || ''}
                  onChange={(e) => setNewTier(prev => ({ ...prev, threshold: parseFloat(e.target.value) || 0 }))}
                  placeholder="e.g., 100000"
                />
              </div>
              <div>
                <Label className="text-sm">Rate (%)</Label>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={newTier.rate || ''}
                  onChange={(e) => setNewTier(prev => ({ ...prev, rate: parseFloat(e.target.value) || 0 }))}
                  placeholder="e.g., 15"
                />
              </div>
              <div className="flex items-end">
                <Button onClick={addRoyaltyTier} className="w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Tier
                </Button>
              </div>
            </div>
          </div>

          {/* Example Calculation */}
          {example && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <Label className="flex items-center gap-2 mb-2">
                <Calculator className="w-4 h-4 text-green-600" />
                Example Calculation
              </Label>
              <div className="grid grid-cols-3 gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Revenue</p>
                  <p className="font-bold text-green-700">
                    {example.revenue.toLocaleString()} {data.currency || 'USD'}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Royalty Due</p>
                  <p className="font-bold text-green-700">
                    {example.royalty.toLocaleString()} {data.currency || 'USD'}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Effective Rate</p>
                  <p className="font-bold text-green-700">
                    {example.rate.toFixed(2)}%
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Validation Summary */}
      {data.royaltyRate && data.currency && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Financial Terms Complete</span>
            </div>
            <div className="text-sm text-green-600 mt-2 space-y-1">
              <p>✓ Base royalty rate: {data.royaltyRate}%</p>
              <p>✓ Currency: {data.currency}</p>
              {data.minimumGuarantee && <p>✓ Minimum guarantee: {data.minimumGuarantee.toLocaleString()} {data.currency}</p>}
              {data.royaltyTiers && data.royaltyTiers.length > 0 && (
                <p>✓ {data.royaltyTiers.length} tiered rate{data.royaltyTiers.length > 1 ? 's' : ''} configured</p>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
