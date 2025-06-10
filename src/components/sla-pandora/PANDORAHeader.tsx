
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Brain } from 'lucide-react';

interface PANDORAHeaderProps {
  completionPercentage: number;
  completedSteps: number;
  totalSteps: number;
}

export const PANDORAHeader: React.FC<PANDORAHeaderProps> = ({
  completionPercentage,
  completedSteps,
  totalSteps
}) => {
  return (
    <div className="text-center space-y-4">
      <h1 className="text-4xl font-bold text-gray-900">PANDORA SLA</h1>
      <p className="text-xl text-gray-600">
        Multi-Token Smart Licensing Agreement Platform
      </p>
      <div className="flex items-center justify-center gap-4">
        <Progress value={completionPercentage} className="w-64 h-3" />
        <Badge variant="outline" className="px-3 py-1">
          {completedSteps}/{totalSteps} Steps Complete
        </Badge>
      </div>
    </div>
  );
};
