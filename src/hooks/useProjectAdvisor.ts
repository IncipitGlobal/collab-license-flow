import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface ProjectData {
  title: string;
  description?: string;
  project_type?: string;
  tags?: string[];
  budget?: {
    total?: number;
    currency?: string;
  };
  territories?: string[];
  target_audience?: string;
  ip_assets?: string[];
}

type AnalysisType = 'full' | 'royalty_rates' | 'campaign_strategy' | 'territory_analysis' | 'partner_matching';

interface AdvisorAnalysis {
  success: boolean;
  analysis_type: string;
  project_title: string;
  analysis: any;
  generated_at: string;
}

export const useProjectAdvisor = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [lastAnalysis, setLastAnalysis] = useState<AdvisorAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const analyzeProject = useCallback(async (
    project: ProjectData,
    analysisType: AnalysisType = 'full'
  ): Promise<AdvisorAnalysis | null> => {
    setIsAnalyzing(true);
    setError(null);

    try {
      const { data, error: fnError } = await supabase.functions.invoke('ai-project-advisor', {
        body: { project, analysis_type: analysisType }
      });

      if (fnError) {
        throw new Error(fnError.message);
      }

      if (!data.success) {
        throw new Error(data.error || 'Analysis failed');
      }

      setLastAnalysis(data);
      
      toast({
        title: "Analysis Complete",
        description: `AI advisor has analyzed "${project.title}" successfully.`
      });

      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to analyze project';
      setError(message);
      
      toast({
        title: "Analysis Failed",
        description: message,
        variant: "destructive"
      });
      
      return null;
    } finally {
      setIsAnalyzing(false);
    }
  }, [toast]);

  const getRoyaltyRecommendations = useCallback((project: ProjectData) => {
    return analyzeProject(project, 'royalty_rates');
  }, [analyzeProject]);

  const getCampaignStrategy = useCallback((project: ProjectData) => {
    return analyzeProject(project, 'campaign_strategy');
  }, [analyzeProject]);

  const getTerritoryAnalysis = useCallback((project: ProjectData) => {
    return analyzeProject(project, 'territory_analysis');
  }, [analyzeProject]);

  const getPartnerMatching = useCallback((project: ProjectData) => {
    return analyzeProject(project, 'partner_matching');
  }, [analyzeProject]);

  return {
    isAnalyzing,
    lastAnalysis,
    error,
    analyzeProject,
    getRoyaltyRecommendations,
    getCampaignStrategy,
    getTerritoryAnalysis,
    getPartnerMatching
  };
};
