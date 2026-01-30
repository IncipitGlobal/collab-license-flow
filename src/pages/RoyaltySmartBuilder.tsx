import React, { useState } from 'react';
import MainLayout from '@/components/MainLayout';
import { 
  Card, 
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  Users, 
  MapPin, 
  Coins, 
  Tag, 
  Layers, 
  Calendar, 
  CheckCircle, 
  ShieldCheck, 
  BookOpen,
  ArrowRight,
  ChevronRight,
  Save,
  FileEdit,
} from 'lucide-react';
import { Steps } from '@/components/royalfin/smartbuilder/Steps';
import SetupModeSelection from '@/components/royalfin/smartbuilder/SetupModeSelection';
import PartiesIdentification from '@/components/royalfin/smartbuilder/PartiesIdentification';
import ScopeDefinition from '@/components/royalfin/smartbuilder/ScopeDefinition';
import RoyaltyStructure from '@/components/royalfin/smartbuilder/RoyaltyStructure';
import VariableRates from '@/components/royalfin/smartbuilder/VariableRates';
import CoBrandingProvisions from '@/components/royalfin/smartbuilder/CoBrandingProvisions';
import RecoupmentOptions from '@/components/royalfin/smartbuilder/RecoupmentOptions';
import PaymentTerms from '@/components/royalfin/smartbuilder/PaymentTerms';
import ReportingAudit from '@/components/royalfin/smartbuilder/ReportingAudit';
import PerformanceStandards from '@/components/royalfin/smartbuilder/PerformanceStandards';
import LegalSafeguards from '@/components/royalfin/smartbuilder/LegalSafeguards';
import IntellectualProperty from '@/components/royalfin/smartbuilder/IntellectualProperty';
import ReviewFinalization from '@/components/royalfin/smartbuilder/ReviewFinalization';
import { toast } from 'sonner';
import { RoyaltyConfig } from '@/components/royalfin/RoyaltyRateConfig';

export type AgreementMode = 'solo' | 'collaborative' | 'template';
export type AgreementType = 'exclusive' | 'non-exclusive' | 'co-exclusive';

export interface AgreementData {
  // Setup & Mode Selection
  mode?: AgreementMode;
  agreementType?: AgreementType;
  collaborationSettings?: {
    realTimeEditing?: boolean;
    approvalWorkflow?: 'sequential' | 'parallel';
    trackChanges?: boolean;
  };
  versionControl?: {
    enabled?: boolean;
    majorVersions?: boolean;
  };
  
  // Parties Identification
  licensor?: {
    legalName?: string;
    businessAddress?: string;
    registrationDetails?: string;
    taxId?: string;
    authorizedSignatory?: string;
    contactInfo?: string;
    bankingDetails?: string;
  };
  licensee?: {
    legalName?: string;
    businessAddress?: string;
    registrationDetails?: string;
    taxId?: string;
    authorizedSignatory?: string;
    contactInfo?: string;
    financialReferences?: string;
  };
  additionalParties?: Array<{
    name?: string;
    role?: string;
    contactInfo?: string;
  }>;

  // Scope Definition
  scope?: {
    productDescription?: string;
    serviceDescription?: string;
    intellectualProperty?: string;
    territories?: string[];
    excludedTerritories?: string[];
    rights?: string[];
    limitations?: string;
  };

  // Royalty Structure
  royaltyStructure?: {
    config?: RoyaltyConfig;
    minimumGuarantee?: {
      enabled?: boolean;
      amount?: number;
      period?: string;
      currency?: string;
    };
    revenueDefinition?: {
      inclusionCriteria?: string;
      exclusionCriteria?: string;
      deductionsAllowed?: boolean;
      deductionTypes?: string[];
    };
  };

  // Variable Rates
  variableRates?: {
    enablePerformanceTiers?: boolean;
    enableExpansionTriggers?: boolean;
    performanceTiers?: Array<{
      id: string;
      name: string;
      threshold: number;
      rate: number;
      unit: string;
      metric: string;
    }>;
    expansionTriggers?: Array<{
      id: string;
      territory: string;
      salesThreshold: number;
      timeFrameMonths: number;
      bonusRate: number;
    }>;
  };

