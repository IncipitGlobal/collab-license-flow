import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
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
  Handshake
} from 'lucide-react';
import { useProjectAdvisor } from '@/hooks/useProjectAdvisor';

interface AIProjectAdvisorProps {
  project: {
    title: string;
    description?: string;
    project_type?: string;
    tags?: string[];
    budget?: { total?: number; currency?: string };
    territories?: string[];
  };
}

export const AIProjectAdvisor: React.FC<AIProjectAdvisorProps> = ({ project }) => {
  const { isAnalyzing, lastAnalysis, analyzeProject, getRoyaltyRecommendations, getCampaignStrategy, getTerritoryAnalysis, getPartnerMatching } = useProjectAdvisor();
  const [activeTab, setActiveTab] = useState('overview');

  const analysis = lastAnalysis?.analysis;

  const handleFullAnalysis = () => {
    analyzeProject(project, 'full');
  };

  const renderRoyaltySection = () => {
    const royalty = analysis?.royalty_recommendations;
    if (!royalty) return null;

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-4 w-4 text-success" />
                <span className="text-sm font-medium">Suggested Rate</span>
              </div>
              <p className="text-2xl font-bold text-primary">{royalty.suggested_rate}</p>
            </CardContent>
          </Card>
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-info" />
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
                  <CheckCircle className="h-3 w-3 text-success" />
                  {milestone}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="p-4 bg-success/10 dark:bg-success/30 rounded-lg">
          <h4 className="font-medium mb-1 text-success dark:text-success">Estimated ROI</h4>
          <p className="text-lg font-bold text-success">{campaign.estimated_roi}</p>
        </div>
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
          <div className="p-4 bg-info/10 dark:bg-info/30 rounded-lg">
            <h4 className="font-medium mb-2 text-info dark:text-info">Expansion Opportunities</h4>
            <div className="flex flex-wrap gap-2">
              {territory.expansion_opportunities.map((opp: string, i: number) => (
                <Badge key={i} variant="secondary">{opp}</Badge>
              ))}
            </div>
          </div>
        )}
        {territory.market_risks && (
          <div className="p-4 bg-warning/10 dark:bg-warning/30 rounded-lg">
            <h4 className="font-medium mb-2 text-warning dark:text-warning flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" /> Market Risks
            </h4>
            <ul className="space-y-1">
              {territory.market_risks.map((risk: string, i: number) => (
                <li key={i} className="text-sm text-warning dark:text-warning">• {risk}</li>
              ))}
            </ul>
          </div>
        )}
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
          <div className="p-4 bg-destructive/10 dark:bg-destructive/30 rounded-lg">
            <h4 className="font-medium mb-2 text-destructive dark:text-destructive">Red Flags to Watch</h4>
            <ul className="space-y-1">
              {partner.red_flags.map((flag: string, i: number) => (
                <li key={i} className="text-sm text-destructive dark:text-destructive">• {flag}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  const renderRiskSection = () => {
    const risk = analysis?.risk_assessment;
    if (!risk) return null;

    const riskColor = {
      low: 'text-success bg-success/10 dark:bg-success',
      medium: 'text-warning bg-warning/10 dark:bg-warning',
      high: 'text-destructive bg-destructive/10 dark:bg-destructive'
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
                  <AlertTriangle className="h-3 w-3 text-warning" />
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
                  <CheckCircle className="h-3 w-3 text-success" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        )}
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
            <CardTitle>AI Project Advisor</CardTitle>
          </div>
          {analysis?.confidence_score && (
            <Badge variant="secondary">
              {analysis.confidence_score}% Confidence
            </Badge>
          )}
        </div>
        <CardDescription>
          AI-powered recommendations for optimizing your licensing project
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!analysis ? (
          <div className="text-center py-8">
            <Sparkles className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-muted-foreground mb-4">
              Get AI-powered insights on royalty rates, campaign strategies, territories, and partners
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <Button onClick={handleFullAnalysis} disabled={isAnalyzing}>
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <BrainCircuit className="mr-2 h-4 w-4" />
                    Full Analysis
                  </>
                )}
              </Button>
              <Button variant="outline" onClick={() => getRoyaltyRecommendations(project)} disabled={isAnalyzing}>
                <DollarSign className="mr-2 h-4 w-4" />
                Royalty Rates
              </Button>
              <Button variant="outline" onClick={() => getCampaignStrategy(project)} disabled={isAnalyzing}>
                <BarChart3 className="mr-2 h-4 w-4" />
                Campaign Strategy
              </Button>
            </div>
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
                Generated {lastAnalysis?.generated_at ? new Date(lastAnalysis.generated_at).toLocaleString() : 'now'}
              </span>
              <Button variant="outline" size="sm" onClick={handleFullAnalysis} disabled={isAnalyzing}>
                {isAnalyzing ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Refresh Analysis'}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
