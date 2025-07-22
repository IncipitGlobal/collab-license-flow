
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Bot, Lightbulb, TrendingUp, Target, MessageSquare, Sparkles, CheckCircle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface ProposalAIAssistantProps {
  onSuggestionApply: (suggestion: string) => void;
}

const ProposalAIAssistant: React.FC<ProposalAIAssistantProps> = ({ onSuggestionApply }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [suggestions, setSuggestions] = useState([
    {
      id: 1,
      type: 'content',
      icon: <Lightbulb className="w-4 h-4" />,
      title: 'Enhance Executive Summary',
      description: 'Add quantified business impact metrics to strengthen your value proposition',
      suggestion: 'Consider adding specific ROI percentages and market share growth projections to make your executive summary more compelling for C-level decision makers.',
      applied: false
    },
    {
      id: 2,
      type: 'strategy',
      icon: <Target className="w-4 h-4" />,
      title: 'Competitive Positioning',
      description: 'Highlight unique differentiators against market competitors',
      suggestion: 'Include a competitive analysis section showing how your solution outperforms alternatives in key metrics like cost efficiency and implementation speed.',
      applied: false
    },
    {
      id: 3,
      type: 'financial',
      icon: <TrendingUp className="w-4 h-4" />,
      title: 'Revenue Projections',
      description: 'Strengthen financial forecasts with industry benchmarks',
      suggestion: 'Base your revenue projections on industry growth rates and include sensitivity analysis to demonstrate financial robustness under different scenarios.',
      applied: false
    }
  ]);

  const handleGenerateContent = async () => {
    if (!userInput.trim()) {
      toast({
        title: "Input Required",
        description: "Please describe what you'd like help with for your proposal.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const newSuggestion = {
        id: suggestions.length + 1,
        type: 'custom',
        icon: <Sparkles className="w-4 h-4" />,
        title: 'AI Generated Content',
        description: 'Custom suggestion based on your input',
        suggestion: `Based on your request: "${userInput}", I recommend focusing on data-driven insights and specific measurable outcomes. Consider including case studies or testimonials that demonstrate proven success in similar scenarios.`,
        applied: false
      };
      
      setSuggestions(prev => [newSuggestion, ...prev]);
      setUserInput('');
      setIsGenerating(false);
      
      toast({
        title: "AI Suggestion Generated",
        description: "New content suggestion added to your list.",
      });
    }, 2000);
  };

  const handleApplySuggestion = (id: number, suggestion: string) => {
    setSuggestions(prev => 
      prev.map(s => s.id === id ? { ...s, applied: true } : s)
    );
    onSuggestionApply(suggestion);
    
    toast({
      title: "Suggestion Applied",
      description: "The AI recommendation has been integrated into your proposal.",
    });
  };

  const aiInsights = [
    {
      metric: "Engagement Score",
      value: "94%",
      trend: "up",
      description: "Your proposal shows high engagement potential"
    },
    {
      metric: "Clarity Index",
      value: "87%",
      trend: "up",
      description: "Content is clear and well-structured"
    },
    {
      metric: "Persuasion Rating",
      value: "91%",
      trend: "up",
      description: "Strong persuasive elements identified"
    }
  ];

  return (
    <div className="space-y-6">
      {/* AI Chat Interface */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Bot className="mr-2 h-5 w-5 text-blue-500" />
            AI Strategy Assistant
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea
              placeholder="Ask for content suggestions, strategy advice, or proposal improvements..."
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              className="min-h-[100px]"
            />
            <Button 
              onClick={handleGenerateContent}
              disabled={isGenerating}
              className="w-full bg-blue-500 hover:bg-blue-600"
            >
              {isGenerating ? (
                <>
                  <Bot className="mr-2 h-4 w-4 animate-spin" />
                  Generating Insights...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Get AI Suggestions
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* AI Performance Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="mr-2 h-5 w-5 text-green-500" />
            Proposal Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {aiInsights.map((insight, index) => (
              <div key={index} className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{insight.metric}</span>
                  <TrendingUp className="w-4 h-4 text-green-500" />
                </div>
                <div className="text-2xl font-bold text-blue-600 mb-1">{insight.value}</div>
                <p className="text-xs text-gray-600">{insight.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Suggestions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <MessageSquare className="mr-2 h-5 w-5 text-purple-500" />
            Smart Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {suggestions.map((suggestion) => (
              <div key={suggestion.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="p-1 bg-blue-100 rounded">
                      {suggestion.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">{suggestion.title}</h4>
                      <p className="text-xs text-gray-600">{suggestion.description}</p>
                    </div>
                  </div>
                  <Badge 
                    variant={suggestion.type === 'content' ? 'default' : 
                            suggestion.type === 'strategy' ? 'secondary' : 'outline'}
                    className="text-xs"
                  >
                    {suggestion.type}
                  </Badge>
                </div>
                
                <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">
                  {suggestion.suggestion}
                </p>
                
                <div className="flex justify-end">
                  {suggestion.applied ? (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Applied
                    </Badge>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleApplySuggestion(suggestion.id, suggestion.suggestion)}
                      className="text-blue-600 border-blue-600 hover:bg-blue-50"
                    >
                      Apply Suggestion
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProposalAIAssistant;
