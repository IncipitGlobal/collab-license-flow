
import React from 'react';
import { Clock, CheckCircle, MessageSquare } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface ActivityItemProps {
  avatar: string;
  name: string;
  action: string;
  time: string;
  icon: React.ReactNode;
}

const ActivityItem = ({ avatar, name, action, time, icon }: ActivityItemProps) => {
  return (
    <div className="flex items-start gap-3 py-3">
      <Avatar className="h-8 w-8 bg-brand-light-purple">
        <AvatarFallback>{avatar}</AvatarFallback>
      </Avatar>
      
      <div className="flex-1">
        <div className="flex justify-between">
          <p className="font-medium">{name}</p>
          <div className="flex items-center text-xs text-foreground">
            <Clock size={12} className="mr-1" />
            <span>{time}</span>
          </div>
        </div>
        <p className="text-sm text-foreground">{action}</p>
      </div>
    </div>
  );
};

const RecentActivity = () => {
  return (
    <div className="stats-card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Recent Activity</h2>
        <button>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-foreground"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
        </button>
      </div>
      
      <div className="divide-y">
        <ActivityItem 
          avatar="JD"
          name="John Doe"
          action="created a new project"
          time="2 hours ago"
          icon={<CheckCircle size={16} />}
        />
        
        <ActivityItem 
          avatar="JS"
          name="Jane Smith"
          action="updated task status"
          time="4 hours ago"
          icon={<CheckCircle size={16} />}
        />
        
        <ActivityItem 
          avatar="AJ"
          name="Alex Johnson"
          action="commented on project"
          time="yesterday"
          icon={<MessageSquare size={16} />}
        />
      </div>
    </div>
  );
};

export default RecentActivity;
