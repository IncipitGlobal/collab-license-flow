import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, Users, Shield, MapPin, Calculator, CreditCard,
  BarChart3, Gavel, Coins, CheckCircle, Brain, AlertTriangle,
  TrendingUp, Zap, Settings, RefreshCw, Target, Link, Globe
} from 'lucide-react';
import { toast } from 'sonner';
import { PANDORASteps } from '@/components/pandora/PANDORASteps';
import { PANDORAAIAssistant } from '@/components/pandora/PANDORAAIAssistant';

// Import all step components
import { AgreementInitialisation } from '@/components/pandora/steps/AgreementInitialisation';
import { EntityManagement } from '@/components/pandora/steps/EntityManagement';
import { IPAssetManagement } from '@/components/pandora/steps/IPAssetManagement';
import { TerritoryMarket } from '@/components/pandora/steps/TerritoryMarket';
import { FinancialTerms } from '@/components/pandora/steps/FinancialTerms';
import { PaymentTerms } from '@/components/pandora/steps/PaymentTerms';
import { ReportingAudit } from '@/components/pandora/steps/ReportingAudit';
import { PerformanceCompliance } from '@/components/pandora/steps/PerformanceCompliance';
import { DownstreamDistribution } from '@/components/pandora/steps/DownstreamDistribution';
import { UsageRestrictions } from '@/components/pandora/steps/UsageRestrictions';
import { PerformanceDashboard } from '@/components/pandora/steps/PerformanceDashboard';
import { AuditTrail } from '@/components/pandora/steps/AuditTrail';
import { AmendmentTermination } from '@/components/pandora/steps/AmendmentTermination';
import { CoBrandingPartnership } from '@/components/pandora/steps/CoBrandingPartnership';
import { LegalSafeguards } from '@/components/pandora/steps/LegalSafeguards';
import { RoyaltyDistribution } from '@/components/pandora/steps/RoyaltyDistribution';

// Import placeholder components from index
import { 
  UsageConditionTriggers, LegacyAssetReplacement, IPGroupLicensing, 
  TokenizationVerification, ScenarioSimulation 
} from '@/components/pandora/steps/index';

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

  // Reporting & Audit
  kpiList?: string[];
  auditFrequency?: string;
  nextAuditDate?: string;
  automatedReminders?: boolean;
  evidenceTypes?: string[];

  // Legal Safeguards & Risk Management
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

  // Royalty Distribution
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

  // Usage Restrictions & Resale Rights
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
  
  // Downstream Distribution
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
  
  // Downstream Distribution Properties (Additional)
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

  // Co-branding Partnership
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
  
  // Co-branding Partnership Properties (Additional)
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

  // Usage Condition Triggers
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

  // Legacy Asset Replacement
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

  // IP Group Licensing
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

  // Tokenization & Verification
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

  // Performance Compliance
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

  // AI Assistant Properties
  aiRiskScore?: number;
  moduleStates?: {
    performanceDashboard?: boolean;
    auditTrail?: boolean;
    amendmentEngine?: boolean;
  };

  // Internal tracking
  completedSteps: string[];
  isAgreementActive?: boolean;
  totalSteps: number;
}

