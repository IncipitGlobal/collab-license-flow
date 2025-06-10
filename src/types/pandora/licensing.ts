
export interface PANDORAIPGroupTemplate {
  id: string;
  name: string;
  description: string;
  bundleType: string;
  baseRoyaltyRate: number;
  assetIds?: string[];
  minimumCommitment?: number;
  allowIndividualOverrides?: boolean;
  restrictionLevel?: 'low' | 'medium' | 'high';
  geographicScope?: string[];
  usageRights?: string[];
}

export interface PANDORAIPGroup {
  id: string;
  name: string;
  assets: string[];
  bundleTerms: string;
}

export interface PANDORAIPGroupLicensing {
  ipGroupTemplates?: PANDORAIPGroupTemplate[];
  autoApplyTemplateUpdates?: boolean;
  versionTemplates?: boolean;
  ipGroups?: PANDORAIPGroup[];
}
