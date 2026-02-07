import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { Project } from '@/hooks/useProjects';

export interface Anomaly {
  id: string;
  user_id: string;
  project_id: string | null;
  anomaly_type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  metric_name: string;
  expected_value: number | null;
  actual_value: number | null;
  deviation_percentage: number | null;
  description: string;
  is_acknowledged: boolean;
  acknowledged_at: string | null;
  created_at: string;
}

export const useAnalyticsAnomalies = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: anomalies = [], isLoading } = useQuery({
    queryKey: ['analytics-anomalies'],
    queryFn: async () => {
      if (!user?.id) return [];

      const { data, error } = await supabase
        .from('analytics_anomalies')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as Anomaly[];
    },
    enabled: !!user?.id
  });

  const detectAnomalies = useMutation({
    mutationFn: async (projects: Project[]) => {
      if (!user?.id || projects.length === 0) return [];

      const detectedAnomalies: Omit<Anomaly, 'id' | 'created_at'>[] = [];

      // Calculate averages
      const avgProgress = projects.reduce((sum, p) => sum + (p.progress || 0), 0) / projects.length;
      const budgets = projects.map(p => (p.budget as { total?: number })?.total || 0).filter(b => b > 0);
      const avgBudget = budgets.length > 0 ? budgets.reduce((a, b) => a + b, 0) / budgets.length : 0;

      // Detect progress anomalies
      projects.forEach(project => {
        const progress = project.progress || 0;
        const deviation = Math.abs(progress - avgProgress);

        // Significant deviation from average (>30%)
        if (deviation > 30 && progress < 20) {
          detectedAnomalies.push({
            user_id: user.id,
            project_id: project.id,
            anomaly_type: 'progress_stall',
            severity: deviation > 50 ? 'high' : 'medium',
            metric_name: 'project_progress',
            expected_value: avgProgress,
            actual_value: progress,
            deviation_percentage: -deviation,
            description: `Project "${project.title}" has significantly lower progress (${progress}%) compared to average (${avgProgress.toFixed(0)}%)`,
            is_acknowledged: false,
            acknowledged_at: null
          });
        }

        // Overdue projects
        if (project.due_date) {
          const dueDate = new Date(project.due_date);
          const today = new Date();
          if (dueDate < today && project.status !== 'completed' && project.status !== 'done') {
            detectedAnomalies.push({
              user_id: user.id,
              project_id: project.id,
              anomaly_type: 'overdue',
              severity: 'high',
              metric_name: 'due_date',
              expected_value: null,
              actual_value: null,
              deviation_percentage: null,
              description: `Project "${project.title}" is overdue since ${dueDate.toLocaleDateString()}`,
              is_acknowledged: false,
              acknowledged_at: null
            });
          }
        }

        // Budget anomalies
        const projectBudget = (project.budget as { total?: number; spent?: number })?.total || 0;
        const spent = (project.budget as { spent?: number })?.spent || 0;
        
        if (projectBudget > 0 && spent > projectBudget * 0.9) {
          const overBudget = spent > projectBudget;
          detectedAnomalies.push({
            user_id: user.id,
            project_id: project.id,
            anomaly_type: overBudget ? 'over_budget' : 'near_budget_limit',
            severity: overBudget ? 'critical' : 'medium',
            metric_name: 'budget_utilization',
            expected_value: projectBudget,
            actual_value: spent,
            deviation_percentage: ((spent - projectBudget) / projectBudget) * 100,
            description: overBudget
              ? `Project "${project.title}" has exceeded budget by ${((spent - projectBudget) / projectBudget * 100).toFixed(0)}%`
              : `Project "${project.title}" is at ${(spent / projectBudget * 100).toFixed(0)}% of budget`,
            is_acknowledged: false,
            acknowledged_at: null
          });
        }
      });

      // Insert anomalies
      if (detectedAnomalies.length > 0) {
        const { data, error } = await supabase
          .from('analytics_anomalies')
          .insert(detectedAnomalies)
          .select();

        if (error) throw error;
        return data;
      }

      return [];
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['analytics-anomalies'] });
      if (data && data.length > 0) {
        toast({
          title: "Anomalies Detected",
          description: `Found ${data.length} potential issues requiring attention.`,
          variant: "destructive"
        });
      }
    }
  });

  const acknowledgeAnomaly = useMutation({
    mutationFn: async (anomalyId: string) => {
      const { error } = await supabase
        .from('analytics_anomalies')
        .update({
          is_acknowledged: true,
          acknowledged_at: new Date().toISOString()
        })
        .eq('id', anomalyId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['analytics-anomalies'] });
      toast({
        title: "Acknowledged",
        description: "Anomaly has been acknowledged."
      });
    }
  });

  const unacknowledgedCount = anomalies.filter(a => !a.is_acknowledged).length;
  const criticalCount = anomalies.filter(a => a.severity === 'critical' && !a.is_acknowledged).length;

  return {
    anomalies,
    isLoading,
    detectAnomalies,
    acknowledgeAnomaly,
    unacknowledgedCount,
    criticalCount
  };
};
