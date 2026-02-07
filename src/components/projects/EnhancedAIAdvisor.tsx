import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import {
  BrainCircuit,
  TrendingUp,
  Globe,
  Users,
  DollarSign,
  Target,
  AlertTriangle,
  CheckCircle,
  Loader2,
  Sparkles,
  BarChart3,
  MapPin,
  Handshake,
  Star,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  History,
  Zap
} from 'lucide-react';
import { useProjectAdvisor } from '@/hooks/useProjectAdvisor';
import { useAIAdvisorFeedback } from '@/hooks/useAIAdvisorFeedback';

interface EnhancedAIAdvisorProps {
  project: {
    id?: string;
    title: string;
    description?: string;
    project_type?: string;
    tags?: string[];
    budget?: { total?: number; currency?: string };
    territories?: string[];
  };
}

const AI_MODELS = [
  { value: 'google/gemini-3-flash-preview', label: 'Gemini 3 Flash (Fast)', description: 'Balanced speed and capability' },
  { value: 'google/gemini-2.5-flash', label: 'Gemini 2.5 Flash', description: 'Good multimodal + reasoning' },
  { value: 'google/gemini-2.5-pro', label: 'Gemini 2.5 Pro (Best)', description: 'Top-tier reasoning & analysis' },
  { value: 'openai/gpt-5-mini', label: 'GPT-5 Mini', description: 'Strong reasoning, lower cost' },
  { value: 'openai/gpt-5', label: 'GPT-5 (Premium)', description: 'Highest accuracy & nuance' },
];

