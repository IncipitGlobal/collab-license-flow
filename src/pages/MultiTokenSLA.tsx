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
  downstreamDistributors?: Array<{
    id: string;
    region: string;
    distributorName: string;
    royaltyTier: number;
  }>;
  distributionChannels?: Array<{
    id: string;
    type: string;
    name: string;
    region: string;
    minimumCommitment: number;
  }>;
  minimumSalesTarget?: number;
  targetCurrency?: string;
  marketPenetrationTarget?: number;
  performanceReportingFrequency?: string;
  performanceReviewPeriod?: string;
  performanceBonusesEnabled?: boolean;
  territoryConflictResolution?: string;
  territoryProtection?: boolean;
  crossTerritorySalesAllowed?: boolean;

  // Performance & Compliance
  revenueTarget?: number;
  expectedGrowthRate?: number;
  performanceEvaluationPeriod?: string;
  performanceMetrics?: string;
  revenueMonitoring?: boolean;
  complianceMonitoring?: boolean;
  territoryMonitoring?: boolean;
  performanceAlerts?: boolean;
  alertThresholds?: string;
  selectedComplianceTokens?: string[];
  expansionThreshold?: number;
  expansionReviewPeriod?: string;
  autoExpansion?: boolean;
  expansionCriteria?: string;
  bonusThreshold?: number;
  penaltyThreshold?: number;
  incentiveStructure?: string;
  
  // Tracking & Analytics
  trackingIds?: string[];
  skuMappings?: Record<string, string>;
  tokenMetadata?: Array<{
    assetId: string;
    tokenId: string;
    hash: string;
    generatedAt: string;
    status: string;
  }>;

  // Co-branding Partnership
  brandingLevel?: string;
  brandPlacement?: string;
  logoUsageGuidelines?: string;
  brandApprovalRequired?: boolean;
  minimumMarketingSpend?: number;
  marketingCurrency?: string;
  marketingCommitments?: string[];
  promotionFrequency?: string;
  contentSharingRights?: string;
  crossPromotionalTerms?: string[];
  socialMediaMentions?: boolean;
  hashtagCampaigns?: boolean;
  contentCollaboration?: boolean;
  influencerAccess?: boolean;
  digitalMarketingGuidelines?: string;
  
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

const initialPANDORAData: PANDORAData = {
  completedSteps: [],
  validationErrors: {},
  aiRiskScore: 5,
  aiSuggestions: [],
  moduleStates: {
    performanceDashboard: false,
    auditTrail: false,
    amendmentEngine: false
  }
};

