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
import { Switch } from '@/components/ui/switch';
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
  Calendar,
  BarChart3,
  PieChart,
  Globe,
  Users,
  Shield,
  Layers,
  Activity,
  Filter,
  Settings,
  Clock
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

interface SimulationMetrics {
  roi: number;
  marketShare: number;
  customerSatisfaction: number;
  operationalEfficiency: number;
  competitiveAdvantage: number;
}

export const ScenarioSimulation: React.FC<StepProps> = ({ data, updateData }) => {
  const [currentScenario, setCurrentScenario] = useState('comprehensive_analysis');
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [simulationProgress, setSimulationProgress] = useState(0);
  const [results, setResults] = useState<ScenarioResult[]>([]);
  const [selectedParameters, setSelectedParameters] = useState<string[]>(['marketGrowth', 'royaltyRate']);
  const [customParameters, setCustomParameters] = useState({
    marketGrowth: 15,
    royaltyRate: data.royaltyRate || 10,
    territoryExpansion: 25,
    competitorEntry: 5,
    inflationRate: 3.2,
    exchangeRate: 1.0,
    operationalCosts: 12,
    marketingSpend: 8
  });

  const granularScenarios = [
    {
      id: 'comprehensive_analysis',
      name: 'Comprehensive Market Analysis',
      description: 'Deep-dive analysis including market trends, competitive landscape, and economic factors',
      icon: BarChart3,
      color: 'text-blue-600',
      complexity: 'high',
      duration: '45-60 minutes',
      factors: ['Market dynamics', 'Competitive analysis', 'Economic indicators', 'Regulatory environment']
    },
    {
      id: 'financial_stress_test',
      name: 'Financial Stress Testing',
      description: 'Test agreement resilience under various financial stress scenarios',
      icon: DollarSign,
      color: 'text-green-600',
      complexity: 'high',
      duration: '30-45 minutes',
      factors: ['Revenue volatility', 'Cash flow stress', 'Currency fluctuations', 'Interest rate changes']
    },
    {
      id: 'market_expansion',
      name: 'Market Expansion Modeling',
      description: 'Simulate expansion into new territories and market segments',
      icon: Globe,
      color: 'text-purple-600',
      complexity: 'medium',
      duration: '20-30 minutes',
      factors: ['Territory penetration', 'Local regulations', 'Cultural adaptation', 'Distribution channels']
    },
    {
      id: 'competitive_response',
      name: 'Competitive Response Analysis',
      description: 'Model competitor reactions and market positioning strategies',
      icon: Target,
      color: 'text-red-600',
      complexity: 'medium',
      duration: '25-35 minutes',
      factors: ['Competitor pricing', 'Market share shifts', 'Innovation responses', 'Strategic alliances']
    },
    {
      id: 'regulatory_impact',
      name: 'Regulatory Impact Assessment',
      description: 'Analyze potential regulatory changes and compliance scenarios',
      icon: Shield,
      color: 'text-orange-600',
      complexity: 'medium',
      duration: '20-30 minutes',
      factors: ['Policy changes', 'Compliance costs', 'Market access restrictions', 'Tax implications']
    },
    {
      id: 'technology_disruption',
      name: 'Technology Disruption Scenario',
      description: 'Evaluate impact of technological changes on agreement value',
      icon: Zap,
      color: 'text-cyan-600',
      complexity: 'high',
      duration: '35-50 minutes',
      factors: ['Digital transformation', 'Automation impact', 'New platforms', 'Innovation cycles']
    }
  ];

  const parameterCategories = [
    {
      name: 'Market Factors',
      parameters: [
        { id: 'marketGrowth', name: 'Market Growth Rate', unit: '%', min: -30, max: 50, default: 15 },
        { id: 'marketVolatility', name: 'Market Volatility', unit: '%', min: 0, max: 100, default: 25 },
        { id: 'competitorEntry', name: 'New Competitor Impact', unit: '%', min: -50, max: 50, default: -15 },
        { id: 'customerRetention', name: 'Customer Retention', unit: '%', min: 50, max: 100, default: 85 }
      ]
    },
    {
      name: 'Financial Parameters',
      parameters: [
        { id: 'royaltyRate', name: 'Royalty Rate', unit: '%', min: 1, max: 30, default: 10 },
        { id: 'inflationRate', name: 'Inflation Rate', unit: '%', min: 0, max: 15, default: 3.2 },
        { id: 'exchangeRate', name: 'Currency Exchange Impact', unit: '%', min: -30, max: 30, default: 0 },
        { id: 'operationalCosts', name: 'Operational Cost Change', unit: '%', min: -20, max: 40, default: 5 }
      ]
    },
    {
      name: 'Operational Metrics',
      parameters: [
        { id: 'territoryExpansion', name: 'Territory Expansion', unit: '%', min: 0, max: 100, default: 25 },
        { id: 'marketingSpend', name: 'Marketing Investment', unit: '%', min: -50, max: 100, default: 15 },
        { id: 'productionCapacity', name: 'Production Capacity', unit: '%', min: -20, max: 200, default: 100 },
        { id: 'supplyChainEfficiency', name: 'Supply Chain Efficiency', unit: '%', min: 70, max: 120, default: 95 }
      ]
    }
  ];

  const runGranularSimulation = async () => {
    setSimulationRunning(true);
    setSimulationProgress(0);
    
    const steps = [15, 30, 45, 60, 75, 90, 100];
    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 1200));
      setSimulationProgress(step);
    }
    
    // Generate comprehensive results based on selected scenario
    const mockResults: ScenarioResult[] = generateScenarioResults(currentScenario);
    setResults(mockResults);
    setSimulationRunning(false);
  };

  const generateScenarioResults = (scenarioType: string): ScenarioResult[] => {
    const baseResults = [
      {
        scenario: 'Best Case',
        revenue: 485000,
        revenueChange: 24.8,
        compliance: 96,
        riskScore: 18,
        recommendations: [
          'Accelerate market expansion to capitalize on favorable conditions',
          'Increase investment in high-performing territories by 25%',
          'Negotiate premium pricing for exclusive content',
          'Establish strategic partnerships with emerging platforms'
        ]
      },
      {
        scenario: 'Most Likely',
        revenue: 385000,
        revenueChange: 12.3,
        compliance: 91,
        riskScore: 32,
        recommendations: [
          'Maintain current strategy with selective optimizations',
          'Monitor competitive landscape for emerging threats',
          'Implement gradual pricing adjustments based on performance',
          'Focus on customer retention and satisfaction improvements'
        ]
      },
      {
        scenario: 'Stress Case',
        revenue: 265000,
        revenueChange: -8.7,
        compliance: 87,
        riskScore: 58,
        recommendations: [
          'Implement immediate cost reduction measures',
          'Renegotiate terms with underperforming partners',
          'Diversify revenue streams to reduce dependency',
          'Strengthen compliance monitoring and risk controls'
        ]
      },
      {
        scenario: 'Black Swan',
        revenue: 195000,
        revenueChange: -28.4,
        compliance: 79,
        riskScore: 84,
        recommendations: [
          'Activate emergency response protocols immediately',
          'Liquidate non-essential assets and partnerships',
          'Seek emergency financing or restructuring options',
          'Focus on core profitable segments only'
        ]
      }
    ];

    // Adjust results based on scenario type
    if (scenarioType === 'financial_stress_test') {
      return baseResults.map(result => ({
        ...result,
        revenue: result.revenue * 0.85,
        riskScore: result.riskScore + 15,
        compliance: Math.max(75, result.compliance - 5)
      }));
    }

    return baseResults;
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-purple-600" />
            Advanced AI Scenario Simulation
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Sophisticated what-if modeling with granular scenario analysis, advanced parameters, and comprehensive strategic insights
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
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-semibold">Granular Simulation Scenarios</Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    Choose from advanced modeling scenarios with deep analytical frameworks
                  </p>
                </div>
                <Badge variant="outline" className="text-purple-600">
                  AI-Powered Analysis
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {granularScenarios.map((scenario) => (
                  <Card 
                    key={scenario.id}
                    className={`cursor-pointer transition-all ${
                      currentScenario === scenario.id 
                        ? 'ring-2 ring-purple-500 bg-purple-50' 
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setCurrentScenario(scenario.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg bg-white ${scenario.color}`}>
                          <scenario.icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="font-medium">{scenario.name}</h3>
                            {currentScenario === scenario.id && (
                              <CheckCircle className="w-4 h-4 text-purple-600" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{scenario.description}</p>
                          
                          <div className="flex items-center gap-4 mt-3">
                            <Badge variant="secondary" className="text-xs">
                              {scenario.complexity} complexity
                            </Badge>
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {scenario.duration}
                            </span>
                          </div>
                          
                          <div className="mt-3">
                            <Label className="text-xs font-medium text-muted-foreground">Key Factors</Label>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {scenario.factors.map((factor, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {factor}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white rounded-lg">
                      <Brain className="w-8 h-8 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">AI-Enhanced Modeling</h4>
                      <p className="text-sm text-muted-foreground">
                        Our advanced AI engine analyzes 50+ variables, market patterns, and economic indicators to provide ultra-precise scenario modeling
                      </p>
                    </div>
                    <Button 
                      onClick={runGranularSimulation}
                      disabled={simulationRunning}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      {simulationRunning ? (
                        <>
                          <Zap className="w-4 h-4 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 mr-2" />
                          Run Analysis
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {simulationRunning && (
                <Card className="bg-purple-50 border-purple-200">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <Brain className="w-5 h-5 text-purple-600 animate-pulse" />
                        <span className="font-medium">AI Processing Advanced Scenario</span>
                        <Badge variant="outline">{granularScenarios.find(s => s.id === currentScenario)?.name}</Badge>
                      </div>
                      <Progress value={simulationProgress} className="h-3" />
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <BarChart3 className="w-4 h-4 text-blue-600" />
                          <span>Market Analysis</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-green-600" />
                          <span>Risk Assessment</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-orange-600" />
                          <span>Trend Modeling</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calculator className="w-4 h-4 text-purple-600" />
                          <span>Financial Projections</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="parameters" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-semibold">Advanced Parameter Configuration</Label>
                  <p className="text-sm text-muted-foreground mt-1">
                    Fine-tune simulation variables for precise modeling
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset Defaults
                  </Button>
                  <Button variant="outline" size="sm">
                    <Save className="w-4 h-4 mr-2" />
                    Save Template
                  </Button>
                </div>
              </div>

              {parameterCategories.map((category) => (
                <Card key={category.name}>
                  <CardHeader>
                    <CardTitle className="text-lg">{category.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {category.parameters.map((param) => (
                        <div key={param.id} className="space-y-3">
                          <div className="flex items-center justify-between">
                            <Label className="text-sm font-medium">{param.name}</Label>
                            <div className="flex items-center gap-2">
                              <Switch 
                                checked={selectedParameters.includes(param.id)}
                                onCheckedChange={(checked) => {
                                  setSelectedParameters(prev => 
                                    checked 
                                      ? [...prev, param.id]
                                      : prev.filter(p => p !== param.id)
                                  );
                                }}
                              />
                              <span className="text-sm text-muted-foreground">Include</span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Slider
                              value={[customParameters[param.id as keyof typeof customParameters] || param.default]}
                              onValueChange={(value) => 
                                setCustomParameters(prev => ({ 
                                  ...prev, 
                                  [param.id]: value[0] 
                                }))
                              }
                              min={param.min}
                              max={param.max}
                              step={param.unit === '%' ? 0.1 : 1}
                              className="w-full"
                              disabled={!selectedParameters.includes(param.id)}
                            />
                            <div className="flex justify-between text-sm text-muted-foreground">
                              <span>{param.min}{param.unit}</span>
                              <span className="font-medium">
                                {(customParameters[param.id as keyof typeof customParameters] || param.default)}{param.unit}
                              </span>
                              <span>{param.max}{param.unit}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}

              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <Label className="text-sm font-medium">Simulation Duration</Label>
                      <Select defaultValue="24">
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="12">12 months</SelectItem>
                          <SelectItem value="24">24 months</SelectItem>
                          <SelectItem value="36">36 months</SelectItem>
                          <SelectItem value="60">60 months</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">Confidence Interval</Label>
                      <Select defaultValue="95">
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="90">90%</SelectItem>
                          <SelectItem value="95">95%</SelectItem>
                          <SelectItem value="99">99%</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">Monte Carlo Iterations</Label>
                      <Select defaultValue="100000">
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10000">10,000</SelectItem>
                          <SelectItem value="50000">50,000</SelectItem>
                          <SelectItem value="100000">100,000</SelectItem>
                          <SelectItem value="500000">500,000</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="results" className="space-y-6">
              {results.length > 0 ? (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-semibold">Comprehensive Analysis Results</Label>
                      <p className="text-sm text-muted-foreground mt-1">
                        Advanced scenario modeling with strategic recommendations
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Export Full Report
                      </Button>
                      <Button variant="outline" size="sm">
                        <Share className="w-4 h-4 mr-2" />
                        Share Analysis
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {results.map((result, index) => (
                      <Card key={index} className="relative overflow-hidden">
                        <div className={`absolute top-0 left-0 right-0 h-1 ${
                          result.scenario === 'Best Case' ? 'bg-green-500' :
                          result.scenario === 'Most Likely' ? 'bg-blue-500' :
                          result.scenario === 'Stress Case' ? 'bg-orange-500' : 'bg-red-500'
                        }`} />
                        <CardHeader className="pb-3">
                          <CardTitle className="flex items-center justify-between text-base">
                            <span>{result.scenario}</span>
                            <Badge variant={
                              result.revenueChange > 15 ? 'default' :
                              result.revenueChange > 0 ? 'secondary' : 'destructive'
                            }>
                              {result.revenueChange > 0 ? '+' : ''}{result.revenueChange.toFixed(1)}%
                            </Badge>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Revenue Projection</span>
                              <span className="font-semibold">
                                ${result.revenue.toLocaleString()}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Compliance Score</span>
                              <div className="flex items-center gap-2">
                                <Progress value={result.compliance} className="w-16 h-2" />
                                <span className="text-sm font-medium">{result.compliance}%</span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Risk Level</span>
                              <Badge variant={
                                result.riskScore < 30 ? 'default' :
                                result.riskScore < 60 ? 'secondary' : 'destructive'
                              }>
                                {result.riskScore < 30 ? 'Low' : result.riskScore < 60 ? 'Medium' : 'High'}
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="pt-3 border-t">
                            <Label className="text-xs font-medium text-muted-foreground">Key Actions</Label>
                            <ul className="text-xs space-y-1 mt-2">
                              {result.recommendations.slice(0, 2).map((rec, i) => (
                                <li key={i} className="flex items-start gap-1">
                                  <CheckCircle className="w-2 h-2 text-green-600 mt-1 flex-shrink-0" />
                                  <span className="leading-tight">{rec}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <BarChart3 className="w-5 h-5 text-blue-600" />
                          Revenue Distribution Analysis
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="grid grid-cols-3 gap-4 text-center">
                            <div className="p-3 bg-green-50 rounded-lg">
                              <div className="text-lg font-bold text-green-700">
                                ${Math.max(...results.map(r => r.revenue)).toLocaleString()}
                              </div>
                              <div className="text-xs text-green-600">Peak Revenue</div>
                            </div>
                            <div className="p-3 bg-blue-50 rounded-lg">
                              <div className="text-lg font-bold text-blue-700">
                                ${Math.round(results.reduce((sum, r) => sum + r.revenue, 0) / results.length).toLocaleString()}
                              </div>
                              <div className="text-xs text-blue-600">Average Revenue</div>
                            </div>
                            <div className="p-3 bg-red-50 rounded-lg">
                              <div className="text-lg font-bold text-red-700">
                                ${Math.min(...results.map(r => r.revenue)).toLocaleString()}
                              </div>
                              <div className="text-xs text-red-600">Minimum Revenue</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Target className="w-5 h-5 text-purple-600" />
                          Strategic Recommendations Summary
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 p-2 bg-green-50 rounded">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm">Revenue upside potential: +24.8%</span>
                          </div>
                          <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                            <Shield className="w-4 h-4 text-blue-600" />
                            <span className="text-sm">Risk mitigation required for stress scenarios</span>
                          </div>
                          <div className="flex items-center gap-2 p-2 bg-orange-50 rounded">
                            <AlertTriangle className="w-4 h-4 text-orange-600" />
                            <span className="text-sm">Monitor compliance in expansion territories</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </>
              ) : (
                <Card className="text-center py-12">
                  <CardContent>
                    <Brain className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">Advanced Analysis Ready</h3>
                    <p className="text-muted-foreground mb-6">
                      Select your scenario and parameters, then run the simulation to see comprehensive AI-powered insights and strategic recommendations
                    </p>
                    <Button onClick={runGranularSimulation} className="bg-purple-600 hover:bg-purple-700">
                      <Play className="w-4 h-4 mr-2" />
                      Start Advanced Analysis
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
