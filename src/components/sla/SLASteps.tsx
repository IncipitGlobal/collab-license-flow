
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, AlertCircle, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Step {
  id: number;
  name: string;
  icon: React.ComponentType<any>;
  required: boolean;
}

interface SLAStepsProps {
  steps: Step[];
  activeStep: number;
  completedSteps: string[];
  onStepClick: (stepId: number) => void;
  validationErrors: Record<string, string[]>;
}

export const SLASteps: React.FC<SLAStepsProps> = ({
  steps,
  activeStep,
  completedSteps,
  onStepClick,
  validationErrors
}) => {
  const getStepStatus = (stepId: number) => {
    const stepKey = `step${stepId}`;
    const hasErrors = validationErrors[stepKey]?.length > 0;
    const isCompleted = completedSteps.includes(stepKey);
    
    if (hasErrors) return 'error';
    if (isCompleted) return 'completed';
    if (stepId === activeStep) return 'active';
    return 'pending';
  };

  const getStatusIcon = (stepId: number) => {
    const status = getStepStatus(stepId);
    
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      case 'active':
        return <Circle className="w-4 h-4 text-blue-600 fill-current" />;
      default:
        return <Circle className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <Card>
      <CardContent className="p-4">
        <h3 className="font-semibold mb-4">Agreement Steps</h3>
        <div className="space-y-2">
          {steps.map((step) => {
            const status = getStepStatus(step.id);
            const hasErrors = validationErrors[`step${step.id}`]?.length > 0;
            
            return (
              <div
                key={step.id}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors",
                  status === 'active' && "bg-blue-50 border border-blue-200",
                  status === 'completed' && "bg-green-50 border border-green-200",
                  status === 'error' && "bg-red-50 border border-red-200",
                  status === 'pending' && "hover:bg-gray-50"
                )}
                onClick={() => onStepClick(step.id)}
              >
                <div className="flex-shrink-0">
                  {getStatusIcon(step.id)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "text-sm font-medium",
                      status === 'active' && "text-blue-900",
                      status === 'completed' && "text-green-900",
                      status === 'error' && "text-red-900"
                    )}>
                      {step.id}. {step.name}
                    </span>
                    {step.required && (
                      <Badge variant="outline" className="text-xs">
                        Required
                      </Badge>
                    )}
                  </div>
                  
                  {hasErrors && (
                    <div className="mt-1">
                      {validationErrors[`step${step.id}`].map((error, index) => (
                        <p key={index} className="text-xs text-red-600">
                          {error}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
