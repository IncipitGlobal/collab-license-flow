import "https://deno.land/x/xhr@0.1.0/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface KnowledgeDocument {
  id: string;
  title: string;
  content: string;
  category: string;
  keywords: string[];
}

// Platform knowledge base documents
const knowledgeBase: KnowledgeDocument[] = [
  {
    id: 'agreements-overview',
    title: 'Agreements Overview',
    content: 'The Agreements module allows you to create, manage, and track licensing agreements. You can use templates, collaborate with multiple parties, and track version history. Agreement templates include Brand Licensing, Software Licensing, Music Licensing, Copyright Assignment, and more.',
    category: 'licensing',
    keywords: ['agreements', 'licensing', 'templates', 'contracts']
  },
  {
    id: 'smart-licensing',
    title: 'Smart Licensing Agreements (SLA)',
    content: 'Smart Licensing Agreements provide a 15-step guided workflow to create comprehensive IP licensing agreements. Features include real-time collaborative editing, multi-party approval workflows, digital signatures, automated reminders, and AI-powered scenario simulation. The SLA builder includes Entity Management, IP Asset Management, Territory & Market configuration, Financial Terms, Payment Terms, and more.',
    category: 'licensing',
    keywords: ['SLA', 'smart licensing', 'collaborative', 'signatures', 'approval']
  },
  {
    id: 'royalty-management',
    title: 'Royalty Management',
    content: 'RoyalFin is the royalty management module for tracking, calculating, and distributing royalty payments. It supports various royalty structures including fixed rates, tiered rates, percentage-based on gross or net revenue. Features include payment scheduling, financial analytics, predictive insights, and automated statement generation.',
    category: 'royalfin',
    keywords: ['royalty', 'payments', 'revenue', 'calculations', 'statements']
  },
  {
    id: 'approval-workflows',
    title: 'Approval Workflows',
    content: 'The approval workflow system enables multi-party document approval with real-time status updates. Participants can approve or reject with comments. The system sends automated notifications and tracks approval history. Access the Approval Dashboard to see pending and completed approvals.',
    category: 'workflows',
    keywords: ['approval', 'workflow', 'review', 'notifications', 'dashboard']
  },
  {
    id: 'digital-signatures',
    title: 'Digital Signatures',
    content: 'Digital signatures provide legally binding electronic signatures for agreements. The system supports draw, type, and upload signature methods. Signature reminders are automatically sent to pending signers. Once all parties sign, a verification certificate is generated with SHA-256 hash verification.',
    category: 'signatures',
    keywords: ['signatures', 'digital', 'certificate', 'verification', 'signing']
  },
  {
    id: 'pandora',
    title: 'PANDORA Agreement Builder',
    content: 'PANDORA is an advanced agreement builder with 24+ configurable steps for complex IP licensing scenarios. It includes IP Group Licensing, Usage Condition Triggers, Downstream Distribution, Legacy Asset Replacement, Performance Monitoring, and Comprehensive Analytics. PANDORA agreements can be saved as templates for reuse.',
    category: 'pandora',
    keywords: ['PANDORA', 'advanced', 'IP groups', 'triggers', 'monitoring']
  },
  {
    id: 'collaborative-editing',
    title: 'Collaborative Editing',
    content: 'Real-time collaborative editing allows multiple parties to work on the same agreement simultaneously. Features include presence indicators showing who is viewing or editing, field-level locking to prevent conflicts, step-level comments with @mentions, and version history with diff comparison.',
    category: 'collaboration',
    keywords: ['collaboration', 'real-time', 'editing', 'presence', 'comments']
  },
  {
    id: 'analytics-reporting',
    title: 'Analytics & Reporting',
    content: 'The analytics module provides insights into agreement performance, royalty earnings, and compliance status. Generate custom reports including royalty statements, revenue forecasts, and compliance reports. Export reports as PDF or CSV.',
    category: 'analytics',
    keywords: ['analytics', 'reports', 'insights', 'forecasting', 'compliance']
  },
  {
    id: 'notifications',
    title: 'Notification System',
    content: 'The notification system keeps you informed about important events. Configure notification preferences for violations, approvals, signatures, and mentions. Supports email notifications with customizable frequency and quiet hours.',
    category: 'notifications',
    keywords: ['notifications', 'alerts', 'email', 'preferences', 'quiet hours']
  },
  {
    id: 'ip-yield-hub',
    title: 'IP Yield Hub',
    content: 'IP Yield Hub is a marketplace for IP assets. Features include IPX for token exchange, Prism for portfolio management, and a marketplace for discovering and licensing IP assets. The hub connects IP owners with potential licensees.',
    category: 'marketplace',
    keywords: ['IPX', 'marketplace', 'tokens', 'portfolio', 'prism']
  }
];

// Simple semantic similarity using keyword matching and text overlap
function calculateSimilarity(query: string, doc: KnowledgeDocument): number {
  const queryLower = query.toLowerCase();
  const queryWords = queryLower.split(/\s+/).filter(w => w.length > 2);
  
  let score = 0;
  
  // Check keyword matches (highest weight)
  for (const keyword of doc.keywords) {
    if (queryLower.includes(keyword.toLowerCase())) {
      score += 10;
    }
    for (const word of queryWords) {
      if (keyword.toLowerCase().includes(word) || word.includes(keyword.toLowerCase())) {
        score += 5;
      }
    }
  }
  
  // Check title matches
  const titleLower = doc.title.toLowerCase();
  for (const word of queryWords) {
    if (titleLower.includes(word)) {
      score += 8;
    }
  }
  
  // Check content matches
  const contentLower = doc.content.toLowerCase();
  for (const word of queryWords) {
    if (contentLower.includes(word)) {
      score += 2;
    }
  }
  
  // Category bonus
  if (queryLower.includes(doc.category)) {
    score += 5;
  }
  
  return score;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { query, limit = 5 } = await req.json();

    if (!query || typeof query !== 'string') {
      return new Response(
        JSON.stringify({ success: false, error: 'Query is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Semantic search query:', query);

    // Calculate similarity scores and sort
    const scoredDocs = knowledgeBase
      .map(doc => ({
        ...doc,
        score: calculateSimilarity(query, doc)
      }))
      .filter(doc => doc.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    // Format results
    const results = scoredDocs.map(doc => ({
      id: doc.id,
      title: doc.title,
      content: doc.content,
      category: doc.category,
      relevance: doc.score
    }));

    console.log(`Found ${results.length} relevant documents`);

    return new Response(
      JSON.stringify({ 
        success: true, 
        results,
        query,
        totalResults: results.length
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Semantic search error:', error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
