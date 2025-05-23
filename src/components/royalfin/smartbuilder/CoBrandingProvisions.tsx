
import React from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface CoBrandingProvisionsProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const CoBrandingProvisions = ({ data, updateData, onComplete }: CoBrandingProvisionsProps) => {
  const handleCompleteStep = () => {
    onComplete();
    toast.success("Co-branding provisions defined successfully");
  };

  return (
    <div className="space-y-6">
      <div className="p-6 border border-dashed rounded-lg text-center">
        <h3 className="font-medium mb-2">Co-Branded Products Provisions</h3>
        <p className="text-muted-foreground mb-4">
          This component will contain forms for defining co-branding scope,
          co-brand royalty structure, and co-brand geographic expansion terms.
        </p>
        <Button onClick={handleCompleteStep}>
          Skip to Next Step
        </Button>
      </div>
    </div>
  );
};

export default CoBrandingProvisions;
