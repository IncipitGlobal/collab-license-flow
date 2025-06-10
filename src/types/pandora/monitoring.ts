
export interface PANDORAUsageConditionTrigger {
  id: string;
  type: 'revenue' | 'usage_count' | 'time_based' | 'geographic' | 'performance';
  description: string;
  threshold: number;
  action: string;
  enabled: boolean;
}

export interface PANDORAMilestone {
  id: string;
  name: string;
  condition: string;
  action: string;
}

export interface PANDORAMonitoring {
  realTimeMonitoring?: boolean;
  autoExecution?: boolean;
  usageConditionTriggers?: PANDORAUsageConditionTrigger[];
  milestones?: PANDORAMilestone[];
  auditFrequency?: string;
  nextAuditDate?: string;
  automatedReminders?: boolean;
  kpiList?: string[];
}
