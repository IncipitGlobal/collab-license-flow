import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Brain, TrendingUp, AlertTriangle, DollarSign, Target, Lightbulb, Zap, Users } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';

export interface PANDORAAIAssistantProps {
  currentStep: number;
  pandoraData: PANDORAData;
  onSuggestionApply: (suggestion: string) => void;
}

export const PANDORAAIAssistant: React.FC<PANDORAAIAssistantProps> = ({
  currentStep,
  pandoraData,
  onSuggestionApply
}) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const getStepSpecificSuggestions = () => {
    switch (currentStep) {
      case 1:
        return [
          "Consider multi-asset bundling for higher licensing fees",
          "Add auto-renewal with performance milestones",
          "Include territory expansion triggers"
        ];
      case 2:
        return [
          "Add influencer parties for social media amplification",
          "Consider platform parties for direct distribution",
          "Implement AI-scored contribution indices for fair revenue splits"
        ];
      case 3:
        return [
          "Upload multiple asset types for composite licensing",
          "Add technical format specifications for each asset",
          "Consider contributor tracking for complex works"
        ];
      case 11:
        return [
          "Set resale royalty at 5-10% for secondary market capture",
          "Restrict resales in high-piracy territories",
          "Enable NFT-style authenticity verification"
        ];
      case 12:
        return [
          "Create tiered royalty structures by distribution level",
          "Implement automated SKU tracking for each territory",
          "Set up real-time reconciliation with major platforms"
        ];
      case 18:
        return [
          "Performance Dashboard is now active and tracking KPIs",
          "Monitor territory performance heatmaps",
          "Track fan engagement metrics across platforms"
        ];
      case 19:
        return [
          "Audit Trail is logging all agreement changes",
          "Review immutable transaction history",
          "Set up automated compliance reporting"
        ];
      case 20:
        return [
          "Amendment Engine enables controlled changes",
          "Version control with digital re-signing",
          "Automated conflict detection for amendments"
        ];
      default:
        return [
          "Ensure all mandatory fields are completed",
          "Review terms for potential conflicts",
          "Consider adding performance incentives"
        ];
    }
  };

  const getRiskAssessment = () => {
    let riskFactors = [];
    
    if (!pandoraData.parties || pandoraData.parties.length < 2) {
      riskFactors.push("Insufficient parties defined");
    }
    
    if (pandoraData.royaltyRate && pandoraData.royaltyRate > 25) {
      riskFactors.push("Very high royalty rate may impact performance");
    }
    
    if (!pandoraData.territories || pandoraData.territories.length === 0) {
      riskFactors.push("No territories specified");
    }

    if (pandoraData.assets && pandoraData.assets.length > 5) {
      riskFactors.push("Complex multi-asset agreement - ensure proper attribution");
    }

    if (pandoraData.parties?.some(p => p.role === 'influencer') && !pandoraData.parties?.some(p => p.role === 'platform')) {
      riskFactors.push("Influencer without platform integration");
    }

    return riskFactors;
  };

  const getPerformancePrediction = () => {
    const baseRevenue = 150000; // Higher base for multi-token agreements
    const territoryMultiplier = (pandoraData.territories?.length || 1) * 0.9;
    const assetMultiplier = (pandoraData.assets?.length || 1) * 1.2;
    const partyMultiplier = (pandoraData.parties?.length || 2) * 0.8;
    const royaltyRate = pandoraData.royaltyRate || 12;
    
    const projectedRevenue = baseRevenue * territoryMultiplier * assetMultiplier * partyMultiplier;
    const projectedRoyalties = projectedRevenue * (royaltyRate / 100);
    
    return {
      projectedRevenue,
      projectedRoyalties,
      confidence: Math.max(65, 95 - (getRiskAssessment().length * 8)),
      assetBonus: assetMultiplier > 1 ? ((assetMultiplier - 1) * 100).toFixed(0) + '% multi-asset bonus' : null
    };
  };

  const getTokenRuleComplexity = () => {
    const assetCount = pandoraData.assets?.length || 0;
    const partyCount = pandoraData.parties?.length || 0;
    const territoryCount = pandoraData.territories?.length || 0;
    
    const complexity = assetCount * partyCount * territoryCount;
    
    if (complexity > 100) return { level: 'High', color: 'text-red-600', desc: 'Complex token rule matrix' };
    if (complexity > 25) return { level: 'Medium', color: 'text-yellow-600', desc: 'Moderate complexity' };
    return { level: 'Low', color: 'text-green-600', desc: 'Simple structure' };
  };

  const handleRunAnalysis = async () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsAnalyzing(false);
  };

  const suggestions = getStepSpecificSuggestions();
  const riskFactors = getRiskAssessment();
  const prediction = getPerformancePrediction();
  const tokenComplexity = getTokenRuleComplexity();

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-purple-600" />
          PANDORA AI Assistant
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Risk Assessment */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-orange-600" />
            <span className="font-medium">Risk Assessment</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm">Overall Risk</span>
              <Badge variant={pandoraData.aiRiskScore! <= 3 ? "default" : pandoraData.aiRiskScore! <= 7 ? "secondary" : "destructive"}>
                {pandoraData.aiRiskScore}/10
              </Badge>
            </div>
            {riskFactors.length > 0 && (
              <div className="space-y-1">
                {riskFactors.map((factor, index) => (
                  <p key={index} className="text-xs text-orange-600">
                    • {factor}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>

        <Separator />

        {/* Token Rule Complexity */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-4 h-4 text-purple-600" />
            <span className="font-medium">Token Complexity</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Complexity Level:</span>
              <Badge variant="outline" className={tokenComplexity.color}>
                {tokenComplexity.level}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">{tokenComplexity.desc}</p>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="text-center p-1 bg-gray-50 rounded">
                <div className="font-medium">{pandoraData.assets?.length || 0}</div>
                <div>Assets</div>
              </div>
              <div className="text-center p-1 bg-gray-50 rounded">
                <div className="font-medium">{pandoraData.parties?.length || 0}</div>
                <div>Parties</div>
              </div>
              <div className="text-center p-1 bg-gray-50 rounded">
                <div className="font-medium">{pandoraData.territories?.length || 0}</div>
                <div>Territories</div>
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Performance Prediction */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-green-600" />
            <span className="font-medium">Performance Forecast</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Projected Revenue:</span>
              <span className="font-medium">${prediction.projectedRevenue.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Est. Royalties:</span>
              <span className="font-medium text-green-600">${prediction.projectedRoyalties.toLocaleString()}</span>
            </div>
            {prediction.assetBonus && (
              <div className="flex justify-between">
                <span>Multi-Asset Bonus:</span>
                <span className="font-medium text-blue-600">{prediction.assetBonus}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Confidence:</span>
              <Badge variant="outline">{prediction.confidence}%</Badge>
            </div>
          </div>
        </div>

        <Separator />

        {/* Module Status */}
        {(pandoraData.moduleStates?.performanceDashboard || pandoraData.moduleStates?.auditTrail || pandoraData.moduleStates?.amendmentEngine) && (
          <>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-4 h-4 text-blue-600" />
                <span className="font-medium">Active Modules</span>
              </div>
              <div className="space-y-1 text-xs">
                {pandoraData.moduleStates?.performanceDashboard && (
                  <div className="flex items-center gap-2 text-green-600">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    Performance Dashboard Active
                  </div>
                )}
                {pandoraData.moduleStates?.auditTrail && (
                  <div className="flex items-center gap-2 text-blue-600">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    Audit Trail Logging
                  </div>
                )}
                {pandoraData.moduleStates?.amendmentEngine && (
                  <div className="flex items-center gap-2 text-purple-600">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                    Amendment Engine Ready
                  </div>
                )}
              </div>
            </div>
            <Separator />
          </>
        )}

        {/* Step-Specific Suggestions */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="w-4 h-4 text-yellow-600" />
            <span className="font-medium">Smart Suggestions</span>
          </div>
          <div className="space-y-2">
            {suggestions.map((suggestion, index) => (
              <div key={index} className="p-2 bg-blue-50 rounded-lg">
                <p className="text-xs text-blue-800 mb-2">{suggestion}</p>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-6 text-xs"
                  onClick={() => onSuggestionApply(suggestion)}
                >
                  Apply
                </Button>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* AI Analysis Button */}
        <Button
          onClick={handleRunAnalysis}
          disabled={isAnalyzing}
          className="w-full"
          variant="outline"
        >
          <Brain className="w-4 h-4 mr-2" />
          {isAnalyzing ? 'Analyzing Multi-Token Structure...' : 'Run PANDORA AI Analysis'}
        </Button>
      </CardContent>
    </Card>
  );
};
