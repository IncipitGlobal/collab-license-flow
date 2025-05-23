
import React from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileDown, Check, FileText } from 'lucide-react';
import { toast } from 'sonner';

interface ReviewFinalizationProps {
  data: AgreementData;
  onComplete: () => void;
}

const ReviewFinalization = ({ data, onComplete }: ReviewFinalizationProps) => {
  const handleGenerateAgreement = () => {
    onComplete();
    toast.success("Agreement finalized and ready for signatures");
  };

  // Calculate completion percentage
  const totalSteps = 13;
  const completedSteps = data.completedSections?.length || 0;
  const completionPercentage = Math.round((completedSteps / totalSteps) * 100);
  
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-medium">Agreement Completion Status</h3>
          <span className="font-medium text-primary">{completionPercentage}% Complete</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2.5">
          <div 
            className="bg-primary h-2.5 rounded-full" 
            style={{ width: `${completionPercentage}%` }}
          ></div>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Check className="mr-2 h-5 w-5 text-green-500" />
            Completed Sections
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {data.completedSections?.map(section => (
              <li key={section} className="flex items-center text-sm">
                <Check size={16} className="mr-2 text-green-500" />
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      
      <div className="p-6 border rounded-lg bg-muted/10">
        <h3 className="font-medium mb-4">Document Generation Options</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button variant="outline" className="w-full justify-start">
            <FileText className="mr-2 h-5 w-5" />
            Preview Agreement
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <FileDown className="mr-2 h-5 w-5" />
            Export as Word Document
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <FileDown className="mr-2 h-5 w-5" />
            Export as PDF
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <FileDown className="mr-2 h-5 w-5" />
            Export Contract Data
          </Button>
        </div>
      </div>
      
      <div className="p-6 border rounded-lg bg-primary/5">
        <h3 className="font-medium mb-4">Finalization Process</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          Upon generation, this agreement will be ready for execution by all parties.
          The system will manage the signature process according to your configuration.
        </p>
        <Button onClick={handleGenerateAgreement} className="w-full">
          Generate Final Agreement
        </Button>
      </div>
    </div>
  );
};

export default ReviewFinalization;
