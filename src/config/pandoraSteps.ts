
import { 
  FileText, Users, Shield, MapPin, Calculator, CreditCard,
  BarChart3, Gavel, Coins, CheckCircle, Brain, AlertTriangle,
  TrendingUp, Zap, Settings, RefreshCw, Target, Link, Globe
} from 'lucide-react';
import { AgreementInitialisation } from '@/components/sla-pandora/steps/AgreementInitialisation';
import { EntityManagement } from '@/components/sla-pandora/steps/EntityManagement';
import { IPAssetManagement } from '@/components/sla-pandora/steps/IPAssetManagement';
import { TerritoryMarket } from '@/components/sla-pandora/steps/TerritoryMarket';
import { FinancialTerms } from '@/components/sla-pandora/steps/FinancialTerms';
import { PaymentTerms } from '@/components/sla-pandora/steps/PaymentTerms';
import { ReportingAudit } from '@/components/sla-pandora/steps/ReportingAudit';
import { PerformanceCompliance } from '@/components/sla-pandora/steps/PerformanceCompliance';
import { DownstreamDistribution } from '@/components/sla-pandora/steps/DownstreamDistribution';
import { UsageRestrictions } from '@/components/sla-pandora/steps/UsageRestrictions';
import { CoBrandingPartnership } from '@/components/sla-pandora/steps/CoBrandingPartnership';
import { LegalSafeguards } from '@/components/sla-pandora/steps/LegalSafeguards';
import { RoyaltyDistribution } from '@/components/sla-pandora/steps/RoyaltyDistribution';
import { UsageConditionTriggers } from '@/components/sla-pandora/steps/UsageConditionTriggers';
import { LegacyAssetReplacement } from '@/components/sla-pandora/steps/LegacyAssetReplacement';
import { IPGroupLicensing } from '@/components/sla-pandora/steps/IPGroupLicensing';
import { TokenizationVerification } from '@/components/sla-pandora/steps/TokenizationVerification';
import { ScenarioSimulation } from '@/components/sla-pandora/steps/ScenarioSimulation';
import { PerformanceDashboard } from '@/components/sla-pandora/steps/PerformanceDashboard';
import { AuditTrail } from '@/components/pandora/steps/AuditTrail';
import { AmendmentTermination } from '@/components/pandora/steps/AmendmentTermination';

export const stepDefinitions = [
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
    description: 'Configure payment frequency and banking rails',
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
    description: 'Final tokenization and verification with Lovable/Supabase',
    component: TokenizationVerification,
    required: true
  },
  { 
    id: 17, 
    name: 'Scenario Simulation',
    title: 'Scenario Simulation (What-If Modeling)', 
    icon: Brain, 
    description: 'AI-powered deal comparison and revenue modeling',
    component: ScenarioSimulation,
    required: false
  },
  { 
    id: 18, 
    name: 'Performance Dashboard',
    title: 'Performance Dashboard', 
    icon: BarChart3, 
    description: 'Real-time analytics and KPI monitoring module',
    component: PerformanceDashboard,
    required: false
  },
  { 
    id: 19, 
    name: 'Audit Trail',
    title: 'Audit Trail Module', 
    icon: Settings, 
    description: 'Immutable audit trail and change logging',
    component: AuditTrail,
    required: false
  },
  { 
    id: 20, 
    name: 'Amendment Engine',
    title: 'Amendment & Termination Engine', 
    icon: Globe, 
    description: 'Controlled agreement changes and termination management',
    component: AmendmentTermination,
    required: false
  }
];
