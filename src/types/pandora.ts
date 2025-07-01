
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
    name: string;
    type: 'photo' | 'video' | 'music' | 'character' | 'bundle';
    description: string;
    file?: File | null;
    hash?: string;
    certificateId?: string;
    metadata?: Record<string, any>;
    usageRights?: string[];
    territories?: string[];
    exclusivity?: string;
    aiGenerated?: boolean;
    chainOfTitle?: File[];
    metadataExtracted?: boolean;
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
  
  // Co-branding & Partnership
  brandGuidelinesFile?: File;
  allowCobranding?: boolean;
  brandingRestrictions?: string[];
  marketingCommitments?: Array<{
    id: string;
    commitment: string;
    deadline: string;
    party: string;
  }>;
  crossPromotionalTerms?: string[];
  
  // Legal Safeguards
  liabilityCap?: number;
  indemnificationTerms?: string[];
  disputeResolution?: 'arbitration' | 'mediation' | 'litigation';
  forceMajeureClause?: boolean;
  terminationEvents?: string[];
  
  // Royalty Distribution
  distributionWaterfall?: Array<{
    priority: number;
    party: string;
    percentage: number;
    description: string;
  }>;
  platformFeeStructure?: {
    baseRate: number;
    volumeTiers?: Array<{ threshold: number; rate: number }>;
  };
  influencerRewards?: {
    engagementBonus: number;
    conversionBonus: number;
    loyaltyMultiplier: number;
  };
  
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
    minimumVolume?: number;
    contactInfo?: string;
    performanceTargets?: string;
    exclusiveRights?: boolean;
  }>;
  
  // Usage Condition Triggers
  milestoneBasedTriggers?: Array<{
    id: string;
    milestone: string;
    trigger: string;
    action: string;
  }>;
  performanceTriggers?: Array<{
    id: string;
    metric: string;
    threshold: number;
    action: string;
  }>;
  
  // Legacy Asset Replacement
  legacyAssets?: Array<{
    id: string;
    currentAsset: string;
    replacementAsset: string;
    migrationDate: string;
    fallbackLogic: string;
  }>;
  
  // IP Group Licensing
  groupTemplates?: Array<{
    id: string;
    templateName: string;
    assetBundle: string[];
    baseTerms: Record<string, any>;
    overrides: Record<string, any>;
  }>;
  
  // Tracking & Analytics
  trackingIds?: string[];
  skuMappings?: Record<string, string>;
  
  // State management
  completedSteps: string[];
  validationErrors: Record<string, string[]>;
  aiRiskScore?: number;
  aiSuggestions?: string[];
  
  // Step 16: Tokenization & Verification
  tokenizationData?: {
    assetTokenization?: boolean;
    blockchainNetwork?: 'ethereum' | 'polygon' | 'binance' | 'avalanche';
    tokenStandard?: 'ERC-721' | 'ERC-1155' | 'ERC-20';
    metadataStandard?: 'ERC-721' | 'opensea' | 'custom';
    smartContractAddress?: string;
    tokenId?: string;
    ipfsHash?: string;
    verificationLevel?: 'basic' | 'enhanced' | 'premium';
    digitalSignature?: boolean;
    timestampVerification?: boolean;
    iglNexusIntegration?: boolean;
    verificationId?: string;
    agreementHash?: string;
    agreementCertificate?: {
      certificateId: string;
      issuedDate: string;
      validUntil: string;
      parties: string;
      assets: number;
    };
    chainOfCustody?: Array<{
      id: string;
      timestamp: string;
      action: string;
      party: string;
      signature: string;
    }>;
  };
  
  // Step 17: Performance Monitoring
  performanceMonitoring?: {
    dashboardEnabled?: boolean;
    kpiTracking?: string[];
    alertThresholds?: Record<string, number>;
    reportingFrequency?: 'real-time' | 'daily' | 'weekly' | 'monthly';
    stakeholderAccess?: Array<{
      party: string;
      accessLevel: 'view' | 'edit' | 'admin';
      dashboardSections: string[];
    }>;
    integrationApis?: Array<{
      name: string;
      endpoint: string;
      authType: 'api-key' | 'oauth' | 'basic';
      dataMapping: Record<string, string>;
    }>;
    automatedReports?: boolean;
    customMetrics?: Array<{
      id: string;
      name: string;
      formula: string;
      target: number;
    }>;
  };
  
  // Step 18: Amendment Engine
  amendmentEngine?: {
    enableAutoAmendments?: boolean;
    triggerConditions?: Array<{
      id: string;
      condition: string;
      threshold: number;
      action: string;
      requiresApproval: boolean;
      approvers: string[];
    }>;
    amendmentTemplates?: Array<{
      id: string;
      name: string;
      category: string;
      template: string;
      variables: string[];
    }>;
    approvalWorkflow?: {
      requireUnanimous?: boolean;
      minimumApprovals?: number;
      timeoutDays?: number;
      escalationRules?: Array<{
        condition: string;
        escalateTo: string;
        timeoutHours: number;
      }>;
    };
    versionControl?: boolean;
    auditTrail?: boolean;
    notificationSettings?: {
      email?: boolean;
      sms?: boolean;
      webhooks?: string[];
    };
  };

  // Step 19: Comprehensive Analytics
  comprehensiveAnalytics?: {
    analyticsEnabled?: boolean;
    reportFrequency?: 'daily' | 'weekly' | 'monthly' | 'quarterly';
    selectedReports?: string[];
    dashboardConfig?: {
      widgets: string[];
      layout: string;
      refreshInterval: number;
    };
    predictiveAnalytics?: {
      enabled: boolean;
      forecastHorizon: number;
      alertThreshold: number;
      customMetrics: string;
    };
    notificationSettings?: {
      email: boolean;
      realTimeAlerts: boolean;
      autoDownload: boolean;
    };
    recipients?: Array<{
      partyId: string;
      accessLevel: 'view' | 'edit' | 'admin';
      reportTypes: string[];
    }>;
  };

  // Step 20: Scenario Simulation
  scenarioSimulation?: {
    simulationEnabled?: boolean;
    scenarios?: Array<{
      id: string;
      name: string;
      type: string;
      parameters: Record<string, number>;
      results?: Array<{
        scenario: string;
        revenue: number;
        revenueChange: number;
        compliance: number;
        riskScore: number;
        recommendations: string[];
      }>;
      savedAt?: string;
    }>;
    defaultParameters?: {
      marketGrowth: number;
      royaltyRate: number;
      territoryExpansion: number;
      competitorImpact: number;
    };
    simulationSettings?: {
      duration: number;
      confidenceLevel: number;
      monteCarloRuns: number;
    };
  };

  // Module States & External Integration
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
