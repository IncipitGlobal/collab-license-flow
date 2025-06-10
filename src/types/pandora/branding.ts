
export interface PANDORABrandingTerms {
  brandingLevel?: string;
  brandPlacement?: string;
  logoUsageGuidelines?: string;
  brandApprovalRequired?: boolean;
  minimumMarketingSpend?: number;
  marketingCurrency?: string;
  marketingCommitments?: Array<{
    id: string;
    type: string;
    amount: number;
    frequency: string;
    description: string;
  }>;
  crossPromotionalTerms?: Array<{
    id: string;
    type: string;
    description: string;
    frequency: string;
    requirements: string;
  }>;
  promotionFrequency?: string;
  contentSharingRights?: string;
  socialMediaMentions?: boolean;
  hashtagCampaigns?: boolean;
  contentCollaboration?: boolean;
  influencerAccess?: boolean;
  digitalMarketingGuidelines?: string;
}
