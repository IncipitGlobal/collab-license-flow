
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SLAData } from '@/pages/SmartLicensingAgreement';

interface PaymentTermsProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

export const PaymentTerms: React.FC<PaymentTermsProps> = ({ data, updateData }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment Terms & Methods</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Payment processing and banking integration coming soon...</p>
      </CardContent>
    </Card>
  );
};
