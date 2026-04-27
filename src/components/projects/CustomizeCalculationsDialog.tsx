import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { Calculator, Percent, DollarSign, TrendingUp, Settings, Save, Plus, Trash2 } from 'lucide-react';

interface CustomizeCalculationsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: number;
}

const CustomizeCalculationsDialog: React.FC<CustomizeCalculationsDialogProps> = ({ open, onOpenChange, projectId }) => {
  const [activeTab, setActiveTab] = useState('rates');
  const [saving, setSaving] = useState(false);
  
  // Royalty rate tiers
  const [royaltyTiers, setRoyaltyTiers] = useState([
    { id: 1, minUnits: 0, maxUnits: 1000, rate: 10, label: 'Tier 1' },
    { id: 2, minUnits: 1001, maxUnits: 5000, rate: 12, label: 'Tier 2' },
    { id: 3, minUnits: 5001, maxUnits: 10000, rate: 15, label: 'Tier 3' },
    { id: 4, minUnits: 10001, maxUnits: null, rate: 18, label: 'Tier 4+' },
  ]);

  // Calculation settings
  const [calculationSettings, setCalculationSettings] = useState({
    currency: 'USD',
    rounding: 'nearest',
    includeMinimums: true,
    minimumRoyalty: 1000,
    reportingFrequency: 'quarterly',
    advanceDeduction: true,
    escalationEnabled: false,
    escalationRate: 5,
    marketingDeduction: 0,
    distributionFee: 15,
  });

  // Advanced formulas
  const [customFormulas, setCustomFormulas] = useState([
    { id: 1, name: 'Base Royalty', formula: '(Net Sales * Royalty Rate)', active: true },
    { id: 2, name: 'Marketing Deduction', formula: '(Gross Sales * Marketing Rate)', active: false },
    { id: 3, name: 'Distribution Fee', formula: '(Net Sales * Distribution Rate)', active: true },
  ]);

  const handleTierChange = (index: number, field: string, value: any) => {
    const newTiers = [...royaltyTiers];
    newTiers[index] = { ...newTiers[index], [field]: value };
    setRoyaltyTiers(newTiers);
  };

  const addTier = () => {
    const newId = Math.max(...royaltyTiers.map(t => t.id)) + 1;
    const lastTier = royaltyTiers[royaltyTiers.length - 1];
    
    setRoyaltyTiers([
      ...royaltyTiers.slice(0, -1),
      { ...lastTier, maxUnits: lastTier.minUnits + 4999 },
      { 
        id: newId, 
        minUnits: lastTier.minUnits + 5000, 
        maxUnits: null, 
        rate: lastTier.rate + 2, 
        label: `Tier ${newId}` 
      }
    ]);
  };

  const removeTier = (id: number) => {
    if (royaltyTiers.length > 2) {
      setRoyaltyTiers(royaltyTiers.filter(tier => tier.id !== id));
    }
  };

  const handleSave = async () => {
    setSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setSaving(false);
      toast({
        title: "Calculations Updated",
        description: "Royalty calculation settings have been saved successfully.",
      });
      onOpenChange(false);
    }, 1500);
  };

  const resetToDefaults = () => {
    setRoyaltyTiers([
      { id: 1, minUnits: 0, maxUnits: 1000, rate: 10, label: 'Tier 1' },
      { id: 2, minUnits: 1001, maxUnits: 5000, rate: 12, label: 'Tier 2' },
      { id: 3, minUnits: 5001, maxUnits: 10000, rate: 15, label: 'Tier 3' },
      { id: 4, minUnits: 10001, maxUnits: null, rate: 18, label: 'Tier 4+' },
    ]);
    
    setCalculationSettings({
      currency: 'USD',
      rounding: 'nearest',
      includeMinimums: true,
      minimumRoyalty: 1000,
      reportingFrequency: 'quarterly',
      advanceDeduction: true,
      escalationEnabled: false,
      escalationRate: 5,
      marketingDeduction: 0,
      distributionFee: 15,
    });
    
    toast({
      title: "Settings Reset",
      description: "All settings have been reset to default values.",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-primary" />
            Customize Royalty Calculations
          </DialogTitle>
          <DialogDescription>
            Configure royalty rates, calculation rules, and advanced formulas for this project.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="rates">Royalty Rates</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
            <TabsTrigger value="formulas">Advanced</TabsTrigger>
          </TabsList>

          <TabsContent value="rates" className="space-y-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">Tiered Royalty Structure</CardTitle>
                <Button size="sm" onClick={addTier} className="bg-primary hover:bg-primary/90">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Tier
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {royaltyTiers.map((tier, index) => (
                  <div key={tier.id} className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="flex-1 grid grid-cols-4 gap-4 items-center">
                      <div>
                        <Label className="text-sm">Tier Label</Label>
                        <Input
                          value={tier.label}
                          onChange={(e) => handleTierChange(index, 'label', e.target.value)}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-sm">Min Units</Label>
                        <Input
                          type="number"
                          value={tier.minUnits}
                          onChange={(e) => handleTierChange(index, 'minUnits', parseInt(e.target.value))}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-sm">Max Units</Label>
                        <Input
                          type="number"
                          value={tier.maxUnits || ''}
                          placeholder="Unlimited"
                          onChange={(e) => handleTierChange(index, 'maxUnits', e.target.value ? parseInt(e.target.value) : null)}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-sm">Rate (%)</Label>
                        <Input
                          type="number"
                          step="0.1"
                          value={tier.rate}
                          onChange={(e) => handleTierChange(index, 'rate', parseFloat(e.target.value))}
                          className="mt-1"
                        />
                      </div>
                    </div>
                    {royaltyTiers.length > 2 && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeTier(tier.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                
                <div className="bg-info/10 p-4 rounded-lg">
                  <div className="text-sm font-medium text-info mb-2">Preview Calculation</div>
                  <div className="text-sm text-info">
                    For 25,000 units sold: Estimated royalty of $241,000 (15.06% effective rate)
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">General Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="currency">Currency</Label>
                    <Select value={calculationSettings.currency} onValueChange={(value) => setCalculationSettings(prev => ({...prev, currency: value}))}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD - US Dollar</SelectItem>
                        <SelectItem value="EUR">EUR - Euro</SelectItem>
                        <SelectItem value="GBP">GBP - British Pound</SelectItem>
                        <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="rounding">Rounding Method</Label>
                    <Select value={calculationSettings.rounding} onValueChange={(value) => setCalculationSettings(prev => ({...prev, rounding: value}))}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nearest">Round to Nearest</SelectItem>
                        <SelectItem value="up">Round Up</SelectItem>
                        <SelectItem value="down">Round Down</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="frequency">Reporting Frequency</Label>
                    <Select value={calculationSettings.reportingFrequency} onValueChange={(value) => setCalculationSettings(prev => ({...prev, reportingFrequency: value}))}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="semi-annual">Semi-Annual</SelectItem>
                        <SelectItem value="annual">Annual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Calculation Rules</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Minimum Royalty</Label>
                      <p className="text-sm text-muted-foreground">Enforce minimum royalty amount</p>
                    </div>
                    <Switch
                      checked={calculationSettings.includeMinimums}
                      onCheckedChange={(checked) => setCalculationSettings(prev => ({...prev, includeMinimums: checked}))}
                    />
                  </div>

                  {calculationSettings.includeMinimums && (
                    <div>
                      <Label htmlFor="minimum-royalty">Minimum Amount ($)</Label>
                      <Input
                        id="minimum-royalty"
                        type="number"
                        value={calculationSettings.minimumRoyalty}
                        onChange={(e) => setCalculationSettings(prev => ({...prev, minimumRoyalty: parseInt(e.target.value)}))}
                        className="mt-1"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Advance Deduction</Label>
                      <p className="text-sm text-muted-foreground">Deduct advances from royalties</p>
                    </div>
                    <Switch
                      checked={calculationSettings.advanceDeduction}
                      onCheckedChange={(checked) => setCalculationSettings(prev => ({...prev, advanceDeduction: checked}))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="font-medium">Rate Escalation</Label>
                      <p className="text-sm text-muted-foreground">Automatic rate increases</p>
                    </div>
                    <Switch
                      checked={calculationSettings.escalationEnabled}
                      onCheckedChange={(checked) => setCalculationSettings(prev => ({...prev, escalationEnabled: checked}))}
                    />
                  </div>

                  {calculationSettings.escalationEnabled && (
                    <div>
                      <Label htmlFor="escalation-rate">Annual Escalation (%)</Label>
                      <Input
                        id="escalation-rate"
                        type="number"
                        step="0.1"
                        value={calculationSettings.escalationRate}
                        onChange={(e) => setCalculationSettings(prev => ({...prev, escalationRate: parseFloat(e.target.value)}))}
                        className="mt-1"
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="formulas" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Custom Formula Builder</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {customFormulas.map((formula) => (
                  <div key={formula.id} className="flex items-center gap-4 p-4 border rounded-lg">
                    <Switch
                      checked={formula.active}
                      onCheckedChange={(checked) => {
                        setCustomFormulas(prev => 
                          prev.map(f => f.id === formula.id ? {...f, active: checked} : f)
                        );
                      }}
                    />
                    <div className="flex-1">
                      <div className="font-medium">{formula.name}</div>
                      <div className="text-sm text-muted-foreground font-mono bg-muted/40 p-2 rounded mt-1">
                        {formula.formula}
                      </div>
                    </div>
                  </div>
                ))}

                <Card className="bg-muted/40">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Available Variables</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-1">
                    <div><code>Net Sales</code> - Revenue after returns and discounts</div>
                    <div><code>Gross Sales</code> - Total revenue before deductions</div>
                    <div><code>Units Sold</code> - Total quantity sold</div>
                    <div><code>Royalty Rate</code> - Applicable percentage rate</div>
                    <div><code>Marketing Rate</code> - Marketing fee percentage</div>
                    <div><code>Distribution Rate</code> - Distribution fee percentage</div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <DialogFooter className="flex justify-between">
          <Button variant="outline" onClick={resetToDefaults}>
            Reset to Defaults
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSave}
              disabled={saving}
              className="bg-primary hover:bg-primary/90"
            >
              {saving ? (
                <>Saving...</>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Configuration
                </>
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CustomizeCalculationsDialog;