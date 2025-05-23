
import React from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface IntellectualPropertyProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const IntellectualProperty = ({ data, updateData, onComplete }: IntellectualPropertyProps) => {
  const handleCompleteStep = () => {
    onComplete();
    toast.success("Intellectual property protections defined successfully");
  };

  return (
    <div className="space-y-6">
      <div className="p-6 border border-dashed rounded-lg text-center">
        <h3 className="font-medium mb-2">Intellectual Property Protections</h3>
        <p className="text-muted-foreground mb-4">
          This component will contain forms for defining IP ownership and usage rights,
          IP protection and enforcement, and confidentiality and trade secrets.
        </p>
        <Button onClick={handleCompleteStep}>
          Skip to Next Step
        </Button>
      </div>
    </div>
  );
};

export default IntellectualProperty;
