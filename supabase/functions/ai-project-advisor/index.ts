import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

interface ProjectData {
  title: string;
  description?: string;
  project_type?: string;
  tags?: string[];
  budget?: { total?: number; currency?: string };
  territories?: string[];
  target_audience?: string;
  ip_assets?: string[];
}

interface AnalysisRequest {
  project: ProjectData;
  analysis_type: 'full' | 'royalty_rates' | 'campaign_strategy' | 'territory_analysis' | 'partner_matching';
  model?: string;
  include_market_data?: boolean;
}

async function fetchMarketData(project: ProjectData): Promise<string> {
  const FIRECRAWL_API_KEY = Deno.env.get('FIRECRAWL_API_KEY');
  if (!FIRECRAWL_API_KEY) {
    console.log('Firecrawl not configured, skipping market data');
    return '';
  }

  try {
    const searchQuery = `${project.project_type || 'licensing'} royalty rates industry benchmarks ${project.tags?.join(' ') || ''} 2025 2026`;
    
    const response = await fetch('https://api.firecrawl.dev/v1/search', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${FIRECRAWL_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: searchQuery,
        limit: 3,
        scrapeOptions: { formats: ['markdown'] }
      }),
    });

    if (!response.ok) {
      console.error('Firecrawl search failed:', response.status);
      return '';
    }

    const data = await response.json();
    if (!data.data?.length) return '';

    const snippets = data.data
      .slice(0, 3)
      .map((r: any) => `Source: ${r.url}\n${(r.markdown || r.content || '').slice(0, 500)}`)
      .join('\n\n---\n\n');

    return `\n\n## REAL-TIME MARKET DATA (use this to inform your analysis):\n${snippets}`;
  } catch (error) {
    console.error('Market data fetch error:', error);
    return '';
  }
}

function buildSystemPrompt(): string {
  return `You are an expert licensing and brand partnership advisor with 20+ years of experience in IP licensing, co-branding campaigns, royalty negotiations, and market analysis.

Your expertise includes:
- Optimal royalty rate recommendations based on industry, territory, and deal structure
- Campaign strategy for merchandise, co-branding, and digital licensing
- Territory prioritization and market entry strategies
- Partner/licensee matching based on brand fit and market reach
- Risk assessment and deal structure optimization

When real-time market data is provided, incorporate it into your analysis for more accurate, current recommendations. Always cite sources when using market data.

Always provide data-driven, actionable recommendations with specific numbers and percentages where applicable.`;
}

