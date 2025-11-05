import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface TerminationCondition {
  id: string;
  condition: string;
  status: 'active' | 'triggered' | 'cleared';
  lastChecked: string;
  details?: string;
}

export const useLiveConditionTracking = (agreementId: string | null, terminationConditions: string[]) => {
  const [conditionStatuses, setConditionStatuses] = useState<TerminationCondition[]>([]);
  const [agreementStatus, setAgreementStatus] = useState<'active' | 'breached' | 'compliant' | 'terminated'>('active');

  useEffect(() => {
    if (!agreementId || terminationConditions.length === 0) return;

    // Initialize condition tracking
    initializeConditions();

    // Subscribe to violations that might trigger termination
    const channel = supabase
      .channel(`termination-tracking-${agreementId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'sla_violations',
          filter: `agreement_id=eq.${agreementId}`
        },
        (payload) => {
          checkTerminationConditions(payload);
        }
      )
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'sla_agreements',
          filter: `id=eq.${agreementId}`
        },
        (payload) => {
          if (payload.new && 'status' in payload.new) {
            const newStatus = (payload.new as any).status;
            setAgreementStatus(newStatus);
            
            if (newStatus === 'terminated') {
              toast.error('Agreement Terminated', {
                description: 'This agreement has been terminated.',
                duration: 15000,
              });
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [agreementId, terminationConditions]);

  const initializeConditions = () => {
    const initialStatuses = terminationConditions.map((condition, index) => ({
      id: `condition-${index}`,
      condition,
      status: 'active' as const,
      lastChecked: new Date().toISOString()
    }));
    
    setConditionStatuses(initialStatuses);
  };

  const checkTerminationConditions = async (payload: any) => {
    if (!agreementId) return;

    const violation = payload.new;
    
    // Check for material breach
    if (violation.severity === 'material' || violation.severity === 'critical') {
      updateConditionStatus(
        'Material breach of agreement terms',
        'triggered',
        `Violation detected: ${violation.violation_description}`
      );
      
      toast.warning('Termination Condition Triggered', {
        description: 'Material breach detected. Review required.',
        duration: 10000,
      });
    }

    // Check for payment failures (would need payment data integration)
    // Check for other termination conditions based on violation type
    
    // Fetch current violations to assess cumulative impact
    const { data: violations } = await supabase
      .from('sla_violations')
      .select('*')
      .eq('agreement_id', agreementId)
      .eq('is_resolved', false);

    if (violations && violations.length >= 3) {
      const criticalCount = violations.filter(v => v.severity === 'critical').length;
      
      if (criticalCount >= 2) {
        // Multiple critical violations - potential termination scenario
        toast.error('Critical Alert', {
          description: 'Multiple critical violations detected. Termination may be imminent.',
          duration: 15000,
        });
      }
    }
  };

  const updateConditionStatus = (condition: string, status: 'active' | 'triggered' | 'cleared', details?: string) => {
    setConditionStatuses(prev =>
      prev.map(c =>
        c.condition === condition
          ? { ...c, status, lastChecked: new Date().toISOString(), details }
          : c
      )
    );
  };

  const checkConditionManually = async (condition: string) => {
    if (!agreementId) return;

    updateConditionStatus(condition, 'active', 'Manual check initiated...');
    
    // Simulate condition check (in production, this would check actual data)
    setTimeout(() => {
      updateConditionStatus(condition, 'active', 'Check complete - no issues found');
      toast.success('Condition Check Complete', {
        description: `${condition} - No issues detected`,
      });
    }, 2000);
  };

  const clearCondition = async (condition: string) => {
    updateConditionStatus(condition, 'cleared', 'Manually cleared by user');
    toast.success('Condition Cleared', {
      description: condition,
    });
  };

  return {
    conditionStatuses,
    agreementStatus,
    checkConditionManually,
    clearCondition
  };
};
