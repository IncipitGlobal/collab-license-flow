import { useState } from 'react';

export interface PANDORAData {
  agreementType?: 'standard' | 'exclusive' | 'sub-license' | 'distribution';
  agreementTitle?: string;
  effectiveDate?: string;
  terminationDate?: string;
  renewalRules?: string;
  licensingDescription?: string;
  
  parties?: Array<{
    id: string;
    role: 'licensor' | 'licensee' | 'sub-licensor' | 'distributor' | 'agent' | 'platform' | 'influencer';
    legalName: string;
    registrationNumber: string;
    country: string;
    fullAddress: string;
    revenueShare: number;
    businessValidated?: boolean;
    platformFeePercent?: number;
    serviceTier?: string;
    settlementFrequency?: string;
    engagementSource?: string;
    attributionMethod?: string;
    aiContributionScore?: number;
    channels?: Array<{
      id: string;
      platformName: string;
      channelUrl: string;
      campaignId?: string;
      referralId?: string;
      affiliateTag?: string;
      utmParams?: {
        source: string;
        medium: string;
        campaign: string;
      };
      promoCode?: string;
      aiEngagementScore?: number;
      conversionRate?: number;
      royaltyShare?: number;
    }>;
  }>;
  
  assets?: Array<{
    id: string;
    type: 'photo' | 'video' | 'music' | 'character' | 'bundle';
    file?: File;
    hash?: string;
    certificateId?: string;
    metadata?: Record<string, any>;
    usageRights?: string[];
    royaltyStructure?: any;
    contributors?: string[];
    technicalFormats?: string[];
  }>;
  
  territories?: string[];
  excludedTerritories?: string[];
  complianceRequirements?: Record<string, string[]>;
  
  royaltyRate?: number;
  royaltyTiers?: Array<{ threshold: number; rate: number }>;
  minimumGuarantee?: number;
  maximumCap?: number;
  currency?: string;
  cpiEscalator?: boolean;
  
  paymentFrequency?: 'monthly' | 'quarterly' | 'semi-annual' | 'annual';
  advancePayment?: number;
  recoupmentMethod?: string;
  paymentMethods?: string[];
  latePenalties?: number;
  
  // Payment Terms - Enhanced
  achPaymentEnabled?: boolean;
  bankAccountDetails?: {
    accountNumber?: string;
    routingNumber?: string;
    bankName?: string;
    accountType?: 'checking' | 'savings';
    accountHolderName?: string;
  };

  kpiList?: string[];
  auditFrequency?: string;
  nextAuditDate?: string;
  automatedReminders?: boolean;
  evidenceTypes?: string[];

  liabilityCap?: number;
  liabilityCurrency?: string;
  liabilityClauses?: string[];
  insuranceRequirements?: string[];
  minimumInsuranceCoverage?: number;
  coverageCurrency?: string;
  disputeResolutionMethod?: string;
  governingLaw?: string;
  jurisdiction?: string;
  confidentialProceedings?: boolean;
  forceMajeureEvents?: string;
  forceMajeureNoticePeriod?: number;
  maxSuspensionPeriod?: number;

  distributionMethod?: string;
  distributionFrequency?: string;
  automaticDistribution?: boolean;
  platformFeePercentage?: number;
  feePriority?: string;
  waterfallLevels?: Array<{
    id: string;
    priority: number;
    description: string;
    percentage: number;
    recipient: string;
  }>;
  influencerBaseRate?: number;
  performanceBonusCap?: number;
  aiAttributionEnabled?: boolean;
  minimumDistributionThreshold?: number;
  holdbackPercentage?: number;
  escrowEnabled?: boolean;
  realTimeTracking?: boolean;

  allowedUsageTypes?: string[];
  usageRestrictions?: string[];
  exclusiveUsage?: boolean;
  sublicensingAllowed?: boolean;
  customRestrictions?: string;
  primarySalePermissions?: boolean;
  secondarySalePermissions?: boolean;
  resaleRoyaltyShare?: number;
  resaleGeographicRestrictions?: string;
  resaleApprovalRequired?: boolean;
  attributionText?: string;
  attributionPlacement?: string;
  attributionSize?: string;
  attributionRequired?: boolean;
  maxResolution?: string;
  modificationRights?: string;
  watermarkRemovalAllowed?: boolean;
  aiTrainingProhibited?: boolean;
  
  distributionModel?: string;
  marketApproach?: string;
  exclusiveDistribution?: boolean;
  onlineDistributionAllowed?: boolean;
  digitalPlatforms?: string[];
  physicalDistribution?: boolean;
  retailChannels?: string[];
  marketingSupport?: boolean;
  coMarketingBudget?: number;
  brandGuidelines?: string;
  qualityStandards?: string;
  distributorObligations?: string[];
  salesTargets?: Array<{
    territory: string;
    target: number;
    timeframe: string;
  }>;
  performanceMetrics?: string[];
  
  downstreamDistributors?: Array<{
    id: string;
    name: string;
    type: string;
    territory: string;
    marketShare: number;
    exclusivity: string;
  }>;
  distributionChannels?: Array<{
    id: string;
    type: string;
    name: string;
    region: string;
    minimumCommitment: number;
    platformUrl?: string;
    shopUrl?: string;
  }>;
  digitalDistributionTerms?: string;
  physicalDistributionTerms?: string;
  onlineMarketplaces?: string[];
  retailRequirements?: string[];
  brandingRequirements?: string;
  marketingObligations?: string;
  territorialRestrictions?: string[];
  channelConflicts?: string;
  performanceRequirements?: string;
  reportingRequirements?: string[];
  minimumSalesTarget?: number;
  targetCurrency?: string;
  marketPenetrationTarget?: number;
  performanceReportingFrequency?: string;
  performanceReviewPeriod?: string;
  performanceBonusesEnabled?: boolean;
  territoryConflictResolution?: string;
  territoryProtection?: boolean;
  crossTerritorySalesAllowed?: boolean;

