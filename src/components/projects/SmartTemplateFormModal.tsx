import React, { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { ProjectType } from '@/components/projects/ProjectTypeSelector';

interface SmartTemplateFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: ProjectType | null;
  onSubmit: (project: any) => void;
}

export const SmartTemplateFormModal: React.FC<SmartTemplateFormModalProps> = ({ open, onOpenChange, type, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (type) {
      setTitle(`${type.name} Project`);
      setDescription(type.description);
    }
  }, [type]);

  if (!type) return null;

  const handleCreate = () => {
    const id = Math.floor(Math.random() * 10000) + 1000;
    const project = {
      id,
      title,
      description,
      type: type.name,
      category: type.category,
      progress: 0,
      team: ['PM','BD','Legal'],
      dueDate: new Date(Date.now() + 1000*60*60*24*60).toISOString(),
      tags: [type.category, 'Template'],
      status: 'Planning',
      milestones: type.milestones.map((m) => ({ name: m, dueDate: '', progress: 0 })),
      documents: type.documents,
      roles: type.roles,
    };
    onSubmit(project);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Start {type.name}</DialogTitle>
          <DialogDescription>
            Configure basics for this {type.category.toLowerCase()} project. We pre-filled details from the template.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Project Title</label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Fall Co-branded Drop" />
          </div>
          <div>
            <label className="text-sm font-medium">Description</label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
          </div>

          <div className="rounded-md border p-3 bg-muted/30">
            <p className="text-sm font-medium mb-2">Template Overview</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Key Milestones</p>
                <ScrollArea className="h-20 pr-2">
                  <ul className="list-disc pl-5 space-y-1">
                    {type.milestones.slice(0,6).map((m) => (<li key={m}>{m}</li>))}
                  </ul>
                </ScrollArea>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Team Roles</p>
                <div className="flex flex-wrap gap-1">
                  {type.roles.map((r) => (<Badge key={r} variant="outline" className="text-xs">{r}</Badge>))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple" onClick={handleCreate}>Create Project</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default SmartTemplateFormModal;
