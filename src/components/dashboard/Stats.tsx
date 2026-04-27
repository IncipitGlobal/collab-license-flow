
import React from 'react';
import { FileText, CheckCircle, Bug, Users } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  iconBgColor: string;
}

const StatCard = ({ title, value, icon, iconBgColor }: StatCardProps) => {
  return (
    <div className="stats-card flex items-center">
      <div className="flex-1">
        <h3 className="text-sm text-foreground font-medium">{title}</h3>
        <p className="text-3xl font-bold mt-1">{value}</p>
      </div>
      <div className={`w-10 h-10 rounded-full ${iconBgColor} flex items-center justify-center`}>
        {icon}
      </div>
    </div>
  );
};

const Stats = () => {
  return (
    <div className="stats-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Project Stats</h2>
        <button>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-foreground"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-6">
        <StatCard 
          title="Total Project" 
          value="1"
          icon={<FileText size={20} className="text-destructive" />}
          iconBgColor="bg-destructive/10"
        />
        
        <StatCard 
          title="Total Task" 
          value="0"
          icon={<CheckCircle size={20} className="text-success" />}
          iconBgColor="bg-success/10"
        />
        
        <StatCard 
          title="Total Bug" 
          value="0"
          icon={<Bug size={20} className="text-warning" />}
          iconBgColor="bg-warning/10"
        />
        
        <StatCard 
          title="Total User" 
          value="4"
          icon={<Users size={20} className="text-primary" />}
          iconBgColor="bg-primary/10"
        />
      </div>
    </div>
  );
};

export default Stats;
