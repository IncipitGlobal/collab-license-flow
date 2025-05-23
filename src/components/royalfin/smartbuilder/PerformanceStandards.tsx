
import React from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface PerformanceStandardsProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const PerformanceStandards = ({ data, updateData, onComplete }: PerformanceStandardsProps) => {
  const handleCompleteStep = () => {
    onComplete();
    toast.success("Performance standards defined successfully");
  };

  return (
    <div className="space-y-6">
      <div className="p-6 border border-dashed rounded-lg text-center">
        <h3 className="font-medium mb-2">Performance Standards and Obligations</h3>
        <p className="text-muted-foreground mb-4">
          This component will contain forms for defining minimum performance requirements,
          quality and brand standards, and territory-specific obligations.
        </p>
        <Button onClick={handleCompleteStep}>
          Skip to Next Step
        </Button>
      </div>
    </div>
  );
};

export default PerformanceStandards;
