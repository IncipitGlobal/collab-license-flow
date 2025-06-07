
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PANDORAData } from '@/pages/MultiTokenSLA';

// Common interface for all remaining steps
interface StepProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const FinancialTerms: React.FC<StepProps> = ({ data, updateData }) => (
  <Card>
    <CardHeader><CardTitle>Financial Terms & Royalty Structure</CardTitle></CardHeader>
    <CardContent>
      <p>Advanced multi-asset royalty calculator with AI-powered forecasting coming soon...</p>
    </CardContent>
  </Card>
);

export const PaymentTerms: React.FC<StepProps> = ({ data, updateData }) => (
  <Card>
    <CardHeader><CardTitle>Payment Terms & Banking Rails</CardTitle></CardHeader>
    <CardContent>
      <p>Multi-platform payment processing with Stripe Connect, PayPal MassPay integration coming soon...</p>
    </CardContent>
  </Card>
);

export const ReportingAudit: React.FC<StepProps> = ({ data, updateData }) => (
  <Card>
    <CardHeader><CardTitle>Reporting & Audit Requirements</CardTitle></CardHeader>
    <CardContent>
      <p>KPI tracking, compliance automation, and territory expansion triggers coming soon...</p>
    </CardContent>
  </Card>
);

export const CoBrandingPartnership: React.FC<StepProps> = ({ data, updateData }) => (
  <Card>
    <CardHeader><CardTitle>Co-branding & Partnership Terms</CardTitle></CardHeader>
    <CardContent>
      <p>Brand usage guidelines, marketing commitments, and cross-promotional terms coming soon...</p>
    </CardContent>
  </Card>
);

export const LegalSafeguards: React.FC<StepProps> = ({ data, updateData }) => (
  <Card>
    <CardHeader><CardTitle>Legal Safeguards & Risk Management</CardTitle></CardHeader>
    <CardContent>
      <p>Liability caps, force majeure, dispute resolution, and indemnification terms coming soon...</p>
    </CardContent>
  </Card>
);

export const RoyaltyDistribution: React.FC<StepProps> = ({ data, updateData }) => (
  <Card>
    <CardHeader><CardTitle>Multi-Party Royalty Distribution</CardTitle></CardHeader>
    <CardContent>
      <p>Waterfall priority, platform fee prioritization, influencer reward logic coming soon...</p>
    </CardContent>
  </Card>
);

export const UsageConditionTriggers: React.FC<StepProps> = ({ data, updateData }) => (
  <Card>
    <CardHeader><CardTitle>Usage Condition Triggers</CardTitle></CardHeader>
    <CardContent>
      <p>Milestone-based clauses, token state auto-update rules, performance triggers coming soon...</p>
    </CardContent>
  </Card>
);

export const LegacyAssetReplacement: React.FC<StepProps> = ({ data, updateData }) => (
  <Card>
    <CardHeader><CardTitle>Legacy Asset Replacement Logic</CardTitle></CardHeader>
    <CardContent>
      <p>Asset migration rules, AI mapping assistance, fallback logic coming soon...</p>
    </CardContent>
  </Card>
);

export const IPGroupLicensing: React.FC<StepProps> = ({ data, updateData }) => (
  <Card>
    <CardHeader><CardTitle>IP Group Licensing Templates</CardTitle></CardHeader>
    <CardContent>
      <p>Reusable bundle templates, group licensing terms, per-item overrides coming soon...</p>
    </CardContent>
  </Card>
);

export const TokenizationVerification: React.FC<StepProps> = ({ data, updateData }) => (
  <Card>
    <CardHeader><CardTitle>Final Tokenization & Verification</CardTitle></CardHeader>
    <CardContent>
      <p>Composite token generation, sub-ID breakdown, PDF generation with embedded metadata coming soon...</p>
    </CardContent>
  </Card>
);

export const ScenarioSimulation: React.FC<StepProps> = ({ data, updateData }) => (
  <Card>
    <CardHeader><CardTitle>What-If Scenario Simulation</CardTitle></CardHeader>
    <CardContent>
      <p>AI-powered deal comparison, revenue impact modeling, persistent simulation engine coming soon...</p>
    </CardContent>
  </Card>
);
