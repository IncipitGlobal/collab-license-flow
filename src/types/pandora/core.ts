
export interface PANDORAStepStatus {
  completedSteps: string[];
  totalSteps: number;
  moduleStates: {
    performanceDashboard?: boolean;
    auditTrail?: boolean;
    amendmentEngine?: boolean;
  };
}

export interface PANDORAMetrics {
  kpiMetrics?: Record<string, number>;
  salesData?: Array<{
    date: string;
    amount: number;
    territory: string;
  }>;
  aiRiskScore?: number;
  scenarioResults?: Array<{
    id: string;
    name: string;
    parameters: Record<string, any>;
    results: Record<string, any>;
  }>;
}