function buildAnalysisPrompt(project: ProjectData, analysisType: string, marketData: string): string {
  const projectContext = `
Project: ${project.title}
Description: ${project.description || 'Not provided'}
Type: ${project.project_type || 'licensing'}
Tags: ${project.tags?.join(', ') || 'None'}
Budget: ${project.budget?.total ? `${project.budget.currency || 'USD'} ${project.budget.total}` : 'Not specified'}
Territories: ${project.territories?.join(', ') || 'Global'}
Target Audience: ${project.target_audience || 'General'}
IP Assets: ${project.ip_assets?.join(', ') || 'Not specified'}
${marketData}`;

  const formats: Record<string, string> = {
    full: `Analyze this licensing project and provide comprehensive recommendations:
${projectContext}

Provide analysis in this JSON format:
{
  "summary": "Brief executive summary (2-3 sentences)",
  "market_context": "Current market conditions and trends relevant to this project",
  "royalty_recommendations": {
    "suggested_rate": "X-Y%",
    "minimum_guarantee": "Suggested amount",
    "payment_structure": "quarterly/monthly/milestone-based",
    "rationale": "Why these rates",
    "market_benchmark": "How this compares to industry averages"
  },
  "campaign_strategy": {
    "recommended_type": "merchandise/co-branding/digital/hybrid",
    "timeline": "Suggested timeline",
    "key_milestones": ["milestone1", "milestone2"],
    "estimated_roi": "X-Y% expected return"
  },
  "territory_analysis": {
    "priority_markets": ["market1", "market2", "market3"],
    "expansion_opportunities": ["territory1", "territory2"],
    "market_risks": ["risk1", "risk2"]
  },
  "partner_recommendations": {
    "ideal_partner_profile": "Description of ideal licensee/partner",
    "suggested_categories": ["category1", "category2"],
    "red_flags": ["what to avoid"]
  },
  "risk_assessment": {
    "overall_risk": "low/medium/high",
    "key_risks": ["risk1", "risk2"],
    "mitigation_strategies": ["strategy1", "strategy2"]
  },
  "action_items": [
    {"priority": "high/medium/low", "action": "What to do", "timeline": "When"}
  ],
  "data_sources": ["sources used for market benchmarks"],
  "confidence_score": 85
}`,
    royalty_rates: `Analyze optimal royalty rates for this project:
${projectContext}

Provide royalty analysis in JSON format:
{
  "suggested_base_rate": "X%",
  "rate_range": {"min": "X%", "max": "Y%"},
  "tiered_structure": [{"threshold": "0-100K units", "rate": "X%"}, {"threshold": "100K-500K units", "rate": "Y%"}],
  "minimum_guarantee": {"amount": "X", "currency": "USD"},
  "payment_frequency": "quarterly/monthly",
  "industry_benchmarks": {"average": "X%", "top_performers": "Y%", "sources": ["source1"]},
  "negotiation_tips": ["tip1", "tip2"],
  "confidence_score": 85
}`,
    campaign_strategy: `Develop a campaign strategy for this licensing project:
${projectContext}

Provide campaign strategy in JSON format:
{
  "recommended_campaign_type": "merchandise/co-branding/digital/hybrid",
  "campaign_phases": [{"phase": "Phase name", "duration": "X weeks", "activities": ["activity1"], "budget_allocation": "X%"}],
  "target_channels": ["channel1", "channel2"],
  "key_success_metrics": ["metric1", "metric2"],
  "estimated_timeline": "X months",
  "projected_outcomes": {"revenue": "X", "brand_awareness": "Y%", "market_share": "Z%"},
  "creative_direction": "Brief on creative approach",
  "confidence_score": 85
}`,
    territory_analysis: `Analyze territory opportunities for this licensing project:
${projectContext}

Provide territory analysis in JSON format:
{
  "priority_markets": [{"territory": "Country/Region", "market_size": "X", "growth_rate": "Y%", "competition": "low/medium/high", "entry_strategy": "Brief strategy"}],
  "expansion_roadmap": [{"phase": 1, "territories": ["territory1"], "timeline": "Q1 2025", "investment_required": "X"}],
  "regulatory_considerations": [{"territory": "Name", "key_requirements": ["req1"]}],
  "localization_needs": ["need1", "need2"],
  "partner_landscape": {"key_players": ["player1"], "white_spaces": ["opportunity1"]},
  "confidence_score": 85
}`,
    partner_matching: `Identify ideal partners for this licensing project:
${projectContext}

Provide partner matching analysis in JSON format:
{
  "ideal_partner_profile": {"company_size": "small/medium/large/enterprise", "industry_focus": ["industry1"], "geographic_reach": ["region1"], "brand_values": ["value1"], "capabilities": ["capability1"]},
  "partner_categories": [{"category": "Category name", "fit_score": 85, "examples": ["example1"], "rationale": "Why this category"}],
  "evaluation_criteria": [{"criterion": "Name", "weight": "X%", "description": "What to look for"}],
  "red_flags": ["What to avoid in partners"],
  "outreach_strategy": "How to approach potential partners",
  "confidence_score": 85
}`
  };

  return formats[analysisType] || formats.full;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { project, analysis_type = 'full', model, include_market_data = true }: AnalysisRequest = await req.json();

    if (!project?.title) {
      return new Response(
        JSON.stringify({ error: 'Project title is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      return new Response(
        JSON.stringify({ error: 'AI service not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('AI Project Advisor analyzing:', project.title, 'Type:', analysis_type, 'Model:', model || 'default');

    // Fetch real-time market data if enabled
    const marketData = include_market_data ? await fetchMarketData(project) : '';

    const selectedModel = model || 'google/gemini-3-flash-preview';
    const prompt = buildAnalysisPrompt(project, analysis_type, marketData);

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: selectedModel,
        messages: [
          { role: 'system', content: buildSystemPrompt() },
          { role: 'user', content: prompt }
        ],
        response_format: { type: 'json_object' }
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);

      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'AI credits exhausted. Please add credits to continue.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = JSON.parse(data.choices[0].message.content);

    console.log('AI Project Advisor analysis completed successfully');

    return new Response(
      JSON.stringify({
        success: true,
        analysis_type,
        project_title: project.title,
        model_used: selectedModel,
        market_data_included: !!marketData,
        analysis: aiResponse,
        generated_at: new Date().toISOString()
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('AI Project Advisor error:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Analysis failed' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
