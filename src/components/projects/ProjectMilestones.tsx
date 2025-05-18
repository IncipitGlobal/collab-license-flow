
import React from 'react';
import { CheckCircle, Clock, AlertTriangle } from 'lucide-react';

const ProjectMilestones = () => {
  const milestones = [
    {
      id: 1,
      title: "Project Kickoff",
      description: "Initial team meeting and scope definition",
      date: "Jan 15, 2025",
      status: "completed",
      progress: 100
    },
    {
      id: 2,
      title: "Contract Drafting",
      description: "Create initial licensing agreement templates",
      date: "Feb 28, 2025",
      status: "completed",
      progress: 100
    },
    {
      id: 3,
      title: "Legal Review",
      description: "Review and finalize all contract terms",
      date: "Apr 10, 2025",
      status: "inProgress",
      progress: 65
    },
    {
      id: 4,
      title: "Partner Approval",
      description: "Obtain stakeholder signatures and approvals",
      date: "May 30, 2025",
      status: "notStarted",
      progress: 0
    },
    {
      id: 5,
      title: "Market Launch",
      description: "Roll out licensed products to market",
      date: "Jun 30, 2025",
      status: "notStarted",
      progress: 0
    }
  ];

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'completed':
        return <CheckCircle size={20} className="text-green-500" />;
      case 'inProgress':
        return <Clock size={20} className="text-amber-500" />;
      case 'atRisk':
        return <AlertTriangle size={20} className="text-red-500" />;
      default:
        return <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>;
    }
  };
  
  const getLineClass = (status: string) => {
    switch(status) {
      case 'completed':
        return 'bg-green-500';
      case 'inProgress':
        return 'bg-amber-500';
      default:
        return 'bg-gray-200';
    }
  };

  return (
    <div className="relative">
      {milestones.map((milestone, index) => (
        <div key={milestone.id} className="flex mb-8 relative">
          {/* Timeline line */}
          {index < milestones.length - 1 && (
            <div className={`absolute left-[10px] w-[2px] h-[calc(100%+16px)] ${getLineClass(milestone.status)}`}></div>
          )}
          
          {/* Status icon */}
          <div className="mr-4 relative z-10 mt-0.5">
            {getStatusIcon(milestone.status)}
          </div>
          
          {/* Content */}
          <div className="flex-1">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-medium text-lg">{milestone.title}</h3>
              <span className="text-sm text-gray-500">{milestone.date}</span>
            </div>
            <p className="text-sm text-gray-500 mb-2">{milestone.description}</p>
            
            {/* Progress bar */}
            <div className="bg-gray-100 h-2 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full ${
                  milestone.status === 'completed' 
                    ? 'bg-green-500' 
                    : milestone.status === 'inProgress' 
                      ? 'bg-amber-500' 
                      : milestone.status === 'atRisk'
                        ? 'bg-red-500'
                        : 'bg-gray-300'
                }`}
                style={{ width: `${milestone.progress}%` }}
              ></div>
            </div>
            <div className="flex justify-end mt-1">
              <span className="text-xs text-gray-500">{milestone.progress}%</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectMilestones;
