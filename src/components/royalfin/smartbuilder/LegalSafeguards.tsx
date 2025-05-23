
import React from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface LegalSafeguardsProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const LegalSafeguards = ({ data, updateData, onComplete }: LegalSafeguardsProps) => {
  const handleCompleteStep = () => {
    onComplete();
    toast.success("Legal safeguards defined successfully");
  };

  return (
    <div className="space-y-6">
      <div className="p-6 border border-dashed rounded-lg text-center">
        <h3 className="font-medium mb-2">Legal Safeguards and Protections</h3>
        <p className="text-muted-foreground mb-4">
          This component will contain forms for defining termination provisions,
          breach and remedy procedures, and risk management and liability terms.
        </p>
        <Button onClick={handleCompleteStep}>
          Skip to Next Step
        </Button>
      </div>
    </div>
  );
};

export default LegalSafeguards;
