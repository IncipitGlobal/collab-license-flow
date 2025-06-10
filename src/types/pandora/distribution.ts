
export interface PANDORADistributionChannel {
  id: string;
  platform: string;
  shopUrl?: string;
  skuMapping?: string;
  salesDataIntegration?: boolean;
}

export interface PANDORADownstreamDistributor {
  id: string;
  name: string;
  type: string;
  terms: string;
}

export interface PANDORADistribution {
  territories?: string[];
  distributionModel?: string;
  marketApproach?: string;
  onlineDistributionAllowed?: boolean;
  physicalDistribution?: boolean;
  distributionChannels?: PANDORADistributionChannel[];
  downstreamDistributors?: PANDORADownstreamDistributor[];
}
