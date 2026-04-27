
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, AlertCircle, Circle, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Step {
  id: number;
  name: string;
  icon: React.ComponentType<any>;
  required: boolean;
}

interface PANDORAStepsProps {
  steps: Step[];
  activeStep: number;
  completedSteps: string[];
  onStepClick: (stepId: number) => void;
  validationErrors: Record<string, string[]>;
  moduleStates?: {
    performanceDashboard?: boolean;
    auditTrail?: boolean;
    amendmentEngine?: boolean;
  };
}

export const PANDORASteps: React.FC<PANDORAStepsProps> = ({
  steps,
  activeStep,
  completedSteps,
  onStepClick,
  validationErrors,
  moduleStates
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
    
    // Special handling for module steps
    if (stepId >= 18) {
      const isModuleActive = stepId === 18 ? moduleStates?.performanceDashboard :
                            stepId === 19 ? moduleStates?.auditTrail :
                            stepId === 20 ? moduleStates?.amendmentEngine : false;
      
      if (isModuleActive) {
        return <Zap className="w-4 h-4 text-primary" />;
      }
    }
    
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-destructive" />;
      case 'active':
        return <Circle className="w-4 h-4 text-info fill-current" />;
      default:
        return <Circle className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const isModuleStep = (stepId: number) => stepId >= 18;

  return (
    <Card>
      <CardContent className="p-4">
        <h3 className="font-semibold mb-4">PANDORA Agreement Steps</h3>
        <div className="space-y-2">
          {steps.map((step) => {
            const status = getStepStatus(step.id);
            const hasErrors = validationErrors[`step${step.id}`]?.length > 0;
            const isModule = isModuleStep(step.id);
            
            return (
              <div
                key={step.id}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors",
                  status === 'active' && "bg-info/10 border border-info/20",
                  status === 'completed' && "bg-success/10 border border-success/20",
                  status === 'error' && "bg-destructive/10 border border-destructive/20",
                  status === 'pending' && "hover:bg-muted/40",
                  isModule && "bg-primary/10 border border-primary/20"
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
                      status === 'active' && "text-info",
                      status === 'completed' && "text-success",
                      status === 'error' && "text-destructive",
                      isModule && "text-primary"
                    )}>
                      {step.id}. {step.name}
                    </span>
                    <div className="flex gap-1">
                      {step.required && (
                        <Badge variant="outline" className="text-xs">
                          Required
                        </Badge>
                      )}
                      {isModule && (
                        <Badge variant="outline" className="text-xs bg-primary/10">
                          Module
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  {hasErrors && (
                    <div className="mt-1">
                      {validationErrors[`step${step.id}`].map((error, index) => (
                        <p key={index} className="text-xs text-destructive">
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
        
        {/* Module Status Summary */}
        <div className="mt-4 pt-4 border-t">
          <h4 className="text-sm font-medium mb-2">External Modules</h4>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span>Performance Dashboard:</span>
              <Badge variant={moduleStates?.performanceDashboard ? "default" : "outline"} className="text-xs">
                {moduleStates?.performanceDashboard ? 'Active' : 'Inactive'}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span>Audit Trail:</span>
              <Badge variant={moduleStates?.auditTrail ? "default" : "outline"} className="text-xs">
                {moduleStates?.auditTrail ? 'Active' : 'Inactive'}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span>Amendment Engine:</span>
              <Badge variant={moduleStates?.amendmentEngine ? "default" : "outline"} className="text-xs">
                {moduleStates?.amendmentEngine ? 'Active' : 'Inactive'}
              </Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
