import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { agreementData, salesVolume, marketGrowth } = await req.json();
    
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    console.log('AI Scenario Simulation started', { 
      salesVolume, 
      marketGrowth, 
      royaltyRate: agreementData.royaltyRate 
    });
    
    const prompt = `You are an expert IP licensing and royalty analyst. Analyze this licensing agreement and provide detailed scenario forecasts.

Agreement Details:
- Agreement Type: ${agreementData.agreementType || 'Standard Licensing'}
- Royalty Rate: ${agreementData.royaltyRate || 5}%
- Territories: ${agreementData.territories?.join(', ') || 'Not specified'}
- Payment Frequency: ${agreementData.paymentFrequency || 'Quarterly'}
- Minimum Guarantee: $${agreementData.minimumGuarantee || 0}
- IP Assets: ${agreementData.selectedAssets?.length || 0} assets

Market Inputs:
- Projected Annual Sales Volume: ${salesVolume} units
- Market Growth Rate: ${marketGrowth}%

Provide a comprehensive analysis with:
1. THREE revenue scenarios (Conservative, Expected, Optimistic) with realistic revenue projections and probability percentages
2. FIVE specific, actionable optimization recommendations to improve the agreement
3. Key risk factors to consider

Format your response as JSON:
{
  "scenarios": [
    {
      "name": "Conservative",
      "revenue": number (realistic conservative revenue estimate),
      "probability": number (percentage 0-100),
      "description": "Brief explanation of why this scenario might occur"
    },
    {
      "name": "Expected", 
      "revenue": number (most likely revenue outcome),
      "probability": number (percentage 0-100),
      "description": "Brief explanation of baseline expectations"
    },
    {
      "name": "Optimistic",
      "revenue": number (best-case revenue projection),
      "probability": number (percentage 0-100),
      "description": "Brief explanation of optimal conditions"
    }
  ],
  "recommendations": [
    "Specific actionable recommendation 1",
    "Specific actionable recommendation 2",
    "Specific actionable recommendation 3",
    "Specific actionable recommendation 4",
    "Specific actionable recommendation 5"
  ],
  "riskFactors": [
    "Risk factor 1",
    "Risk factor 2",
    "Risk factor 3"
  ]
}`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { 
            role: 'system', 
            content: 'You are an expert IP licensing and royalty analyst with 20+ years of experience in revenue modeling, contract optimization, and market analysis. Always provide realistic, data-driven insights.' 
          },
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
          JSON.stringify({ error: 'Rate limit exceeded. Please try again in a moment.' }), 
          {
            status: 429,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'AI credits exhausted. Please add credits to continue.' }), 
          {
            status: 402,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          }
        );
      }

      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = JSON.parse(data.choices[0].message.content);

    console.log('AI Scenario Simulation completed successfully');

    return new Response(JSON.stringify(aiResponse), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('AI simulation error:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Unknown error occurred' 
      }), 
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
