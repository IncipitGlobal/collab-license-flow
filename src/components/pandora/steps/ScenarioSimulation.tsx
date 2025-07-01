
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  TrendingUp, 
  TrendingDown,
  Calculator,
  Zap,
  Target,
  AlertTriangle,
  CheckCircle,
  Play,
  RotateCcw,
  Save,
  Share,
  Download,
  DollarSign,
  Percent,
  Calendar
} from 'lucide-react';
import { StepProps } from '@/types/pandora';

interface ScenarioResult {
  scenario: string;
  revenue: number;
  revenueChange: number;
  compliance: number;
  riskScore: number;
  recommendations: string[];
}

export const ScenarioSimulation: React.FC<StepProps> = ({ data, updateData }) => {
  const [currentScenario, setCurrentScenario] = useState('market_growth');
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [simulationProgress, setSimulationProgress] = useState(0);
  const [results, setResults] = useState<ScenarioResult[]>([]);
  const [customParameters, setCustomParameters] = useState({
    marketGrowth: 15,
    royaltyRate: data.royaltyRate || 10,
    territoryExpansion: 25,
    competitorEntry: 5
  });

  const scenarioTypes = [
    {
      id: 'market_growth',
      name: 'Market Growth Scenario',
      description: 'Analyze impact of 15-30% market growth',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      id: 'market_decline',
      name: 'Market Decline Scenario',
      description: 'Assess resilience during 10-20% market decline',
      icon: TrendingDown,
      color: 'text-red-600'
    },
    {
      id: 'territory_expansion',
      name: 'Territory Expansion',
      description: 'Model expansion into new territories',
      icon: Target,
      color: 'text-blue-600'
    },
    {
      id: 'competitor_entry',
      name: 'New Competitor Entry',
      description: 'Impact of new market competitors',
      icon: AlertTriangle,
      color: 'text-orange-600'
    },
    {
      id: 'royalty_adjustment',
      name: 'Royalty Rate Changes',
      description: 'Test different royalty structures',
      icon: Percent,
      color: 'text-purple-600'
    },
    {
      id: 'economic_downturn',
      name: 'Economic Downturn',
      description: 'Recession impact analysis',
      icon: TrendingDown,
      color: 'text-gray-600'
    }
  ];

  const runSimulation = async () => {
    setSimulationRunning(true);
    setSimulationProgress(0);
    
    // Simulate AI processing
    const steps = [20, 40, 60, 80, 100];
    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setSimulationProgress(step);
    }
    
    // Generate mock results
    const mockResults: ScenarioResult[] = [
      {
        scenario: 'Optimistic',
        revenue: 425000,
        revenueChange: 18.5,
        compliance: 94,
        riskScore: 23,
        recommendations: [
          'Consider territory expansion to capitalize on growth',
          'Increase marketing spend by 15%',
          'Negotiate higher royalty rates for new agreements'
        ]
      },
      {
        scenario: 'Realistic',
        revenue: 365000,
        revenueChange: 8.2,
        compliance: 89,
        riskScore: 35,
        recommendations: [
          'Maintain current strategy with minor adjustments',
          'Monitor competitor activities closely',
          'Focus on retention of existing partners'
        ]
      },
      {
        scenario: 'Pessimistic',
        revenue: 290000,
        revenueChange: -12.8,
        compliance: 82,
        riskScore: 67,
        recommendations: [
          'Implement cost reduction measures immediately',
          'Renegotiate terms with underperforming partners',
          'Consider defensive market strategies'
        ]
      }
    ];
    
    setResults(mockResults);
    setSimulationRunning(false);
  };

  const saveScenario = () => {
    // Save current scenario configuration
    console.log('Saving scenario configuration...');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-purple-600" />
            AI-Powered Scenario Simulation
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Run sophisticated what-if scenarios to optimize your agreement performance and mitigate risks
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="scenarios" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="scenarios">Scenarios</TabsTrigger>
              <TabsTrigger value="parameters">Parameters</TabsTrigger>
              <TabsTrigger value="results">Results</TabsTrigger>
            </TabsList>

            <TabsContent value="scenarios" className="space-y-6">
              <div className="space-y-4">
                <Label>Select Scenario Type</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {scenarioTypes.map((scenario) => (
                    <Card 
                      key={scenario.id}
                      className={`cursor-pointer transition-all ${
                        currentScenario === scenario.id 
                          ? 'ring-2 ring-blue-500 bg-blue-50' 
                          : 'hover:bg-gray-50'
                      }`}
                      onClick={() => setCurrentScenario(scenario.id)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <scenario.icon className={`w-6 h-6 ${scenario.color}`} />
                          <div className="flex-1">
                            <h3 className="font-medium">{scenario.name}</h3>
                            <p className="text-sm text-muted-foreground">{scenario.description}</p>
                          </div>
                          {currentScenario === scenario.id && (
                            <CheckCircle className="w-5 h-5 text-blue-600" />
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  onClick={runSimulation}
                  disabled={simulationRunning}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  {simulationRunning ? (
                    <>
                      <Zap className="w-4 h-4 mr-2 animate-spin" />
                      Running Simulation...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Run Simulation
                    </>
                  )}
                </Button>
                <Button variant="outline" onClick={saveScenario}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Scenario
                </Button>
              </div>

              {simulationRunning && (
                <Card className="bg-purple-50 border-purple-200">
                  <CardContent className="pt-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Brain className="w-5 h-5 text-purple-600" />
                        <span className="font-medium">AI Processing Scenario</span>
                      </div>
                      <Progress value={simulationProgress} className="h-2" />
                      <p className="text-sm text-muted-foreground">
                        Analyzing market conditions, financial models, and risk factors...
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="parameters" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Simulation Parameters</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Adjust key variables to customize your scenario analysis
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Market Growth Rate (%)</Label>
                        <div className="space-y-2">
                          <Slider
                            value={[customParameters.marketGrowth]}
                            onValueChange={(value) => 
                              setCustomParameters(prev => ({ ...prev, marketGrowth: value[0] }))
                            }
                            min={-30}
                            max={50}
                            step={1}
                            className="w-full"
                          />
                          <div className="flex justify-between text-sm text-muted-foreground">
                            <span>-30%</span>
                            <span className="font-medium">{customParameters.marketGrowth}%</span>
                            <span>+50%</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Royalty Rate (%)</Label>
                        <div className="space-y-2">
                          <Slider
                            value={[customParameters.royaltyRate]}
                            onValueChange={(value) => 
                              setCustomParameters(prev => ({ ...prev, royaltyRate: value[0] }))
                            }
                            min={1}
                            max={30}
                            step={0.5}
                            className="w-full"
                          />
                          <div className="flex justify-between text-sm text-muted-foreground">
                            <span>1%</span>
                            <span className="font-medium">{customParameters.royaltyRate}%</span>
                            <span>30%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Territory Expansion (%)</Label>
                        <div className="space-y-2">
                          <Slider
                            value={[customParameters.territoryExpansion]}
                            onValueChange={(value) => 
                              setCustomParameters(prev => ({ ...prev, territoryExpansion: value[0] }))
                            }
                            min={0}
                            max={100}
                            step={5}
                            className="w-full"
                          />
                          <div className="flex justify-between text-sm text-muted-foreground">
                            <span>0%</span>
                            <span className="font-medium">{customParameters.territoryExpansion}%</span>
                            <span>100%</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Competitor Impact (%)</Label>
                        <div className="space-y-2">
                          <Slider
                            value={[customParameters.competitorEntry]}
                            onValueChange={(value) => 
                              setCustomParameters(prev => ({ ...prev, competitorEntry: value[0] }))
                            }
                            min={0}
                            max={50}
                            step={1}
                            className="w-full"
                          />
                          <div className="flex justify-between text-sm text-muted-foreground">
                            <span>0%</span>
                            <span className="font-medium">{customParameters.competitorEntry}%</span>
                            <span>50%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Simulation Duration</Label>
                        <Select defaultValue="12">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="6">6 months</SelectItem>
                            <SelectItem value="12">12 months</SelectItem>
                            <SelectItem value="24">24 months</SelectItem>
                            <SelectItem value="36">36 months</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Confidence Level</Label>
                        <Select defaultValue="95">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="90">90%</SelectItem>
                            <SelectItem value="95">95%</SelectItem>
                            <SelectItem value="99">99%</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Monte Carlo Runs</Label>
                        <Select defaultValue="10000">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1000">1,000</SelectItem>
                            <SelectItem value="10000">10,000</SelectItem>
                            <SelectItem value="50000">50,000</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="results" className="space-y-6">
              {results.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {results.map((result, index) => (
                      <Card key={index} className="relative">
                        <CardHeader>
                          <CardTitle className="flex items-center justify-between">
                            <span>{result.scenario} Scenario</span>
                            <Badge variant={
                              result.revenueChange > 10 ? 'default' :
                              result.revenueChange > 0 ? 'secondary' : 'destructive'
                            }>
                              {result.revenueChange > 0 ? '+' : ''}{result.revenueChange.toFixed(1)}%
                            </Badge>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Projected Revenue</span>
                              <span className="font-semibold text-lg">
                                ${result.revenue.toLocaleString()}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Compliance Score</span>
                              <span className="font-medium">{result.compliance}%</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Risk Score</span>
                              <Badge variant={
                                result.riskScore < 30 ? 'default' :
                                result.riskScore < 60 ? 'secondary' : 'destructive'
                              }>
                                {result.riskScore}
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="space-y-2">
                            <Label className="text-sm font-medium">Key Recommendations</Label>
                            <ul className="text-xs space-y-1">
                              {result.recommendations.map((rec, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <CheckCircle className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                                  <span>{rec}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>Comparative Analysis</span>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-2" />
                            Export Report
                          </Button>
                          <Button variant="outline" size="sm">
                            <Share className="w-4 h-4 mr-2" />
                            Share Results
                          </Button>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <Card className="p-4 bg-green-50 border-green-200">
                            <div className="text-center">
                              <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
                              <div className="text-2xl font-bold text-green-700">
                                ${Math.max(...results.map(r => r.revenue)).toLocaleString()}
                              </div>
                              <div className="text-sm text-green-600">Best Case Revenue</div>
                            </div>
                          </Card>

                          <Card className="p-4 bg-orange-50 border-orange-200">
                            <div className="text-center">
                              <Calculator className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                              <div className="text-2xl font-bold text-orange-700">
                                ${Math.round(results.reduce((sum, r) => sum + r.revenue, 0) / results.length).toLocaleString()}
                              </div>
                              <div className="text-sm text-orange-600">Average Revenue</div>
                            </div>
                          </Card>

                          <Card className="p-4 bg-red-50 border-red-200">
                            <div className="text-center">
                              <TrendingDown className="w-8 h-8 text-red-600 mx-auto mb-2" />
                              <div className="text-2xl font-bold text-red-700">
                                ${Math.min(...results.map(r => r.revenue)).toLocaleString()}
                              </div>
                              <div className="text-sm text-red-600">Worst Case Revenue</div>
                            </div>
                          </Card>
                        </div>

                        <div className="pt-4 border-t">
                          <h4 className="font-medium mb-3">Strategic Insights</h4>
                          <div className="space-y-2 text-sm">
                            <div className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span>Revenue volatility is within acceptable range (±{Math.round(Math.abs(Math.max(...results.map(r => r.revenueChange)) - Math.min(...results.map(r => r.revenueChange))))}%)</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span>All scenarios maintain compliance above 80%</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <AlertTriangle className="w-4 h-4 text-orange-600" />
                              <span>Consider risk mitigation strategies for pessimistic scenario</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </>
              ) : (
                <Card className="text-center py-12">
                  <CardContent>
                    <Brain className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No Results Yet</h3>
                    <p className="text-muted-foreground mb-4">
                      Run a simulation to see AI-powered scenario analysis and recommendations
                    </p>
                    <Button onClick={runSimulation} className="bg-purple-600 hover:bg-purple-700">
                      <Play className="w-4 h-4 mr-2" />
                      Start Your First Simulation
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};
