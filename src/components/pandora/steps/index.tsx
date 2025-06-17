import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StepProps } from '@/types/pandora';

export { CoBrandingPartnership } from './CoBrandingPartnership';
export { LegalSafeguards } from './LegalSafeguards';
export { RoyaltyDistribution } from './RoyaltyDistribution';
export { UsageConditionTriggers } from './UsageConditionTriggers';
export { LegacyAssetReplacement } from './LegacyAssetReplacement';
export { IPGroupLicensing } from './IPGroupLicensing';

export const TokenizationVerification: React.FC<StepProps> = ({ data, updateData }) => (
  <Card>
    <CardHeader><CardTitle>Final Digital Verification</CardTitle></CardHeader>
    <CardContent>
      <p>Digital asset verification, metadata breakdown, PDF generation with embedded metadata coming soon...</p>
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
