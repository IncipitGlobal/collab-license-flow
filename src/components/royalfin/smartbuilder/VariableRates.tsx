
import React, { useState } from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Plus, Trash, TrendingUp, Target, Globe } from 'lucide-react';

interface PerformanceTier {
  id: string;
  name: string;
  threshold: number;
  rate: number;
  unit: string;
  metric: string;
}

interface ExpansionTrigger {
  id: string;
  territory: string;
  salesThreshold: number;
  timeFrameMonths: number;
  bonusRate: number;
}

interface VariableRatesProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const VariableRates = ({ data, updateData, onComplete }: VariableRatesProps) => {
  const [performanceTiers, setPerformanceTiers] = useState<PerformanceTier[]>(
    data.variableRates?.performanceTiers || []
  );
  
  const [expansionTriggers, setExpansionTriggers] = useState<ExpansionTrigger[]>(
    data.variableRates?.expansionTriggers || []
  );

  const [enablePerformanceTiers, setEnablePerformanceTiers] = useState(
    data.variableRates?.enablePerformanceTiers || false
  );

  const [enableExpansionTriggers, setEnableExpansionTriggers] = useState(
    data.variableRates?.enableExpansionTriggers || false
  );

  const addPerformanceTier = () => {
    const newTier: PerformanceTier = {
      id: `tier-${Date.now()}`,
      name: '',
      threshold: 0,
      rate: 0,
      unit: '%',
      metric: 'revenue'
    };
    setPerformanceTiers([...performanceTiers, newTier]);
  };

  const updatePerformanceTier = (id: string, field: keyof PerformanceTier, value: any) => {
    setPerformanceTiers(tiers => 
      tiers.map(tier => 
        tier.id === id ? { ...tier, [field]: value } : tier
      )
    );
  };

  const removePerformanceTier = (id: string) => {
    setPerformanceTiers(tiers => tiers.filter(tier => tier.id !== id));
  };

  const addExpansionTrigger = () => {
    const newTrigger: ExpansionTrigger = {
      id: `trigger-${Date.now()}`,
      territory: '',
      salesThreshold: 0,
      timeFrameMonths: 12,
      bonusRate: 0
    };
    setExpansionTriggers([...expansionTriggers, newTrigger]);
  };

  const updateExpansionTrigger = (id: string, field: keyof ExpansionTrigger, value: any) => {
    setExpansionTriggers(triggers => 
      triggers.map(trigger => 
        trigger.id === id ? { ...trigger, [field]: value } : trigger
      )
    );
  };

  const removeExpansionTrigger = (id: string) => {
    setExpansionTriggers(triggers => triggers.filter(trigger => trigger.id !== id));
  };

  const handleCompleteStep = () => {
    updateData({
      variableRates: {
        enablePerformanceTiers,
        enableExpansionTriggers,
        performanceTiers,
        expansionTriggers
      }
    });

    onComplete();
    toast.success("Variable royalty rates defined successfully");
  };

