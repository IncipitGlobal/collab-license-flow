
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  TrendingDown,
  Target,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  DollarSign,
  Users,
  Globe,
  Calendar,
  Lightbulb,
  Download,
  RefreshCw
} from 'lucide-react';

interface ScenarioResultsProps {
  scenario: any;
  parameters: any;
  onComplete: () => void;
  isAnalyzing: boolean;
}

export const ScenarioSimulationResults: React.FC<ScenarioResultsProps> = ({ 
  scenario, 
  parameters, 
  onComplete,
  isAnalyzing 
}) => {
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (isAnalyzing) {
      setShowResults(false);
      setAnalysisProgress(0);
      
      const interval = setInterval(() => {
        setAnalysisProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setShowResults(true);
            return 100;
          }
          return prev + 10;
        });
      }, 300);

      return () => clearInterval(interval);
    }
  }, [isAnalyzing]);

  const mockResults = {
    optimistic: {
      revenue: '$425,000',
      growth: '+45%',
      roi: '275%',
      risk: 'Low',
      probability: '25%',
      timeline: '8 months'
    },
    realistic: {
      revenue: '$348,000',
      growth: '+22%',
      roi: '185%',
      risk: 'Medium',
      probability: '50%',
      timeline: '12 months'
    },
    pessimistic: {
      revenue: '$289,000',
      growth: '+2%',
      roi: '95%',
      risk: 'High',
      probability: '25%',
      timeline: '18 months'
    }
  };

  const recommendations = [
    {
      type: 'opportunity',
      title: 'Territory Expansion Opportunity',
      description: 'Analysis shows 78% success probability for European market entry',
      impact: 'High',
      effort: 'Medium'
    },
    {
      type: 'risk',
      title: 'Regulatory Compliance Risk',
      description: 'New regulations may impact operations in 3 territories',
      impact: 'Medium',
      effort: 'Low'
    },
    {
      type: 'optimization',
      title: 'Resource Allocation Optimization',
      description: 'Redistribute 15% of resources to high-performing assets',
      impact: 'Medium',
      effort: 'Low'
    }
  ];

  if (isAnalyzing || !showResults) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCw className={`w-5 h-5 text-blue-600 ${isAnalyzing ? 'animate-spin' : ''}`} />
            AI Analysis in Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Processing scenario: {scenario?.name || 'Market Expansion'}</span>
              <span>{analysisProgress}%</span>
            </div>
            <Progress value={analysisProgress} className="h-2" />
          </div>
          
          <div className="space-y-2 text-sm text-muted-foreground">
            {analysisProgress >= 20 && <div>✓ Loading parameters and constraints</div>}
            {analysisProgress >= 40 && <div>✓ Running Monte Carlo simulations</div>}
            {analysisProgress >= 60 && <div>✓ Analyzing market conditions</div>}
            {analysisProgress >= 80 && <div>✓ Generating predictive models</div>}
            {analysisProgress >= 100 && <div>✓ Finalizing recommendations</div>}
          </div>

          {analysisProgress >= 100 && (
            <div className="pt-4 border-t">
              <p className="text-sm text-green-600 font-medium">Analysis completed successfully!</p>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Scenario Analysis Complete
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            AI analysis of "{scenario?.name || 'Market Expansion'}" scenario with {Object.keys(parameters || {}).length} parameters
          </p>
        </CardHeader>
      </Card>

      <Tabs defaultValue="outcomes" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="outcomes">Scenario Outcomes</TabsTrigger>
          <TabsTrigger value="comparison">Comparative Analysis</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
          <TabsTrigger value="details">Detailed Metrics</TabsTrigger>
        </TabsList>

        <TabsContent value="outcomes" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(mockResults).map(([scenario, data]) => (
              <Card key={scenario} className={`relative overflow-hidden ${
                scenario === 'optimistic' ? 'border-green-200 bg-green-50' :
                scenario === 'realistic' ? 'border-blue-200 bg-blue-50' :
                'border-orange-200 bg-orange-50'
              }`}>
                <div className={`absolute top-0 left-0 right-0 h-1 ${
                  scenario === 'optimistic' ? 'bg-green-500' :
                  scenario === 'realistic' ? 'bg-blue-500' : 'bg-orange-500'
                }`} />
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="capitalize">{scenario} Scenario</span>
                    <Badge variant="outline">{data.probability}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className={`text-2xl font-bold ${
                        scenario === 'optimistic' ? 'text-green-600' :
                        scenario === 'realistic' ? 'text-blue-600' : 'text-orange-600'
                      }`}>
                        {data.revenue}
                      </div>
                      <div className="text-xs text-muted-foreground">Revenue</div>
                    </div>
                    <div className="text-center">
                      <div className={`text-2xl font-bold ${
                        scenario === 'optimistic' ? 'text-green-600' :
                        scenario === 'realistic' ? 'text-blue-600' : 'text-orange-600'
                      }`}>
                        {data.growth}
                      </div>
                      <div className="text-xs text-muted-foreground">Growth</div>
                    </div>
                    <div className="text-center">
                      <div className={`text-xl font-bold ${
                        scenario === 'optimistic' ? 'text-green-600' :
                        scenario === 'realistic' ? 'text-blue-600' : 'text-orange-600'
                      }`}>
                        {data.roi}
                      </div>
                      <div className="text-xs text-muted-foreground">ROI</div>
                    </div>
                    <div className="text-center">
                      <Badge variant={data.risk === 'Low' ? 'default' : data.risk === 'Medium' ? 'secondary' : 'destructive'}>
                        {data.risk}
                      </Badge>
                      <div className="text-xs text-muted-foreground mt-1">Risk Level</div>
                    </div>
                  </div>
                  <div className="pt-2 border-t text-center">
                    <div className="text-sm text-muted-foreground">Timeline: {data.timeline}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-purple-600" />
                Monte Carlo Analysis Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">10,000</div>
                  <div className="text-sm text-muted-foreground">Simulations Run</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">89%</div>
                  <div className="text-sm text-muted-foreground">Confidence Level</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">$348K</div>
                  <div className="text-sm text-muted-foreground">Expected Value</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">±15%</div>
                  <div className="text-sm text-muted-foreground">Variance Range</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Scenario Comparison Matrix</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Metric</th>
                      <th className="text-center p-2 text-green-600">Optimistic</th>
                      <th className="text-center p-2 text-blue-600">Realistic</th>
                      <th className="text-center p-2 text-orange-600">Pessimistic</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { metric: 'Revenue', optimistic: '$425,000', realistic: '$348,000', pessimistic: '$289,000' },
                      { metric: 'Growth Rate', optimistic: '+45%', realistic: '+22%', pessimistic: '+2%' },
                      { metric: 'ROI', optimistic: '275%', realistic: '185%', pessimistic: '95%' },
                      { metric: 'Market Share', optimistic: '12%', realistic: '8%', pessimistic: '5%' },
                      { metric: 'Partner Count', optimistic: '65', realistic: '52', pessimistic: '41' },
                      { metric: 'Time to Break-even', optimistic: '8 months', realistic: '12 months', pessimistic: '18 months' }
                    ].map((row, index) => (
                      <tr key={index} className="border-b">
                        <td className="p-2 font-medium">{row.metric}</td>
                        <td className="p-2 text-center text-green-600">{row.optimistic}</td>
                        <td className="p-2 text-center text-blue-600">{row.realistic}</td>
                        <td className="p-2 text-center text-orange-600">{row.pessimistic}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-6">
          <div className="space-y-4">
            {recommendations.map((rec, index) => (
              <Card key={index} className={`border-l-4 ${
                rec.type === 'opportunity' ? 'border-l-green-500 bg-green-50' :
                rec.type === 'risk' ? 'border-l-red-500 bg-red-50' :
                'border-l-blue-500 bg-blue-50'
              }`}>
                <CardContent className="pt-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        {rec.type === 'opportunity' && <TrendingUp className="w-5 h-5 text-green-600" />}
                        {rec.type === 'risk' && <AlertTriangle className="w-5 h-5 text-red-600" />}
                        {rec.type === 'optimization' && <Target className="w-5 h-5 text-blue-600" />}
                        <h4 className="font-medium">{rec.title}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground">{rec.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant={rec.impact === 'High' ? 'default' : 'secondary'}>
                        {rec.impact} Impact
                      </Badge>
                      <Badge variant="outline">
                        {rec.effort} Effort
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-6 h-6 text-purple-600 mt-1" />
                <div>
                  <h4 className="font-medium text-purple-900">AI Strategic Insight</h4>
                  <p className="text-sm text-purple-700 mt-1">
                    Based on the analysis, the realistic scenario offers the best balance of risk and reward. 
                    Consider implementing the territory expansion gradually while monitoring compliance requirements closely.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="details" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  Financial Projections
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Initial Investment</span>
                    <span className="text-sm font-medium">$125,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Break-even Point</span>
                    <span className="text-sm font-medium">12 months</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Net Present Value</span>
                    <span className="text-sm font-medium text-green-600">$1,245,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Internal Rate of Return</span>
                    <span className="text-sm font-medium text-green-600">185%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  Operational Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Team Size Required</span>
                    <span className="text-sm font-medium">15 people</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Implementation Time</span>
                    <span className="text-sm font-medium">6 months</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Resource Utilization</span>
                    <span className="text-sm font-medium">87%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Compliance Overhead</span>
                    <span className="text-sm font-medium">12%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <div className="flex justify-between pt-6 border-t">
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Analysis
          </Button>
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Schedule Review
          </Button>
        </div>
        <Button onClick={onComplete} className="bg-green-600 hover:bg-green-700">
          <CheckCircle className="w-4 h-4 mr-2" />
          Complete Analysis
        </Button>
      </div>
    </div>
  );
};
