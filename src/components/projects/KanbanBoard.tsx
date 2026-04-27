import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useToast } from '@/hooks/use-toast';
import { UserPlus, Tag, CalendarDays, Paperclip } from 'lucide-react';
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
  const { toast } = useToast();

  const quickAction = (label: string, taskTitle: string) => (e: React.MouseEvent) => {
    e.stopPropagation();
    toast({ title: `${label}`, description: `${label} on "${taskTitle}" — coming soon.` });
  };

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
    <TooltipProvider delayDuration={200}>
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
                        "group relative bg-card p-3 rounded-lg border border-border shadow-sm transition-shadow hover:shadow-md",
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
                      {/* Quick actions: visible on hover */}
                      <div className="mt-2 -mb-1 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-primary" onClick={quickAction('Assign member', task.title)}>
                              <UserPlus className="h-3.5 w-3.5" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Assign</TooltipContent>
                        </Tooltip>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-primary" onClick={quickAction('Add label', task.title)}>
                              <Tag className="h-3.5 w-3.5" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Label</TooltipContent>
                        </Tooltip>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-primary" onClick={quickAction('Set deadline', task.title)}>
                              <CalendarDays className="h-3.5 w-3.5" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Deadline</TooltipContent>
                        </Tooltip>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground hover:text-primary" onClick={quickAction('Attach file', task.title)}>
                              <Paperclip className="h-3.5 w-3.5" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Attach</TooltipContent>
                        </Tooltip>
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
    </TooltipProvider>
  );
};

export default KanbanBoard;
