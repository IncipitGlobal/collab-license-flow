
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Step, PANDORAData } from '@/types/pandora';
import { PANDORANavigation } from './PANDORANavigation';

interface PANDORAMainContentProps {
  activeStep: number;
  currentStepData?: Step;
  showAIAssistant: boolean;
  children: React.ReactNode;
  onPrevious: () => void;
  onNext: () => void;
  nextButtonText?: string;
}

export const PANDORAMainContent: React.FC<PANDORAMainContentProps> = ({
  activeStep,
  currentStepData,
  showAIAssistant,
  children,
  onPrevious,
  onNext,
  nextButtonText
}) => {
  return (
    <div className={`col-span-12 ${showAIAssistant ? 'lg:col-span-6' : 'lg:col-span-9'}`}>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {currentStepData && <currentStepData.icon className="w-5 h-5" />}
            Step {activeStep}: {currentStepData?.name}
            {currentStepData?.required && <Badge variant="destructive" className="ml-2">Required</Badge>}
            {activeStep >= 18 && (
              <Badge variant="outline" className="ml-2 text-purple-600">
                Module
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {children}
          
          <PANDORANavigation
            activeStep={activeStep}
            totalSteps={20}
            onPrevious={onPrevious}
            onNext={onNext}
            nextButtonText={nextButtonText}
          />
        </CardContent>
      </Card>
    </div>
  );
};