  // Co-Branding
  coBranding?: {
    enabled?: boolean;
    scope?: {
      allowedProducts?: string;
      restrictions?: string;
      approvalRequired?: boolean;
      qualityStandards?: string;
    };
    royaltyStructure?: {
      baseRate?: number;
      partnerShare?: number;
      splitMethod?: string;
      minimumThreshold?: number;
    };
    brandingGuidelines?: {
      logoUsage?: string;
      brandPositioning?: string;
      marketingMaterials?: string;
      socialMediaGuidelines?: string;
    };
    territories?: {
      allowedRegions?: string;
      exclusions?: string;
      expansionRights?: boolean;
    };
  };

  // Recoupment Options
  recoupment?: {
    hasAdvance?: boolean;
    advanceAmount?: number;
    advanceCurrency?: string;
    recoupmentMethod?: string;
    recoupmentRate?: number;
    crossCollateralization?: boolean;
    crossCollateralizationScope?: string;
    interestOnAdvance?: boolean;
    interestRate?: number;
    recoupmentPeriod?: string;
    periodMonths?: number;
    recoupmentPriority?: string;
    additionalTerms?: string;
  };

  // Payment Terms
  paymentTerms?: {
    paymentSchedule?: string;
    paymentDelay?: number;
    paymentMethods?: string[];
    currency?: string;
    bankingDetails?: string;
    latePenalties?: boolean;
    latePenaltyRate?: number;
    latePenaltyType?: string;
    minimumThreshold?: number;
    escrowRequired?: boolean;
    escrowTerms?: string;
    auditRights?: boolean;
    auditFrequency?: string;
    auditNotice?: number;
    recordKeeping?: string;
    recordRetention?: number;
    additionalTerms?: string;
  };

  // Reporting and Audit
  reportingAudit?: {
    salesReporting?: {
      frequency?: string;
      deadline?: number;
      requiredMetrics?: string[];
      format?: string;
      detailLevel?: string;
    };
    auditRights?: {
      enabled?: boolean;
      frequency?: string;
      scope?: string;
      notice?: number;
      costResponsibility?: string;
      thirdPartyAuditor?: boolean;
    };
    recordKeeping?: {
      retention?: number;
      format?: string;
      location?: string;
      access?: string;
      backup?: boolean;
    };
    compliance?: {
      standardsRequired?: string[];
      certifications?: string[];
      monitoring?: string;
      penalties?: boolean;
    };
    additionalTerms?: string;
  };

  // Performance Standards
  performanceStandards?: {
    minimumRequirements?: {
      salesTargets?: Array<{
        id: string;
        name: string;
        target: number;
        unit: string;
        period: string;
        mandatory: boolean;
      }>;
      marketingSpend?: number;
      territoryExpansion?: boolean;
      launchDeadline?: string;
      qualityStandards?: string[];
    };
    qualityBrand?: {
      brandGuidelines?: string;
      qualityControl?: boolean;
      approvalProcess?: string;
      brandProtection?: string[];
      marketingApproval?: boolean;
    };
    territoryObligations?: {
      exclusiveMarkets?: string[];
      penetrationTargets?: Array<{
        territory: string;
        target: number;
        timeframe: string;
      }>;
      distributionRequirements?: string;
      localPartnership?: boolean;
      regulatoryCompliance?: boolean;
    };
    remedies?: {
      warningPeriod?: number;
      cureTime?: number;
      terminationRights?: boolean;
      penaltyStructure?: string;
      alternativeRemedies?: string[];
    };
    additionalTerms?: string;
  };

  // Legal Safeguards
  legalSafeguards?: {
    termination?: {
      noticePeriod?: number;
      terminationForCause?: boolean;
      terminationWithoutCause?: boolean;
      postTerminationRights?: string;
      windDownPeriod?: number;
    };
    breach?: {
      materialBreachDefinition?: string;
      curePeriod?: number;
      remedyOptions?: string[];
      liquidatedDamages?: boolean;
      damagesAmount?: number;
    };
    liability?: {
      limitationOfLiability?: boolean;
      liabilityCapType?: string;
      liabilityCapAmount?: number;
      indemnificationScope?: string;
      insuranceRequired?: boolean;
      insuranceAmount?: number;
    };
  };

