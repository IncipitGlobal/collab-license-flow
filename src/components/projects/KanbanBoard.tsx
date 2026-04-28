import React, { useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/shared/EmptyState';
import { UserPlus, Tag, CalendarDays, Paperclip, Plus, Trello, CalendarClock } from 'lucide-react';
import { format, isPast } from 'date-fns';
import { getStageStyle } from '@/lib/projectStages';
import { cn } from '@/lib/utils';
import { useKanbanTasks, KanbanTask } from '@/hooks/useKanbanTasks';
import { AssigneePicker, LabelPicker, DeadlinePicker, AttachmentDialog } from './kanban/KanbanQuickActionDialogs';

const LABEL_TONE: Record<string, string> = {
  primary: 'bg-primary/15 text-primary',
  success: 'bg-success/15 text-success',
  warning: 'bg-warning/15 text-warning-foreground',
  info: 'bg-info/15 text-info',
  destructive: 'bg-destructive/15 text-destructive',
};

const COLUMNS: { id: string; title: string; stage: string }[] = [
  { id: 'idea', title: 'Backlog', stage: 'Idea' },
  { id: 'inprogress', title: 'In Progress', stage: 'In Progress' },
  { id: 'review', title: 'Review', stage: 'Review' },
  { id: 'launched', title: 'Completed', stage: 'Launched' },
];

const initials = (name?: string | null) =>
  (name || '?').split(/\s+/).map(p => p[0]).slice(0, 2).join('').toUpperCase();

const TaskCard: React.FC<{ task: KanbanTask }> = ({ task }) => {
  const taskStyle = getStageStyle(task.stage);
  const [attachmentOpen, setAttachmentOpen] = useState(false);
  const overdue = task.deadline && isPast(new Date(task.deadline)) && task.stage !== 'Launched';

  return (
    <div
      className={cn(
        'group relative bg-card p-3 rounded-lg border border-border shadow-sm transition-shadow hover:shadow-md',
        taskStyle.accent
      )}
    >
      <h3 className="font-medium text-sm mb-2 text-foreground">{task.title}</h3>

      {/* Labels */}
      {(task.labels?.length ?? 0) > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {task.labels!.map(l => (
            <span
              key={l.id}
              className={cn('text-[10px] px-1.5 py-0.5 rounded font-medium', LABEL_TONE[l.color] || LABEL_TONE.primary)}
            >
              {l.name}
            </span>
          ))}
        </div>
      )}

      {/* Deadline */}
      {task.deadline && (
        <div
          className={cn(
            'flex items-center gap-1 text-[11px] mb-2',
            overdue ? 'text-destructive' : 'text-muted-foreground'
          )}
        >
          <CalendarClock className="h-3 w-3" />
          {format(new Date(task.deadline), 'MMM d')}
          {overdue && <Badge variant="destructive" className="text-[9px] px-1 py-0">Overdue</Badge>}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 min-w-0">
          {task.assignee ? (
            <>
              <Avatar className="h-5 w-5">
                <AvatarFallback className="text-[10px] bg-muted text-muted-foreground">
                  {initials(task.assignee.display_name || task.assignee.email)}
                </AvatarFallback>
              </Avatar>
              <span className="text-xs text-muted-foreground truncate">
                {task.assignee.display_name || task.assignee.email}
              </span>
            </>
          ) : (
            <span className="text-xs text-muted-foreground italic">Unassigned</span>
          )}
        </div>
        <span className={cn('text-[10px] px-2 py-0.5 rounded-full font-medium', taskStyle.badge)}>
          {taskStyle.label}
        </span>
      </div>

      {/* Quick actions */}
      <div className="mt-2 -mb-1 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
        <AssigneePicker
          task={task}
          trigger={
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Assign member" className="h-6 w-6 text-muted-foreground hover:text-primary">
                  <UserPlus className="h-3.5 w-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Assign</TooltipContent>
            </Tooltip>
          }
        />
        <LabelPicker
          task={task}
          trigger={
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Edit labels" className="h-6 w-6 text-muted-foreground hover:text-primary">
                  <Tag className="h-3.5 w-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Labels</TooltipContent>
            </Tooltip>
          }
        />
        <DeadlinePicker
          task={task}
          trigger={
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Set deadline" className="h-6 w-6 text-muted-foreground hover:text-primary">
                  <CalendarDays className="h-3.5 w-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Deadline</TooltipContent>
            </Tooltip>
          }
        />
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Attachments"
              className="h-6 w-6 text-muted-foreground hover:text-primary relative"
              onClick={(e) => { e.stopPropagation(); setAttachmentOpen(true); }}
            >
              <Paperclip className="h-3.5 w-3.5" />
              {(task.attachments?.length ?? 0) > 0 && (
                <span className="absolute -top-1 -right-1 text-[9px] bg-primary text-primary-foreground rounded-full h-3.5 w-3.5 flex items-center justify-center font-bold">
                  {task.attachments!.length}
                </span>
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent>Attach</TooltipContent>
        </Tooltip>
      </div>

      <AttachmentDialog task={task} open={attachmentOpen} onOpenChange={setAttachmentOpen} />
    </div>
  );
};

const KanbanBoard = () => {
  const { tasks, isLoading, createTask } = useKanbanTasks();
  const [newTitle, setNewTitle] = useState<Record<string, string>>({});

  const tasksByStage = useMemo(() => {
    const map = new Map<string, KanbanTask[]>();
    COLUMNS.forEach(c => map.set(c.stage, []));
    tasks.forEach(t => {
      const arr = map.get(t.stage) || [];
      arr.push(t);
      map.set(t.stage, arr);
    });
    return map;
  }, [tasks]);

  const handleAdd = (stage: string) => {
    const title = (newTitle[stage] || '').trim();
    if (!title) return;
    createTask.mutate({ title, stage });
    setNewTitle(prev => ({ ...prev, [stage]: '' }));
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {COLUMNS.map(c => (
          <Card key={c.id}><CardContent className="p-4 space-y-3">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </CardContent></Card>
        ))}
      </div>
    );
  }

  return (
    <TooltipProvider delayDuration={200}>
      <div className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {COLUMNS.map(column => {
            const colStyle = getStageStyle(column.stage);
            const items = tasksByStage.get(column.stage) || [];
            return (
              <Card key={column.id} className={cn('h-full', colStyle.surface)}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-semibold">{column.title}</CardTitle>
                    <span className={cn('text-xs px-2 py-0.5 rounded-full', colStyle.badge)}>{items.length}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {items.length === 0 ? (
                    <EmptyState
                      variant="compact"
                      icon={<Trello className="h-5 w-5" />}
                      title="No tasks"
                      description="Add a task to get started."
                    />
                  ) : (
                    items.map(task => <TaskCard key={task.id} task={task} />)
                  )}
                  <div className="flex gap-1 pt-1">
                    <Input
                      value={newTitle[column.stage] || ''}
                      onChange={e => setNewTitle(prev => ({ ...prev, [column.stage]: e.target.value }))}
                      onKeyDown={e => e.key === 'Enter' && handleAdd(column.stage)}
                      placeholder="Add task…"
                      className="h-8 text-xs bg-background"
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 px-2"
                      onClick={() => handleAdd(column.stage)}
                      disabled={!(newTitle[column.stage] || '').trim() || createTask.isPending}
                      aria-label="Add task"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </Button>
                  </div>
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
