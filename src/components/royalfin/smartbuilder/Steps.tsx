
import React from 'react';
import { 
  FileText, 
  Users, 
  FileBox, 
  Coins, 
  LineChart, 
  Tag, 
  BadgeDollarSign, 
  Clock, 
  BarChart, 
  Shield, 
  BookCopy, 
  CheckSquare, 
  ArrowRightLeft 
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Step {
  id: string;
  number: number;
  name: string;
  icon: React.ReactNode;
}

interface StepsProps {
  activeStep: number;
  onStepClick: (step: number) => void;
  completedSteps: string[];
}

export const Steps = ({ activeStep, onStepClick, completedSteps }: StepsProps) => {
  const steps: Step[] = [
    { id: 'setup', number: 1, name: 'Setup & Mode', icon: <FileText size={16} /> },
    { id: 'parties', number: 2, name: 'Parties', icon: <Users size={16} /> },
    { id: 'scope', number: 3, name: 'Scope & Subject', icon: <FileBox size={16} /> },
    { id: 'baseRoyalty', number: 4, name: 'Base Royalty', icon: <Coins size={16} /> },
    { id: 'variableRates', number: 5, name: 'Variable Rates', icon: <LineChart size={16} /> },
    { id: 'coBranding', number: 6, name: 'Co-Branding', icon: <Tag size={16} /> },
    { id: 'recoupment', number: 7, name: 'Recoupment', icon: <BadgeDollarSign size={16} /> },
    { id: 'payment', number: 8, name: 'Payment Terms', icon: <Clock size={16} /> },
    { id: 'reporting', number: 9, name: 'Reporting & Audit', icon: <BarChart size={16} /> },
    { id: 'performance', number: 10, name: 'Performance', icon: <ArrowRightLeft size={16} /> },
    { id: 'legal', number: 11, name: 'Legal Safeguards', icon: <Shield size={16} /> },
    { id: 'ip', number: 12, name: 'IP Protection', icon: <BookCopy size={16} /> },
    { id: 'review', number: 13, name: 'Review & Finalize', icon: <CheckSquare size={16} /> },
  ];

  return (
    <div className="flex flex-col space-y-2">
      {steps.map((step) => {
        const isActive = step.number === activeStep;
        const isCompleted = completedSteps.includes(step.id);
        
        return (
          <button
            key={step.id}
            onClick={() => onStepClick(step.number)}
            className={cn(
              "flex items-center p-2 rounded-md text-left transition-colors",
              isActive ? "bg-primary text-primary-foreground" : 
                isCompleted ? "bg-primary/10 hover:bg-primary/20" : 
                  "hover:bg-muted"
            )}
          >
            <div className={cn(
              "flex items-center justify-center w-6 h-6 rounded-full mr-3",
              isActive ? "bg-primary-foreground text-primary" : 
                isCompleted ? "bg-primary/20 text-primary" : 
                  "bg-muted text-muted-foreground"
            )}>
              {isCompleted ? (
                <CheckSquare size={12} />
              ) : (
                <span className="text-xs">{step.number}</span>
              )}
            </div>
            <div className="flex items-center">
              {step.icon}
              <span className="ml-2 text-sm font-medium">{step.name}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
};
