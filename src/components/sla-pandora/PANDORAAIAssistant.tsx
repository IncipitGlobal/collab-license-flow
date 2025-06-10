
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
      case 6:
        return [
          "Enable ACH payments for faster processing",
          "Set up automated royalty distribution",
          "Configure bank account verification"
        ];
      case 12:
        return [
          "Add Amazon and eBay for broad market reach",
          "Configure SKU tracking for secondary sales",
          "Set up platform URL integration"
        ];
      case 16:
        return [
          "Verify all agreement data before tokenization",
          "Generate composite token with sub-IDs",
          "Enable compliance tracking post-tokenization"
        ];
      case 17:
        return [
          "Run AI scenario analysis for optimal terms",
          "Compare multiple deal structures",
          "Export performance projections"
        ];
      case 18:
        return [
          "Performance Dashboard is now active and tracking KPIs",
          "Monitor territory performance heatmaps",
          "Track fan engagement metrics across platforms"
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

    if (pandoraData.ipAssets && pandoraData.ipAssets.length > 5) {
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
    const assetMultiplier = (pandoraData.ipAssets?.length || 1) * 1.2;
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
    const assetCount = pandoraData.ipAssets?.length || 0;
    const partyCount = pandoraData.parties?.length || 0;
    const territoryCount = pandoraData.territories?.length || 0;
    
    const complexity = assetCount * partyCount * territoryCount;
    
    if (complexity > 100) return { level: 'High', color: 'text-red-600', desc: 'Complex token rule matrix' };
    if (complexity > 25) return { level: 'Medium', color: 'text-yellow-600', desc: 'Moderate complexity' };
    return { level: 'Low', color: 'text-green-600', desc: 'Simple structure' };
  };

  const suggestions = getStepSpecificSuggestions();

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-purple-600" />
          PANDORA AI Assistant
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Smart Features Status */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-4 h-4 text-blue-600" />
            <span className="font-medium">Smart Features</span>
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span>Real-time Validation:</span>
              <Badge variant="default" className="text-xs">Active</Badge>
            </div>
            <div className="flex justify-between">
              <span>Conflict Detection:</span>
              <Badge variant="default" className="text-xs">Active</Badge>
            </div>
            <div className="flex justify-between">
              <span>AI Revenue Optimization:</span>
              <Badge variant="default" className="text-xs">Active</Badge>
            </div>
            <div className="flex justify-between">
              <span>Fan Engagement Tracking:</span>
              <Badge variant="default" className="text-xs">Active</Badge>
            </div>
          </div>
        </div>

        <Separator />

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
          onClick={() => setIsAnalyzing(!isAnalyzing)}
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
