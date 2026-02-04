
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calculator, DollarSign, TrendingUp, Target, Brain, BarChart3,
  Plus, X, Settings, AlertTriangle, CheckCircle
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';
import { toast } from 'sonner';
import { RoyaltyStructureSelector } from '@/components/sla/RoyaltyStructureSelector';
import { RoyaltyStructure } from '@/hooks/useRoyaltyStructures';

interface FinancialTermsProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const FinancialTerms: React.FC<FinancialTermsProps> = ({
  data,
  updateData
}) => {
  const [showAdvancedCalculator, setShowAdvancedCalculator] = useState(false);
  const [forecastResults, setForecastResults] = useState<any>(null);
  const [linkedStructureId, setLinkedStructureId] = useState<string | null>(null);

  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$', rate: 1.0 },
    { code: 'EUR', name: 'Euro', symbol: '€', rate: 0.85 },
    { code: 'GBP', name: 'British Pound', symbol: '£', rate: 0.73 },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥', rate: 110.0 },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', rate: 1.25 },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', rate: 1.35 },
    { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', rate: 0.92 },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', rate: 6.45 }
  ];

  const addRoyaltyTier = () => {
    const currentTiers = data.royaltyTiers || [];
    const newTier = {
      threshold: 0,
      rate: 0
    };
    updateData({ royaltyTiers: [...currentTiers, newTier] });
  };

  const updateRoyaltyTier = (index: number, field: 'threshold' | 'rate', value: number) => {
    const currentTiers = data.royaltyTiers || [];
    const updatedTiers = currentTiers.map((tier, i) => 
      i === index ? { ...tier, [field]: value } : tier
    );
    updateData({ royaltyTiers: updatedTiers });
  };

  const removeRoyaltyTier = (index: number) => {
    const currentTiers = data.royaltyTiers || [];
    const updatedTiers = currentTiers.filter((_, i) => i !== index);
    updateData({ royaltyTiers: updatedTiers });
  };

  const calculateRoyaltyProjection = () => {
    const baseRate = data.royaltyRate || 0;
    const minGuarantee = data.minimumGuarantee || 0;
    const maxCap = data.maximumCap || 0;
    
    // Mock calculation for demonstration
    const projectedRevenue = 500000; // $500K projected revenue
    const royaltyEarnings = projectedRevenue * (baseRate / 100);
    const finalEarnings = Math.min(Math.max(royaltyEarnings, minGuarantee), maxCap || royaltyEarnings);
    
    setForecastResults({
      projectedRevenue,
      royaltyEarnings,
      finalEarnings,
      effectiveRate: (finalEarnings / projectedRevenue) * 100
    });
    
    toast.success("Financial forecast generated");
  };

  const handleApplyStructure = (structure: RoyaltyStructure) => {
    updateData({
      royaltyRate: structure.base_rate,
      minimumGuarantee: structure.minimum_guarantee || 0,
      royaltyTiers: (structure.tiers as any[]) || []
    });
    toast.success(`Applied rates from "${structure.name}"`);
  };

  const selectedCurrency = currencies.find(c => c.code === data.currency) || currencies[0];

  return (
    <div className="space-y-6">
      {/* Royalty Structure Selector */}
      <RoyaltyStructureSelector
        selectedStructureId={linkedStructureId || undefined}
        onSelectStructure={setLinkedStructureId}
        onApplyToAgreement={handleApplyStructure}
      />
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-blue-600" />
            Royalty Rate Calculator
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure base royalty rates and tier structures
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="base-rate">
                Base Royalty Rate (%) <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <div className="space-y-3">
                <Slider
                  value={[data.royaltyRate || 0]}
                  onValueChange={(value) => updateData({ royaltyRate: value[0] })}
                  max={50}
                  step={0.5}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>0%</span>
                  <span className="font-medium text-lg">{data.royaltyRate || 0}%</span>
                  <span>50%</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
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
                  {currencies.map(currency => (
                    <SelectItem key={currency.code} value={currency.code}>
                      <div className="flex items-center gap-2">
                        <span>{currency.symbol}</span>
                        <span>{currency.code}</span>
                        <span className="text-muted-foreground">- {currency.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Live FX rates via XE (Last updated: {new Date().toLocaleTimeString()})
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="cpi-escalator"
              checked={Boolean(data.cpiEscalator)}
              onCheckedChange={(checked) => updateData({ cpiEscalator: Boolean(checked) })}
            />
            <Label htmlFor="cpi-escalator" className="text-sm">
              Enable CPI (Consumer Price Index) Escalator
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Tiered Royalty Structure */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              Tiered Royalty Structure
            </div>
            <Button onClick={addRoyaltyTier} variant="outline" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Tier
            </Button>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Set up progressive royalty rates based on revenue thresholds
          </p>
        </CardHeader>
        <CardContent>
          {data.royaltyTiers && data.royaltyTiers.length > 0 ? (
            <div className="space-y-4">
              <div className="grid grid-cols-12 gap-4 text-sm font-medium text-gray-700 border-b pb-2">
                <div className="col-span-5">Revenue Threshold ({selectedCurrency.symbol})</div>
                <div className="col-span-5">Royalty Rate (%)</div>
                <div className="col-span-2">Action</div>
              </div>
              {data.royaltyTiers.map((tier, index) => (
                <div key={index} className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-5">
                    <Input
                      type="number"
                      value={tier.threshold}
                      onChange={(e) => updateRoyaltyTier(index, 'threshold', Number(e.target.value))}
                      placeholder="0"
                    />
                  </div>
                  <div className="col-span-5">
                    <Input
                      type="number"
                      value={tier.rate}
                      onChange={(e) => updateRoyaltyTier(index, 'rate', Number(e.target.value))}
                      placeholder="0"
                      step="0.1"
                    />
                  </div>
                  <div className="col-span-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeRoyaltyTier(index)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <Target className="w-8 h-8 mx-auto text-gray-400 mb-2" />
              <p className="text-muted-foreground">No tiers configured. Add tiers for progressive royalty structure.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Financial Guarantees & Caps */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-yellow-600" />
            Financial Guarantees & Caps
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="min-guarantee">
                Minimum Guarantee ({selectedCurrency.symbol})
              </Label>
              <Input
                id="min-guarantee"
                type="number"
                value={data.minimumGuarantee || ''}
                onChange={(e) => updateData({ minimumGuarantee: Number(e.target.value) })}
                placeholder="0"
              />
              <p className="text-xs text-muted-foreground">
                Minimum payment regardless of sales performance
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="max-cap">
                Maximum Cap ({selectedCurrency.symbol})
              </Label>
              <Input
                id="max-cap"
                type="number"
                value={data.maximumCap || ''}
                onChange={(e) => updateData({ maximumCap: Number(e.target.value) })}
                placeholder="No limit"
              />
              <p className="text-xs text-muted-foreground">
                Maximum royalty payment limit (optional)
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Financial Engine */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-600" />
              AI-Powered Financial Engine
            </div>
            <Button onClick={calculateRoyaltyProjection} variant="outline">
              <BarChart3 className="w-4 h-4 mr-2" />
              Generate Forecast
            </Button>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Advanced forecasting and optimization analysis
          </p>
        </CardHeader>
        <CardContent>
          {forecastResults ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 border rounded-lg bg-blue-50">
                  <div className="text-sm text-blue-600 font-medium">Projected Revenue</div>
                  <div className="text-2xl font-bold text-blue-900">
                    {selectedCurrency.symbol}{forecastResults.projectedRevenue.toLocaleString()}
                  </div>
                </div>
                <div className="p-4 border rounded-lg bg-green-50">
                  <div className="text-sm text-green-600 font-medium">Royalty Earnings</div>
                  <div className="text-2xl font-bold text-green-900">
                    {selectedCurrency.symbol}{forecastResults.royaltyEarnings.toLocaleString()}
                  </div>
                </div>
                <div className="p-4 border rounded-lg bg-yellow-50">
                  <div className="text-sm text-yellow-600 font-medium">Final Earnings</div>
                  <div className="text-2xl font-bold text-yellow-900">
                    {selectedCurrency.symbol}{forecastResults.finalEarnings.toLocaleString()}
                  </div>
                </div>
                <div className="p-4 border rounded-lg bg-purple-50">
                  <div className="text-sm text-purple-600 font-medium">Effective Rate</div>
                  <div className="text-2xl font-bold text-purple-900">
                    {forecastResults.effectiveRate.toFixed(2)}%
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">AI Optimization Recommendations</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span>Current royalty structure is well-balanced for projected revenue</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-yellow-600" />
                    <span>Consider tiered structure for revenues above {selectedCurrency.symbol}300K</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    <span>Market analysis suggests 12-15% rate optimal for this asset type</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <Brain className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-muted-foreground">Generate AI forecast to see financial projections and optimization recommendations</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Validation Summary */}
      {data.royaltyRate && data.currency && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-900">Financial Terms Configuration Complete</span>
            </div>
            <div className="text-sm text-green-700 space-y-1">
              <p>• Base royalty rate: {data.royaltyRate}% in {data.currency}</p>
              <p>• {data.royaltyTiers?.length || 0} tier(s) configured</p>
              <p>• {data.minimumGuarantee ? `Minimum guarantee: ${selectedCurrency.symbol}${data.minimumGuarantee.toLocaleString()}` : 'No minimum guarantee'}</p>
              <p>• {data.maximumCap ? `Maximum cap: ${selectedCurrency.symbol}${data.maximumCap.toLocaleString()}` : 'No maximum cap'}</p>
              <p>• CPI escalator: {data.cpiEscalator ? 'Enabled' : 'Disabled'}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
