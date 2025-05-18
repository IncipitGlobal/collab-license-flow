
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const KanbanBoard = () => {
  const columns = [
    { id: 'backlog', title: 'Backlog', tasks: [
      { id: 1, title: 'New Character Design', status: 'Pending', assignee: 'John D.' },
      { id: 2, title: 'Meeting Notes Template', status: 'Pending', assignee: 'Sarah M.' }
    ]},
    { id: 'inprogress', title: 'In Progress', tasks: [
      { id: 3, title: 'Licensing Negotiation', status: 'Active', assignee: 'Michael K.' },
      { id: 4, title: 'Store Integration', status: 'Active', assignee: 'Lisa T.' }
    ]},
    { id: 'review', title: 'Review', tasks: [
      { id: 5, title: 'Contract Draft', status: 'Review', assignee: 'Tom B.' }
    ]},
    { id: 'done', title: 'Completed', tasks: [
      { id: 6, title: 'Brand Guidelines', status: 'Completed', assignee: 'Emma P.' },
      { id: 7, title: 'Budget Approval', status: 'Completed', assignee: 'David W.' }
    ]},
  ];
  
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {columns.map((column) => (
          <Card key={column.id} className="h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">{column.title} ({column.tasks.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {column.tasks.map((task) => (
                <div key={task.id} className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                  <h3 className="font-medium mb-2">{task.title}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{task.assignee}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      task.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                      task.status === 'Active' ? 'bg-blue-100 text-blue-800' :
                      task.status === 'Review' ? 'bg-purple-100 text-purple-800' :
                      'bg-green-100 text-green-800'
                    }`}>{task.status}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;
