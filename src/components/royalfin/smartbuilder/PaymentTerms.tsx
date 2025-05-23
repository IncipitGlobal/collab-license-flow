
import React from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface PaymentTermsProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const PaymentTerms = ({ data, updateData, onComplete }: PaymentTermsProps) => {
  const handleCompleteStep = () => {
    onComplete();
    toast.success("Payment terms defined successfully");
  };

  return (
    <div className="space-y-6">
      <div className="p-6 border border-dashed rounded-lg text-center">
        <h3 className="font-medium mb-2">Payment Terms and Processing</h3>
        <p className="text-muted-foreground mb-4">
          This component will contain forms for defining payment schedules,
          payment methods, and late payment penalties.
        </p>
        <Button onClick={handleCompleteStep}>
          Skip to Next Step
        </Button>
      </div>
    </div>
  );
};

export default PaymentTerms;