  return (
    <div className="space-y-6">
      {/* Performance Tiers */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <TrendingUp size={20} className="text-info" />
              Performance-Based Tiers
            </CardTitle>
            <Switch
              checked={enablePerformanceTiers}
              onCheckedChange={setEnablePerformanceTiers}
            />
          </div>
        </CardHeader>
        <CardContent>
          {enablePerformanceTiers ? (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-sm text-muted-foreground">
                  Define performance thresholds that trigger higher royalty rates
                </p>
                <Button variant="outline" size="sm" onClick={addPerformanceTier}>
                  <Plus size={16} className="mr-1" />
                  Add Tier
                </Button>
              </div>

              {performanceTiers.length > 0 ? (
                <div className="space-y-3">
                  {performanceTiers.map((tier) => (
                    <div key={tier.id} className="p-4 border rounded-lg">
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        <div>
                          <Label htmlFor={`tier-name-${tier.id}`}>Tier Name</Label>
                          <Input
                            id={`tier-name-${tier.id}`}
                            value={tier.name}
                            onChange={(e) => updatePerformanceTier(tier.id, 'name', e.target.value)}
                            placeholder="e.g., Silver"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor={`tier-metric-${tier.id}`}>Metric</Label>
                          <Select 
                            value={tier.metric} 
                            onValueChange={(value) => updatePerformanceTier(tier.id, 'metric', value)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="revenue">Revenue</SelectItem>
                              <SelectItem value="units">Units Sold</SelectItem>
                              <SelectItem value="market-share">Market Share</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor={`tier-threshold-${tier.id}`}>Threshold</Label>
                          <Input
                            id={`tier-threshold-${tier.id}`}
                            type="number"
                            value={tier.threshold}
                            onChange={(e) => updatePerformanceTier(tier.id, 'threshold', parseFloat(e.target.value) || 0)}
                          />
                        </div>

                        <div>
                          <Label htmlFor={`tier-rate-${tier.id}`}>Rate (%)</Label>
                          <Input
                            id={`tier-rate-${tier.id}`}
                            type="number"
                            step="0.1"
                            value={tier.rate}
                            onChange={(e) => updatePerformanceTier(tier.id, 'rate', parseFloat(e.target.value) || 0)}
                          />
                        </div>

                        <div className="flex items-end">
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => removePerformanceTier(tier.id)}
                          >
                            <Trash size={16} className="text-destructive" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center p-6 border border-dashed rounded-lg">
                  <Target className="mx-auto h-12 w-12 text-muted-foreground mb-2" />
                  <p className="text-muted-foreground">No performance tiers defined</p>
                  <Button variant="outline" className="mt-2" onClick={addPerformanceTier}>
                    Add First Tier
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-6">
              Performance-based tiers are disabled. Enable to create variable rates based on performance metrics.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Geographic Expansion Triggers */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Globe size={20} className="text-success" />
              Geographic Expansion Triggers
            </CardTitle>
            <Switch
              checked={enableExpansionTriggers}
              onCheckedChange={setEnableExpansionTriggers}
            />
          </div>
        </CardHeader>
        <CardContent>
          {enableExpansionTriggers ? (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-sm text-muted-foreground">
                  Automatic expansion to new territories based on performance triggers
                </p>
                <Button variant="outline" size="sm" onClick={addExpansionTrigger}>
                  <Plus size={16} className="mr-1" />
                  Add Trigger
                </Button>
              </div>

              {expansionTriggers.length > 0 ? (
                <div className="space-y-3">
                  {expansionTriggers.map((trigger) => (
                    <div key={trigger.id} className="p-4 border rounded-lg">
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        <div>
                          <Label htmlFor={`trigger-territory-${trigger.id}`}>New Territory</Label>
                          <Input
                            id={`trigger-territory-${trigger.id}`}
                            value={trigger.territory}
                            onChange={(e) => updateExpansionTrigger(trigger.id, 'territory', e.target.value)}
                            placeholder="e.g., Canada"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor={`trigger-threshold-${trigger.id}`}>Sales Threshold</Label>
                          <Input
                            id={`trigger-threshold-${trigger.id}`}
                            type="number"
                            value={trigger.salesThreshold}
                            onChange={(e) => updateExpansionTrigger(trigger.id, 'salesThreshold', parseFloat(e.target.value) || 0)}
                          />
                        </div>

                        <div>
                          <Label htmlFor={`trigger-timeframe-${trigger.id}`}>Time Frame (Months)</Label>
                          <Input
                            id={`trigger-timeframe-${trigger.id}`}
                            type="number"
                            value={trigger.timeFrameMonths}
                            onChange={(e) => updateExpansionTrigger(trigger.id, 'timeFrameMonths', parseInt(e.target.value) || 12)}
                          />
                        </div>

                        <div>
                          <Label htmlFor={`trigger-bonus-${trigger.id}`}>Bonus Rate (%)</Label>
                          <Input
                            id={`trigger-bonus-${trigger.id}`}
                            type="number"
                            step="0.1"
                            value={trigger.bonusRate}
                            onChange={(e) => updateExpansionTrigger(trigger.id, 'bonusRate', parseFloat(e.target.value) || 0)}
                          />
                        </div>

                        <div className="flex items-end">
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => removeExpansionTrigger(trigger.id)}
                          >
                            <Trash size={16} className="text-destructive" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center p-6 border border-dashed rounded-lg">
                  <Globe className="mx-auto h-12 w-12 text-muted-foreground mb-2" />
                  <p className="text-muted-foreground">No expansion triggers defined</p>
                  <Button variant="outline" className="mt-2" onClick={addExpansionTrigger}>
                    Add First Trigger
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-6">
              Geographic expansion triggers are disabled. Enable to automatically expand licensing to new territories.
            </p>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleCompleteStep} className="px-8">
          Complete Variable Rates Setup
        </Button>
      </div>
    </div>
  );
};

export default VariableRates;
