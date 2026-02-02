import React, { useState } from 'react';
import MainLayout from '@/components/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Users, 
  Shield, 
  MapPin, 
  Calculator, 
  CreditCard,
  BarChart3,
  Gavel,
  Coins,
  CheckCircle,
  Brain,
  AlertTriangle,
  TrendingUp
} from 'lucide-react';
import { toast } from 'sonner';
import { NotificationCenter } from '@/components/sla/NotificationCenter';
import { SLASteps } from '@/components/sla/SLASteps';
import { SLAAIAssistant } from '@/components/sla/SLAAIAssistant';
import { NotificationPreferences } from '@/components/sla/NotificationPreferences';
import { AgreementInitialisation } from '@/components/sla/steps/AgreementInitialisation';
import { EntityManagement } from '@/components/sla/steps/EntityManagement';
import { IPAssetManagement } from '@/components/sla/steps/IPAssetManagement';
import { TerritoryMarket } from '@/components/sla/steps/TerritoryMarket';
import { FinancialTerms } from '@/components/sla/steps/FinancialTerms';
import { PaymentTerms } from '@/components/sla/steps/PaymentTerms';
import { ReportingAudit } from '@/components/sla/steps/ReportingAudit';
import { PerformanceCompliance } from '@/components/sla/steps/PerformanceCompliance';
import { CoBrandingPartnership } from '@/components/sla/steps/CoBrandingPartnership';
import { LegalSafeguards } from '@/components/sla/steps/LegalSafeguards';
import { RoyaltyDistribution } from '@/components/sla/steps/RoyaltyDistribution';
import { TokenizationVerification } from '@/components/sla/steps/TokenizationVerification';
import { ScenarioSimulation } from '@/components/sla/steps/ScenarioSimulation';
import { MonitoringDashboard } from '@/components/sla/steps/MonitoringDashboard';
import { AmendmentTermination } from '@/components/sla/steps/AmendmentTermination';

export interface SLAData {
  // Agreement Initialisation
  agreementType?: 'standard' | 'exclusive' | 'sub-license' | 'distribution';
  agreementTitle?: string;
  effectiveDate?: string;
  terminationDate?: string;
  renewalRules?: string;
  licensingDescription?: string;
  
  // Entity Management
  parties?: Array<{
    id: string;
    role: 'licensor' | 'licensee' | 'sub-licensor' | 'distributor' | 'agent';
    legalName: string;
    registrationNumber: string;
    revenueShare: number;
    email?: string;
    businessValidated?: boolean;
  }>;
  
  // IP Asset Management
  tokenizedIPPhoto?: File;
  tokenizedIPHash?: string;
  ipCertificateId?: string;
  ipType?: 'copyright' | 'trademark' | 'creative-asset';
  chainOfTitle?: File[];
  usageRights?: string[];
  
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
  reportingFrequency?: 'monthly' | 'quarterly' | 'annual';
  reportDeadlineDays?: number;
  auditRightsEnabled?: boolean;
  
  // Performance & Compliance
  qualityStandards?: string;
  materialBreachDefinition?: string;
  remediationPeriodDays?: number;
  
  // Co-branding Partnership
  brandUsageRights?: string[];
  coMarketingEnabled?: boolean;
  brandGuidelinesUrl?: string;
  brandApprovalRequired?: boolean;
  
  // Legal Safeguards
  indemnificationScope?: string;
  liabilityLimit?: number;
  insuranceRequired?: boolean;
  insuranceAmount?: number;
  disputeResolution?: 'arbitration' | 'mediation' | 'litigation';
  governingLaw?: string;
  
  // Royalty Distribution
  distributionPriorities?: Array<{ partyId: string; priority: number; percentage: number }>;
  waterfallEnabled?: boolean;
  minimumDistributionAmount?: number;
  
  // Tokenization & Verification
  agreementHash?: string;
  blockchainEnabled?: boolean;
  digitalSignatures?: Array<{ partyId: string; signature?: string; timestamp?: string }>;
  certificateGenerated?: boolean;
  
  // Scenario Simulation
  simulationResults?: Array<{ scenario: string; revenue: number; risk: number; description?: string }>;
  optimizationSuggestions?: string[];
  riskFactors?: string[];
  
  // Monitoring Dashboard
  kpiTargets?: Array<{ metric: string; target: number; current?: number }>;
  alertThresholds?: Record<string, number>;
  monitoringEnabled?: boolean;
  
  // Amendment & Termination
  amendmentProcedure?: string;
  terminationConditions?: string[];
  noticePeriodDays?: number;
  postTerminationObligations?: string;
  
  // Other sections...
  completedSteps: string[];
  validationErrors: Record<string, string[]>;
  aiRiskScore?: number;
  aiSuggestions?: string[];
}

const initialSLAData: SLAData = {
  completedSteps: [],
  validationErrors: {},
  aiRiskScore: 5,
  aiSuggestions: []
};

