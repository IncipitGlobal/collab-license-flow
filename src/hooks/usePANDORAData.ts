
import { useState } from 'react';
import { PANDORAData } from '@/types/pandora';

export const usePANDORAData = () => {
  const [data, setData] = useState<PANDORAData>({
    completedSteps: [],
    totalSteps: 18,
    moduleStates: {
      performanceDashboard: false,
      auditTrail: false,
      amendmentEngine: false,
    },
    bankingRails: [],
    achPaymentEnabled: false,
    entityRoles: [],
    parties: [],
    ipAssets: [],
    assets: [],
    territories: [],
    kpiList: [],
    marketingCommitments: [],
    crossPromotionalTerms: [],
    distributionTiers: [],
    waterfallLevels: [],
    usageRights: [],
    restrictions: [],
    usageRestrictions: [],
    distributionChannels: [],
    downstreamDistributors: [],
    usageConditionTriggers: [],
    milestones: [],
    legacyAssets: [],
    ipGroups: [],
    ipGroupTemplates: [],
    paymentMethods: [],
    scenarioResults: [],
    salesData: [],
    kpiMetrics: {},
    aiRiskScore: 3,
    tokenMetadata: [],
  });

  const updateData = (newData: Partial<PANDORAData>) => {
    setData(prev => ({ ...prev, ...newData }));
  };

  return { data, updateData };
};

export type { PANDORAData } from '@/types/pandora';
