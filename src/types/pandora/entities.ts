
export interface PANDORAParty {
  id: string;
  role: 'licensor' | 'licensee' | 'distributor' | 'influencer' | 'platform';
  legalName: string;
  registrationNumber: string;
  country: string;
  fullAddress: string;
  revenueShare: number;
  channels?: Array<{
    platformName: string;
    channelUrl: string;
    aiEngagementScore?: number;
    conversionRate?: number;
  }>;
  aiContributionScore?: number;
}

export interface PANDORAEntityRole {
  id: string;
  name: string;
  role: string;
  responsibilities: string[];
}

export interface PANDORAEntityManagement {
  licensor?: string;
  licensee?: string;
  entityRoles?: PANDORAEntityRole[];
  parties?: PANDORAParty[];
}
