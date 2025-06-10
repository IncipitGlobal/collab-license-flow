
import { useState } from 'react';
import { toast } from 'sonner';

export const useStepManagement = (totalSteps: number) => {
  const [currentStep, setCurrentStep] = useState(1);

  const markStepComplete = (stepNumber: number) => {
    toast.success(`Step ${stepNumber} completed!`);
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      markStepComplete(currentStep);
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return {
    currentStep,
    setCurrentStep,
    nextStep,
    prevStep,
    markStepComplete
  };
};
