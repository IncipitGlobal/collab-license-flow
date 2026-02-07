import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export interface AIFeedback {
  id: string;
  user_id: string;
  project_id: string | null;
  analysis_type: string;
  model_used: string;
  recommendation_category: string;
  recommendation_content: any;
  feedback_rating: number | null;
  feedback_text: string | null;
  was_applied: boolean;
  created_at: string;
  updated_at: string;
}

export const useAIAdvisorFeedback = (projectId?: string) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: feedbackHistory = [], isLoading } = useQuery({
    queryKey: ['ai-feedback', projectId],
    queryFn: async () => {
      if (!user?.id) return [];

      let query = supabase
        .from('ai_advisor_feedback')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (projectId) {
        query = query.eq('project_id', projectId);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as AIFeedback[];
    },
    enabled: !!user?.id
  });

  const submitFeedback = useMutation({
    mutationFn: async ({
      projectId,
      analysisType,
      modelUsed,
      recommendationCategory,
      recommendationContent,
      feedbackRating,
      feedbackText,
      wasApplied
    }: {
      projectId?: string;
      analysisType: string;
      modelUsed: string;
      recommendationCategory: string;
      recommendationContent: any;
      feedbackRating?: number;
      feedbackText?: string;
      wasApplied?: boolean;
    }) => {
      if (!user?.id) throw new Error('Not authenticated');

      const { data, error } = await supabase
        .from('ai_advisor_feedback')
        .insert({
          user_id: user.id,
          project_id: projectId,
          analysis_type: analysisType,
          model_used: modelUsed,
          recommendation_category: recommendationCategory,
          recommendation_content: recommendationContent,
          feedback_rating: feedbackRating,
          feedback_text: feedbackText,
          was_applied: wasApplied
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ai-feedback'] });
      toast({
        title: "Feedback Submitted",
        description: "Thank you for your feedback on this recommendation!"
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
    }
  });

  const updateFeedback = useMutation({
    mutationFn: async ({
      feedbackId,
      rating,
      text,
      wasApplied
    }: {
      feedbackId: string;
      rating?: number;
      text?: string;
      wasApplied?: boolean;
    }) => {
      const updates: any = { updated_at: new Date().toISOString() };
      if (rating !== undefined) updates.feedback_rating = rating;
      if (text !== undefined) updates.feedback_text = text;
      if (wasApplied !== undefined) updates.was_applied = wasApplied;

      const { data, error } = await supabase
        .from('ai_advisor_feedback')
        .update(updates)
        .eq('id', feedbackId)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ai-feedback'] });
    }
  });

  // Analytics for feedback
  const getFeedbackStats = () => {
    const total = feedbackHistory.length;
    const rated = feedbackHistory.filter(f => f.feedback_rating !== null);
    const applied = feedbackHistory.filter(f => f.was_applied);
    const avgRating = rated.length > 0
      ? rated.reduce((sum, f) => sum + (f.feedback_rating || 0), 0) / rated.length
      : 0;

    return {
      totalRecommendations: total,
      ratedCount: rated.length,
      appliedCount: applied.length,
      averageRating: avgRating.toFixed(1),
      applicationRate: total > 0 ? ((applied.length / total) * 100).toFixed(0) : 0
    };
  };

  return {
    feedbackHistory,
    isLoading,
    submitFeedback,
    updateFeedback,
    getFeedbackStats
  };
};
