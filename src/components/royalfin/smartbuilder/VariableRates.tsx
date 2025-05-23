
import React from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface VariableRatesProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const VariableRates = ({ data, updateData, onComplete }: VariableRatesProps) => {
  const handleCompleteStep = () => {
    onComplete();
    toast.success("Variable royalty rates defined successfully");
  };

  return (
    <div className="space-y-6">
      <div className="p-6 border border-dashed rounded-lg text-center">
        <h3 className="font-medium mb-2">Variable Royalty Rate System</h3>
        <p className="text-muted-foreground mb-4">
          This component will contain forms for defining performance tier structures,
          performance metrics and thresholds, and automatic geographic expansion triggers.
        </p>
        <Button onClick={handleCompleteStep}>
          Skip to Next Step
        </Button>
      </div>
    </div>
  );
};

export default VariableRates;
