
import React from 'react';
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface CustomProgressProps {
  value: number;
  className?: string;
  indicatorClassName?: string;
}

export const CustomProgress: React.FC<CustomProgressProps> = ({
  value,
  className,
  indicatorClassName
}) => {
  return (
    <div className="relative w-full">
      <Progress 
        value={value} 
        className={className} 
      />
      {indicatorClassName && (
        <div
          className={cn("absolute top-0 h-full rounded-full", indicatorClassName)}
          style={{ width: `${value}%` }}
        />
      )}
    </div>
  );
};
