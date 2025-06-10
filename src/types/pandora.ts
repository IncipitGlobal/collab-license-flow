
export interface PANDORAData {
  // Agreement Initialisation
  agreementType?: 'standard' | 'exclusive' | 'sub-license' | 'distribution';
  agreementTitle?: string;
  effectiveDate?: string;
  terminationDate?: string;
  renewalRules?: string;
  licensingDescription?: string;
  
  // Entity Management (Enhanced)
  parties?: Array<{
    id: string;
    role: 'licensor' | 'licensee' | 'sub-licensor' | 'distributor' | 'agent' | 'platform' | 'influencer';
    legalName: string;
    registrationNumber: string;
    country: string;
    fullAddress: string;
    revenueShare: number;
    businessValidated?: boolean;
    // Platform-specific fields
    platformFeePercent?: number;
    serviceTier?: string;
    settlementFrequency?: string;
    // Influencer-specific fields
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
  
  // IP Asset Management (Multi-Asset Support)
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
  
  // Territory & Market
  territories?: string[];
  excludedTerritories?: string[];
  complianceRequirements?: Record<string, string[]>;
  
  // Financial Terms
  royaltyRate?: number;
  royaltyTiers?: Array<{ threshold: number; rate: number }>;
  minimumGuarantee?: number;
  maximumCap?: number;
  currency?: string;
  cpiEscalator?: boolean;
  
  // Payment Terms
  paymentFrequency?: 'monthly' | 'quarterly' | 'semi-annual' | 'annual';
  advancePayment?: number;
  recoupmentMethod?: string;
  paymentMethods?: string[];
  latePenalties?: number;
  
  // Performance & Compliance fields
  revenueTarget?: number;
  expectedGrowthRate?: number;
  revenueMonitoring?: boolean;
  complianceMonitoring?: boolean;
  territoryMonitoring?: boolean;
  performanceAlerts?: boolean;
  selectedComplianceTokens?: string[];
  expansionThreshold?: number;
  autoExpansion?: boolean;
  
  // Reporting & Audit fields
  kpiList?: string[];
  evidenceTypes?: string[];
  auditFrequency?: string;
  nextAuditDate?: string;
  automatedReminders?: boolean;
  
  // Usage Restrictions & Resale Rights
  primarySalePermissions?: boolean;
  secondarySalePermissions?: boolean;
  resaleRoyaltyShare?: number;
  geographicResaleRestrictions?: string[];
  
  // Downstream Distribution
  downstreamDistributors?: Array<{
    id: string;
    region: string;
    distributorName: string;
    royaltyTier: number;
  }>;
  
  // Tracking & Analytics
  trackingIds?: string[];
  skuMappings?: Record<string, string>;
  
  // State management
  completedSteps: string[];
  validationErrors: Record<string, string[]>;
  aiRiskScore?: number;
  aiSuggestions?: string[];
  moduleStates?: {
    performanceDashboard?: boolean;
    auditTrail?: boolean;
    amendmentEngine?: boolean;
  };
}

export interface StepProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export interface Step {
  id: number;
  name: string;
  icon: React.ComponentType<any>;
  required: boolean;
}
