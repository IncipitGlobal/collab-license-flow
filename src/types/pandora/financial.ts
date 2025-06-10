
export interface PANDORAFinancialTerms {
  royaltyRate?: number;
  minimumGuarantee?: number;
  royaltyCap?: number;
  maximumCap?: number;
  currency?: string;
  cpiEscalator?: boolean;
}

export interface PANDORAPaymentTerms {
  paymentFrequency?: string;
  paymentMethods?: string[];
  advancePayment?: number;
  recoupmentMethod?: string;
  latePenalties?: number;
  bankingRails?: string[];
  achPaymentEnabled?: boolean;
  bankAccountDetails?: {
    accountName?: string;
    accountNumber?: string;
    routingNumber?: string;
    bankName?: string;
    accountHolderName?: string;
    accountType?: 'checking' | 'savings';
  };
}

export interface PANDORARoyaltyDistribution {
  distributionStructure?: string;
  distributionFrequency?: string;
  platformFeePercentage?: number;
  automaticDistribution?: boolean;
  distributionTiers?: Array<{
    id: string;
    name: string;
    percentage: number;
    conditions: string;
  }>;
  waterfallLevels?: Array<{
    id: string;
    priority: number;
    description: string;
    percentage: number;
    recipient: string;
  }>;
}
