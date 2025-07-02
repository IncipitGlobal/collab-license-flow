
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Target, 
  AlertTriangle, 
  CheckCircle,
  BarChart3,
  PieChart,
  Activity,
  Zap
} from 'lucide-react';

export interface ScenarioResultsProps {
  scenario: any;
  parameters: any;
  onComplete?: () => void;
  isAnalyzing?: boolean;
}

export const ScenarioSimulationResults: React.FC<ScenarioResultsProps> = ({ 
  scenario, 
  parameters, 
  onComplete,
  isAnalyzing = false 
}) => {
  if (isAnalyzing) {
    return (
      <Card className="text-center py-12">
        <CardContent>
          <Activity className="w-16 h-16 text-blue-500 mx-auto mb-4 animate-pulse" />
          <h3 className="text-lg font-medium mb-2">Running Analysis...</h3>
          <p className="text-muted-foreground mb-4">
            Processing {scenario?.name} scenario with your parameters
          </p>
          <Progress value={75} className="w-64 mx-auto" />
        </CardContent>
      </Card>
    );
  }

  const mockResults = {
    'revenue-optimization': {
      summary: {
        potentialIncrease: '32%',
        estimatedRevenue: '$485,000',
        confidenceLevel: '94%',
        implementationTime: '3-4 weeks'
      },
      recommendations: [
        { action: 'Increase royalty rate to 12%', impact: '+$45,000/year', confidence: 'High' },
        { action: 'Expand to 3 new territories', impact: '+$120,000/year', confidence: 'Medium' },
        { action: 'Optimize milestone structure', impact: '+$25,000/year', confidence: 'High' }
      ],
      risks: [
        { risk: 'Partner resistance to rate changes', probability: 'Medium', mitigation: 'Gradual implementation' },
        { risk: 'Market saturation in new territories', probability: 'Low', mitigation: 'Market research validation' }
      ]
    },
    'market-expansion': {
      summary: {
        potentialIncrease: '45%',
        estimatedRevenue: '$625,000',
        confidenceLevel: '87%',
        implementationTime: '6-8 weeks'
      },
      recommendations: [
        { action: 'Enter European markets', impact: '+$180,000/year', confidence: 'High' },
        { action: 'Localize compliance framework', impact: 'Required', confidence: 'High' },
        { action: 'Partner with local distributors', impact: '+$65,000/year', confidence: 'Medium' }
      ],
      risks: [
        { risk: 'Regulatory compliance complexity', probability: 'High', mitigation: 'Legal consultation' },
        { risk: 'Currency fluctuation exposure', probability: 'Medium', mitigation: 'Hedging strategies' }
      ]
    },
    'competitive-analysis': {
      summary: {
        potentialIncrease: '18%',
        estimatedRevenue: '$410,000',
        confidenceLevel: '91%',
        implementationTime: '2-3 weeks'
      },
      recommendations: [
        { action: 'Match competitor pricing model', impact: '+$35,000/year', confidence: 'High' },
        { action: 'Improve performance metrics', impact: '+$20,000/year', confidence: 'Medium' },
        { action: 'Enhance partnership terms', impact: '+$15,000/year', confidence: 'High' }
      ],
      risks: [
        { risk: 'Price war escalation', probability: 'Medium', mitigation: 'Value differentiation' },
        { risk: 'Partner satisfaction decline', probability: 'Low', mitigation: 'Communication strategy' }
      ]
    }
  };

  const results = mockResults[scenario?.id as keyof typeof mockResults] || mockResults['revenue-optimization'];

  return (
    <div className="space-y-6">
      {/* Results Summary */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-green-600" />
            Simulation Results Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{results.summary.potentialIncrease}</div>
              <div className="text-sm text-muted-foreground">Potential Increase</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{results.summary.estimatedRevenue}</div>
              <div className="text-sm text-muted-foreground">Estimated Revenue</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{results.summary.confidenceLevel}</div>
              <div className="text-sm text-muted-foreground">Confidence Level</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{results.summary.implementationTime}</div>
              <div className="text-sm text-muted-foreground">Implementation</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-600" />
            AI Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {results.recommendations.map((rec, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium">{rec.action}</h4>
                  <p className="text-sm text-green-600 font-medium">{rec.impact}</p>
                </div>
                <Badge variant={rec.confidence === 'High' ? 'default' : 'secondary'}>
                  {rec.confidence} Confidence
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Risk Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            Risk Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {results.risks.map((risk, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{risk.risk}</h4>
                  <Badge variant={risk.probability === 'High' ? 'destructive' : risk.probability === 'Medium' ? 'secondary' : 'outline'}>
                    {risk.probability} Risk
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  <strong>Mitigation:</strong> {risk.mitigation}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Comparison */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-purple-600" />
            Performance Comparison
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Current Performance</span>
                <span>100%</span>
              </div>
              <Progress value={100} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Projected Performance</span>
                <span className="text-green-600">+{results.summary.potentialIncrease}</span>
              </div>
              <Progress value={100 + parseInt(results.summary.potentialIncrease)} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {onComplete && (
        <div className="flex justify-center pt-4">
          <Button onClick={onComplete} className="bg-green-600 hover:bg-green-700">
            <CheckCircle className="w-4 h-4 mr-2" />
            Complete Analysis
          </Button>
        </div>
      )}
    </div>
  );
};
