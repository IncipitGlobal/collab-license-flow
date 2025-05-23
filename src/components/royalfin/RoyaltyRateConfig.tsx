import React, { useState } from 'react';
import { 
  Card, 
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash } from 'lucide-react';
import { toast } from 'sonner';

interface RoyaltyTier {
  id: string;
  threshold: number;
  rate: number;
  unit: string;
}

interface Milestone {
  id: string;
  name: string;
  target: number;
  bonusRate: number;
  unit: string;
}

export interface RoyaltyConfig {
  type: 'fixed' | 'variable' | 'milestone';
  fixedRate?: number;
  tiers?: RoyaltyTier[];
  milestones?: Milestone[];
  baseRate?: number;
  rateType: 'percentage' | 'fixed-amount';
  currency: string;
  revenueBase: 'gross' | 'net';
}

interface RoyaltyRateConfigProps {
  config: RoyaltyConfig;
  onChange: (config: RoyaltyConfig) => void;
}

const currencies = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY', 'CNY'];

export function RoyaltyRateConfig({ config, onChange }: RoyaltyRateConfigProps) {
  // Ensure we always have a valid type for the Tabs component
  const safeConfig = {
    ...config,
    type: config.type || 'fixed' // Default to 'fixed' if type is undefined
  };

  const handleFixedRateChange = (value: string) => {
    onChange({
      ...config,
      fixedRate: parseFloat(value) || 0
    });
  };
  
  const handleBaseTypeChange = (value: 'gross' | 'net') => {
    onChange({
      ...config,
      revenueBase: value
    });
  };
  
  const handleRateTypeChange = (value: 'percentage' | 'fixed-amount') => {
    onChange({
      ...config,
      rateType: value
    });
  };
  
  const handleCurrencyChange = (value: string) => {
    onChange({
      ...config,
      currency: value
    });
  };
  
  const handleAddTier = () => {
    if (!config.tiers) {
      config.tiers = [];
    }
    
    const newTier: RoyaltyTier = {
      id: `tier-${Date.now()}`,
      threshold: 0,
      rate: 0,
      unit: config.rateType === 'percentage' ? '%' : config.currency
    };
    
    onChange({
      ...config,
      tiers: [...config.tiers, newTier]
    });
    
    toast.success("Tier added");
  };
  
  const handleUpdateTier = (id: string, field: keyof RoyaltyTier, value: string | number) => {
    if (!config.tiers) return;
    
    onChange({
      ...config,
      tiers: config.tiers.map(tier => 
        tier.id === id ? { 
          ...tier, 
          [field]: typeof value === 'string' ? parseFloat(value) || 0 : value,
          unit: config.rateType === 'percentage' ? '%' : config.currency
        } : tier
      )
    });
  };
  
  const handleRemoveTier = (id: string) => {
    if (!config.tiers) return;
    
    onChange({
      ...config,
      tiers: config.tiers.filter(tier => tier.id !== id)
    });
    
    toast.success("Tier removed");
  };
  
  const handleAddMilestone = () => {
    if (!config.milestones) {
      config.milestones = [];
    }
    
    const newMilestone: Milestone = {
      id: `milestone-${Date.now()}`,
      name: '',
      target: 0,
      bonusRate: 0,
      unit: config.rateType === 'percentage' ? '%' : config.currency
    };
    
    onChange({
      ...config,
      milestones: [...config.milestones, newMilestone]
    });
    
    toast.success("Milestone added");
  };
  
  const handleUpdateMilestone = (id: string, field: keyof Milestone, value: string | number) => {
    if (!config.milestones) return;
    
    onChange({
      ...config,
      milestones: config.milestones.map(milestone => 
        milestone.id === id ? { 
          ...milestone, 
          [field]: field === 'name' ? value : (typeof value === 'string' ? parseFloat(value as string) || 0 : value),
          unit: config.rateType === 'percentage' ? '%' : config.currency
        } : milestone
      )
    });
  };
  
  const handleRemoveMilestone = (id: string) => {
    if (!config.milestones) return;
    
    onChange({
      ...config,
      milestones: config.milestones.filter(milestone => milestone.id !== id)
    });
    
    toast.success("Milestone removed");
  };
  
  const handleBaseRateChange = (value: string) => {
    onChange({
      ...config,
      baseRate: parseFloat(value) || 0
    });
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Royalty Rate Configuration</CardTitle>
        <CardDescription>Define how royalties will be calculated and paid</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs 
          value={safeConfig.type} 
          onValueChange={(value) => onChange({...config, type: value as 'fixed' | 'variable' | 'milestone'})}
          defaultValue="fixed"
        >
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="fixed">Fixed Rate</TabsTrigger>
            <TabsTrigger value="variable">Variable Tiers</TabsTrigger>
            <TabsTrigger value="milestone">Performance Milestones</TabsTrigger>
          </TabsList>
          
          <div className="mt-6">
            {/* Common Settings */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div>
                <Label>Revenue Base</Label>
                <Select 
                  value={config.revenueBase} 
                  onValueChange={handleBaseTypeChange as any}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Base" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gross">Gross Revenue</SelectItem>
                    <SelectItem value="net">Net Revenue</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label>Rate Type</Label>
                <Select 
                  value={config.rateType} 
                  onValueChange={handleRateTypeChange as any}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Rate Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Percentage</SelectItem>
                    <SelectItem value="fixed-amount">Fixed Amount</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label>Currency</Label>
                <Select 
                  value={config.currency} 
                  onValueChange={handleCurrencyChange}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Currency" />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map(currency => (
                      <SelectItem key={currency} value={currency}>
                        {currency}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          
            <TabsContent value="fixed" className="space-y-4">
              <div className="grid gap-4">
                <div>
                  <Label htmlFor="fixedRate">
                    Fixed Royalty Rate {config.rateType === 'percentage' ? '(%)' : `(${config.currency})`}
                  </Label>
                  <Input 
                    id="fixedRate"
                    type="number" 
                    value={config.fixedRate || 0} 
                    onChange={(e) => handleFixedRateChange(e.target.value)}
                    step="0.01"
                    min="0"
                  />
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="variable" className="space-y-4">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="baseRate">
                    Base Rate {config.rateType === 'percentage' ? '(%)' : `(${config.currency})`}
                  </Label>
                  <Input 
                    id="baseRate"
                    type="number" 
                    value={config.baseRate || 0} 
                    onChange={(e) => handleBaseRateChange(e.target.value)}
                    step="0.01"
                    min="0"
                  />
                </div>
                
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <Label>Variable Rate Tiers</Label>
                    <Button variant="outline" size="sm" onClick={handleAddTier}>
                      <Plus size={16} className="mr-1" />
                      Add Tier
                    </Button>
                  </div>
                  
                  {config.tiers && config.tiers.length > 0 ? (
                    <div className="space-y-2">
                      {config.tiers.map((tier, index) => (
                        <div key={tier.id} className="flex items-center gap-2 p-2 border rounded-md">
                          <div className="flex-1 grid grid-cols-2 gap-2">
                            <div>
                              <Label htmlFor={`threshold-${tier.id}`} className="text-xs">
                                {index === 0 ? 'Starting at' : 'Exceeding'}
                              </Label>
                              <Input
                                id={`threshold-${tier.id}`}
                                type="number"
                                value={tier.threshold}
                                onChange={(e) => handleUpdateTier(tier.id, 'threshold', e.target.value)}
                                step="1"
                                min="0"
                                className="mt-1"
                              />
                            </div>
                            <div>
                              <Label htmlFor={`rate-${tier.id}`} className="text-xs">
                                Rate {config.rateType === 'percentage' ? '(%)' : `(${config.currency})`}
                              </Label>
                              <Input
                                id={`rate-${tier.id}`}
                                type="number"
                                value={tier.rate}
                                onChange={(e) => handleUpdateTier(tier.id, 'rate', e.target.value)}
                                step="0.01"
                                min="0"
                                className="mt-1"
                              />
                            </div>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="flex-shrink-0"
                            onClick={() => handleRemoveTier(tier.id)}
                          >
                            <Trash size={16} />
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center p-4 border border-dashed rounded-md">
                      <p className="text-muted-foreground text-sm">No tiers defined yet</p>
                      <Button variant="outline" size="sm" className="mt-2" onClick={handleAddTier}>
                        <Plus size={16} className="mr-1" />
                        Add First Tier
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="milestone" className="space-y-4">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="baseRateMilestone">
                    Base Rate {config.rateType === 'percentage' ? '(%)' : `(${config.currency})`}
                  </Label>
                  <Input 
                    id="baseRateMilestone"
                    type="number" 
                    value={config.baseRate || 0} 
                    onChange={(e) => handleBaseRateChange(e.target.value)}
                    step="0.01"
                    min="0"
                  />
                </div>
                
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <Label>Performance Milestones</Label>
                    <Button variant="outline" size="sm" onClick={handleAddMilestone}>
                      <Plus size={16} className="mr-1" />
                      Add Milestone
                    </Button>
                  </div>
                  
                  {config.milestones && config.milestones.length > 0 ? (
                    <div className="space-y-2">
                      {config.milestones.map((milestone) => (
                        <div key={milestone.id} className="p-2 border rounded-md">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex-1">
                              <Label htmlFor={`name-${milestone.id}`} className="text-xs">
                                Milestone Name
                              </Label>
                              <Input
                                id={`name-${milestone.id}`}
                                value={milestone.name}
                                onChange={(e) => handleUpdateMilestone(milestone.id, 'name', e.target.value)}
                                className="mt-1"
                                placeholder="e.g., Sales Goal Q1"
                              />
                            </div>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="flex-shrink-0"
                              onClick={() => handleRemoveMilestone(milestone.id)}
                            >
                              <Trash size={16} />
                            </Button>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-2 mt-2">
                            <div>
                              <Label htmlFor={`target-${milestone.id}`} className="text-xs">
                                Target Value
                              </Label>
                              <Input
                                id={`target-${milestone.id}`}
                                type="number"
                                value={milestone.target}
                                onChange={(e) => handleUpdateMilestone(milestone.id, 'target', e.target.value)}
                                step="1"
                                min="0"
                                className="mt-1"
                              />
                            </div>
                            <div>
                              <Label htmlFor={`bonusRate-${milestone.id}`} className="text-xs">
                                Bonus Rate {config.rateType === 'percentage' ? '(%)' : `(${config.currency})`}
                              </Label>
                              <Input
                                id={`bonusRate-${milestone.id}`}
                                type="number"
                                value={milestone.bonusRate}
                                onChange={(e) => handleUpdateMilestone(milestone.id, 'bonusRate', e.target.value)}
                                step="0.01"
                                min="0"
                                className="mt-1"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center p-4 border border-dashed rounded-md">
                      <p className="text-muted-foreground text-sm">No milestones defined yet</p>
                      <Button variant="outline" size="sm" className="mt-2" onClick={handleAddMilestone}>
                        <Plus size={16} className="mr-1" />
                        Add First Milestone
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </CardContent>
    </Card>
  );
}
