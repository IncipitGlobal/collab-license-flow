
// Main PANDORA data interface that combines all domain types
import { PANDORAStepStatus, PANDORAMetrics } from './core';
import { PANDORABaseAgreement, PANDORALegalTerms } from './agreement';
import { PANDORAEntityManagement } from './entities';
import { PANDORAAssetManagement } from './assets';
import { PANDORAFinancialTerms, PANDORAPaymentTerms, PANDORARoyaltyDistribution } from './financial';
import { PANDORABrandingTerms } from './branding';
import { PANDORADistribution } from './distribution';
import { PANDORAMonitoring } from './monitoring';
import { PANDORATokenization } from './tokenization';
import { PANDORAIPGroupLicensing } from './licensing';

export interface PANDORAData extends
  PANDORAStepStatus,
  PANDORAMetrics,
  PANDORABaseAgreement,
  PANDORALegalTerms,
  PANDORAEntityManagement,
  PANDORAAssetManagement,
  PANDORAFinancialTerms,
  PANDORAPaymentTerms,
  PANDORARoyaltyDistribution,
  PANDORABrandingTerms,
  PANDORADistribution,
  PANDORAMonitoring,
  PANDORATokenization,
  PANDORAIPGroupLicensing {}

// Export all types for easy access
export * from './core';
export * from './agreement';
export * from './entities';
export * from './assets';
export * from './financial';
export * from './branding';
export * from './distribution';
export * from './monitoring';
export * from './tokenization';
export * from './licensing';
