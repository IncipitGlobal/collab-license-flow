import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  Zap, 
  TrendingUp,
  TrendingDown,
  Calculator,
  Target,
  AlertTriangle,
  CheckCircle,
  Play,
  Pause,
  RotateCcw,
  Download,
  Eye,
  Settings,
  BarChart3,
  PieChart,
  LineChart,
  Activity,
  Clock,
  Sparkles
} from 'lucide-react';
import { StepProps } from '@/types/pandora';
import { ScenarioSimulationResults } from './ScenarioSimulationResults';

export const ScenarioSimulation: React.FC<StepProps> = ({ data, updateData }) => {
  const [selectedScenario, setSelectedScenario] = useState('revenue-optimization');
  const [simulationParameters, setSimulationParameters] = useState({
    timeframe: '12',
    marketConditions: 'normal',
    riskTolerance: 'medium',
    optimizationGoal: 'revenue'
  });
  const [isRunning, setIsRunning] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [completedScenarios, setCompletedScenarios] = useState<string[]>([]);
  const [completedParameters, setCompletedParameters] = useState(false);
  const [completedResults, setCompletedResults] = useState(false);
  const [showMonteCarloModal, setShowMonteCarloModal] = useState(false);

  const updateScenarioData = (updates: any) => {
    updateData({
      scenarioSimulation: {
        ...data.scenarioSimulation,
        ...updates
      }
    });
  };

  const predefinedScenarios = [
    {
      id: 'revenue-optimization',
      name: 'Revenue Optimization',
      description: 'Optimize licensing terms for maximum revenue generation',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      complexity: 'Medium',
      estimatedTime: '5-8 minutes'
    },
    {
      id: 'market-expansion',
      name: 'Market Expansion',
      description: 'Analyze impact of entering new geographical markets',
      icon: Target,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      complexity: 'High',
      estimatedTime: '8-12 minutes'
    },
    {
      id: 'risk-mitigation',
      name: 'Risk Mitigation',
      description: 'Evaluate different risk scenarios and mitigation strategies',
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      complexity: 'High',
      estimatedTime: '10-15 minutes'
    },
    {
      id: 'competitive-analysis',
      name: 'Competitive Analysis',
      description: 'Compare performance against industry benchmarks',
      icon: BarChart3,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      complexity: 'Medium',
      estimatedTime: '6-10 minutes'
    },
    {
      id: 'partnership-impact',
      name: 'Partnership Impact',
      description: 'Analyze the effects of strategic partnerships',
      icon: Zap,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50',
      complexity: 'Low',
      estimatedTime: '3-5 minutes'
    },
    {
      id: 'compliance-stress',
      name: 'Compliance Stress Test',
      description: 'Test agreement resilience under regulatory changes',
      icon: CheckCircle,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      complexity: 'High',
      estimatedTime: '12-18 minutes'
    }
  ];

  const handleCompleteScenarios = () => {
    setCompletedScenarios([selectedScenario]);
    updateScenarioData({
      completedScenarios: [selectedScenario],
      selectedScenario
    });
  };

  const handleCompleteParameters = () => {
    setCompletedParameters(true);
    updateScenarioData({
      simulationParameters,
      parametersCompleted: true
    });
  };

  const handleCompleteResults = () => {
    setCompletedResults(true);
    updateScenarioData({
      resultsCompleted: true,
      simulationCompleted: true
    });
  };

  const handleRunSimulation = async () => {
    setIsRunning(true);
    setShowResults(false);
    
    // Simulate analysis time
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsRunning(false);
    setShowResults(true);
  };

  const selectedScenarioData = predefinedScenarios.find(s => s.id === selectedScenario);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-purple-600" />
            Advanced AI Scenario Simulation
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Run sophisticated AI-powered simulations to optimize your PANDORA agreement performance
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="scenarios" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="scenarios" className="flex items-center gap-2">
                <Target className="w-4 h-4" />
                Scenarios
                {completedScenarios.length > 0 && <CheckCircle className="w-3 h-3 text-green-600" />}
              </TabsTrigger>
              <TabsTrigger value="parameters" className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Parameters
                {completedParameters && <CheckCircle className="w-3 h-3 text-green-600" />}
              </TabsTrigger>
              <TabsTrigger value="results" className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Results
                {completedResults && <CheckCircle className="w-3 h-3 text-green-600" />}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="scenarios" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Available Scenarios</h3>
                  <p className="text-sm text-muted-foreground">
                    Choose from pre-built scenarios or create custom simulations
                  </p>
                </div>
                <Button 
                  onClick={handleCompleteScenarios}
                  disabled={!selectedScenario}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {predefinedScenarios.map((scenario) => {
                  const IconComponent = scenario.icon;
                  const isSelected = selectedScenario === scenario.id;
                  
                  return (
                    <Card 
                      key={scenario.id}
                      className={`cursor-pointer transition-all duration-200 ${
                        isSelected 
                          ? `${scenario.bgColor} border-2 border-current ${scenario.color} shadow-md` 
                          : 'hover:shadow-md'
                      }`}
                      onClick={() => setSelectedScenario(scenario.id)}
                    >
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <IconComponent className={`w-6 h-6 ${scenario.color}`} />
                            <Badge variant="outline" className="text-xs">
                              {scenario.complexity}
                            </Badge>
                          </div>
                          <div>
                            <h4 className="font-medium">{scenario.name}</h4>
                            <p className="text-sm text-muted-foreground mt-1">
                              {scenario.description}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            <span>{scenario.estimatedTime}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {selectedScenarioData && (
                <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <selectedScenarioData.icon className={`w-8 h-8 ${selectedScenarioData.color}`} />
                      <div className="flex-1">
                        <h4 className="font-medium">{selectedScenarioData.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {selectedScenarioData.description}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-sm">
                          <Badge variant="outline">{selectedScenarioData.complexity} Complexity</Badge>
                          <span className="text-muted-foreground">
                            <Clock className="w-3 h-3 inline mr-1" />
                            {selectedScenarioData.estimatedTime}
                          </span>
                        </div>
                      </div>
                      <Button 
                        onClick={handleCompleteScenarios}
                        disabled={!selectedScenario}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Complete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="parameters" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Simulation Parameters</h3>
                  <p className="text-sm text-muted-foreground">
                    Configure the parameters for your simulation analysis
                  </p>
                </div>
                <Button 
                  onClick={handleCompleteParameters}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Simulation Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Analysis Timeframe</Label>
                      <Select 
                        value={simulationParameters.timeframe} 
                        onValueChange={(value) => setSimulationParameters(prev => ({ ...prev, timeframe: value }))}
                      >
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

                    <div>
                      <Label>Market Conditions</Label>
                      <Select 
                        value={simulationParameters.marketConditions} 
                        onValueChange={(value) => setSimulationParameters(prev => ({ ...prev, marketConditions: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="optimistic">Optimistic</SelectItem>
                          <SelectItem value="normal">Normal</SelectItem>
                          <SelectItem value="pessimistic">Pessimistic</SelectItem>
                          <SelectItem value="volatile">Volatile</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Risk Tolerance</Label>
                      <Select 
                        value={simulationParameters.riskTolerance} 
                        onValueChange={(value) => setSimulationParameters(prev => ({ ...prev, riskTolerance: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Conservative</SelectItem>
                          <SelectItem value="medium">Balanced</SelectItem>
                          <SelectItem value="high">Aggressive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Optimization Goal</Label>
                      <Select 
                        value={simulationParameters.optimizationGoal} 
                        onValueChange={(value) => setSimulationParameters(prev => ({ ...prev, optimizationGoal: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="revenue">Maximize Revenue</SelectItem>
                          <SelectItem value="profit">Maximize Profit</SelectItem>
                          <SelectItem value="growth">Maximize Growth</SelectItem>
                          <SelectItem value="stability">Maximize Stability</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Advanced Configuration</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label>Monte Carlo Simulations</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Sensitivity Analysis</Label>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Stress Testing</Label>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label>Comparative Analysis</Label>
                        <Switch defaultChecked />
                      </div>
                    </div>

                    <div className="pt-4 border-t">
                      <Label>Custom Variables</Label>
                      <Textarea 
                        placeholder="Define any custom variables or constraints for the simulation..."
                        className="mt-2"
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Calculator className="w-8 h-8 text-green-600" />
                      <div>
                        <h4 className="font-medium flex items-center gap-2">
                          Ready to Run Analysis
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setShowMonteCarloModal(true)}
                          >
                            Learn about Monte Carlo
                          </Button>
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {isRunning ? 'Running simulation...' : 'Click to start the AI-powered scenario analysis'}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        onClick={handleRunSimulation}
                        disabled={isRunning}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        {isRunning ? (
                          <>
                            <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                            Analyzing...
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4 mr-2" />
                            Run Analysis
                          </>
                        )}
                      </Button>
                      <Button 
                        onClick={handleCompleteParameters}
                        className="bg-blue-600 hover:bg-blue-700"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Complete
                      </Button>
                    </div>
                  </div>
                  {isRunning && (
                    <div className="mt-4">
                      <Progress value={66} className="w-full" />
                      <p className="text-xs text-muted-foreground mt-2">
                        Processing scenario parameters and running Monte Carlo simulations...
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="results" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Simulation Results</h3>
                  <p className="text-sm text-muted-foreground">
                    Analysis results and recommendations based on your scenario
                  </p>
                </div>
                {showResults && (
                  <Button 
                    onClick={handleCompleteResults}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Complete
                  </Button>
                )}
              </div>

              {showResults ? (
                <ScenarioSimulationResults 
                  scenario={selectedScenarioData}
                  parameters={simulationParameters}
                  onComplete={handleCompleteResults}
                  isAnalyzing={isRunning}
                />
              ) : (
                <Card className="text-center py-12">
                  <CardContent>
                    <Brain className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">No Results Yet</h3>
                    <p className="text-muted-foreground mb-4">
                      Run a simulation analysis to see detailed results and recommendations
                    </p>
                    <Button 
                      onClick={handleRunSimulation}
                      disabled={isRunning}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      {isRunning ? (
                        <>
                          <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                          Running Analysis...
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 mr-2" />
                          Run Simulation
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Monte Carlo Explanation Modal */}
      {showMonteCarloModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-4xl max-h-[80vh] overflow-y-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-600" />
                Monte Carlo Simulation in PANDORA
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">What is Monte Carlo Simulation?</h3>
                  <p className="text-muted-foreground">
                    Monte Carlo simulation is a computational algorithm that relies on repeated random sampling 
                    to obtain numerical results. In PANDORA, we use it to model the probability of different 
                    outcomes in your licensing agreements by running thousands of scenarios with varying parameters.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="p-4">
                    <h4 className="font-semibold flex items-center gap-2 mb-3">
                      <Target className="w-4 h-4 text-blue-600" />
                      How We Apply It
                    </h4>
                    <ul className="space-y-2 text-sm">
                      <li>• <strong>Revenue Projections:</strong> Simulate thousands of revenue scenarios based on market volatility, partner performance, and economic conditions</li>
                      <li>• <strong>Risk Assessment:</strong> Model various risk factors including compliance failures, partner defaults, and market downturns</li>
                      <li>• <strong>Performance Optimization:</strong> Test different royalty rates, territorial expansions, and partnership structures</li>
                      <li>• <strong>Sensitivity Analysis:</strong> Identify which variables have the most impact on outcomes</li>
                    </ul>
                  </Card>

                  <Card className="p-4">
                    <h4 className="font-semibold flex items-center gap-2 mb-3">
                      <BarChart3 className="w-4 h-4 text-green-600" />
                      Key Variables We Model
                    </h4>
                    <ul className="space-y-2 text-sm">
                      <li>• <strong>Market Conditions:</strong> Economic growth, inflation, currency fluctuations</li>
                      <li>• <strong>Partner Behavior:</strong> Performance variations, compliance rates, payment delays</li>
                      <li>• <strong>Regulatory Changes:</strong> New compliance requirements, legal modifications</li>
                      <li>• <strong>Competitive Landscape:</strong> New entrants, pricing pressure, market share shifts</li>
                    </ul>
                  </Card>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Simulation Process in PANDORA</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                      <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                      <div>
                        <strong>Parameter Definition:</strong> We define probability distributions for key variables 
                        (revenue growth rates, compliance scores, market penetration rates, etc.)
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                      <div className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                      <div>
                        <strong>Random Sampling:</strong> For each simulation run, we randomly sample values from 
                        these distributions to create a unique scenario
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                      <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                      <div>
                        <strong>Outcome Calculation:</strong> We calculate the resulting performance metrics 
                        (revenue, compliance scores, ROI) for each scenario
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
                      <div className="w-6 h-6 bg-orange-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
                      <div>
                        <strong>Statistical Analysis:</strong> After running 10,000+ simulations, we analyze the 
                        distribution of outcomes to provide confidence intervals and risk assessments
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold mb-2">Why Monte Carlo for Licensing Agreements?</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Handles Uncertainty:</strong> Licensing agreements involve many uncertain variables. 
                      Monte Carlo helps quantify this uncertainty rather than relying on single-point estimates.
                    </div>
                    <div>
                      <strong>Risk Quantification:</strong> Provides probability distributions for outcomes, 
                      allowing you to understand not just expected returns but also potential risks.
                    </div>
                    <div>
                      <strong>Scenario Planning:</strong> Helps identify which combinations of factors lead to 
                      best/worst outcomes, enabling better strategic planning.
                    </div>
                    <div>
                      <strong>Confidence Levels:</strong> Generates confidence intervals (e.g., "90% confident 
                      revenue will be between $300K-$500K") rather than false precision.
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t">
                  <Button onClick={() => setShowMonteCarloModal(false)}>
                    Close
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
