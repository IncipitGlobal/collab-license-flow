
import React, { useState, useEffect } from 'react';
import MainLayout from '@/components/MainLayout';
import { 
  FileText, Users, Shield, MapPin, Calculator, CreditCard,
  BarChart3, Gavel, Coins, CheckCircle, Brain, AlertTriangle,
  TrendingUp, Zap, Settings, RefreshCw, Target, Link, Globe
} from 'lucide-react';
import { toast } from 'sonner';
import { NotificationCenter } from '@/components/sla/NotificationCenter';
import { PANDORASteps } from '@/components/pandora/PANDORASteps';
import { PANDORAAIAssistant } from '@/components/pandora/PANDORAAIAssistant';
import { PANDORAHeader } from '@/components/pandora/PANDORAHeader';
import { PANDORAProgress } from '@/components/pandora/PANDORAProgress';
import { PANDORAMainContent } from '@/components/pandora/PANDORAMainContent';
import { PANDORAProvider, usePANDORA } from '@/contexts/PANDORAContext';
import { usePANDORAValidation } from '@/hooks/usePANDORAValidation';
import { useAutoSave } from '@/hooks/useAutoSave';
import { useAIIntegration } from '@/hooks/useAIIntegration';
import { PANDORAData, Step } from '@/types/pandora';
import { AuthGuard } from '@/components/auth/AuthGuard';
import { DraftManager } from '@/components/sla/DraftManager';
import { PartyInvitation } from '@/components/sla/PartyInvitation';
import { useDraftPersistence } from '@/hooks/useDraftPersistence';
import { CollaborationIndicator } from '@/components/sla/CollaborationIndicator';
import { StepComments } from '@/components/sla/StepComments';
import { useRealtimePresence } from '@/hooks/useRealtimePresence';
import { VersionHistoryComparison } from '@/components/sla/VersionHistoryComparison';
import { FieldLockingProvider } from '@/components/sla/FieldLockingContext';
import { ApprovalWorkflow } from '@/components/sla/ApprovalWorkflow';
import { SignatureCollection } from '@/components/sla/SignatureCollection';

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

// Import components from index
import { 
  CoBrandingPartnership, LegalSafeguards, RoyaltyDistribution, 
  UsageConditionTriggers, LegacyAssetReplacement, IPGroupLicensing, 
  TokenizationVerification, PerformanceMonitoring, AmendmentEngine, 
  ComprehensiveAnalytics, ScenarioSimulation 
} from '@/components/pandora/steps/index';

