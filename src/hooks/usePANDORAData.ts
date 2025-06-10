
import { useState } from 'react';

export interface PANDORAData {
  // Agreement basics
  agreementType?: string;
  agreementTitle?: string;
  effectiveDate?: string;
  expirationDate?: string;
  
  // Entity management
  licensor?: string;
  licensee?: string;
  entityRoles?: Array<{
    id: string;
    name: string;
    role: string;
    responsibilities: string[];
  }>;
  
  // IP Assets
  ipAssets?: Array<{
    id: string;
    name: string;
    type: string;
    description: string;
  }>;
  
  // Territory & Market
  territories?: string[];
  
  // Financial Terms
  royaltyRate?: number;
  minimumGuarantee?: number;
  royaltyCap?: number;
  currency?: string;
  
  // Payment Terms
  paymentFrequency?: string;
  bankingRails?: string[];
  achPaymentEnabled?: boolean;
  bankAccountDetails?: {
    accountName?: string;
    accountNumber?: string;
    routingNumber?: string;
    bankName?: string;
  };
  
  // Reporting & Audit
  auditFrequency?: string;
  nextAuditDate?: string;
  automatedReminders?: boolean;
  
  // Performance & Compliance
  kpiList?: string[];
  
  // Co-branding Partnership
  brandingLevel?: string;
  brandPlacement?: string;
  logoUsageGuidelines?: string;
  brandApprovalRequired?: boolean;
  minimumMarketingSpend?: number;
  marketingCurrency?: string;
  marketingCommitments?: Array<{
    id: string;
    type: string;
    amount: number;
    frequency: string;
    description: string;
  }>;
  crossPromotionalTerms?: Array<{
    id: string;
    type: string;
    description: string;
    frequency: string;
    requirements: string;
  }>;
  promotionFrequency?: string;
  contentSharingRights?: string;
  socialMediaMentions?: boolean;
  hashtagCampaigns?: boolean;
  contentCollaboration?: boolean;
  influencerAccess?: boolean;
  digitalMarketingGuidelines?: string;
  
  // Legal Safeguards
  liabilityCap?: number;
  governingLaw?: string;
  disputeResolutionMethod?: string;
  
  // Royalty Distribution
  distributionStructure?: string;
  distributionTiers?: Array<{
    id: string;
    name: string;
    percentage: number;
    conditions: string;
  }>;
  
  // Usage Restrictions
  usageRights?: string[];
  restrictions?: string[];
  resaleTerms?: string;
  
  // Downstream Distribution
  distributionChannels?: Array<{
    id: string;
    platform: string;
    shopUrl?: string;
    skuMapping?: string;
    salesDataIntegration?: boolean;
  }>;
  downstreamDistributors?: Array<{
    id: string;
    name: string;
    type: string;
    terms: string;
  }>;
  
  // Usage Condition Triggers
  milestones?: Array<{
    id: string;
    name: string;
    condition: string;
    action: string;
  }>;
  
  // Legacy Asset Replacement
  legacyAssets?: Array<{
    id: string;
    name: string;
    replacementStatus: string;
  }>;
  
  // IP Group Licensing
  ipGroups?: Array<{
    id: string;
    name: string;
    assets: string[];
    bundleTerms: string;
  }>;
  
  // Tokenization
  isTokenized?: boolean;
  tokenHash?: string;
  digitalSignature?: string;
  metadata?: Record<string, any>;
  
  // Scenario Simulation
  scenarioResults?: Array<{
    id: string;
    name: string;
    parameters: Record<string, any>;
    results: Record<string, any>;
  }>;
  
  // Performance Dashboard
  kpiMetrics?: Record<string, number>;
  salesData?: Array<{
    date: string;
    amount: number;
    territory: string;
  }>;
  
  // System tracking
  completedSteps: string[];
  totalSteps: number;
  moduleStates: {
    performanceDashboard?: boolean;
    auditTrail?: boolean;
    amendmentEngine?: boolean;
  };
}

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
    ipAssets: [],
    territories: [],
    kpiList: [],
    marketingCommitments: [],
    crossPromotionalTerms: [],
    distributionTiers: [],
    usageRights: [],
    restrictions: [],
    distributionChannels: [],
    downstreamDistributors: [],
    milestones: [],
    legacyAssets: [],
    ipGroups: [],
    scenarioResults: [],
    salesData: [],
    kpiMetrics: {},
  });

  const updateData = (newData: Partial<PANDORAData>) => {
    setData(prev => ({ ...prev, ...newData }));
  };

  return { data, updateData };
};
