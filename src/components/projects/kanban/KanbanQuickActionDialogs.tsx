import React, { useEffect, useMemo, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Check, X, Upload, FileText, Loader2, Plus } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { KanbanTask, KanbanLabel, ProfileLite, useKanbanTasks } from '@/hooks/useKanbanTasks';

const initials = (name?: string | null) =>
  (name || '?').split(/\s+/).map(p => p[0]).slice(0, 2).join('').toUpperCase();

/* ---------- Inline assignee picker (popover, instant update) ---------- */
export const AssigneePicker: React.FC<{ task: KanbanTask; trigger: React.ReactNode }> = ({ task, trigger }) => {
  const { profiles, updateTask } = useKanbanTasks();
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild onClick={(e) => e.stopPropagation()}>{trigger}</PopoverTrigger>
      <PopoverContent className="w-64 p-0" align="start" onClick={(e) => e.stopPropagation()}>
        <Command>
          <CommandInput placeholder="Search people…" />
          <CommandList>
            <CommandEmpty>No people found.</CommandEmpty>
            <CommandGroup>
              <CommandItem
                onSelect={() => {
                  updateTask.mutate({ id: task.id, patch: { assignee_id: null } });
                  setOpen(false);
                }}
              >
                <X className="mr-2 h-4 w-4 text-muted-foreground" />
                Unassigned
              </CommandItem>
              {profiles.map((p: ProfileLite) => (
                <CommandItem
                  key={p.user_id}
                  value={`${p.display_name || ''} ${p.email || ''}`}
                  onSelect={() => {
                    updateTask.mutate({ id: task.id, patch: { assignee_id: p.user_id } });
                    setOpen(false);
                  }}
                >
                  <Avatar className="mr-2 h-5 w-5">
                    <AvatarFallback className="text-[10px]">{initials(p.display_name || p.email)}</AvatarFallback>
                  </Avatar>
                  <span className="flex-1 truncate">{p.display_name || p.email || 'User'}</span>
                  {task.assignee_id === p.user_id && <Check className="h-4 w-4 text-primary" />}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

/* ---------- Inline label picker (popover, multi-select, instant update) ---------- */
const LABEL_COLORS = ['primary', 'success', 'warning', 'info', 'destructive'] as const;

const COLOR_DOT: Record<string, string> = {
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  info: 'bg-info',
  destructive: 'bg-destructive',
};

export const LabelPicker: React.FC<{ task: KanbanTask; trigger: React.ReactNode }> = ({ task, trigger }) => {
  const { labels, createLabel, setTaskLabels } = useKanbanTasks();
  const [open, setOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState<typeof LABEL_COLORS[number]>('primary');
  const selectedIds = useMemo(() => new Set((task.labels || []).map(l => l.id)), [task.labels]);

  const toggle = (label: KanbanLabel) => {
    const next = new Set(selectedIds);
    if (next.has(label.id)) next.delete(label.id); else next.add(label.id);
    setTaskLabels.mutate({ taskId: task.id, labelIds: Array.from(next) });
  };

  const handleCreate = async () => {
    if (!newName.trim()) return;
    const created = await createLabel.mutateAsync({ name: newName.trim(), color: newColor });
    setNewName('');
    setTaskLabels.mutate({ taskId: task.id, labelIds: [...Array.from(selectedIds), created.id] });
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild onClick={(e) => e.stopPropagation()}>{trigger}</PopoverTrigger>
      <PopoverContent className="w-72 p-0" align="start" onClick={(e) => e.stopPropagation()}>
        <Command>
          <CommandInput placeholder="Filter labels…" />
          <CommandList>
            <CommandEmpty>No labels yet.</CommandEmpty>
            <CommandGroup heading="Your labels">
              {labels.map(l => (
                <CommandItem key={l.id} onSelect={() => toggle(l)} value={l.name}>
                  <span className={cn('mr-2 h-2.5 w-2.5 rounded-full', COLOR_DOT[l.color] || 'bg-primary')} />
                  <span className="flex-1 truncate">{l.name}</span>
                  {selectedIds.has(l.id) && <Check className="h-4 w-4 text-primary" />}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
        <div className="border-t border-border p-2 space-y-2">
          <div className="flex gap-1">
            {LABEL_COLORS.map(c => (
              <button
                key={c}
                type="button"
                aria-label={`Color ${c}`}
                className={cn(
                  'h-5 w-5 rounded-full border-2 transition',
                  COLOR_DOT[c],
                  newColor === c ? 'border-foreground' : 'border-transparent'
                )}
                onClick={() => setNewColor(c)}
              />
            ))}
          </div>
          <div className="flex gap-1">
            <Input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="New label name"
              className="h-8 text-xs"
              onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
            />
            <Button size="sm" className="h-8" onClick={handleCreate} disabled={!newName.trim() || createLabel.isPending}>
              <Plus className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

/* ---------- Deadline picker (popover with calendar) ---------- */
export const DeadlinePicker: React.FC<{ task: KanbanTask; trigger: React.ReactNode }> = ({ task, trigger }) => {
  const { updateTask } = useKanbanTasks();
  const [open, setOpen] = useState(false);
  const current = task.deadline ? new Date(task.deadline) : undefined;
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild onClick={(e) => e.stopPropagation()}>{trigger}</PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start" onClick={(e) => e.stopPropagation()}>
        <Calendar
          mode="single"
          selected={current}
          onSelect={(d) => {
            updateTask.mutate({ id: task.id, patch: { deadline: d ? d.toISOString() : null } });
            setOpen(false);
          }}
          initialFocus
        />
        {current && (
          <div className="border-t border-border p-2">
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-muted-foreground"
              onClick={() => {
                updateTask.mutate({ id: task.id, patch: { deadline: null } });
                setOpen(false);
              }}
            >
              <X className="h-3.5 w-3.5 mr-1" />
              Clear deadline
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
};

/* ---------- Attachment dialog (modal with file input + list) ---------- */
export const AttachmentDialog: React.FC<{
  task: KanbanTask;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}> = ({ task, open, onOpenChange }) => {
  const { uploadAttachment } = useKanbanTasks();
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => { if (!open) setFile(null); }, [open]);

  const handleUpload = async () => {
    if (!file) return;
    await uploadAttachment.mutateAsync({ taskId: task.id, file });
    setFile(null);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Attachments</DialogTitle>
          <DialogDescription>Files attached to "{task.title}"</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          {(task.attachments || []).length === 0 ? (
            <p className="text-sm text-muted-foreground">No attachments yet.</p>
          ) : (
            <ul className="space-y-1 text-sm">
              {(task.attachments || []).map(a => (
                <li key={a.id} className="flex items-center gap-2 p-2 border border-border rounded">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="flex-1 truncate">{a.file_name}</span>
                  <Badge variant="outline" className="text-[10px]">
                    {a.size_bytes ? `${Math.round(a.size_bytes / 1024)} KB` : '—'}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
          <div className="flex items-center gap-2">
            <Input
              type="file"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="text-xs"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Close</Button>
          <Button onClick={handleUpload} disabled={!file || uploadAttachment.isPending}>
            {uploadAttachment.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Upload className="h-4 w-4 mr-2" />}
            Upload
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};