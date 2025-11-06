import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Brain, TrendingUp, TrendingDown, DollarSign, AlertTriangle, Zap } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';
import { Progress } from '@/components/ui/progress';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface ScenarioSimulationProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

export const ScenarioSimulation: React.FC<ScenarioSimulationProps> = ({ data, updateData }) => {
  const [salesVolume, setSalesVolume] = useState(10000);
  const [marketGrowth, setMarketGrowth] = useState(15);
  const [simulating, setSimulating] = useState(false);

  const runSimulation = async () => {
    setSimulating(true);
    
    try {
      console.log('Starting AI scenario simulation...');
      
      const { data: responseData, error } = await supabase.functions.invoke('ai-scenario-simulation', {
        body: {
          agreementData: data,
          salesVolume,
          marketGrowth
        }
      });

      if (error) {
        console.error('Edge function error:', error);
        throw error;
      }

      if (responseData.error) {
        throw new Error(responseData.error);
      }

      console.log('AI simulation response:', responseData);

      // Transform AI response to match our UI format
      const results = responseData.scenarios?.map((scenario: any) => ({
        scenario: scenario.name,
        revenue: scenario.revenue,
        risk: scenario.probability,
        description: scenario.description
      })) || [];

      const suggestions = responseData.recommendations || [];

      updateData({ 
        simulationResults: results,
        optimizationSuggestions: suggestions,
        riskFactors: responseData.riskFactors || []
      });

      toast.success('AI analysis completed successfully');
      
    } catch (error) {
      console.error('Simulation error:', error);
      
      const errorMessage = error instanceof Error ? error.message : 'Failed to run simulation';
      
      if (errorMessage.includes('429')) {
        toast.error('Rate limit exceeded. Please try again in a moment.');
      } else if (errorMessage.includes('402')) {
        toast.error('AI credits exhausted. Please add credits to continue.');
      } else {
        toast.error(`Simulation failed: ${errorMessage}`);
      }
      
      // Fallback to basic calculation
      const baseRevenue = salesVolume * (data.royaltyRate || 5) / 100;
      const results = [
        {
          scenario: 'Conservative',
          revenue: baseRevenue * 0.7,
          risk: 25,
          description: 'Market challenges, slower adoption'
        },
        {
          scenario: 'Expected',
          revenue: baseRevenue,
          risk: 45,
          description: 'Baseline performance expectations'
        },
        {
          scenario: 'Optimistic',
          revenue: baseRevenue * 1.5,
          risk: 70,
          description: 'Strong market conditions, high demand'
        }
      ];

      updateData({ 
        simulationResults: results,
        optimizationSuggestions: ['AI analysis temporarily unavailable. Basic calculations shown.']
      });
    } finally {
      setSimulating(false);
    }
  };

  const results = data.simulationResults || [];
  const suggestions = data.optimizationSuggestions || [];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-purple-600" />
            Scenario Input Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Use AI to model different revenue scenarios based on your agreement terms.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Projected Annual Sales Volume (Units)</Label>
              <Input
                type="number"
                value={salesVolume}
                onChange={(e) => setSalesVolume(parseInt(e.target.value) || 0)}
                className="mt-2"
              />
            </div>
            <div>
              <Label>Market Growth Rate (%)</Label>
              <Input
                type="number"
                value={marketGrowth}
                onChange={(e) => setMarketGrowth(parseInt(e.target.value) || 0)}
                className="mt-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <Card className="bg-accent/30">
              <CardContent className="pt-4">
                <Label className="text-xs text-muted-foreground">Current Royalty Rate</Label>
                <div className="text-2xl font-bold">{data.royaltyRate || 0}%</div>
              </CardContent>
            </Card>
            <Card className="bg-accent/30">
              <CardContent className="pt-4">
                <Label className="text-xs text-muted-foreground">Active Territories</Label>
                <div className="text-2xl font-bold">{data.territories?.length || 0}</div>
              </CardContent>
            </Card>
          </div>

          <Button onClick={runSimulation} disabled={simulating} className="w-full">
            <Zap className="w-4 h-4 mr-2" />
            {simulating ? 'Running AI Simulation...' : 'Run What-If Analysis'}
          </Button>
        </CardContent>
      </Card>

      {results.length > 0 && (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                Revenue Scenarios
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {results.map((result, index) => (
                <Card key={index} className="bg-accent/20">
                  <CardContent className="pt-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <Label className="font-medium">{result.scenario} Scenario</Label>
                        <p className="text-xs text-muted-foreground">
                          {result.description || 
                            (index === 0 && 'Market challenges, slower adoption') ||
                            (index === 1 && 'Baseline performance expectations') ||
                            (index === 2 && 'Strong market conditions, high demand')
                          }
                        </p>
                      </div>
                      <Badge variant={index === 0 ? "secondary" : index === 1 ? "default" : "default"}>
                        {index === 0 && <TrendingDown className="w-3 h-3 mr-1" />}
                        {index === 1 && <DollarSign className="w-3 h-3 mr-1" />}
                        {index === 2 && <TrendingUp className="w-3 h-3 mr-1" />}
                        ${result.revenue.toLocaleString()}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Revenue Probability</span>
                        <span className="font-medium">{result.risk}%</span>
                      </div>
                      <Progress value={result.risk} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-600" />
                AI Optimization Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {suggestions.map((suggestion, index) => (
                <Card key={index} className="bg-blue-50 border-blue-200">
                  <CardContent className="pt-4">
                    <div className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {index + 1}
                      </div>
                      <p className="text-sm text-blue-900">{suggestion}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <Card className="bg-amber-50 border-amber-200">
                <CardContent className="pt-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-amber-700">
                      <p className="font-medium mb-1">Model Limitations</p>
                      <p>
                        These simulations are AI-generated estimates based on historical data. 
                        Actual results may vary significantly due to market conditions, execution, 
                        and other unforeseen factors.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};
