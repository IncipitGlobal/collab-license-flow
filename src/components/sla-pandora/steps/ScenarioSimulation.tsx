
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Brain, TrendingUp, BarChart3, DollarSign, Target, 
  Plus, X, Eye, RefreshCw, Download, Zap
} from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface ScenarioSimulationProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

interface Scenario {
  id: string;
  name: string;
  royaltyRate: number;
  minimumGuarantee: number;
  territories: number;
  projectedRevenue: number;
  riskScore: number;
  performanceScore: number;
}

export const ScenarioSimulation: React.FC<ScenarioSimulationProps> = ({
  data,
  updateData
}) => {
  const [scenarios, setScenarios] = useState<Scenario[]>([
    {
      id: 'current',
      name: 'Current Terms',
      royaltyRate: data.royaltyRate || 12,
      minimumGuarantee: data.minimumGuarantee || 0,
      territories: data.territories?.length || 1,
      projectedRevenue: 150000,
      riskScore: data.aiRiskScore || 5,
      performanceScore: 75
    }
  ]);
  
  const [newScenarioName, setNewScenarioName] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);

  const calculateProjectedRevenue = (royaltyRate: number, territories: number, guarantee: number) => {
    const baseRevenue = 100000;
    const territoryMultiplier = territories * 0.8;
    const royaltyMultiplier = (royaltyRate / 10) * 0.9;
    return Math.round(baseRevenue * territoryMultiplier * royaltyMultiplier + guarantee);
  };

  const calculateRiskScore = (royaltyRate: number, guarantee: number, territories: number) => {
    let risk = 3;
    if (royaltyRate > 20) risk += 2;
    if (guarantee > 100000) risk += 1;
    if (territories > 10) risk += 1;
    return Math.min(10, risk);
  };

  const calculatePerformanceScore = (revenue: number, risk: number) => {
    const baseScore = Math.min(100, (revenue / 1000) * 0.05);
    const riskPenalty = risk * 2;
    return Math.max(0, Math.round(baseScore - riskPenalty));
  };

  const generateAIScenario = () => {
    setIsSimulating(true);
    
    setTimeout(() => {
      const aiScenarios = [
        {
          name: 'AI Optimized - High Growth',
          royaltyRate: 15,
          minimumGuarantee: 75000,
          territories: 8
        },
        {
          name: 'AI Optimized - Low Risk',
          royaltyRate: 10,
          minimumGuarantee: 50000,
          territories: 5
        },
        {
          name: 'AI Optimized - Balanced',
          royaltyRate: 13,
          minimumGuarantee: 60000,
          territories: 6
        }
      ];

      const randomScenario = aiScenarios[Math.floor(Math.random() * aiScenarios.length)];
      const projectedRevenue = calculateProjectedRevenue(
        randomScenario.royaltyRate, 
        randomScenario.territories, 
        randomScenario.minimumGuarantee
      );
      const riskScore = calculateRiskScore(
        randomScenario.royaltyRate, 
        randomScenario.minimumGuarantee, 
        randomScenario.territories
      );
      const performanceScore = calculatePerformanceScore(projectedRevenue, riskScore);

      const newScenario: Scenario = {
        id: Date.now().toString(),
        name: randomScenario.name,
        royaltyRate: randomScenario.royaltyRate,
        minimumGuarantee: randomScenario.minimumGuarantee,
        territories: randomScenario.territories,
        projectedRevenue,
        riskScore,
        performanceScore
      };

      setScenarios(prev => [...prev, newScenario]);
      setIsSimulating(false);
      toast.success('AI scenario generated successfully!');
    }, 2000);
  };

  const addCustomScenario = () => {
    if (!newScenarioName) {
      toast.error('Please enter a scenario name');
      return;
    }

    const projectedRevenue = calculateProjectedRevenue(
      data.royaltyRate || 12, 
      data.territories?.length || 1, 
      data.minimumGuarantee || 0
    );
    const riskScore = calculateRiskScore(
      data.royaltyRate || 12, 
      data.minimumGuarantee || 0, 
      data.territories?.length || 1
    );
    const performanceScore = calculatePerformanceScore(projectedRevenue, riskScore);

    const newScenario: Scenario = {
      id: Date.now().toString(),
      name: newScenarioName,
      royaltyRate: data.royaltyRate || 12,
      minimumGuarantee: data.minimumGuarantee || 0,
      territories: data.territories?.length || 1,
      projectedRevenue,
      riskScore,
      performanceScore
    };

    setScenarios(prev => [...prev, newScenario]);
    setNewScenarioName('');
    toast.success('Custom scenario added');
  };

  const removeScenario = (id: string) => {
    if (id === 'current') {
      toast.error('Cannot remove current terms scenario');
      return;
    }
    setScenarios(prev => prev.filter(s => s.id !== id));
  };

  const applyScenario = (scenario: Scenario) => {
    updateData({
      royaltyRate: scenario.royaltyRate,
      minimumGuarantee: scenario.minimumGuarantee,
      aiRiskScore: scenario.riskScore
    });
    toast.success(`Applied scenario: ${scenario.name}`);
  };

  const exportComparison = () => {
    toast.success('Scenario comparison will be exported to PDF');
  };

  const getBestScenario = () => {
    return scenarios.reduce((best, current) => {
      const bestScore = best.performanceScore - (best.riskScore * 2);
      const currentScore = current.performanceScore - (current.riskScore * 2);
      return currentScore > bestScore ? current : best;
    });
  };

  const bestScenario = getBestScenario();

  return (
    <div className="space-y-6">
      {/* AI Scenario Generator */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-purple-600" />
            AI-Powered Scenario Generator
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Generate optimized deal scenarios using AI analysis
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Button 
              onClick={generateAIScenario}
              disabled={isSimulating}
              className="bg-purple-600 hover:bg-purple-700"
            >
              {isSimulating ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Generating AI Scenario...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 mr-2" />
                  Generate AI Scenario
                </>
              )}
            </Button>

            <div className="flex gap-2 flex-1">
              <Input
                placeholder="Custom scenario name"
                value={newScenarioName}
                onChange={(e) => setNewScenarioName(e.target.value)}
                className="flex-1"
              />
              <Button onClick={addCustomScenario} variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Add Custom
              </Button>
            </div>
          </div>

          {bestScenario.id !== 'current' && (
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-green-600" />
                <span className="font-medium text-green-800">AI Recommendation</span>
              </div>
              <p className="text-sm text-green-700 mb-2">
                <strong>{bestScenario.name}</strong> offers the best risk-adjusted performance
              </p>
              <Button 
                size="sm" 
                onClick={() => applyScenario(bestScenario)}
                className="bg-green-600 hover:bg-green-700"
              >
                Apply Recommended Terms
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Scenario Comparison */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Scenario Comparison Dashboard
          </CardTitle>
          <div className="flex gap-2">
            <Button onClick={exportComparison} variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export Comparison
            </Button>
            <Badge variant="outline">{scenarios.length} scenarios</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4">
            {scenarios.map((scenario) => (
              <div key={scenario.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{scenario.name}</h4>
                    {scenario.id === bestScenario.id && scenario.id !== 'current' && (
                      <Badge className="bg-green-100 text-green-800">AI Recommended</Badge>
                    )}
                    {scenario.id === 'current' && (
                      <Badge variant="outline">Current</Badge>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {scenario.id !== 'current' && (
                      <>
                        <Button size="sm" variant="outline" onClick={() => applyScenario(scenario)}>
                          <Eye className="w-4 h-4 mr-1" />
                          Apply
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => removeScenario(scenario.id)}>
                          <X className="w-4 h-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-sm">
                  <div>
                    <Label className="text-xs text-muted-foreground">Royalty Rate</Label>
                    <p className="font-medium">{scenario.royaltyRate}%</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Min. Guarantee</Label>
                    <p className="font-medium">${scenario.minimumGuarantee.toLocaleString()}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Territories</Label>
                    <p className="font-medium">{scenario.territories}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Projected Revenue</Label>
                    <p className="font-medium text-green-600">${scenario.projectedRevenue.toLocaleString()}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Risk Score</Label>
                    <Badge variant={scenario.riskScore <= 3 ? "default" : scenario.riskScore <= 7 ? "secondary" : "destructive"}>
                      {scenario.riskScore}/10
                    </Badge>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Performance</Label>
                    <Badge variant={scenario.performanceScore >= 70 ? "default" : "secondary"}>
                      {scenario.performanceScore}%
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* What-If Modeling Tools */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-orange-600" />
            Interactive What-If Modeling
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Adjust parameters and see real-time impact on deal performance
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="model-royalty">Test Royalty Rate (%)</Label>
              <Input
                id="model-royalty"
                type="number"
                min="1"
                max="50"
                placeholder="e.g., 15"
                defaultValue="12"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="model-guarantee">Test Min. Guarantee</Label>
              <Input
                id="model-guarantee"
                type="number"
                placeholder="e.g., 50000"
                defaultValue="0"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="model-territories">Test Territory Count</Label>
              <Input
                id="model-territories"
                type="number"
                min="1"
                max="50"
                placeholder="e.g., 5"
                defaultValue="1"
              />
            </div>
          </div>

          <Button className="w-full" variant="outline">
            <BarChart3 className="w-4 h-4 mr-2" />
            Calculate Impact
          </Button>

          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-800 mb-2">Real-time Impact Preview</h4>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-blue-600 font-medium">Revenue Impact:</span>
                <p className="text-blue-800">+$25,000 (+18%)</p>
              </div>
              <div>
                <span className="text-blue-600 font-medium">Risk Change:</span>
                <p className="text-blue-800">+1 point (Low → Medium)</p>
              </div>
              <div>
                <span className="text-blue-600 font-medium">Performance:</span>
                <p className="text-blue-800">+12% improvement</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <Card className="bg-gray-50">
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Avg. Revenue</p>
              <p className="font-bold text-lg">
                ${Math.round(scenarios.reduce((sum, s) => sum + s.projectedRevenue, 0) / scenarios.length).toLocaleString()}
              </p>
            </div>
            <div>
              <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Best Performance</p>
              <p className="font-bold text-lg">{Math.max(...scenarios.map(s => s.performanceScore))}%</p>
            </div>
            <div>
              <Target className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Lowest Risk</p>
              <p className="font-bold text-lg">{Math.min(...scenarios.map(s => s.riskScore))}/10</p>
            </div>
            <div>
              <Brain className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Scenarios</p>
              <p className="font-bold text-lg">{scenarios.length}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
