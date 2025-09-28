import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { 
  Play, 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Target, 
  DollarSign,
  Globe,
  Zap,
  Brain,
  Settings,
  Eye,
  Download,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  Activity
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface InteractiveSandboxModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialScenario?: string;
}

export const InteractiveSandboxModal: React.FC<InteractiveSandboxModalProps> = ({ 
  open, 
  onOpenChange, 
  initialScenario = 'bull' 
}) => {
  const [activeScenario, setActiveScenario] = useState(initialScenario);
  const [sandboxConfig, setSandboxConfig] = useState({
    assetType: 'gaming',
    marketConditions: 50,
    riskTolerance: 30,
    timeHorizon: 12,
    investmentAmount: 100000,
    diversification: 60
  });
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<any>(null);
  const { toast } = useToast();

  const scenarios = {
    bull: {
      name: 'Bull Market Scenario',
      description: 'Optimistic market conditions with strong IP valuations',
      icon: TrendingUp,
      color: 'green',
      multiplier: 1.4
    },
    bear: {
      name: 'Bear Market Scenario', 
      description: 'Conservative market conditions with reduced valuations',
      icon: TrendingDown,
      color: 'red',
      multiplier: 0.7
    },
    competitive: {
      name: 'Competitive Analysis',
      description: 'Market analysis with competitive benchmarking',
      icon: Target,
      color: 'blue',
      multiplier: 1.0
    },
    revenue: {
      name: 'Revenue Projections',
      description: 'Detailed revenue forecasting and growth modeling',
      icon: DollarSign,
      color: 'purple',
      multiplier: 1.2
    }
  };

  const runSimulation = async () => {
    setIsRunning(true);
    
    // Simulate analysis
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const scenario = scenarios[activeScenario as keyof typeof scenarios];
    const baseReturn = sandboxConfig.investmentAmount * 0.08 * (sandboxConfig.timeHorizon / 12);
    const projectedReturn = baseReturn * scenario.multiplier * (sandboxConfig.marketConditions / 50);
    
    setResults({
      projectedReturn,
      riskScore: Math.max(1, Math.min(10, 10 - (sandboxConfig.riskTolerance / 10))),
      confidenceLevel: Math.min(95, 60 + sandboxConfig.diversification),
      timeToBreakeven: Math.max(3, 24 - sandboxConfig.marketConditions / 5),
      marketShare: Math.min(25, 5 + sandboxConfig.diversification / 10),
      competitiveAdvantage: scenario.multiplier > 1 ? 'Strong' : scenario.multiplier < 1 ? 'Weak' : 'Moderate'
    });
    
    setIsRunning(false);
    toast({
      title: "Simulation Complete",
      description: `${scenario.name} analysis has been completed with ${results?.confidenceLevel || 85}% confidence`,
    });
  };

  const renderScenarioSelector = () => (
    <div className="grid grid-cols-2 gap-4">
      {Object.entries(scenarios).map(([key, scenario]) => {
        const IconComponent = scenario.icon;
        return (
          <Card 
            key={key}
            className={`cursor-pointer transition-all hover:shadow-md ${
              activeScenario === key ? `ring-2 ring-${scenario.color}-500 bg-${scenario.color}-50` : ''
            }`}
            onClick={() => setActiveScenario(key)}
          >
            <CardContent className="pt-4">
              <div className="flex items-center gap-3 mb-2">
                <IconComponent className={`h-6 w-6 text-${scenario.color}-600`} />
                <h3 className="font-semibold">{scenario.name}</h3>
              </div>
              <p className="text-sm text-muted-foreground">{scenario.description}</p>
              {activeScenario === key && (
                <Badge className={`mt-2 bg-${scenario.color}-100 text-${scenario.color}-800`}>
                  Active
                </Badge>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );

  const renderConfiguration = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="assetType">Asset Type</Label>
          <Select value={sandboxConfig.assetType} onValueChange={(value) => setSandboxConfig(prev => ({ ...prev, assetType: value }))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="gaming">Gaming IP</SelectItem>
              <SelectItem value="entertainment">Entertainment Content</SelectItem>
              <SelectItem value="technology">Technology Patents</SelectItem>
              <SelectItem value="fashion">Fashion Brands</SelectItem>
              <SelectItem value="sports">Sports Licensing</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="investment">Investment Amount ($)</Label>
          <Input
            id="investment"
            type="number"
            value={sandboxConfig.investmentAmount}
            onChange={(e) => setSandboxConfig(prev => ({ ...prev, investmentAmount: parseInt(e.target.value) || 0 }))}
          />
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <Label>Market Conditions: {sandboxConfig.marketConditions}%</Label>
          <Slider
            value={[sandboxConfig.marketConditions]}
            onValueChange={([value]) => setSandboxConfig(prev => ({ ...prev, marketConditions: value }))}
            max={100}
            step={5}
            className="mt-2"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>Bearish</span>
            <span>Neutral</span>
            <span>Bullish</span>
          </div>
        </div>

        <div>
          <Label>Risk Tolerance: {sandboxConfig.riskTolerance}%</Label>
          <Slider
            value={[sandboxConfig.riskTolerance]}
            onValueChange={([value]) => setSandboxConfig(prev => ({ ...prev, riskTolerance: value }))}
            max={100}
            step={5}
            className="mt-2"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>Conservative</span>
            <span>Moderate</span>
            <span>Aggressive</span>
          </div>
        </div>

        <div>
          <Label>Time Horizon: {sandboxConfig.timeHorizon} months</Label>
          <Slider
            value={[sandboxConfig.timeHorizon]}
            onValueChange={([value]) => setSandboxConfig(prev => ({ ...prev, timeHorizon: value }))}
            min={6}
            max={60}
            step={6}
            className="mt-2"
          />
        </div>

        <div>
          <Label>Portfolio Diversification: {sandboxConfig.diversification}%</Label>
          <Slider
            value={[sandboxConfig.diversification]}
            onValueChange={([value]) => setSandboxConfig(prev => ({ ...prev, diversification: value }))}
            max={100}
            step={10}
            className="mt-2"
          />
        </div>
      </div>
    </div>
  );

  const renderResults = () => {
    if (!results) return null;

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-4 text-center">
              <DollarSign className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <div className="text-2xl font-bold text-green-600">
                ${results.projectedReturn.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Projected Return</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4 text-center">
              <Activity className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <div className="text-2xl font-bold">{results.riskScore}/10</div>
              <div className="text-sm text-muted-foreground">Risk Score</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4 text-center">
              <CheckCircle className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <div className="text-2xl font-bold">{results.confidenceLevel}%</div>
              <div className="text-sm text-muted-foreground">Confidence</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Time to Breakeven</span>
                <span className="font-medium">{results.timeToBreakeven} months</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Market Share Potential</span>
                <span className="font-medium">{results.marketShare}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Competitive Advantage</span>
                <Badge variant={results.competitiveAdvantage === 'Strong' ? 'default' : 'outline'}>
                  {results.competitiveAdvantage}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">ROI</span>
                <span className="font-medium text-green-600">
                  {((results.projectedReturn / sandboxConfig.investmentAmount) * 100).toFixed(1)}%
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Risk Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Market Risk</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-muted rounded">
                      <div className="h-full bg-yellow-500 rounded" style={{ width: '60%' }} />
                    </div>
                    <span className="text-sm">Medium</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Liquidity Risk</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-muted rounded">
                      <div className="h-full bg-green-500 rounded" style={{ width: '80%' }} />
                    </div>
                    <span className="text-sm">Low</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Technology Risk</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-muted rounded">
                      <div className="h-full bg-red-500 rounded" style={{ width: '40%' }} />
                    </div>
                    <span className="text-sm">High</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Revenue Projection Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 bg-muted/30 rounded flex items-center justify-center">
              <span className="text-muted-foreground">Interactive revenue timeline chart</span>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Play className="h-5 w-5" />
            Interactive Sandbox Environment
          </DialogTitle>
          <DialogDescription>
            Simulate market scenarios and analyze IP asset performance with AI-powered modeling
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="scenarios" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="scenarios">Scenarios</TabsTrigger>
            <TabsTrigger value="configuration">Configuration</TabsTrigger>
            <TabsTrigger value="analysis">AI Analysis</TabsTrigger>
            <TabsTrigger value="results">Results</TabsTrigger>
          </TabsList>

          <TabsContent value="scenarios" className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-4">Select Analysis Scenario</h3>
              {renderScenarioSelector()}
            </div>
            
            <div className="flex justify-end">
              <Button onClick={() => {
                const configTab = document.querySelector('[value="configuration"]') as HTMLElement;
                configTab?.click();
              }}>
                Configure Parameters
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="configuration" className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-4">Simulation Parameters</h3>
              {renderConfiguration()}
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => {
                const scenariosTab = document.querySelector('[value="scenarios"]') as HTMLElement;
                scenariosTab?.click();
              }}>
                Back to Scenarios
              </Button>
              <Button onClick={runSimulation} disabled={isRunning}>
                {isRunning ? (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    Running Analysis...
                  </>
                ) : (
                  <>
                    <Brain className="mr-2 h-4 w-4" />
                    Run AI Analysis
                  </>
                )}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-600" />
                  AI-Powered Market Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isRunning ? (
                  <div className="text-center py-8">
                    <RefreshCw className="h-12 w-12 mx-auto mb-4 text-purple-600 animate-spin" />
                    <h4 className="text-lg font-semibold mb-2">Analyzing Market Conditions</h4>
                    <p className="text-muted-foreground">
                      Our AI is processing {sandboxConfig.assetType} market data and running {scenarios[activeScenario as keyof typeof scenarios].name.toLowerCase()}...
                    </p>
                    <div className="mt-4 space-y-2">
                      <div className="text-sm text-muted-foreground">• Analyzing competitive landscape</div>
                      <div className="text-sm text-muted-foreground">• Processing historical data</div>
                      <div className="text-sm text-muted-foreground">• Calculating risk factors</div>
                      <div className="text-sm text-muted-foreground">• Generating projections</div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Settings className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h4 className="text-lg font-semibold mb-2">Ready for Analysis</h4>
                    <p className="text-muted-foreground mb-4">
                      Configure your parameters and run the AI analysis to see detailed projections
                    </p>
                    <Button onClick={runSimulation}>
                      <Play className="mr-2 h-4 w-4" />
                      Start Analysis
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="results" className="space-y-4">
            {results ? (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Analysis Results</h3>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Export Report
                    </Button>
                    <Button variant="outline" size="sm" onClick={runSimulation}>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Re-run Analysis
                    </Button>
                  </div>
                </div>
                {renderResults()}
              </>
            ) : (
              <Card>
                <CardContent className="pt-8 text-center">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h4 className="text-lg font-semibold mb-2">No Results Yet</h4>
                  <p className="text-muted-foreground mb-4">
                    Run the AI analysis to see detailed results and projections
                  </p>
                  <Button onClick={() => {
                    const configTab = document.querySelector('[value="configuration"]') as HTMLElement;
                    configTab?.click();
                  }}>
                    Go to Configuration
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        <div className="flex justify-end pt-4 border-t">
          <Button onClick={() => onOpenChange(false)}>
            Close Sandbox
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};