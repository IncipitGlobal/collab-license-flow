
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Save, Clock, AlertCircle } from 'lucide-react';
import { useAutoSave } from '@/hooks/useAutoSave';

export const PANDORAAutoSaveIndicator: React.FC = () => {
  const { lastSaved, hasUnsavedChanges } = useAutoSave();

  const getStatus = () => {
    if (hasUnsavedChanges) {
      return {
        icon: Clock,
        text: 'Saving...',
        variant: 'secondary' as const,
        color: 'text-yellow-600'
      };
    }
    
    if (lastSaved) {
      const timeDiff = Date.now() - lastSaved.getTime();
      const minutesAgo = Math.floor(timeDiff / 60000);
      
      return {
        icon: Save,
        text: minutesAgo < 1 ? 'Saved just now' : `Saved ${minutesAgo}m ago`,
        variant: 'default' as const,
        color: 'text-green-600'
      };
    }
    
    return {
      icon: AlertCircle,
      text: 'Not saved',
      variant: 'destructive' as const,
      color: 'text-red-600'
    };
  };

  const status = getStatus();
  const StatusIcon = status.icon;

  return (
    <Badge variant={status.variant} className="flex items-center gap-1">
      <StatusIcon className={`w-3 h-3 ${status.color}`} />
      <span className="text-xs">{status.text}</span>
    </Badge>
  );
};