export const EnhancedAIAdvisor: React.FC<EnhancedAIAdvisorProps> = ({ project }) => {
  const { isAnalyzing, lastAnalysis, analyzeProject } = useProjectAdvisor();
  const { submitFeedback, feedbackHistory, getFeedbackStats } = useAIAdvisorFeedback(project.id);
  
  const [selectedModel, setSelectedModel] = useState('google/gemini-3-flash-preview');
  const [activeTab, setActiveTab] = useState('overview');
  const [showFeedbackDialog, setShowFeedbackDialog] = useState(false);
  const [feedbackRating, setFeedbackRating] = useState<number>(0);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackCategory, setFeedbackCategory] = useState('');

  const analysis = lastAnalysis?.analysis;
  const stats = getFeedbackStats();

  const handleAnalysis = () => {
    analyzeProject(project, 'full');
  };

  const handleFeedbackSubmit = async () => {
    if (feedbackCategory && analysis) {
      await submitFeedback.mutateAsync({
        projectId: project.id,
        analysisType: 'full',
        modelUsed: selectedModel,
        recommendationCategory: feedbackCategory,
        recommendationContent: analysis[feedbackCategory] || {},
        feedbackRating: feedbackRating > 0 ? feedbackRating : undefined,
        feedbackText: feedbackText || undefined,
        wasApplied: false
      });
      setShowFeedbackDialog(false);
      setFeedbackRating(0);
      setFeedbackText('');
      setFeedbackCategory('');
    }
  };

  const renderFeedbackButton = (category: string) => (
    <div className="flex gap-1 mt-2">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => {
          setFeedbackCategory(category);
          setShowFeedbackDialog(true);
        }}
      >
        <MessageSquare className="h-3 w-3 mr-1" />
        Feedback
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => {
          submitFeedback.mutate({
            projectId: project.id,
            analysisType: 'full',
            modelUsed: selectedModel,
            recommendationCategory: category,
            recommendationContent: analysis?.[category] || {},
            wasApplied: true
          });
        }}
      >
        <ThumbsUp className="h-3 w-3 mr-1" />
        Applied
      </Button>
    </div>
  );

  const renderRoyaltySection = () => {
    const royalty = analysis?.royalty_recommendations;
    if (!royalty) return null;

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">Suggested Rate</span>
              </div>
              <p className="text-2xl font-bold text-primary">{royalty.suggested_rate}</p>
            </CardContent>
          </Card>
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium">Min Guarantee</span>
              </div>
              <p className="text-2xl font-bold text-primary">{royalty.minimum_guarantee}</p>
            </CardContent>
          </Card>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg">
          <h4 className="font-medium mb-2">Payment Structure</h4>
          <p className="text-sm text-muted-foreground">{royalty.payment_structure}</p>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg">
          <h4 className="font-medium mb-2">Rationale</h4>
          <p className="text-sm text-muted-foreground">{royalty.rationale}</p>
        </div>
        {renderFeedbackButton('royalty_recommendations')}
      </div>
    );
  };

  const renderCampaignSection = () => {
    const campaign = analysis?.campaign_strategy;
    if (!campaign) return null;

    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            {campaign.recommended_type}
          </Badge>
          <span className="text-sm text-muted-foreground">Recommended Campaign Type</span>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg">
          <h4 className="font-medium mb-2">Timeline</h4>
          <p className="text-sm text-muted-foreground">{campaign.timeline}</p>
        </div>
        {campaign.key_milestones && (
          <div className="p-4 bg-muted/30 rounded-lg">
            <h4 className="font-medium mb-2">Key Milestones</h4>
            <ul className="space-y-1">
              {campaign.key_milestones.map((milestone: string, i: number) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-3 w-3 text-green-600" />
                  {milestone}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="p-4 bg-green-50 dark:bg-green-950/30 rounded-lg">
          <h4 className="font-medium mb-1 text-green-700 dark:text-green-400">Estimated ROI</h4>
          <p className="text-lg font-bold text-green-600">{campaign.estimated_roi}</p>
        </div>
        {renderFeedbackButton('campaign_strategy')}
      </div>
    );
  };

  const renderTerritorySection = () => {
    const territory = analysis?.territory_analysis;
    if (!territory) return null;

    return (
      <div className="space-y-4">
        {territory.priority_markets && (
          <div className="p-4 bg-muted/30 rounded-lg">
            <h4 className="font-medium mb-2 flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Priority Markets
            </h4>
            <div className="flex flex-wrap gap-2">
              {territory.priority_markets.map((market: string, i: number) => (
                <Badge key={i} variant="outline">{market}</Badge>
              ))}
            </div>
          </div>
        )}
        {territory.expansion_opportunities && (
          <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
            <h4 className="font-medium mb-2 text-blue-700 dark:text-blue-400">Expansion Opportunities</h4>
            <div className="flex flex-wrap gap-2">
              {territory.expansion_opportunities.map((opp: string, i: number) => (
                <Badge key={i} variant="secondary">{opp}</Badge>
              ))}
            </div>
          </div>
        )}
        {territory.market_risks && (
          <div className="p-4 bg-amber-50 dark:bg-amber-950/30 rounded-lg">
            <h4 className="font-medium mb-2 text-amber-700 dark:text-amber-400 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" /> Market Risks
            </h4>
            <ul className="space-y-1">
              {territory.market_risks.map((risk: string, i: number) => (
                <li key={i} className="text-sm text-amber-600 dark:text-amber-400">• {risk}</li>
              ))}
            </ul>
          </div>
        )}
        {renderFeedbackButton('territory_analysis')}
      </div>
    );
  };

  const renderPartnerSection = () => {
    const partner = analysis?.partner_recommendations;
    if (!partner) return null;

    return (
      <div className="space-y-4">
        <div className="p-4 bg-muted/30 rounded-lg">
          <h4 className="font-medium mb-2 flex items-center gap-2">
            <Handshake className="h-4 w-4" /> Ideal Partner Profile
          </h4>
          <p className="text-sm text-muted-foreground">{partner.ideal_partner_profile}</p>
        </div>
        {partner.suggested_categories && (
          <div className="p-4 bg-muted/30 rounded-lg">
            <h4 className="font-medium mb-2">Suggested Categories</h4>
            <div className="flex flex-wrap gap-2">
              {partner.suggested_categories.map((cat: string, i: number) => (
                <Badge key={i} variant="secondary">{cat}</Badge>
              ))}
            </div>
          </div>
        )}
        {partner.red_flags && (
          <div className="p-4 bg-red-50 dark:bg-red-950/30 rounded-lg">
            <h4 className="font-medium mb-2 text-red-700 dark:text-red-400">Red Flags to Watch</h4>
            <ul className="space-y-1">
              {partner.red_flags.map((flag: string, i: number) => (
                <li key={i} className="text-sm text-red-600 dark:text-red-400">• {flag}</li>
              ))}
            </ul>
          </div>
        )}
        {renderFeedbackButton('partner_recommendations')}
      </div>
    );
  };

  const renderRiskSection = () => {
    const risk = analysis?.risk_assessment;
    if (!risk) return null;

    const riskColor = {
      low: 'text-green-600 bg-green-100 dark:bg-green-950',
      medium: 'text-amber-600 bg-amber-100 dark:bg-amber-950',
      high: 'text-red-600 bg-red-100 dark:bg-red-950'
    };

    return (
      <div className="space-y-4">
        <div className={`p-4 rounded-lg ${riskColor[risk.overall_risk as keyof typeof riskColor] || riskColor.medium}`}>
          <h4 className="font-medium mb-1">Overall Risk Level</h4>
          <p className="text-lg font-bold capitalize">{risk.overall_risk}</p>
        </div>
        {risk.key_risks && (
          <div className="p-4 bg-muted/30 rounded-lg">
            <h4 className="font-medium mb-2">Key Risks</h4>
            <ul className="space-y-1">
              {risk.key_risks.map((r: string, i: number) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <AlertTriangle className="h-3 w-3 text-amber-500" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        )}
        {risk.mitigation_strategies && (
          <div className="p-4 bg-muted/30 rounded-lg">
            <h4 className="font-medium mb-2">Mitigation Strategies</h4>
            <ul className="space-y-1">
              {risk.mitigation_strategies.map((s: string, i: number) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-3 w-3 text-green-500" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
        {renderFeedbackButton('risk_assessment')}
      </div>
    );
  };

  const renderActionItems = () => {
    const actions = analysis?.action_items;
    if (!actions?.length) return null;

    return (
      <div className="space-y-2">
        {actions.map((action: any, i: number) => (
          <div key={i} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
            <Badge variant={action.priority === 'high' ? 'destructive' : action.priority === 'medium' ? 'default' : 'secondary'} className="mt-0.5">
              {action.priority}
            </Badge>
            <div className="flex-1">
              <p className="text-sm font-medium">{action.action}</p>
              <p className="text-xs text-muted-foreground">{action.timeline}</p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BrainCircuit className="h-5 w-5 text-primary" />
            <CardTitle>Enhanced AI Project Advisor</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            {analysis?.confidence_score && (
              <Badge variant="secondary">
                {analysis.confidence_score}% Confidence
              </Badge>
            )}
            {feedbackHistory.length > 0 && (
              <Badge variant="outline" className="gap-1">
                <History className="h-3 w-3" />
                {feedbackHistory.length} analyses
              </Badge>
            )}
          </div>
        </div>
        <CardDescription>
          Multi-model AI-powered recommendations with feedback learning
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Model Selection */}
        <div className="flex items-center gap-4 mb-6 p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">AI Model:</span>
          </div>
          <Select value={selectedModel} onValueChange={setSelectedModel}>
            <SelectTrigger className="w-[280px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {AI_MODELS.map((model) => (
                <SelectItem key={model.value} value={model.value}>
                  <div>
                    <div className="font-medium">{model.label}</div>
                    <div className="text-xs text-muted-foreground">{model.description}</div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Feedback Stats */}
          {Number(stats.totalRecommendations) > 0 && (
            <div className="ml-auto flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-yellow-500" />
                <span>{stats.averageRating}/5</span>
              </div>
              <div className="flex items-center gap-1">
                <ThumbsUp className="h-4 w-4 text-green-500" />
                <span>{stats.applicationRate}% applied</span>
              </div>
            </div>
          )}
        </div>

        {!analysis ? (
          <div className="text-center py-8">
            <Sparkles className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-muted-foreground mb-4">
              Get AI-powered insights on royalty rates, campaign strategies, territories, and partners
            </p>
            <Button onClick={handleAnalysis} disabled={isAnalyzing}>
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing with {AI_MODELS.find(m => m.value === selectedModel)?.label}...
                </>
              ) : (
                <>
                  <BrainCircuit className="mr-2 h-4 w-4" />
                  Run Full Analysis
                </>
              )}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {analysis.summary && (
              <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
                <p className="text-sm">{analysis.summary}</p>
              </div>
            )}

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid grid-cols-5 w-full">
                <TabsTrigger value="royalty" className="text-xs">
                  <DollarSign className="h-3 w-3 mr-1" />
                  Royalty
                </TabsTrigger>
                <TabsTrigger value="campaign" className="text-xs">
                  <BarChart3 className="h-3 w-3 mr-1" />
                  Campaign
                </TabsTrigger>
                <TabsTrigger value="territory" className="text-xs">
                  <Globe className="h-3 w-3 mr-1" />
                  Territory
                </TabsTrigger>
                <TabsTrigger value="partner" className="text-xs">
                  <Users className="h-3 w-3 mr-1" />
                  Partners
                </TabsTrigger>
                <TabsTrigger value="risk" className="text-xs">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  Risk
                </TabsTrigger>
              </TabsList>

              <ScrollArea className="h-[400px] mt-4">
                <TabsContent value="royalty" className="mt-0">
                  {renderRoyaltySection()}
                </TabsContent>
                <TabsContent value="campaign" className="mt-0">
                  {renderCampaignSection()}
                </TabsContent>
                <TabsContent value="territory" className="mt-0">
                  {renderTerritorySection()}
                </TabsContent>
                <TabsContent value="partner" className="mt-0">
                  {renderPartnerSection()}
                </TabsContent>
                <TabsContent value="risk" className="mt-0">
                  {renderRiskSection()}
                </TabsContent>
              </ScrollArea>
            </Tabs>

            {analysis.action_items && (
              <>
                <Separator />
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    Recommended Actions
                  </h4>
                  {renderActionItems()}
                </div>
              </>
            )}

            <div className="flex justify-between items-center pt-4">
              <span className="text-xs text-muted-foreground">
                Generated {lastAnalysis?.generated_at ? new Date(lastAnalysis.generated_at).toLocaleString() : 'now'} using {AI_MODELS.find(m => m.value === selectedModel)?.label}
              </span>
              <Button variant="outline" size="sm" onClick={handleAnalysis} disabled={isAnalyzing}>
                {isAnalyzing ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Refresh Analysis'}
              </Button>
            </div>
          </div>
        )}

        {/* Feedback Dialog */}
        <Dialog open={showFeedbackDialog} onOpenChange={setShowFeedbackDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Rate This Recommendation</DialogTitle>
              <DialogDescription>
                Your feedback helps improve future recommendations
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <label className="text-sm font-medium">Rating</label>
                <div className="flex gap-2 mt-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Button
                      key={star}
                      variant={feedbackRating >= star ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFeedbackRating(star)}
                    >
                      <Star className={`h-4 w-4 ${feedbackRating >= star ? 'fill-current' : ''}`} />
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Additional Comments (Optional)</label>
                <Textarea
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="What could be improved?"
                  className="mt-2"
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowFeedbackDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleFeedbackSubmit} disabled={submitFeedback.isPending}>
                  {submitFeedback.isPending ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                  Submit Feedback
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};