const MultiTokenSLA: React.FC = () => {
  const [data, setData] = useState<PANDORAData>({
    completedSteps: [],
    totalSteps: 16,
    aiRiskScore: 3,
    moduleStates: {
      performanceDashboard: false,
      auditTrail: false,
      amendmentEngine: false
    }
  });
  const [currentStep, setCurrentStep] = useState(1);

  const updateData = (newData: Partial<PANDORAData>) => {
    console.log('Updating PANDORA data:', newData);
    setData(prevData => ({ ...prevData, ...newData }));
  };

  const markStepComplete = (stepNumber: number) => {
    const stepKey = `step${stepNumber}`;
    if (!data.completedSteps.includes(stepKey)) {
      const updatedSteps = [...data.completedSteps, stepKey].sort();
      updateData({ completedSteps: updatedSteps });
      
      // Activate modules after step 16 completion
      if (stepNumber === 16) {
        updateData({
          moduleStates: {
            performanceDashboard: true,
            auditTrail: true,
            amendmentEngine: true
          }
        });
      }
      
      toast.success(`Step ${stepNumber} completed!`);
    }
  };

  const goToStep = (stepNumber: number) => {
    setCurrentStep(stepNumber);
  };

  const nextStep = () => {
    if (currentStep < data.totalSteps) {
      markStepComplete(currentStep);
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const steps = [
    { 
      id: 1, 
      name: 'Agreement Initialisation',
      title: 'Agreement Initialisation', 
      icon: FileText, 
      description: 'Setup agreement type and basic parameters',
      component: AgreementInitialisation,
      required: true
    },
    { 
      id: 2, 
      name: 'Entity Management',
      title: 'Entity Management', 
      icon: Users, 
      description: 'Define parties, roles, and business relationships',
      component: EntityManagement,
      required: true
    },
    { 
      id: 3, 
      name: 'IP Asset Management',
      title: 'IP Asset Management', 
      icon: Shield, 
      description: 'Upload and configure IP assets with tokenization',
      component: IPAssetManagement,
      required: true
    },
    { 
      id: 4, 
      name: 'Territory & Market',
      title: 'Territory & Market', 
      icon: MapPin, 
      description: 'Define geographic scope and market access',
      component: TerritoryMarket,
      required: true
    },
    { 
      id: 5, 
      name: 'Financial Terms',
      title: 'Financial Terms', 
      icon: Calculator, 
      description: 'Set royalty rates, guarantees, and caps',
      component: FinancialTerms,
      required: true
    },
    { 
      id: 6, 
      name: 'Payment Terms',
      title: 'Payment Terms', 
      icon: CreditCard, 
      description: 'Configure payment frequency and methods',
      component: PaymentTerms,
      required: true
    },
    { 
      id: 7, 
      name: 'Reporting & Audit',
      title: 'Reporting & Audit', 
      icon: BarChart3, 
      description: 'Setup KPIs, audit schedules, and compliance',
      component: ReportingAudit,
      required: true
    },
    { 
      id: 8, 
      name: 'Co-branding Partnership',
      title: 'Co-branding Partnership', 
      icon: Link, 
      description: 'Define brand partnership and collaboration terms',
      component: CoBrandingPartnership,
      required: false
    },
    { 
      id: 9, 
      name: 'Legal Safeguards',
      title: 'Legal Safeguards', 
      icon: Gavel, 
      description: 'Risk management, liability, and legal protection',
      component: LegalSafeguards,
      required: true
    },
    { 
      id: 10, 
      name: 'Royalty Distribution',
      title: 'Royalty Distribution', 
      icon: Coins, 
      description: 'Multi-tier revenue sharing and distribution',
      component: RoyaltyDistribution,
      required: true
    },
    { 
      id: 11, 
      name: 'Usage Restrictions',
      title: 'Usage Restrictions', 
      icon: AlertTriangle, 
      description: 'Define usage rights, restrictions, and resale terms',
      component: UsageRestrictions,
      required: true
    },
    { 
      id: 12, 
      name: 'Downstream Distribution',
      title: 'Downstream Distribution', 
      icon: TrendingUp, 
      description: 'Distribution models and channel partnerships',
      component: DownstreamDistribution,
      required: true
    },
    { 
      id: 13, 
      name: 'Usage Condition Triggers',
      title: 'Usage Condition Triggers', 
      icon: Zap, 
      description: 'Automated milestone-based contract updates',
      component: UsageConditionTriggers,
      required: false
    },
    { 
      id: 14, 
      name: 'Legacy Asset Replacement',
      title: 'Legacy Asset Replacement', 
      icon: RefreshCw, 
      description: 'AI-assisted migration of existing IP assets',
      component: LegacyAssetReplacement,
      required: false
    },
    { 
      id: 15, 
      name: 'IP Group Licensing',
      title: 'IP Group Licensing', 
      icon: Target, 
      description: 'Bundle templates and group licensing logic',
      component: IPGroupLicensing,
      required: false
    },
    { 
      id: 16, 
      name: 'Tokenization & Verification',
      title: 'Tokenization & Verification', 
      icon: CheckCircle, 
      description: 'Final tokenization and blockchain deployment',
      component: TokenizationVerification,
      required: true
    }
  ];

  // Post-tokenization modules (activate after step 16 completion)
  const postTokenizationModules = [
    { 
      id: 'performance', 
      title: 'Performance Dashboard', 
      icon: BarChart3, 
      description: 'Real-time analytics and KPI monitoring',
      component: PerformanceDashboard
    },
    { 
      id: 'audit', 
      title: 'Audit Trail', 
      icon: Shield, 
      description: 'Immutable transaction and compliance history',
      component: AuditTrail
    },
    { 
      id: 'amendment', 
      title: 'Amendment Engine', 
      icon: Settings, 
      description: 'Smart contract updates and versioning',
      component: AmendmentTermination
    },
    { 
      id: 'compliance', 
      title: 'Performance Compliance', 
      icon: CheckCircle, 
      description: 'Automated compliance monitoring and reporting',
      component: PerformanceCompliance
    },
    { 
      id: 'simulation', 
      title: 'What-If Scenarios', 
      icon: Brain, 
      description: 'AI-powered deal comparison and revenue modeling',
      component: ScenarioSimulation
    }
  ];

  const renderCurrentStep = () => {
    const step = steps.find(s => s.id === currentStep);
    if (!step) return null;

    const StepComponent = step.component;
    return <StepComponent data={data} updateData={updateData} />;
  };

  const completionPercentage = (data.completedSteps.length / data.totalSteps) * 100;
  const isTokenizationComplete = data.completedSteps.includes('step16');

  return (
    <Layout>
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">PANDORA SLA</h1>
          <p className="text-xl text-gray-600">
            Multi-Token Smart Licensing Agreement Platform
          </p>
          <div className="flex items-center justify-center gap-4">
            <Progress value={completionPercentage} className="w-64 h-3" />
            <Badge variant="outline" className="px-3 py-1">
              {data.completedSteps.length}/{data.totalSteps} Steps Complete
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Steps Navigation */}
          <div className="lg:col-span-1">
            <PANDORASteps 
              steps={steps}
              currentStep={currentStep}
              completedSteps={data.completedSteps}
              onStepClick={goToStep}
              moduleStates={data.moduleStates}
            />

            {/* Post-Tokenization Modules */}
            {isTokenizationComplete && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-3 text-green-700">
                  <Globe className="w-5 h-5 inline mr-2" />
                  Active Modules
                </h3>
                <div className="space-y-2">
                  {postTokenizationModules.map(module => (
                    <Card key={module.id} className="cursor-pointer hover:shadow-md transition-shadow bg-green-50 border-green-200">
                      <CardContent className="p-3">
                        <div className="flex items-center gap-2">
                          <module.icon className="w-4 h-4 text-green-600" />
                          <div>
                            <div className="font-medium text-green-800 text-sm">{module.title}</div>
                            <div className="text-xs text-green-600">{module.description}</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Step Header */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {React.createElement(steps.find(s => s.id === currentStep)?.icon || FileText, {
                      className: "w-6 h-6 text-blue-600"
                    })}
                    <div>
                      <CardTitle className="text-xl">
                        Step {currentStep}: {steps.find(s => s.id === currentStep)?.title}
                      </CardTitle>
                      <p className="text-sm text-gray-600">
                        {steps.find(s => s.id === currentStep)?.description}
                      </p>
                    </div>
                  </div>
                  <Badge 
                    variant={data.completedSteps.includes(`step${currentStep}`) ? 'default' : 'secondary'}
                  >
                    {data.completedSteps.includes(`step${currentStep}`) ? 'Completed' : 'In Progress'}
                  </Badge>
                </div>
              </CardHeader>
            </Card>

            {/* Step Content */}
            {renderCurrentStep()}

            {/* Navigation Buttons */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex justify-between">
                  <Button 
                    variant="outline" 
                    onClick={prevStep}
                    disabled={currentStep === 1}
                  >
                    Previous Step
                  </Button>
                  <Button 
                    onClick={nextStep}
                    disabled={currentStep === data.totalSteps}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {currentStep === data.totalSteps ? 'Complete Agreement' : 'Next Step'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar - AI Assistant */}
          <div className="lg:col-span-1">
            <PANDORAAIAssistant 
              pandoraData={data} 
              currentStep={currentStep} 
              onSuggestionApply={(suggestion) => {
                console.log('AI suggestion applied:', suggestion);
                toast.success('AI suggestion applied');
              }}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default MultiTokenSLA;
