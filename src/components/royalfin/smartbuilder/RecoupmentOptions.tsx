
import React from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface RecoupmentOptionsProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const RecoupmentOptions = ({ data, updateData, onComplete }: RecoupmentOptionsProps) => {
  const handleCompleteStep = () => {
    onComplete();
    toast.success("Recoupment options defined successfully");
  };

  return (
    <div className="space-y-6">
      <div className="p-6 border border-dashed rounded-lg text-center">
        <h3 className="font-medium mb-2">Recoupment Options</h3>
        <p className="text-muted-foreground mb-4">
          This component will contain forms for defining advance payment structures,
          recoupment methods, and cross-collateralization options.
        </p>
        <Button onClick={handleCompleteStep}>
          Skip to Next Step
        </Button>
      </div>
    </div>
  );
};

export default RecoupmentOptions;