const MultiTokenSLA = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [pandoraData, setPANDORAData] = useState<PANDORAData>(initialPANDORAData);
  const [showAIAssistant, setShowAIAssistant] = useState(true);

  const steps = [
    { id: 1, name: 'Agreement Initialisation', icon: FileText, required: true },
    { id: 2, name: 'Entity Management', icon: Users, required: true },
    { id: 3, name: 'IP Asset Management', icon: Shield, required: true },
    { id: 4, name: 'Territory & Market', icon: MapPin, required: true },
    { id: 5, name: 'Financial Terms', icon: Calculator, required: true },
    { id: 6, name: 'Payment Terms', icon: CreditCard, required: true },
    { id: 7, name: 'Reporting & Audit', icon: BarChart3, required: true },
    { id: 8, name: 'Co-branding Partnership', icon: Users, required: false },
    { id: 9, name: 'Legal Safeguards', icon: Gavel, required: true },
    { id: 10, name: 'Royalty Distribution', icon: Coins, required: true },
    { id: 11, name: 'Usage Restrictions & Resale', icon: AlertTriangle, required: true },
    { id: 12, name: 'Downstream Distribution', icon: TrendingUp, required: true },
    { id: 13, name: 'Usage Condition Triggers', icon: Zap, required: false },
    { id: 14, name: 'Legacy Asset Replacement', icon: RefreshCw, required: false },
    { id: 15, name: 'IP Group Licensing', icon: Link, required: false },
    { id: 16, name: 'Tokenization & Verification', icon: CheckCircle, required: true },
    { id: 17, name: 'Scenario Simulation', icon: Brain, required: false },
    { id: 18, name: 'Performance Dashboard', icon: BarChart3, required: false },
    { id: 19, name: 'Audit Trail', icon: Settings, required: false },
    { id: 20, name: 'Amendment & Termination', icon: Globe, required: false }
  ];

  const updatePANDORAData = (data: Partial<PANDORAData>) => {
    setPANDORAData(prev => ({ ...prev, ...data }));
  };

  const markStepCompleted = (stepId: string) => {
    setPANDORAData(prev => ({
      ...prev,
      completedSteps: [...new Set([...prev.completedSteps, stepId])]
    }));
  };

  const validateStep = (stepNumber: number): boolean => {
    const errors: string[] = [];
    
    switch (stepNumber) {
      case 1:
        if (!pandoraData.agreementType) errors.push('Agreement type is required');
        if (!pandoraData.agreementTitle) errors.push('Agreement title is required');
        if (!pandoraData.effectiveDate) errors.push('Effective date is required');
        if (!pandoraData.terminationDate) errors.push('Termination date is required');
        if (!pandoraData.licensingDescription) errors.push('Licensing description is required');
        break;
      case 2:
        if (!pandoraData.parties || pandoraData.parties.length < 2) {
          errors.push('At least 2 parties are required');
        }
        if (pandoraData.parties) {
          const totalRevenue = pandoraData.parties.reduce((sum, party) => sum + party.revenueShare, 0);
          if (Math.abs(totalRevenue - 100) > 0.01) {
            errors.push('Revenue shares must total 100%');
          }
          // Validate required fields for each party
          pandoraData.parties.forEach((party, index) => {
            if (!party.country) errors.push(`Party ${index + 1}: Country is required`);
            if (!party.fullAddress) errors.push(`Party ${index + 1}: Full address is required`);
          });
        }
        break;
      case 3:
        if (!pandoraData.assets || pandoraData.assets.length === 0) {
          errors.push('At least one IP asset is required');
        }
        break;
      case 4:
        if (!pandoraData.territories || pandoraData.territories.length === 0) {
          errors.push('At least one territory must be selected');
        }
        break;
      case 5:
        if (!pandoraData.royaltyRate) errors.push('Base royalty rate is required');
        if (!pandoraData.currency) errors.push('Currency selection is required');
        break;
      case 6:
        if (!pandoraData.paymentFrequency) errors.push('Payment frequency is required');
        break;
      // Add validation for other steps...
    }

    setPANDORAData(prev => ({
      ...prev,
      validationErrors: {
        ...prev.validationErrors,
        [`step${stepNumber}`]: errors
      }
    }));

    return errors.length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(activeStep)) {
      markStepCompleted(`step${activeStep}`);
      
      // Auto-activate modules when reaching certain steps
      if (activeStep === 16) {
        // Activate all modules after tokenization
        updatePANDORAData({
          moduleStates: {
            performanceDashboard: true,
            auditTrail: true,
            amendmentEngine: true
          }
        });
        toast.success("Agreement tokenized! Performance Dashboard, Audit Trail, and Amendment Engine are now active.");
      }
      
      setActiveStep(prev => Math.min(20, prev + 1));
    } else {
      toast.error("Please fix the validation errors before proceeding");
    }
  };

  const handlePreviousStep = () => {
    setActiveStep(prev => Math.max(1, prev - 1));
  };

  const currentStepData = steps.find(step => step.id === activeStep);
  const progress = (pandoraData.completedSteps.length / steps.filter(s => s.required).length) * 100;

  const renderStepContent = () => {
    switch (activeStep) {
      case 1:
        return <AgreementInitialisation data={pandoraData} updateData={updatePANDORAData} />;
      case 2:
        return <EntityManagement data={pandoraData} updateData={updatePANDORAData} />;
      case 3:
        return <IPAssetManagement data={pandoraData} updateData={updatePANDORAData} />;
      case 4:
        return <TerritoryMarket data={pandoraData} updateData={updatePANDORAData} />;
      case 5:
        return <FinancialTerms data={pandoraData} updateData={updatePANDORAData} />;
      case 6:
        return <PaymentTerms data={pandoraData} updateData={updatePANDORAData} />;
      case 7:
        return <ReportingAudit data={pandoraData} updateData={updatePANDORAData} />;
      case 8:
        return <CoBrandingPartnership data={pandoraData} updateData={updatePANDORAData} />;
      case 9:
        return <LegalSafeguards data={pandoraData} updateData={updatePANDORAData} />;
      case 10:
        return <RoyaltyDistribution data={pandoraData} updateData={updatePANDORAData} />;
      case 11:
        return <UsageRestrictions data={pandoraData} updateData={updatePANDORAData} />;
      case 12:
        return <DownstreamDistribution data={pandoraData} updateData={updatePANDORAData} />;
      case 13:
        return <UsageConditionTriggers data={pandoraData} updateData={updatePANDORAData} />;
      case 14:
        return <LegacyAssetReplacement data={pandoraData} updateData={updatePANDORAData} />;
      case 15:
        return <IPGroupLicensing data={pandoraData} updateData={updatePANDORAData} />;
      case 16:
        return <TokenizationVerification data={pandoraData} updateData={updatePANDORAData} />;
      case 17:
        return <ScenarioSimulation data={pandoraData} updateData={updatePANDORAData} />;
      case 18:
        return <PerformanceDashboard data={pandoraData} updateData={updatePANDORAData} />;
      case 19:
        return <AuditTrail data={pandoraData} updateData={updatePANDORAData} />;
      case 20:
        return <AmendmentTermination data={pandoraData} updateData={updatePANDORAData} />;
      default:
        return <div>Step not implemented</div>;
    }
  };

  return (
    <Layout>
      <div className="container mx-auto py-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Multi Token Smart Licensing Agreement (PANDORA)</h1>
            <p className="text-muted-foreground">
              Create, negotiate, and monitor complex multi-asset IP licenses with AI guidance
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant={pandoraData.aiRiskScore! <= 3 ? "default" : pandoraData.aiRiskScore! <= 7 ? "secondary" : "destructive"}>
              Risk Score: {pandoraData.aiRiskScore}/10
            </Badge>
            {pandoraData.moduleStates?.performanceDashboard && (
              <Badge variant="outline" className="text-green-600">
                📊 Dashboard Active
              </Badge>
            )}
            {pandoraData.moduleStates?.auditTrail && (
              <Badge variant="outline" className="text-blue-600">
                📝 Audit Active
              </Badge>
            )}
            {pandoraData.moduleStates?.amendmentEngine && (
              <Badge variant="outline" className="text-purple-600">
                ⚙️ Amendment Active
              </Badge>
            )}
            <Button
              variant="outline"
              onClick={() => setShowAIAssistant(!showAIAssistant)}
            >
              <Brain className="w-4 h-4 mr-2" />
              AI Assistant
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}% complete</span>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="mt-2 text-xs text-muted-foreground">
              Step {activeStep} of 20: {currentStepData?.name}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-12 gap-6">
          {/* Steps Navigation */}
          <div className="col-span-12 lg:col-span-3">
            <PANDORASteps 
              steps={steps} 
              activeStep={activeStep} 
              completedSteps={pandoraData.completedSteps}
              onStepClick={setActiveStep}
              validationErrors={pandoraData.validationErrors}
              moduleStates={pandoraData.moduleStates}
            />
          </div>

          {/* Main Content */}
          <div className={`col-span-12 ${showAIAssistant ? 'lg:col-span-6' : 'lg:col-span-9'}`}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {currentStepData && <currentStepData.icon className="w-5 h-5" />}
                  Step {activeStep}: {currentStepData?.name}
                  {currentStepData?.required && <Badge variant="destructive" className="ml-2">Required</Badge>}
                  {activeStep >= 18 && (
                    <Badge variant="outline" className="ml-2 text-purple-600">
                      Module
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {renderStepContent()}
                
                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={handlePreviousStep}
                    disabled={activeStep === 1}
                  >
                    Previous
                  </Button>
                  <Button
                    onClick={handleNextStep}
                    disabled={activeStep === 20}
                  >
                    {activeStep === 16 ? 'Tokenize & Activate Modules' : activeStep === 20 ? 'Complete' : 'Next Step'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Assistant Panel */}
          {showAIAssistant && (
            <div className="col-span-12 lg:col-span-3">
              <PANDORAAIAssistant 
                currentStep={activeStep}
                pandoraData={pandoraData}
                onSuggestionApply={(suggestion) => {
                  toast.success("AI suggestion applied");
                }}
              />
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default MultiTokenSLA;
