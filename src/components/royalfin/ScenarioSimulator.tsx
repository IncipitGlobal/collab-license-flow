import React, { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import {
  Calculator,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Percent,
  Play,
  BarChart3,
  ArrowRight,
  Lightbulb,
  Sparkles,
  Loader2
} from 'lucide-react';
import { RoyaltyStructure } from '@/hooks/useRoyaltyStructures';
import { cn } from '@/lib/utils';

export interface ScenarioSimulatorProps {
  structure?: RoyaltyStructure;
}

interface SimulationResult {
  scenario: string;
  revenue: number;
  royaltyAmount: number;
  effectiveRate: number;
  tierApplied: string;
  probability: number;
}

const defaultStructure: RoyaltyStructure = {
  id: 'default',
  user_id: '',
  name: 'Sample Structure',
  description: 'Default structure for simulation',
  structure_type: 'tiered',
  base_rate: 10,
  minimum_guarantee: 5000,
  payment_frequency: 'quarterly',
  territories: [],
  tiers: [
    { threshold: 0, rate: 8, label: 'Base Tier' },
    { threshold: 100000, rate: 12, label: 'Growth Tier' },
    { threshold: 500000, rate: 15, label: 'Premium Tier' }
  ],
  conditions: {},
  metadata: {},
  is_template: false,
  status: 'active',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
};

export const ScenarioSimulator: React.FC<ScenarioSimulatorProps> = ({ structure = defaultStructure }) => {
  const [salesVolume, setSalesVolume] = useState(100000);
  const [growthRate, setGrowthRate] = useState(10);
  const [periods, setPeriods] = useState(4);
  const [results, setResults] = useState<SimulationResult[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  interface AiNarrative {
    summary: string;
    bullets: string[];
    recommendations: string[];
    risks: string[];
    confidence: 'low' | 'medium' | 'high';
  }
  const [aiNarrative, setAiNarrative] = useState<AiNarrative | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const { toast } = useToast();

  const calculateRoyalty = (revenue: number): { amount: number; rate: number; tier: string } => {
    const tiers = structure.tiers as { threshold: number; rate: number; name?: string }[] || [];
    
    if (tiers.length === 0) {
      const amount = revenue * (structure.base_rate / 100);
      return { amount, rate: structure.base_rate, tier: 'Base Rate' };
    }

    // Find applicable tier
    let applicableTier: { threshold: number; rate: number; name?: string } = { threshold: 0, rate: structure.base_rate, name: 'Base' };
    for (const tier of tiers.sort((a, b) => a.threshold - b.threshold)) {
      if (revenue >= tier.threshold) {
        applicableTier = tier;
      }
    }

    const amount = revenue * (applicableTier.rate / 100);
    const minGuarantee = structure.minimum_guarantee || 0;
    
    return {
      amount: Math.max(amount, minGuarantee),
      rate: applicableTier.rate,
      tier: applicableTier.name || `Tier ${tiers.indexOf(applicableTier) + 1}`
    };
  };

  const runSimulation = () => {
    setIsSimulating(true);

    const scenarios: SimulationResult[] = [];
    
    // Conservative scenario (lower growth)
    const conservativeGrowth = growthRate * 0.5;
    let conservativeRevenue = salesVolume;
    for (let i = 0; i < periods; i++) {
      conservativeRevenue *= (1 + conservativeGrowth / 100);
    }
    const conservativeResult = calculateRoyalty(conservativeRevenue);
    scenarios.push({
      scenario: 'Conservative',
      revenue: conservativeRevenue,
      royaltyAmount: conservativeResult.amount,
      effectiveRate: conservativeResult.rate,
      tierApplied: conservativeResult.tier,
      probability: 25
    });

    // Expected scenario (normal growth)
    let expectedRevenue = salesVolume;
    for (let i = 0; i < periods; i++) {
      expectedRevenue *= (1 + growthRate / 100);
    }
    const expectedResult = calculateRoyalty(expectedRevenue);
    scenarios.push({
      scenario: 'Expected',
      revenue: expectedRevenue,
      royaltyAmount: expectedResult.amount,
      effectiveRate: expectedResult.rate,
      tierApplied: expectedResult.tier,
      probability: 50
    });

    // Optimistic scenario (higher growth)
    const optimisticGrowth = growthRate * 1.5;
    let optimisticRevenue = salesVolume;
    for (let i = 0; i < periods; i++) {
      optimisticRevenue *= (1 + optimisticGrowth / 100);
    }
    const optimisticResult = calculateRoyalty(optimisticRevenue);
    scenarios.push({
      scenario: 'Optimistic',
      revenue: optimisticRevenue,
      royaltyAmount: optimisticResult.amount,
      effectiveRate: optimisticResult.rate,
      tierApplied: optimisticResult.tier,
      probability: 25
    });

    setTimeout(() => {
      setResults(scenarios);
      setIsSimulating(false);
    }, 500);
  };

  const getScenarioStyle = (scenario: string) => {
    switch (scenario) {
      case 'Conservative':
        return { surface: 'bg-warning/10', text: 'text-warning-foreground', accent: 'border-warning/30' };
      case 'Expected':
        return { surface: 'bg-info/10', text: 'text-info', accent: 'border-info/30' };
      case 'Optimistic':
        return { surface: 'bg-success/10', text: 'text-success', accent: 'border-success/30' };
      default:
        return { surface: 'bg-muted/50', text: 'text-muted-foreground', accent: 'border-border' };
    }
  };

  const weightedAverageRoyalty = results.reduce((sum, r) => 
    sum + (r.royaltyAmount * r.probability / 100), 0
  );

  const generateNarrative = async () => {
    if (results.length === 0) return;
    setAiLoading(true);
    setAiError(null);
    setAiNarrative(null);
    try {
      const agreementData = {
        agreementType: structure.structure_type,
        royaltyRate: structure.base_rate,
        territories: structure.territories,
        paymentFrequency: structure.payment_frequency,
        minimumGuarantee: structure.minimum_guarantee,
        scenarios: results,
        weightedAverageRoyalty,
      };
      const { data, error } = await supabase.functions.invoke('ai-scenario-simulation', {
        body: {
          agreementData,
          salesVolume,
          marketGrowth: growthRate,
        },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      // Build structured, scannable narrative
      const amounts = results.map(r => r.royaltyAmount);
      const minAmt = Math.min(...amounts);
      const maxAmt = Math.max(...amounts);
      const spread = maxAmt - minAmt;
      const spreadPct = weightedAverageRoyalty > 0 ? (spread / weightedAverageRoyalty) * 100 : 0;
      const confidence: 'low' | 'medium' | 'high' =
        spreadPct < 25 ? 'high' : spreadPct < 60 ? 'medium' : 'low';

      const fmt = (n: number) => `$${Math.round(n).toLocaleString()}`;
      const bullets: string[] = [
        `Expected royalty: **${fmt(weightedAverageRoyalty)}** (probability-weighted)`,
        `Range across scenarios: ${fmt(minAmt)} → ${fmt(maxAmt)} (Δ ${fmt(spread)})`,
        `Inputs: starting volume ${fmt(salesVolume)}, ${growthRate}% growth, ${periods} periods`,
      ];
      const summary = `Over ${periods} periods, projections cluster around ${fmt(weightedAverageRoyalty)} with ${confidence} confidence.`;

      setAiNarrative({
        summary,
        bullets,
        recommendations: (data.recommendations || []).slice(0, 3),
        risks: (data.riskFactors || []).slice(0, 3),
        confidence,
      });
    } catch (err: any) {
      const msg = err?.message || 'Failed to generate narrative';
      setAiError(msg);
      toast({
        title: 'AI narrative unavailable',
        description: msg,
        variant: 'destructive',
      });
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-primary" />
          <div>
            <CardTitle>Scenario Simulator</CardTitle>
            <CardDescription>Model different revenue scenarios for "{structure.name}"</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Input Parameters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>Initial Sales Volume</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="number"
                value={salesVolume}
                onChange={(e) => setSalesVolume(Number(e.target.value))}
                className="pl-9"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Growth Rate: {growthRate}%</Label>
            <Slider
              value={[growthRate]}
              onValueChange={(v) => setGrowthRate(v[0])}
              max={50}
              min={-20}
              step={1}
              className="mt-3"
            />
          </div>

          <div className="space-y-2">
            <Label>Periods ({structure.payment_frequency || 'quarterly'})</Label>
            <Input
              type="number"
              value={periods}
              onChange={(e) => setPeriods(Number(e.target.value))}
              min={1}
              max={20}
            />
          </div>
        </div>

        <Button onClick={runSimulation} disabled={isSimulating} className="w-full">
          {isSimulating ? (
            <>Simulating...</>
          ) : (
            <>
              <Play className="h-4 w-4 mr-2" />
              Run Simulation
            </>
          )}
        </Button>

        {/* Results */}
        {results.length > 0 && (
          <>
            <Separator />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {results.map((result) => (
                <Card
                  key={result.scenario}
                  className={cn(getScenarioStyle(result.scenario).surface, 'border', getScenarioStyle(result.scenario).accent)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className={cn('font-semibold', getScenarioStyle(result.scenario).text)}>{result.scenario}</h4>
                      <Badge variant="outline">{result.probability}% probability</Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Projected Revenue</span>
                        <span className="font-medium">${result.revenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Royalty Amount</span>
                        <span className="font-bold">${result.royaltyAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Effective Rate</span>
                        <span>{result.effectiveRate}%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Tier Applied</span>
                        <Badge variant="secondary" className="text-xs">{result.tierApplied}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Summary */}
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  <h4 className="font-semibold">Simulation Summary</h4>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <span className="text-sm text-muted-foreground">Weighted Avg Royalty</span>
                    <p className="text-xl font-bold text-primary">
                      ${weightedAverageRoyalty.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Best Case</span>
                    <p className="text-xl font-bold text-success">
                      ${results.find(r => r.scenario === 'Optimistic')?.royaltyAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Worst Case</span>
                    <p className="text-xl font-bold text-warning-foreground">
                      ${results.find(r => r.scenario === 'Conservative')?.royaltyAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Min Guarantee</span>
                    <p className="text-xl font-bold">
                      ${(structure.minimum_guarantee || 0).toLocaleString()}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI narrative */}
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <h4 className="font-semibold">AI Narrative</h4>
                  </div>
                  <Button size="sm" variant="outline" onClick={generateNarrative} disabled={aiLoading}>
                    {aiLoading ? (
                      <><Loader2 className="h-3 w-3 mr-1 animate-spin" />Generating…</>
                    ) : aiNarrative ? (
                      <><Sparkles className="h-3 w-3 mr-1" />Regenerate</>
                    ) : (
                      <><Sparkles className="h-3 w-3 mr-1" />Generate narrative</>
                    )}
                  </Button>
                </div>
                {aiError && (
                  <p className="text-sm text-destructive">{aiError}</p>
                )}
                {!aiNarrative && !aiError && !aiLoading && (
                  <p className="text-sm text-muted-foreground">
                    Generate a short AI-written explanation of these projections, with recommendations and risk factors.
                  </p>
                )}
                {aiLoading && !aiNarrative && (
                  <div className="space-y-2">
                    <div className="h-3 w-3/4 rounded bg-muted animate-pulse" />
                    <div className="h-3 w-2/3 rounded bg-muted animate-pulse" />
                    <div className="h-3 w-1/2 rounded bg-muted animate-pulse" />
                  </div>
                )}
                {aiNarrative && (
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-foreground/90 leading-relaxed flex-1">{aiNarrative.summary}</p>
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-xs flex-shrink-0",
                          aiNarrative.confidence === 'high' && "bg-success/10 text-success border-success/20",
                          aiNarrative.confidence === 'medium' && "bg-info/10 text-info border-info/20",
                          aiNarrative.confidence === 'low' && "bg-warning/15 text-warning-foreground border-warning/30",
                        )}
                      >
                        {aiNarrative.confidence} confidence
                      </Badge>
                    </div>
                    <ul className="space-y-1.5">
                      {aiNarrative.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <ArrowRight className="h-3.5 w-3.5 mt-0.5 flex-shrink-0 text-primary" />
                          <span
                            className="text-foreground/90"
                            dangerouslySetInnerHTML={{
                              __html: b.replace(/\*\*(.+?)\*\*/g, '<strong class="text-foreground">$1</strong>'),
                            }}
                          />
                        </li>
                      ))}
                    </ul>
                    {aiNarrative.recommendations.length > 0 && (
                      <div className="pt-2 border-t border-border">
                        <p className="text-xs font-semibold text-success mb-1.5 uppercase tracking-wide">Recommendations</p>
                        <ul className="space-y-1">
                          {aiNarrative.recommendations.map((r, i) => (
                            <li key={i} className="flex items-start gap-2 text-foreground/80">
                              <span className="text-success mt-0.5">✓</span>
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {aiNarrative.risks.length > 0 && (
                      <div className="pt-2 border-t border-border">
                        <p className="text-xs font-semibold text-warning-foreground mb-1.5 uppercase tracking-wide">Risks to watch</p>
                        <ul className="space-y-1">
                          {aiNarrative.risks.map((r, i) => (
                            <li key={i} className="flex items-start gap-2 text-foreground/80">
                              <span className="text-warning-foreground mt-0.5">!</span>
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Insights */}
            <div className="p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb className="h-4 w-4 text-primary" />
                <h4 className="font-medium">Insights</h4>
              </div>
              <ul className="text-sm text-muted-foreground space-y-1">
                {results.some(r => r.royaltyAmount <= (structure.minimum_guarantee || 0)) && (
                  <li className="flex items-center gap-2">
                    <ArrowRight className="h-3 w-3" />
                    Minimum guarantee applies in some scenarios - consider if the floor is appropriate
                  </li>
                )}
                {results.some(r => r.tierApplied !== results[0].tierApplied) && (
                  <li className="flex items-center gap-2">
                    <ArrowRight className="h-3 w-3" />
                    Different tiers apply across scenarios - tier thresholds are well-positioned
                  </li>
                )}
                {growthRate > 20 && (
                  <li className="flex items-center gap-2">
                    <ArrowRight className="h-3 w-3" />
                    High growth assumption ({growthRate}%) - consider if this is realistic for the market
                  </li>
                )}
              </ul>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};
