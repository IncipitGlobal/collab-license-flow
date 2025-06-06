
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SLAData } from '@/pages/SmartLicensingAgreement';

interface AmendmentTerminationProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

export const AmendmentTermination: React.FC<AmendmentTerminationProps> = ({ data, updateData }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Amendment & Termination Engine</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Agreement modification and termination management coming soon...</p>
      </CardContent>
    </Card>
  );
};
