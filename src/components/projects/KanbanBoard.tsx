import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { getStageStyle } from '@/lib/projectStages';
import { cn } from '@/lib/utils';

interface KanbanTask {
  id: number;
  title: string;
  status: string;
  assignee: string;
}

interface KanbanColumn {
  id: string;
  title: string;
  stage: string; // mapped to stage style
  tasks: KanbanTask[];
}

const KanbanBoard = () => {
  const columns: KanbanColumn[] = [
    {
      id: 'backlog', title: 'Backlog', stage: 'Idea', tasks: [
        { id: 1, title: 'New Character Design', status: 'Pending', assignee: 'John D.' },
        { id: 2, title: 'Meeting Notes Template', status: 'Pending', assignee: 'Sarah M.' }
      ]
    },
    {
      id: 'inprogress', title: 'In Progress', stage: 'In Progress', tasks: [
        { id: 3, title: 'Licensing Negotiation', status: 'Active', assignee: 'Michael K.' },
        { id: 4, title: 'Store Integration', status: 'Active', assignee: 'Lisa T.' }
      ]
    },
    {
      id: 'review', title: 'Review', stage: 'Review', tasks: [
        { id: 5, title: 'Contract Draft', status: 'Review', assignee: 'Tom B.' }
      ]
    },
    {
      id: 'done', title: 'Completed', stage: 'Launched', tasks: [
        { id: 6, title: 'Brand Guidelines', status: 'Completed', assignee: 'Emma P.' },
        { id: 7, title: 'Budget Approval', status: 'Completed', assignee: 'David W.' }
      ]
    },
  ];

  const initials = (name: string) =>
    name.split(/\s+/).map(p => p[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {columns.map((column) => {
          const colStyle = getStageStyle(column.stage);
          return (
            <Card key={column.id} className={cn("h-full", colStyle.surface)}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-semibold">
                    {column.title}
                  </CardTitle>
                  <span className={cn("text-xs px-2 py-0.5 rounded-full", colStyle.badge)}>
                    {column.tasks.length}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {column.tasks.map((task) => {
                  const taskStyle = getStageStyle(task.status);
                  return (
                    <div
                      key={task.id}
                      className={cn(
                        "bg-card p-3 rounded-lg border border-border shadow-sm transition-shadow hover:shadow-md",
                        taskStyle.accent
                      )}
                    >
                      <h3 className="font-medium text-sm mb-2 text-foreground">{task.title}</h3>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-5 w-5">
                            <AvatarFallback className="text-[10px] bg-muted text-muted-foreground">
                              {initials(task.assignee)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs text-muted-foreground">{task.assignee}</span>
                        </div>
                        <span className={cn("text-[10px] px-2 py-0.5 rounded-full font-medium", taskStyle.badge)}>
                          {taskStyle.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default KanbanBoard;
