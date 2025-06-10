
import React from 'react';
import { Button } from '@/components/ui/button';

interface PANDORANavigationProps {
  activeStep: number;
  totalSteps: number;
  onPrevious: () => void;
  onNext: () => void;
  nextButtonText?: string;
}

export const PANDORANavigation: React.FC<PANDORANavigationProps> = ({
  activeStep,
  totalSteps,
  onPrevious,
  onNext,
  nextButtonText
}) => {
  const getNextButtonText = () => {
    if (nextButtonText) return nextButtonText;
    if (activeStep === 16) return 'Tokenize & Activate Modules';
    if (activeStep === totalSteps) return 'Complete';
    return 'Next Step';
  };

  return (
    <div className="flex justify-between mt-8 pt-6 border-t">
      <Button
        variant="outline"
        onClick={onPrevious}
        disabled={activeStep === 1}
      >
        Previous
      </Button>
      <Button
        onClick={onNext}
        disabled={activeStep === totalSteps}
      >
        {getNextButtonText()}
      </Button>
    </div>
  );
};
