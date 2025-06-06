
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Brain, TrendingUp, AlertTriangle, DollarSign, Target, Lightbulb } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';

interface SLAAIAssistantProps {
  currentStep: number;
  slaData: SLAData;
  onSuggestionApply: (suggestion: string) => void;
}

export const SLAAIAssistant: React.FC<SLAAIAssistantProps> = ({
  currentStep,
  slaData,
  onSuggestionApply
}) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const getStepSpecificSuggestions = () => {
    switch (currentStep) {
      case 1:
        return [
          "Consider adding auto-renewal clauses for long-term partnerships",
          "Include performance milestones to trigger agreement reviews",
          "Add territory expansion triggers for successful licensees"
        ];
      case 2:
        return [
          "Verify all entities through business registries",
          "Consider liability insurance requirements",
          "Add multi-signature approval workflows for changes"
        ];
      case 4:
        return [
          "High-GDP territories typically yield 15-25% higher royalties",
          "Consider phased territorial expansion based on performance",
          "Include local compliance requirements for each territory"
        ];
      case 5:
        return [
          "Industry average royalty rates: 5-15% for digital content",
          "Consider performance-based tier structures",
          "Add CPI escalation clauses for long-term agreements"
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
    
    if (!slaData.parties || slaData.parties.length < 2) {
      riskFactors.push("Insufficient parties defined");
    }
    
    if (slaData.royaltyRate && slaData.royaltyRate > 20) {
      riskFactors.push("High royalty rate may impact licensee performance");
    }
    
    if (!slaData.territories || slaData.territories.length === 0) {
      riskFactors.push("No territories specified");
    }

    return riskFactors;
  };

  const getPerformancePrediction = () => {
    const baseRevenue = 100000; // Mock base revenue
    const territoryMultiplier = (slaData.territories?.length || 1) * 0.8;
    const royaltyRate = slaData.royaltyRate || 10;
    
    const projectedRevenue = baseRevenue * territoryMultiplier;
    const projectedRoyalties = projectedRevenue * (royaltyRate / 100);
    
    return {
      projectedRevenue,
      projectedRoyalties,
      confidence: Math.max(60, 90 - (getRiskAssessment().length * 10))
    };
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

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-purple-600" />
          AI Assistant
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
              <Badge variant={slaData.aiRiskScore! <= 3 ? "default" : slaData.aiRiskScore! <= 7 ? "secondary" : "destructive"}>
                {slaData.aiRiskScore}/10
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
            <div className="flex justify-between">
              <span>Confidence:</span>
              <Badge variant="outline">{prediction.confidence}%</Badge>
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
          onClick={handleRunAnalysis}
          disabled={isAnalyzing}
          className="w-full"
          variant="outline"
        >
          <Brain className="w-4 h-4 mr-2" />
          {isAnalyzing ? 'Analyzing...' : 'Run AI Analysis'}
        </Button>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2 bg-gray-50 rounded">
            <div className="font-medium">Completion</div>
            <div>{Math.round((slaData.completedSteps.length / 12) * 100)}%</div>
          </div>
          <div className="p-2 bg-gray-50 rounded">
            <div className="font-medium">Territories</div>
            <div>{slaData.territories?.length || 0}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
