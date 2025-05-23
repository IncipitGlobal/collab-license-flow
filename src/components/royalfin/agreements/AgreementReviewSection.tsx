
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Users, Coins, DollarSign } from 'lucide-react';
import { BasicDetailsFormValues } from './AgreementBasicDetails';
import { PaymentTermsFormValues } from './AgreementPaymentTerms';
import { PartyData } from '../AdditionalPartyForm';
import { RoyaltyConfig } from '../RoyaltyRateConfig';

interface AgreementReviewSectionProps {
  basicDetails: BasicDetailsFormValues;
  parties: PartyData[];
  royaltyConfig: RoyaltyConfig;
  paymentTerms: PaymentTermsFormValues;
  onEditDetails: () => void;
  onCreateAgreement: () => void;
}

const AgreementReviewSection: React.FC<AgreementReviewSectionProps> = ({
  basicDetails,
  parties,
  royaltyConfig,
  paymentTerms,
  onEditDetails,
  onCreateAgreement
}) => {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-medium">Agreement Review</h3>
        <p className="text-sm text-muted-foreground">Review your agreement details before finalizing</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText size={18} className="mr-2" /> 
              Basic Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="text-sm font-medium">Agreement Title</h4>
              <p>{basicDetails.title || "Not specified"}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium">Agreement Type</h4>
              <p className="capitalize">{basicDetails.agreementType || "Not specified"}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-medium">Effective Date</h4>
                <p>{basicDetails.effectiveDate || "Not specified"}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium">Expiration Date</h4>
                <p>{basicDetails.expirationDate || "Not specified"}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users size={18} className="mr-2" /> 
              Parties
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {parties.map((party) => (
              <div key={party.id} className="pb-3 border-b last:border-b-0 last:pb-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium">{party.name}</h4>
                  <Badge>{party.role}</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Revenue share: {party.revenueShare}%</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Coins size={18} className="mr-2" /> 
              Royalty Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="text-sm font-medium">Royalty Type</h4>
              <p className="capitalize">{royaltyConfig.type}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium">Revenue Base</h4>
              <p className="capitalize">{royaltyConfig.revenueBase} Revenue</p>
            </div>
            <div>
              <h4 className="text-sm font-medium">Rate Details</h4>
              {royaltyConfig.type === 'fixed' ? (
                <p>{royaltyConfig.fixedRate}{royaltyConfig.rateType === 'percentage' ? '%' : ` ${royaltyConfig.currency}`}</p>
              ) : royaltyConfig.type === 'variable' ? (
                <p>Variable rate with {royaltyConfig.tiers?.length || 0} tiers</p>
              ) : (
                <p>Performance-based with {royaltyConfig.milestones?.length || 0} milestones</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <DollarSign size={18} className="mr-2" /> 
              Payment Terms
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-medium">Payment Frequency</h4>
                <p className="capitalize">{paymentTerms.frequency}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium">Payment Method</h4>
                <p className="capitalize">{paymentTerms.paymentMethod === 'ach' ? 'ACH/Direct Deposit' : paymentTerms.paymentMethod}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-medium">Payment Due</h4>
                <p>{paymentTerms.paymentDueDays} days</p>
              </div>
              <div>
                <h4 className="text-sm font-medium">Late Fee</h4>
                <p>{paymentTerms.lateFeePercentage}%</p>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium">Minimum Payment</h4>
              <p>${paymentTerms.minimumPayment}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium">Audit Rights</h4>
              <p>{paymentTerms.auditRights ? 'Included' : 'Not Included'}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end gap-4">
        <Button variant="outline" onClick={onEditDetails}>Edit Details</Button>
        <Button onClick={onCreateAgreement}>Create Agreement</Button>
      </div>
    </div>
  );
};

export default AgreementReviewSection;
