
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Step } from '@/types/pandora';

interface PANDORAProgressProps {
  steps: Step[];
  activeStep: number;
  completedSteps: string[];
  currentStepName?: string;
}

export const PANDORAProgress: React.FC<PANDORAProgressProps> = ({
  steps,
  activeStep,
  completedSteps,
  currentStepName
}) => {
  const requiredSteps = steps.filter(s => s.required);
  const progress = (completedSteps.length / requiredSteps.length) * 100;

  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium">Progress</span>
          <span className="text-sm text-muted-foreground">{Math.round(progress)}% complete</span>
        </div>
        <Progress value={progress} className="h-2" />
        <div className="mt-2 text-xs text-muted-foreground">
          Step {activeStep} of {steps.length}: {currentStepName}
        </div>
      </CardContent>
    </Card>
  );
};
