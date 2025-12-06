import React from 'react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';
import { Users, Circle } from 'lucide-react';

interface PresenceUser {
  id: string;
  email: string;
  initials: string;
  color: string;
  activeStep?: number;
  lastSeen: string;
}

interface CollaborationIndicatorProps {
  onlineUsers: PresenceUser[];
  currentUserId?: string;
  currentStep: number;
}

export const CollaborationIndicator: React.FC<CollaborationIndicatorProps> = ({
  onlineUsers,
  currentUserId,
  currentStep,
}) => {
  const otherUsers = onlineUsers.filter(u => u.id !== currentUserId);
  const usersOnSameStep = otherUsers.filter(u => u.activeStep === currentStep);

  if (otherUsers.length === 0) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground text-sm">
        <Users className="h-4 w-4" />
        <span>Only you</span>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-muted-foreground" />
          <Badge variant="secondary" className="text-xs">
            {onlineUsers.length} online
          </Badge>
        </div>

        <div className="flex -space-x-2">
          {otherUsers.slice(0, 5).map((user) => (
            <Tooltip key={user.id}>
              <TooltipTrigger asChild>
                <div className="relative">
                  <Avatar 
                    className="h-8 w-8 border-2 border-background cursor-pointer hover:z-10 transition-transform hover:scale-110"
                    style={{ borderColor: user.color }}
                  >
                    <AvatarFallback 
                      style={{ backgroundColor: user.color }}
                      className="text-white text-xs font-medium"
                    >
                      {user.initials}
                    </AvatarFallback>
                  </Avatar>
                  <Circle 
                    className="absolute -bottom-0.5 -right-0.5 h-3 w-3 fill-green-500 text-green-500"
                  />
                </div>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="text-xs">
                <p className="font-medium">{user.email}</p>
                <p className="text-muted-foreground">
                  {user.activeStep === currentStep 
                    ? 'Viewing this step' 
                    : `On Step ${user.activeStep}`
                  }
                </p>
              </TooltipContent>
            </Tooltip>
          ))}
          
          {otherUsers.length > 5 && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Avatar className="h-8 w-8 border-2 border-background">
                  <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                    +{otherUsers.length - 5}
                  </AvatarFallback>
                </Avatar>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p>{otherUsers.length - 5} more collaborators</p>
              </TooltipContent>
            </Tooltip>
          )}
        </div>

        {usersOnSameStep.length > 0 && (
          <Badge variant="outline" className="text-xs text-primary border-primary">
            {usersOnSameStep.length} viewing this step
          </Badge>
        )}
      </div>
    </TooltipProvider>
  );
};
