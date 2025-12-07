import React from 'react';
import { Lock } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface LockedFieldIndicatorProps {
  lockerEmail: string;
}

export const LockedFieldIndicator: React.FC<LockedFieldIndicatorProps> = ({ lockerEmail }) => {
  const getInitials = (email: string): string => {
    const parts = email.split('@')[0].split(/[._-]/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return email.slice(0, 2).toUpperCase();
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="absolute -top-2 -right-2 z-10 flex items-center gap-1 bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full shadow-sm animate-pulse">
            <Lock className="h-3 w-3" />
            <span>{getInitials(lockerEmail)}</span>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p className="text-sm">
            <span className="font-medium">{lockerEmail}</span> is editing this field
          </p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
