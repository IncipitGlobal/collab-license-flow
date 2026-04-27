
import React from 'react';
import { CheckCircle, Clock, MoreHorizontal } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const Tasks = () => {
  const tasks = [
    {
      id: 1,
      title: "Review licensing terms for Sports Brand",
      status: "In Progress",
      dueDate: "Tomorrow",
      assignee: { name: "John Doe", initials: "JD" },
      category: "Legal"
    },
    {
      id: 2,
      title: "Prepare mock-ups for character merchandise",
      status: "Pending",
      dueDate: "May 25",
      assignee: { name: "Jane Smith", initials: "JS" },
      category: "Design"
    },
    {
      id: 3,
      title: "Finalize royalty structure for new agreement",
      status: "In Progress",
      dueDate: "May 22",
      assignee: { name: "Alex Johnson", initials: "AJ" },
      category: "Finance"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-success/10 text-success hover:bg-success/15";
      case "In Progress":
        return "bg-info/10 text-info hover:bg-info/15";
      case "Pending":
        return "bg-warning/10 text-warning hover:bg-warning/15";
      default:
        return "bg-muted/40 text-foreground hover:bg-muted";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Legal":
        return "bg-primary/10 text-primary hover:bg-primary/15";
      case "Design":
        return "bg-destructive/10 text-destructive hover:bg-destructive/15";
      case "Finance":
        return "bg-success/10 text-success hover:bg-success/15";
      default:
        return "bg-muted/40 text-foreground hover:bg-muted";
    }
  };

  return (
    <div className="stats-card h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Tasks</h2>
        <button>
          <MoreHorizontal className="h-5 w-5 text-foreground" />
        </button>
      </div>
      
      <h3 className="text-sm font-medium mb-4">Recent Tasks</h3>
      
      {tasks.length > 0 ? (
        <div className="space-y-3">
          {tasks.map((task) => (
            <div key={task.id} className="flex items-start p-2 border border-border rounded-md">
              <div className="mr-2 mt-1">
                <CheckCircle className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">{task.title}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <Badge className={getCategoryColor(task.category)}>
                      {task.category}
                    </Badge>
                    <Badge className={getStatusColor(task.status)}>
                      {task.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-xs bg-brand-light-purple">
                        {task.assignee.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex items-center text-xs text-foreground">
                      <Clock size={12} className="mr-1" />
                      <span>{task.dueDate}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="h-40 flex items-center justify-center">
          <p className="text-foreground">No tasks found</p>
        </div>
      )}
    </div>
  );
};

export default Tasks;
