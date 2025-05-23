
import React from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface ReportingAuditProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const ReportingAudit = ({ data, updateData, onComplete }: ReportingAuditProps) => {
  const handleCompleteStep = () => {
    onComplete();
    toast.success("Reporting and audit provisions defined successfully");
  };

  return (
    <div className="space-y-6">
      <div className="p-6 border border-dashed rounded-lg text-center">
        <h3 className="font-medium mb-2">Reporting and Audit Provisions</h3>
        <p className="text-muted-foreground mb-4">
          This component will contain forms for defining sales reporting requirements,
          audit rights and procedures, and record keeping obligations.
        </p>
        <Button onClick={handleCompleteStep}>
          Skip to Next Step
        </Button>
      </div>
    </div>
  );
};

export default ReportingAudit;
