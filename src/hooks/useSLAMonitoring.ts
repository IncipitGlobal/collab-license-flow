import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface Violation {
  id: string;
  agreement_id: string;
  condition_id: string;
  severity: 'minor' | 'material' | 'critical';
  violation_description: string;
  detected_at: string;
  resolved_at: string | null;
  remediation_deadline: string | null;
  is_resolved: boolean;
}

interface ConditionCheck {
  id: string;
  condition_id: string;
  agreement_id: string;
  check_time: string;
  status: 'met' | 'not_met' | 'pending' | 'warning';
  actual_value: number | null;
  expected_value: number | null;
  metadata: any;
  sla_conditions?: {
    condition_type: string;
    condition_config: any;
  };
}

interface Metric {
  id: string;
  agreement_id: string;
  metric_name: string;
  metric_value: number;
  recorded_at: string;
  source: string;
}

export const useSLAMonitoring = (agreementId: string | null) => {
  const [violations, setViolations] = useState<Violation[]>([]);
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [conditionStatuses, setConditionStatuses] = useState<ConditionCheck[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!agreementId) {
      setIsLoading(false);
      return;
    }

    // Subscribe to real-time updates
    const channel = supabase
      .channel(`sla-monitoring-${agreementId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'sla_violations',
          filter: `agreement_id=eq.${agreementId}`
        },
        (payload) => {
          const newViolation = payload.new as Violation;
          setViolations(prev => [newViolation, ...prev]);
          
          // Show toast notification
          const severityEmoji = {
            critical: '🚨',
            material: '⚠️',
            minor: '⚡'
          };
          
          toast.error(`${severityEmoji[newViolation.severity]} SLA Violation Detected`, {
            description: newViolation.violation_description,
            duration: 10000,
          });
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'condition_checks',
          filter: `agreement_id=eq.${agreementId}`
        },
        (payload) => {
          fetchConditionStatuses();
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'agreement_metrics',
          filter: `agreement_id=eq.${agreementId}`
        },
        (payload) => {
          const newMetric = payload.new as Metric;
          setMetrics(prev => [newMetric, ...prev]);
          toast.success('New metric recorded', {
            description: `${newMetric.metric_name}: ${newMetric.metric_value}`,
          });
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'sla_violations',
          filter: `agreement_id=eq.${agreementId}`
        },
        (payload) => {
          const updatedViolation = payload.new as Violation;
          setViolations(prev =>
            prev.map(v => v.id === updatedViolation.id ? updatedViolation : v)
          );
          
          if (updatedViolation.is_resolved) {
            toast.success('Violation Resolved', {
              description: updatedViolation.violation_description,
            });
          }
        }
      )
      .subscribe();

    // Initial data fetch
    fetchViolations();
    fetchMetrics();
    fetchConditionStatuses();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [agreementId]);

  const fetchViolations = async () => {
    if (!agreementId) return;
    
    const { data } = await supabase
      .from('sla_violations')
      .select('*')
      .eq('agreement_id', agreementId)
      .eq('is_resolved', false)
      .order('detected_at', { ascending: false });
    
    setViolations((data || []) as Violation[]);
  };

  const fetchMetrics = async () => {
    if (!agreementId) return;
    
    const { data } = await supabase
      .from('agreement_metrics')
      .select('*')
      .eq('agreement_id', agreementId)
      .order('recorded_at', { ascending: false })
      .limit(50);
    
    setMetrics(data || []);
    setIsLoading(false);
  };

  const fetchConditionStatuses = async () => {
    if (!agreementId) return;
    
    const { data } = await supabase
      .from('condition_checks')
      .select('*, sla_conditions(*)')
      .eq('agreement_id', agreementId)
      .order('check_time', { ascending: false });
    
    // Get latest status for each condition
    const latestByCondition: Record<string, any> = {};
    data?.forEach((check: any) => {
      if (!latestByCondition[check.condition_id]) {
        latestByCondition[check.condition_id] = {
          ...check,
          status: check.status as 'met' | 'not_met' | 'pending' | 'warning'
        };
      }
    });
    
    setConditionStatuses(Object.values(latestByCondition) as ConditionCheck[]);
  };

  const recordMetric = async (metricName: string, value: number, source = 'manual') => {
    if (!agreementId) return;
    
    const { error } = await supabase.from('agreement_metrics').insert({
      agreement_id: agreementId,
      metric_name: metricName,
      metric_value: value,
      source
    });

    if (error) {
      toast.error('Failed to record metric', { description: error.message });
    }
  };

  const resolveViolation = async (violationId: string) => {
    const { error } = await supabase
      .from('sla_violations')
      .update({ 
        is_resolved: true, 
        resolved_at: new Date().toISOString() 
      })
      .eq('id', violationId);

    if (error) {
      toast.error('Failed to resolve violation', { description: error.message });
    }
  };

  const createCondition = async (conditionType: string, config: any, checkFrequency = 'daily') => {
    if (!agreementId) return;
    
    const { error } = await supabase.from('sla_conditions').insert({
      agreement_id: agreementId,
      condition_type: conditionType,
      condition_config: config,
      check_frequency: checkFrequency
    });

    if (error) {
      toast.error('Failed to create condition', { description: error.message });
    } else {
      toast.success('Monitoring condition created');
    }
  };

  return {
    violations,
    metrics,
    conditionStatuses,
    isLoading,
    recordMetric,
    resolveViolation,
    createCondition
  };
};