  // Intellectual Property
  intellectualProperty?: {
    ownership?: {
      ipOwner?: string;
      derivativeWorks?: string;
      improvements?: string;
      licenseeRights?: string[];
      restrictions?: string;
    };
    protection?: {
      trademarkUsage?: boolean;
      qualityControl?: boolean;
      approvalRequired?: boolean;
      infringementNotice?: number;
      enforcementCosts?: string;
      registrationObligations?: string;
    };
    confidentiality?: {
      nda?: boolean;
      confidentialityPeriod?: number;
      tradeSecrets?: boolean;
      returnOfMaterials?: boolean;
      exceptions?: string[];
    };
  };
  
  // Completion tracking
  completedSections: string[];
}

const initialAgreementData: AgreementData = {
  mode: 'solo',
  agreementType: 'non-exclusive',
  completedSections: []
};

const RoyaltySmartBuilder = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [agreementData, setAgreementData] = useState<AgreementData>(initialAgreementData);
  
  const handleSaveAgreement = () => {
    toast.success("Agreement draft saved successfully");
    // In a real application, you would save this to your database
  };
  
  const handleExportAgreement = () => {
    toast.success("Preparing agreement for export");
    // In a real application, you would generate a document for export
  };
  
  const updateAgreementData = (sectionData: Partial<AgreementData>) => {
    setAgreementData(prev => ({
      ...prev,
      ...sectionData
    }));
  };
  
  const markSectionCompleted = (sectionId: string) => {
    setAgreementData(prev => ({
      ...prev,
      completedSections: [...new Set([...prev.completedSections, sectionId])]
    }));
  };
  
  const isSectionCompleted = (sectionId: string) => {
    return agreementData.completedSections.includes(sectionId);
  };

  return (
    <MainLayout>
      <div className="container mx-auto py-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold">Royalty Smart Agreement Builder</h1>
            <p className="text-muted-foreground">
              Create comprehensive, intelligent royalty agreements with dynamic terms
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleSaveAgreement}>
              <Save size={16} className="mr-2" />
              Save Draft
            </Button>
            <Button onClick={handleExportAgreement}>
              <FileEdit size={16} className="mr-2" />
              Export Agreement
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left sidebar - Steps navigation */}
          <div className="col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Builder Steps</CardTitle>
                <CardDescription>Complete each section in sequence</CardDescription>
              </CardHeader>
              <CardContent>
                <Steps 
                  activeStep={activeStep} 
                  onStepClick={setActiveStep} 
                  completedSteps={agreementData.completedSections}
                />
              </CardContent>
            </Card>
          </div>
          
          {/* Main content area */}
          <div className="col-span-1 lg:col-span-3">
            <Card>
              <CardHeader>
                {activeStep === 1 && (
                  <>
                    <CardTitle>Step 1: Setup and Mode Selection</CardTitle>
                    <CardDescription>Define how this agreement will be created and managed</CardDescription>
                  </>
                )}
                {activeStep === 2 && (
                  <>
                    <CardTitle>Step 2: Parties Identification</CardTitle>
                    <CardDescription>Identify the parties involved in this agreement</CardDescription>
                  </>
                )}
                {activeStep === 3 && (
                  <>
                    <CardTitle>Step 3: Scope and Subject Matter</CardTitle>
                    <CardDescription>Define what is being licensed and where it applies</CardDescription>
                  </>
                )}
                {activeStep === 4 && (
                  <>
                    <CardTitle>Step 4: Base Royalty Structure</CardTitle>
                    <CardDescription>Define the primary royalty calculation model</CardDescription>
                  </>
                )}
                {activeStep === 5 && (
                  <>
                    <CardTitle>Step 5: Variable Royalty Rates</CardTitle>
                    <CardDescription>Set performance-based tiers and expansion triggers</CardDescription>
                  </>
                )}
                {activeStep === 6 && (
                  <>
                    <CardTitle>Step 6: Co-Branding Provisions</CardTitle>
                    <CardDescription>Define terms for co-branded products</CardDescription>
                  </>
                )}
                {activeStep === 7 && (
                  <>
                    <CardTitle>Step 7: Recoupment Options</CardTitle>
                    <CardDescription>Configure advance recovery mechanisms</CardDescription>
                  </>
                )}
                {activeStep === 8 && (
                  <>
                    <CardTitle>Step 8: Payment Terms</CardTitle>
                    <CardDescription>Define payment schedules and processing details</CardDescription>
                  </>
                )}
                {activeStep === 9 && (
                  <>
                    <CardTitle>Step 9: Reporting and Audit</CardTitle>
                    <CardDescription>Set reporting requirements and verification processes</CardDescription>
                  </>
                )}
                {activeStep === 10 && (
                  <>
                    <CardTitle>Step 10: Performance Standards</CardTitle>
                    <CardDescription>Define obligations and quality requirements</CardDescription>
                  </>
                )}
                {activeStep === 11 && (
                  <>
                    <CardTitle>Step 11: Legal Safeguards</CardTitle>
                    <CardDescription>Set termination provisions and remedy procedures</CardDescription>
                  </>
                )}
                {activeStep === 12 && (
                  <>
                    <CardTitle>Step 12: Intellectual Property</CardTitle>
                    <CardDescription>Define ownership and protection provisions</CardDescription>
                  </>
                )}
                {activeStep === 13 && (
                  <>
                    <CardTitle>Step 13: Review and Finalization</CardTitle>
                    <CardDescription>Complete final review and generate agreement</CardDescription>
                  </>
                )}
              </CardHeader>
              
              <CardContent>
                {activeStep === 1 && (
                  <SetupModeSelection 
                    data={agreementData} 
                    updateData={updateAgreementData}
                    onComplete={() => markSectionCompleted('setup')}
                  />
                )}
                {activeStep === 2 && (
                  <PartiesIdentification 
                    data={agreementData} 
                    updateData={updateAgreementData}
                    onComplete={() => markSectionCompleted('parties')}
                  />
                )}
                {activeStep === 3 && (
                  <ScopeDefinition 
                    data={agreementData} 
                    updateData={updateAgreementData}
                    onComplete={() => markSectionCompleted('scope')}
                  />
                )}
                {activeStep === 4 && (
                  <RoyaltyStructure 
                    data={agreementData} 
                    updateData={updateAgreementData}
                    onComplete={() => markSectionCompleted('baseRoyalty')}
                  />
                )}
                {activeStep === 5 && (
                  <VariableRates 
                    data={agreementData} 
                    updateData={updateAgreementData}
                    onComplete={() => markSectionCompleted('variableRates')}
                  />
                )}
                {activeStep === 6 && (
                  <CoBrandingProvisions 
                    data={agreementData} 
                    updateData={updateAgreementData}
                    onComplete={() => markSectionCompleted('coBranding')}
                  />
                )}
                {activeStep === 7 && (
                  <RecoupmentOptions 
                    data={agreementData} 
                    updateData={updateAgreementData}
                    onComplete={() => markSectionCompleted('recoupment')}
                  />
                )}
                {activeStep === 8 && (
                  <PaymentTerms 
                    data={agreementData} 
                    updateData={updateAgreementData}
                    onComplete={() => markSectionCompleted('payment')}
                  />
                )}
                {activeStep === 9 && (
                  <ReportingAudit 
                    data={agreementData} 
                    updateData={updateAgreementData}
                    onComplete={() => markSectionCompleted('reporting')}
                  />
                )}
                {activeStep === 10 && (
                  <PerformanceStandards 
                    data={agreementData} 
                    updateData={updateAgreementData}
                    onComplete={() => markSectionCompleted('performance')}
                  />
                )}
                {activeStep === 11 && (
                  <LegalSafeguards 
                    data={agreementData} 
                    updateData={updateAgreementData}
                    onComplete={() => markSectionCompleted('legal')}
                  />
                )}
                {activeStep === 12 && (
                  <IntellectualProperty 
                    data={agreementData} 
                    updateData={updateAgreementData}
                    onComplete={() => markSectionCompleted('ip')}
                  />
                )}
                {activeStep === 13 && (
                  <ReviewFinalization 
                    data={agreementData} 
                    onComplete={() => markSectionCompleted('review')}
                  />
                )}
              </CardContent>
              
              <CardFooter className="flex justify-between border-t p-4">
                <Button 
                  variant="outline" 
                  onClick={() => setActiveStep(prev => Math.max(1, prev - 1))}
                  disabled={activeStep === 1}
                >
                  Previous Step
                </Button>
                <Button 
                  onClick={() => setActiveStep(prev => Math.min(13, prev + 1))}
                  disabled={activeStep === 13}
                >
                  Next Step
                  <ChevronRight size={16} className="ml-1" />
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default RoyaltySmartBuilder;
