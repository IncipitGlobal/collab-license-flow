
import { useState } from 'react';

export interface PANDORAData {
  // Agreement basics
  agreementType?: string;
  agreementTitle?: string;
  effectiveDate?: string;
  expirationDate?: string;
  terminationDate?: string;
  licensingDescription?: string;
  
  // Entity management
  licensor?: string;
  licensee?: string;
  entityRoles?: Array<{
    id: string;
    name: string;
    role: string;
    responsibilities: string[];
  }>;
  
  // Parties (for compatibility)
  parties?: Array<{
    id: string;
    role: 'licensor' | 'licensee' | 'distributor' | 'influencer' | 'platform';
    legalName: string;
    registrationNumber: string;
    country: string;
    fullAddress: string;
    revenueShare: number;
    channels?: Array<{
      platformName: string;
      channelUrl: string;
      aiEngagementScore?: number;
      conversionRate?: number;
    }>;
    aiContributionScore?: number;
  }>;
  
  // IP Assets
  ipAssets?: Array<{
    id: string;
    name: string;
    type: string;
    description: string;
  }>;
  
  // Assets (for compatibility)
  assets?: Array<{
    id: string;
    type: 'photo' | 'video' | 'music' | 'character' | 'bundle';
    hash: string;
    certificateId: string;
    metadata: Record<string, any>;
    usageRights: string[];
    contributors: string[];
    technicalFormats: string[];
  }>;
  
  // Territory & Market
  territories?: string[];
  
  // Financial Terms
  royaltyRate?: number;
  minimumGuarantee?: number;
  royaltyCap?: number;
  maximumCap?: number;
  currency?: string;
  cpiEscalator?: boolean;
  
  // Payment Terms
  paymentFrequency?: string;
  paymentMethods?: string[];
  advancePayment?: number;
  recoupmentMethod?: string;
  latePenalties?: number;
  bankingRails?: string[];
  achPaymentEnabled?: boolean;
  bankAccountDetails?: {
    accountName?: string;
    accountNumber?: string;
    routingNumber?: string;
    bankName?: string;
    accountHolderName?: string;
    accountType?: 'checking' | 'savings';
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
  distributionFrequency?: string;
  platformFeePercentage?: number;
  automaticDistribution?: boolean;
  distributionTiers?: Array<{
    id: string;
    name: string;
    percentage: number;
    conditions: string;
  }>;
  waterfallLevels?: Array<{
    id: string;
    priority: number;
    description: string;
    percentage: number;
    recipient: string;
  }>;
  
  // Usage Restrictions
  usageRights?: string[];
  restrictions?: string[];
  usageRestrictions?: string[];
  exclusiveUsage?: boolean;
  sublicensingAllowed?: boolean;
  resaleTerms?: string;
  
  // Downstream Distribution
  distributionModel?: string;
  marketApproach?: string;
  onlineDistributionAllowed?: boolean;
  physicalDistribution?: boolean;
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
  realTimeMonitoring?: boolean;
  autoExecution?: boolean;
  usageConditionTriggers?: Array<{
    id: string;
    type: 'revenue' | 'usage_count' | 'time_based' | 'geographic' | 'performance';
    description: string;
    threshold: number;
    action: string;
    enabled: boolean;
  }>;
  milestones?: Array<{
    id: string;
    name: string;
    condition: string;
    action: string;
  }>;
  
  // Legacy Asset Replacement
  autoMigrationEnabled?: boolean;
  backupOriginals?: boolean;
  legacyAssets?: Array<{
    id: string;
    name: string;
    replacementStatus: string;
    title?: string;
    type?: string;
    currentLocation?: string;
    originalId?: string;
    migrationNotes?: string;
  }>;
  
  // IP Group Licensing
  ipGroupTemplates?: Array<{
    id: string;
    name: string;
    description: string;
    bundleType: string;
    baseRoyaltyRate: number;
    assetIds?: string[];
    minimumCommitment?: number;
    allowIndividualOverrides?: boolean;
    restrictionLevel?: 'low' | 'medium' | 'high';
    geographicScope?: string[];
    usageRights?: string[];
  }>;
  autoApplyTemplateUpdates?: boolean;
  versionTemplates?: boolean;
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
  tokenizationComplete?: boolean;
  compositeTokenId?: string;
  blockchainNetwork?: string;
  tokenStandard?: string;
  immutableMetadata?: boolean;
  enableTransfers?: boolean;
  royaltyEnforcement?: boolean;
  complianceTracking?: boolean;
  tokenMetadata?: Array<{
    assetId: string;
    tokenId: string;
    hash: string;
    generatedAt: string;
    status: 'verified' | 'pending' | 'failed';
    verificationScore: number;
  }>;
  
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
  
  // AI Features
  aiRiskScore?: number;
  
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
  });

  const updateData = (newData: Partial<PANDORAData>) => {
    setData(prev => ({ ...prev, ...newData }));
  };

  return { data, updateData };
};
