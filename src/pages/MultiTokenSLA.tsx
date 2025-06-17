import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { 
  FileText, Users, Shield, MapPin, Calculator, CreditCard,
  BarChart3, Gavel, Coins, CheckCircle, Brain, AlertTriangle,
  TrendingUp, Zap, Settings, RefreshCw, Target, Link, Globe
} from 'lucide-react';
import { toast } from 'sonner';
import { PANDORASteps } from '@/components/pandora/PANDORASteps';
import { PANDORAAIAssistant } from '@/components/pandora/PANDORAAIAssistant';
import { PANDORAHeader } from '@/components/pandora/PANDORAHeader';
import { PANDORAProgress } from '@/components/pandora/PANDORAProgress';
import { PANDORAMainContent } from '@/components/pandora/PANDORAMainContent';
import { usePANDORAValidation } from '@/hooks/usePANDORAValidation';
import { PANDORAData, Step } from '@/types/pandora';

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

// Import placeholder components from index
import { 
  CoBrandingPartnership, LegalSafeguards, RoyaltyDistribution, 
  UsageConditionTriggers, LegacyAssetReplacement, IPGroupLicensing, 
  TokenizationVerification, PerformanceMonitoring, AmendmentEngine, 
  ScenarioSimulation, ComprehensiveAnalytics 
} from '@/components/pandora/steps/index';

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
  const { validateStep } = usePANDORAValidation();

  const steps: Step[] = [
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
    { id: 16, name: 'Digital Verification', icon: CheckCircle, required: true },
    { id: 17, name: 'Performance Monitoring', icon: BarChart3, required: false },
    { id: 18, name: 'Amendment Engine', icon: Settings, required: false },
    { id: 19, name: 'Comprehensive Analytics', icon: Target, required: false },
    { id: 20, name: 'Scenario Simulation', icon: Brain, required: false }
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

  const handleNextStep = () => {
    const errors = validateStep(activeStep, pandoraData);
    
    if (errors.length === 0) {
      markStepCompleted(`step${activeStep}`);
      
      // Auto-activate modules when reaching certain steps
      if (activeStep === 16) {
        updatePANDORAData({
          moduleStates: {
            performanceDashboard: true,
            auditTrail: true,
            amendmentEngine: true
          }
        });
        toast.success("Agreement digitized! Performance Dashboard, Audit Trail, and Amendment Engine are now active.");
      }
      
      setActiveStep(prev => Math.min(20, prev + 1));
    } else {
      setPANDORAData(prev => ({
        ...prev,
        validationErrors: {
          ...prev.validationErrors,
          [`step${activeStep}`]: errors
        }
      }));
      toast.error("Please fix the validation errors before proceeding");
    }
  };

  const handlePreviousStep = () => {
    setActiveStep(prev => Math.max(1, prev - 1));
  };

  const currentStepData = steps.find(step => step.id === activeStep);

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
        return <PerformanceMonitoring data={pandoraData} updateData={updatePANDORAData} />;
      case 18:
        return <AmendmentEngine data={pandoraData} updateData={updatePANDORAData} />;
      case 19:
        return <ComprehensiveAnalytics data={pandoraData} updateData={updatePANDORAData} />;
      case 20:
        return <ScenarioSimulation data={pandoraData} updateData={updatePANDORAData} />;
      default:
        return <div>Step not implemented</div>;
    }
  };

  return (
    <Layout>
      <div className="container mx-auto py-6">
        <PANDORAHeader
          data={pandoraData}
          showAIAssistant={showAIAssistant}
          onToggleAIAssistant={() => setShowAIAssistant(!showAIAssistant)}
        />

        <PANDORAProgress
          steps={steps}
          activeStep={activeStep}
          completedSteps={pandoraData.completedSteps}
          currentStepName={currentStepData?.name}
        />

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
          <PANDORAMainContent
            activeStep={activeStep}
            currentStepData={currentStepData}
            showAIAssistant={showAIAssistant}
            onPrevious={handlePreviousStep}
            onNext={handleNextStep}
          >
            {renderStepContent()}
          </PANDORAMainContent>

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
