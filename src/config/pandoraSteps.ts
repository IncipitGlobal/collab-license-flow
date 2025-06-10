
import { FileText, Users, Building, DollarSign, Globe, Shield, BarChart3, Settings, Zap, Brain, TrendingUp, Target, Edit, Gavel, AlertTriangle, Clock, RefreshCw, Layers, CheckCircle, Search, Network, Handshake, User } from 'lucide-react';

// Import all step components
import { AgreementInitialisation } from '@/components/sla-pandora/steps/AgreementInitialisation';
import { EntityManagement } from '@/components/sla-pandora/steps/EntityManagement';
import { IPAssetManagement } from '@/components/sla-pandora/steps/IPAssetManagement';
import { TerritoryMarket } from '@/components/sla-pandora/steps/TerritoryMarket';
import { FinancialTerms } from '@/components/sla-pandora/steps/FinancialTerms';
import { PaymentTerms } from '@/components/sla-pandora/steps/PaymentTerms';
import { ReportingAudit } from '@/components/sla-pandora/steps/ReportingAudit';
import { LegalSafeguards } from '@/components/sla-pandora/steps/LegalSafeguards';
import { RoyaltyDistribution } from '@/components/sla-pandora/steps/RoyaltyDistribution';
import { UsageRestrictions } from '@/components/sla-pandora/steps/UsageRestrictions';
import { PerformanceCompliance } from '@/components/sla-pandora/steps/PerformanceCompliance';
import { DownstreamDistribution } from '@/components/sla-pandora/steps/DownstreamDistribution';
import { CoBrandingPartnership } from '@/components/sla-pandora/steps/CoBrandingPartnership';
import { UsageConditionTriggers } from '@/components/sla-pandora/steps/UsageConditionTriggers';
import { LegacyAssetReplacement } from '@/components/sla-pandora/steps/LegacyAssetReplacement';
import { TokenizationVerification } from '@/components/sla-pandora/steps/TokenizationVerification';
import { ScenarioSimulation } from '@/components/sla-pandora/steps/ScenarioSimulation';
import { PerformanceDashboard } from '@/components/sla-pandora/steps/PerformanceDashboard';
import { AuditTrail } from '@/components/sla-pandora/steps/AuditTrail';
import { AmendmentTermination } from '@/components/sla-pandora/steps/AmendmentTermination';

export const stepDefinitions = [
  {
    id: 1,
    name: 'Agreement Basics',
    title: 'Agreement Initialisation',
    icon: FileText,
    required: true,
    description: 'Set up basic agreement details and structure',
    component: AgreementInitialisation
  },
  {
    id: 2,
    name: 'Entity Management',
    title: 'Parties & Entity Management',
    icon: Users,
    required: true,
    description: 'Define parties, roles, and revenue sharing',
    component: EntityManagement
  },
  {
    id: 3,
    name: 'IP Asset Management',
    title: 'IP Asset Management',
    icon: Building,
    required: true,
    description: 'Upload and manage intellectual property assets',
    component: IPAssetManagement
  },
  {
    id: 4,
    name: 'Territory & Markets',
    title: 'Territory & Market Coverage',
    icon: Globe,
    required: true,
    description: 'Define geographic scope and market coverage',
    component: TerritoryMarket
  },
  {
    id: 5,
    name: 'Financial Terms',
    title: 'Financial Terms & Royalties',
    icon: DollarSign,
    required: true,
    description: 'Configure royalty rates, minimums, and financial terms',
    component: FinancialTerms
  },
  {
    id: 6,
    name: 'Payment Methods',
    title: 'Payment Methods & Banking Rails',
    icon: BarChart3,
    required: true,
    description: 'Set up payment processing and banking details',
    component: PaymentTerms
  },
  {
    id: 7,
    name: 'Reporting & Audit',
    title: 'Reporting & Audit Requirements',
    icon: Settings,
    required: true,
    description: 'Configure reporting schedules and audit requirements',
    component: ReportingAudit
  },
  {
    id: 8,
    name: 'Legal Safeguards',
    title: 'Legal Safeguards & Risk Management',
    icon: Shield,
    required: true,
    description: 'Set liability limits, insurance, and legal protections',
    component: LegalSafeguards
  },
  {
    id: 9,
    name: 'Royalty Distribution',
    title: 'Royalty Distribution Engine',
    icon: TrendingUp,
    required: false,
    description: 'Advanced royalty distribution and waterfall management',
    component: RoyaltyDistribution
  },
  {
    id: 10,
    name: 'Usage Restrictions',
    title: 'Usage Rights & Restrictions',
    icon: AlertTriangle,
    required: false,
    description: 'Define usage permissions, restrictions, and attributions',
    component: UsageRestrictions
  },
  {
    id: 11,
    name: 'Performance Monitoring',
    title: 'Performance & Compliance Monitoring',
    icon: Target,
    required: false,
    description: 'Set performance targets and compliance monitoring',
    component: PerformanceCompliance
  },
  {
    id: 12,
    name: 'Distribution Network',
    title: 'Downstream Distribution Network',
    icon: Network,
    required: false,
    description: 'Manage distribution channels and downstream partners',
    component: DownstreamDistribution
  },
  {
    id: 13,
    name: 'Co-Branding',
    title: 'Co-Branding & Partnership Terms',
    icon: Handshake,
    required: false,
    description: 'Configure co-branding and partnership arrangements',
    component: CoBrandingPartnership
  },
  {
    id: 14,
    name: 'Usage Triggers',
    title: 'Usage Condition Triggers',
    icon: Zap,
    required: false,
    description: 'Set up automated triggers and condition monitoring',
    component: UsageConditionTriggers
  },
  {
    id: 15,
    name: 'Legacy Assets',
    title: 'Legacy Asset Replacement',
    icon: RefreshCw,
    required: false,
    description: 'Migrate and replace legacy assets with AI mapping',
    component: LegacyAssetReplacement
  },
  {
    id: 16,
    name: 'Tokenization',
    title: 'Tokenization & Verification',
    icon: CheckCircle,
    required: true,
    description: 'Tokenize agreement and generate verification',
    component: TokenizationVerification
  },
  {
    id: 17,
    name: 'Scenario Simulation',
    title: 'Scenario Simulation (What-If Modeling)',
    icon: Brain,
    required: false,
    description: 'Simulate deal scenarios and optimize terms',
    component: ScenarioSimulation
  },
  {
    id: 18,
    name: 'Performance Dashboard',
    title: 'Performance Dashboard Module',
    icon: BarChart3,
    required: false,
    description: 'Real-time performance tracking and analytics',
    component: PerformanceDashboard
  },
  {
    id: 19,
    name: 'Audit Trail',
    title: 'Audit Trail Module',
    icon: Search,
    required: false,
    description: 'Immutable audit trail and change tracking',
    component: AuditTrail
  },
  {
    id: 20,
    name: 'Amendment Engine',
    title: 'Amendment & Termination Engine Module',
    icon: Edit,
    required: false,
    description: 'Manage agreement amendments and terminations',
    component: AmendmentTermination
  }
];