  brandPartnerships?: Array<{
    id: string;
    partnerName: string;
    partnershipType: string;
    brandGuidelines: string;
    approvalProcess: string;
    qualityStandards: string;
    marketingCommitment: number;
    exclusivityLevel: string;
    revenue: number;
    duration: number;
  }>;
  brandApprovalRequired?: boolean;
  crossPromotionRights?: boolean;
  brandingFeeStructure?: string;
  partnershipTerms?: string;
  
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
  brandingLevel?: string;
  brandPlacement?: string;
  logoUsageGuidelines?: string;
  minimumMarketingSpend?: number;
  marketingCurrency?: string;
  promotionFrequency?: string;
  contentSharingRights?: string;
  socialMediaMentions?: boolean;
  hashtagCampaigns?: boolean;
  contentCollaboration?: boolean;
  influencerAccess?: boolean;
  digitalMarketingGuidelines?: string;

  usageConditionTriggers?: Array<{
    id: string;
    type: 'revenue' | 'usage_count' | 'time_based' | 'geographic' | 'performance';
    description: string;
    threshold: number;
    action: string;
    enabled: boolean;
  }>;
  realTimeMonitoring?: boolean;
  emailAlerts?: boolean;
  autoExecution?: boolean;
  approvalRequired?: boolean;
  notificationFrequency?: string;

  legacyAssets?: Array<{
    id: string;
    originalId: string;
    title: string;
    type: 'photo' | 'video' | 'music' | 'document' | 'other';
    currentLocation: string;
    replacementStatus: 'pending' | 'mapped' | 'migrated' | 'failed';
    newAssetId?: string;
    migrationNotes?: string;
  }>;
  aiMappingThreshold?: string;
  autoMigrationEnabled?: boolean;
  backupOriginals?: boolean;
  preserveMetadata?: boolean;
  aiEnhancementEnabled?: boolean;
  fallbackAction?: string;
  fallbackInstructions?: string;
  notifyFailures?: boolean;

  ipGroupTemplates?: Array<{
    id: string;
    name: string;
    description: string;
    assetIds: string[];
    bundleType: 'standard' | 'premium' | 'exclusive' | 'custom';
    baseRoyaltyRate: number;
    minimumCommitment: number;
    allowIndividualOverrides: boolean;
    restrictionLevel: 'low' | 'medium' | 'high';
    geographicScope: string[];
    usageRights: string[];
  }>;
  autoApplyTemplateUpdates?: boolean;
  versionTemplates?: boolean;
  enableTemplateAnalytics?: boolean;
  allowTemplateSharing?: boolean;

  tokenMetadata?: Array<{
    assetId: string;
    tokenId: string;
    hash: string;
    generatedAt: string;
    status: 'pending' | 'generated' | 'verified' | 'failed';
    verificationScore?: number;
    blockchainTxId?: string;
  }>;
  tokenizationComplete?: boolean;
  blockchainNetwork?: string;
  compositeTokenId?: string;
  tokenStandard?: string;
  immutableMetadata?: boolean;
  enableTransfers?: boolean;
  royaltyEnforcement?: boolean;
  complianceTracking?: boolean;
  monitoringEnabled?: boolean;
  autoComplianceChecks?: boolean;
  usageAnalytics?: boolean;
  marketplaceListing?: boolean;

  selectedComplianceTokens?: string[];
  revenueTarget?: number;
  expectedGrowthRate?: number;
  performanceEvaluationPeriod?: string;
  revenueMonitoring?: boolean;
  complianceMonitoring?: boolean;
  territoryMonitoring?: boolean;
  performanceAlerts?: boolean;
  alertThresholds?: string;
  expansionThreshold?: number;
  expansionReviewPeriod?: string;
  autoExpansion?: boolean;
  expansionCriteria?: string;
  bonusThreshold?: number;
  penaltyThreshold?: number;
  incentiveStructure?: string;

  aiRiskScore?: number;
  moduleStates?: {
    performanceDashboard?: boolean;
    auditTrail?: boolean;
    amendmentEngine?: boolean;
  };

  completedSteps: string[];
  isAgreementActive?: boolean;
  totalSteps: number;
  
  // Smart Features
  realTimeValidation?: boolean;
  conflictDetection?: boolean;
  aiRevenueOptimization?: boolean;
  autoComplete?: boolean;
  tokenRuleResolver?: boolean;
  fanEngagementTracking?: boolean;
  affiliateAttribution?: boolean;
  promoCodeValidation?: boolean;
}

const initialPANDORAData: PANDORAData = {
  completedSteps: [],
  totalSteps: 19,
  aiRiskScore: 3,
  moduleStates: {
    performanceDashboard: false,
    auditTrail: false,
    amendmentEngine: false
  },
  realTimeValidation: true,
  conflictDetection: true,
  aiRevenueOptimization: true,
  autoComplete: true,
  tokenRuleResolver: true,
  fanEngagementTracking: true,
  affiliateAttribution: true,
  promoCodeValidation: true
};

export const usePANDORAData = () => {
  const [data, setData] = useState<PANDORAData>(initialPANDORAData);

  const updateData = (newData: Partial<PANDORAData>) => {
    console.log('Updating PANDORA data:', newData);
    setData(prevData => ({ ...prevData, ...newData }));
  };

  return { data, updateData };
};
