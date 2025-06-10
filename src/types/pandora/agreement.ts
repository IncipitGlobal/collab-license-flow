
export interface PANDORABaseAgreement {
  agreementType?: string;
  agreementTitle?: string;
  effectiveDate?: string;
  expirationDate?: string;
  terminationDate?: string;
  licensingDescription?: string;
}

export interface PANDORALegalTerms {
  liabilityCap?: number;
  governingLaw?: string;
  disputeResolutionMethod?: string;
  usageRights?: string[];
  restrictions?: string[];
  usageRestrictions?: string[];
  exclusiveUsage?: boolean;
  sublicensingAllowed?: boolean;
  resaleTerms?: string;
}
