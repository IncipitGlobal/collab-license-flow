
export interface PANDORATokenMetadata {
  assetId: string;
  tokenId: string;
  hash: string;
  generatedAt: string;
  status: 'verified' | 'pending' | 'failed';
  verificationScore: number;
}

export interface PANDORATokenization {
  isTokenized?: boolean;
  tokenHash?: string;
  digitalSignature?: string;
  metadata?: Record<string, any>;
  tokenizationComplete?: boolean;
  compositeTokenId?: string;
  blockchainNetwork?: string;
  tokenStandard?: string;
  immutableMetadata?: boolean;
  enableTransfers?: boolean;
  royaltyEnforcement?: boolean;
  complianceTracking?: boolean;
  tokenMetadata?: PANDORATokenMetadata[];
}
