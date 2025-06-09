
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, AlertCircle, Circle, Zap, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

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
        return <Zap className="w-4 h-4 text-purple-600" />;
      }
    }
    
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      case 'active':
        return <Circle className="w-4 h-4 text-blue-600 fill-current" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const isModuleStep = (stepId: number) => stepId >= 18;

  const completedCount = completedSteps.length;
  const totalRequired = steps.filter(s => s.required).length;
  const progressPercentage = (completedCount / totalRequired) * 100;

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">Agreement Steps</CardTitle>
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Progress</span>
            <span>{completedCount}/{totalRequired}</span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 px-4 pb-4">
        <ScrollArea className="h-full">
          <div className="space-y-1.5">
            {steps.map((step, index) => {
              const status = getStepStatus(step.id);
              const hasErrors = validationErrors[`step${step.id}`]?.length > 0;
              const isModule = isModuleStep(step.id);
              const isActive = step.id === activeStep;
              
              return (
                <div key={step.id} className="relative">
                  {/* Connection line */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-[18px] top-10 w-0.5 h-4 bg-border" />
                  )}
                  
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start p-3 h-auto text-left relative",
                      isActive && "bg-primary/10 border border-primary/20",
                      status === 'completed' && !isActive && "bg-green-50 hover:bg-green-100 dark:bg-green-950 dark:hover:bg-green-900",
                      status === 'error' && "bg-red-50 hover:bg-red-100 dark:bg-red-950 dark:hover:bg-red-900",
                      isModule && "bg-purple-50 hover:bg-purple-100 dark:bg-purple-950 dark:hover:bg-purple-900"
                    )}
                    onClick={() => onStepClick(step.id)}
                  >
                    <div className="flex items-start gap-3 w-full">
                      <div className="flex-shrink-0 mt-0.5">
                        {getStatusIcon(step.id)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-muted-foreground">
                            {step.id.toString().padStart(2, '0')}
                          </span>
                          <span className={cn(
                            "text-sm font-medium truncate",
                            isActive && "text-primary",
                            status === 'completed' && "text-green-700 dark:text-green-300",
                            status === 'error' && "text-red-700 dark:text-red-300",
                            isModule && "text-purple-700 dark:text-purple-300"
                          )}>
                            {step.name}
                          </span>
                        </div>
                        
                        <div className="flex gap-1 flex-wrap">
                          {step.required && (
                            <Badge variant="outline" className="text-xs h-5">
                              Required
                            </Badge>
                          )}
                          {isModule && (
                            <Badge variant="outline" className="text-xs h-5 bg-purple-100 dark:bg-purple-900">
                              Module
                            </Badge>
                          )}
                          {status === 'completed' && (
                            <Badge variant="outline" className="text-xs h-5 bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                              Complete
                            </Badge>
                          )}
                        </div>
                        
                        {hasErrors && (
                          <div className="mt-2 space-y-1">
                            {validationErrors[`step${step.id}`].slice(0, 2).map((error, errorIndex) => (
                              <p key={errorIndex} className="text-xs text-red-600 dark:text-red-400 leading-tight">
                                • {error}
                              </p>
                            ))}
                            {validationErrors[`step${step.id}`].length > 2 && (
                              <p className="text-xs text-red-600 dark:text-red-400">
                                +{validationErrors[`step${step.id}`].length - 2} more errors
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </Button>
                </div>
              );
            })}
          </div>
        </ScrollArea>
        
        {/* Module Status Summary */}
        <div className="mt-4 pt-4 border-t space-y-3">
          <h4 className="text-sm font-semibold">External Modules</h4>
          <div className="grid grid-cols-1 gap-2">
            {[
              { key: 'performanceDashboard', label: 'Performance Dashboard' },
              { key: 'auditTrail', label: 'Audit Trail' },
              { key: 'amendmentEngine', label: 'Amendment Engine' }
            ].map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{label}</span>
                <Badge 
                  variant={moduleStates?.[key as keyof typeof moduleStates] ? "default" : "outline"} 
                  className="text-xs h-5"
                >
                  {moduleStates?.[key as keyof typeof moduleStates] ? 'Active' : 'Inactive'}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