const MultiTokenSLAContent = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [showAIAssistant, setShowAIAssistant] = useState(true);
  const [isApproved, setIsApproved] = useState(false);
  
  const { state, updateData } = usePANDORA();
  const { validateStep, isStepValid, calculateRiskScore } = usePANDORAValidation();
  const { loadFromLocalStorage } = useAutoSave();
  const { analyzeWithAI, isAnalyzing } = useAIIntegration();
  const { currentDraft, saveDraft, autoSave, fetchDrafts } = useDraftPersistence();
  const { onlineUsers, updateActiveStep, currentUserId } = useRealtimePresence(currentDraft?.id || null);

  // Check if draft is approved
  useEffect(() => {
    if (currentDraft) {
      setIsApproved(currentDraft.status === 'approved');
    }
  }, [currentDraft]);

  // Load saved data on mount
  useEffect(() => {
    const savedData = loadFromLocalStorage();
    if (savedData) {
      updateData(savedData);
      toast.success("Draft agreement loaded from your last session");
    }
  }, [loadFromLocalStorage, updateData]);

  // Update risk score when data changes
  useEffect(() => {
    const newRiskScore = calculateRiskScore(state);
    if (newRiskScore !== state.aiRiskScore) {
      updateData({ aiRiskScore: newRiskScore });
    }
  }, [state, calculateRiskScore, updateData]);

  // Auto-save to database when state changes
  useEffect(() => {
    if (state.completedSteps.length > 0) {
      autoSave(state);
    }
  }, [state, autoSave]);

  // Update presence when step changes
  useEffect(() => {
    updateActiveStep(activeStep);
  }, [activeStep, updateActiveStep]);

  const handleLoadDraft = (data: PANDORAData) => {
    updateData(data);
    toast.success('Draft loaded successfully');
  };

  const handleRestoreVersion = async (data: PANDORAData) => {
    // Save current state as new version before restoring
    await saveDraft(state);
    // Then update with restored data
    updateData(data);
    await saveDraft(data);
    fetchDrafts();
  };

  const handleApprovalComplete = () => {
    setIsApproved(true);
    toast.success('Agreement approved! You can now collect signatures.');
  };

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
    { id: 17, name: 'Performance Monitoring', icon: BarChart3, required: true },
    { id: 18, name: 'Amendment Engine', icon: Settings, required: false },
    { id: 19, name: 'Comprehensive Analytics', icon: Target, required: false },
    { id: 20, name: 'Scenario Simulation', icon: Brain, required: false }
  ];

  const markStepCompleted = (stepId: string) => {
    updateData({
      completedSteps: [...new Set([...state.completedSteps, stepId])]
    });
  };

  const handleNextStep = async () => {
    const errors = validateStep(activeStep, state);
    const hasErrors = errors.filter(e => e.severity === 'error').length > 0;
    
    if (!hasErrors) {
      markStepCompleted(`step${activeStep}`);
      
      // Auto-activate modules when reaching certain steps
      if (activeStep === 16) {
        updateData({
          moduleStates: {
            performanceDashboard: true,
            auditTrail: true,
            amendmentEngine: true
          }
        });
        toast.success("Agreement digitized! Advanced modules are now active.");
      }
      
      setActiveStep(prev => Math.min(20, prev + 1));
      
      // Run AI analysis every few steps
      if (activeStep % 3 === 0 && !isAnalyzing) {
        try {
          await analyzeWithAI(state);
          toast.success("AI analysis updated");
        } catch (error) {
          console.error('AI analysis failed:', error);
        }
      }
    } else {
      const errorMessages = errors
        .filter(e => e.severity === 'error')
        .map(e => e.message);
      
      updateData({
        validationErrors: {
          ...state.validationErrors,
          [`step${activeStep}`]: errorMessages
        }
      });
      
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
        return <AgreementInitialisation data={state} updateData={updateData} />;
      case 2:
        return <EntityManagement data={state} updateData={updateData} />;
      case 3:
        return <IPAssetManagement data={state} updateData={updateData} />;
      case 4:
        return <TerritoryMarket data={state} updateData={updateData} />;
      case 5:
        return <FinancialTerms data={state} updateData={updateData} />;
      case 6:
        return <PaymentTerms data={state} updateData={updateData} />;
      case 7:
        return <ReportingAudit data={state} updateData={updateData} />;
      case 8:
        return <CoBrandingPartnership data={state} updateData={updateData} />;
      case 9:
        return <LegalSafeguards data={state} updateData={updateData} />;
      case 10:
        return <RoyaltyDistribution data={state} updateData={updateData} />;
      case 11:
        return <UsageRestrictions data={state} updateData={updateData} />;
      case 12:
        return <DownstreamDistribution data={state} updateData={updateData} />;
      case 13:
        return <UsageConditionTriggers data={state} updateData={updateData} />;
      case 14:
        return <LegacyAssetReplacement data={state} updateData={updateData} />;
      case 15:
        return <IPGroupLicensing data={state} updateData={updateData} />;
      case 16:
        return <TokenizationVerification data={state} updateData={updateData} />;
      case 17:
        return <PerformanceMonitoring data={state} updateData={updateData} />;
      case 18:
        return <AmendmentEngine data={state} updateData={updateData} />;
      case 19:
        return <ComprehensiveAnalytics data={state} updateData={updateData} />;
      case 20:
        return <ScenarioSimulation data={state} updateData={updateData} />;
      default:
        return <div>Step not implemented</div>;
    }
  };

  return (
    <MainLayout>
      <FieldLockingProvider draftId={currentDraft?.id || null}>
        <div className="container mx-auto py-6">
          {/* Top Bar with Draft Management, Collaboration & Invitations */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <DraftManager currentData={state} onLoadDraft={handleLoadDraft} />
              {currentDraft?.id && (
                <VersionHistoryComparison 
                  draftId={currentDraft.id} 
                  currentVersion={currentDraft.version}
                  onRestoreVersion={handleRestoreVersion}
                />
              )}
              <PartyInvitation draftId={currentDraft?.id || null} />
              <ApprovalWorkflow draftId={currentDraft?.id || null} onApprovalComplete={handleApprovalComplete} />
              {currentDraft?.id && (
                <StepComments 
                  draftId={currentDraft.id} 
                  stepNumber={activeStep} 
                  stepName={currentStepData?.name || `Step ${activeStep}`}
                  draftTitle={currentDraft.title}
                />
              )}
            </div>
            <div className="flex items-center gap-4">
              <CollaborationIndicator 
                onlineUsers={onlineUsers} 
                currentUserId={currentUserId}
                currentStep={activeStep}
              />
              <NotificationCenter />
            </div>
          </div>

        <PANDORAHeader
          data={state}
          showAIAssistant={showAIAssistant}
          onToggleAIAssistant={() => setShowAIAssistant(!showAIAssistant)}
        />

        <PANDORAProgress
          steps={steps}
          activeStep={activeStep}
          completedSteps={state.completedSteps}
          currentStepName={currentStepData?.name}
        />

        <div className="grid grid-cols-12 gap-6">
          {/* Steps Navigation */}
          <div className="col-span-12 lg:col-span-3">
            <PANDORASteps 
              steps={steps} 
              activeStep={activeStep} 
              completedSteps={state.completedSteps}
              onStepClick={setActiveStep}
              validationErrors={state.validationErrors}
              moduleStates={state.moduleStates}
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
            <div className="col-span-12 lg:col-span-3 space-y-6">
              <PANDORAAIAssistant 
                currentStep={activeStep}
                pandoraData={state}
                onSuggestionApply={(suggestion) => {
                  toast.success("AI suggestion applied");
                }}
              />
              {/* Signature Collection - Only show when approved */}
              {currentDraft?.id && (
                <SignatureCollection 
                  draftId={currentDraft.id}
                  isApproved={isApproved}
                  onSignatureComplete={() => {
                    toast.success('Signature recorded successfully!');
                  }}
                />
              )}
            </div>
          )}
        </div>
      </div>
      </FieldLockingProvider>
    </MainLayout>
  );
};

const MultiTokenSLA = () => {
  return (
    <AuthGuard>
      <PANDORAProvider>
        <MultiTokenSLAContent />
      </PANDORAProvider>
    </AuthGuard>
  );
};

export default MultiTokenSLA;
