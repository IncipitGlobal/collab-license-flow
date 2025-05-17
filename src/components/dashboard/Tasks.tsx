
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
        return "bg-green-100 text-green-800 hover:bg-green-200";
      case "In Progress":
        return "bg-blue-100 text-blue-800 hover:bg-blue-200";
      case "Pending":
        return "bg-amber-100 text-amber-800 hover:bg-amber-200";
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Legal":
        return "bg-purple-100 text-purple-800 hover:bg-purple-200";
      case "Design":
        return "bg-pink-100 text-pink-800 hover:bg-pink-200";
      case "Finance":
        return "bg-emerald-100 text-emerald-800 hover:bg-emerald-200";
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200";
    }
  };

  return (
    <div className="stats-card h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Tasks</h2>
        <button>
          <MoreHorizontal className="h-5 w-5 text-gray-500" />
        </button>
      </div>
      
      <h3 className="text-sm font-medium mb-4">Recent Tasks</h3>
      
      {tasks.length > 0 ? (
        <div className="space-y-3">
          {tasks.map((task) => (
            <div key={task.id} className="flex items-start p-2 border border-gray-100 rounded-md">
              <div className="mr-2 mt-1">
                <CheckCircle className="h-5 w-5 text-gray-300" />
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
                    <div className="flex items-center text-xs text-gray-500">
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
          <p className="text-gray-500">No tasks found</p>
        </div>
      )}
    </div>
  );
};

export default Tasks;
