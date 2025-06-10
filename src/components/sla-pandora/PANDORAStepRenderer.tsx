
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { stepDefinitions } from '@/config/pandoraSteps';
import { PANDORAData } from '@/hooks/usePANDORAData';

interface PANDORAStepRendererProps {
  currentStep: number;
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const PANDORAStepRenderer: React.FC<PANDORAStepRendererProps> = ({
  currentStep,
  data,
  updateData
}) => {
  const currentStepData = stepDefinitions.find(step => step.id === currentStep);
  
  if (!currentStepData) {
    return <div>Step not found</div>;
  }

  const StepComponent = currentStepData.component;

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {React.createElement(currentStepData.icon, {
                className: "w-6 h-6 text-blue-600"
              })}
              <div>
                <CardTitle className="text-xl">
                  Step {currentStep}: {currentStepData.title}
                </CardTitle>
                <p className="text-sm text-gray-600">
                  {currentStepData.description}
                </p>
              </div>
            </div>
            <Badge 
              variant={data.completedSteps.includes(`step${currentStep}`) ? 'default' : 'secondary'}
            >
              {data.completedSteps.includes(`step${currentStep}`) ? 'Completed' : 'In Progress'}
            </Badge>
          </div>
        </CardHeader>
      </Card>

      <StepComponent data={data} updateData={updateData} />
    </>
  );
};