const SmartLicensingAgreement = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [slaData, setSLAData] = useState<SLAData>(initialSLAData);
  const [showAIAssistant, setShowAIAssistant] = useState(true);
  const [draftId, setDraftId] = useState<string | undefined>(undefined);

  const steps = [
    { id: 1, name: 'Agreement Initialisation', icon: FileText, required: true },
    { id: 2, name: 'Entity Management', icon: Users, required: true },
    { id: 3, name: 'IP Asset Management', icon: Shield, required: true },
    { id: 4, name: 'Territory & Market', icon: MapPin, required: true },
    { id: 5, name: 'Financial Terms', icon: Calculator, required: true },
    { id: 6, name: 'Payment Terms', icon: CreditCard, required: true },
    { id: 7, name: 'Reporting & Audit', icon: BarChart3, required: true },
    { id: 8, name: 'Performance & Compliance', icon: TrendingUp, required: true },
    { id: 9, name: 'Co-branding Partnership', icon: Users, required: false },
    { id: 10, name: 'Legal Safeguards', icon: Gavel, required: true },
    { id: 11, name: 'Royalty Distribution', icon: Coins, required: true },
    { id: 12, name: 'Tokenization & Verification', icon: CheckCircle, required: true },
    { id: 13, name: 'Scenario Simulation', icon: Brain, required: false },
    { id: 14, name: 'Monitoring Dashboard', icon: BarChart3, required: false },
    { id: 15, name: 'Amendment & Termination', icon: AlertTriangle, required: false }
  ];

  const updateSLAData = (data: Partial<SLAData>) => {
    setSLAData(prev => ({ ...prev, ...data }));
  };

  const markStepCompleted = (stepId: string) => {
    setSLAData(prev => ({
      ...prev,
      completedSteps: [...new Set([...prev.completedSteps, stepId])]
    }));
  };

  const validateStep = (stepNumber: number): boolean => {
    const errors: string[] = [];
    
    switch (stepNumber) {
      case 1:
        if (!slaData.agreementType) errors.push('Agreement type is required');
        if (!slaData.agreementTitle) errors.push('Agreement title is required');
        if (!slaData.effectiveDate) errors.push('Effective date is required');
        if (!slaData.terminationDate) errors.push('Termination date is required');
        if (!slaData.licensingDescription) errors.push('Licensing description is required');
        break;
      case 2:
        if (!slaData.parties || slaData.parties.length < 2) {
          errors.push('At least 2 parties are required');
        }
        if (slaData.parties) {
          const totalRevenue = slaData.parties.reduce((sum, party) => sum + party.revenueShare, 0);
          if (Math.abs(totalRevenue - 100) > 0.01) {
            errors.push('Revenue shares must total 100%');
          }
        }
        break;
      // Add validation for other steps...
    }

    setSLAData(prev => ({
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
      setActiveStep(prev => Math.min(15, prev + 1));
    } else {
      toast.error("Please fix the validation errors before proceeding");
    }
  };

  const handlePreviousStep = () => {
    setActiveStep(prev => Math.max(1, prev - 1));
  };

  const currentStepData = steps.find(step => step.id === activeStep);
  const progress = (slaData.completedSteps.length / steps.filter(s => s.required).length) * 100;

  const renderStepContent = () => {
    switch (activeStep) {
      case 1:
        return <AgreementInitialisation data={slaData} updateData={updateSLAData} />;
      case 2:
        return <EntityManagement data={slaData} updateData={updateSLAData} />;
      case 3:
        return <IPAssetManagement data={slaData} updateData={updateSLAData} />;
      case 4:
        return <TerritoryMarket data={slaData} updateData={updateSLAData} />;
      case 5:
        return <FinancialTerms data={slaData} updateData={updateSLAData} />;
      case 6:
        return <PaymentTerms data={slaData} updateData={updateSLAData} />;
      case 7:
        return <ReportingAudit data={slaData} updateData={updateSLAData} />;
      case 8:
        return <PerformanceCompliance data={slaData} updateData={updateSLAData} />;
      case 9:
        return <CoBrandingPartnership data={slaData} updateData={updateSLAData} />;
      case 10:
        return <LegalSafeguards data={slaData} updateData={updateSLAData} />;
      case 11:
        return <RoyaltyDistribution data={slaData} updateData={updateSLAData} />;
      case 12:
        return <TokenizationVerification data={slaData} updateData={updateSLAData} draftId={draftId} />;
      case 13:
        return <ScenarioSimulation data={slaData} updateData={updateSLAData} />;
      case 14:
        return <MonitoringDashboard data={slaData} updateData={updateSLAData} />;
      case 15:
        return <AmendmentTermination data={slaData} updateData={updateSLAData} />;
      default:
        return <div>Step not implemented</div>;
    }
  };

  return (
    <MainLayout>
      <div className="container mx-auto py-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Smart Cooperative Licensing Agreement</h1>
            <p className="text-muted-foreground">
              Create, negotiate, and monitor complex IP licenses with AI guidance
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={slaData.aiRiskScore! <= 3 ? "default" : slaData.aiRiskScore! <= 7 ? "secondary" : "destructive"}>
              Risk Score: {slaData.aiRiskScore}/10
            </Badge>
            <NotificationCenter />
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
          </CardContent>
        </Card>

        <div className="grid grid-cols-12 gap-6">
          {/* Steps Navigation */}
          <div className="col-span-12 lg:col-span-3">
            <SLASteps 
              steps={steps} 
              activeStep={activeStep} 
              completedSteps={slaData.completedSteps}
              onStepClick={setActiveStep}
              validationErrors={slaData.validationErrors}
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
                    disabled={activeStep === 15}
                  >
                    {activeStep === 15 ? 'Complete' : 'Next Step'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Assistant Panel */}
          {showAIAssistant && (
            <div className="col-span-12 lg:col-span-3">
              <SLAAIAssistant 
                currentStep={activeStep}
                slaData={slaData}
                onSuggestionApply={(suggestion) => {
                  toast.success("AI suggestion applied");
                }}
              />
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default SmartLicensingAgreement;
