import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Save, FolderOpen, Trash2, Plus, Clock, FileText, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { useDraftPersistence } from '@/hooks/useDraftPersistence';
import { PANDORAData } from '@/types/pandora';

interface DraftManagerProps {
  currentData: PANDORAData;
  onLoadDraft: (data: PANDORAData) => void;
}

export const DraftManager: React.FC<DraftManagerProps> = ({ currentData, onLoadDraft }) => {
  const { drafts, currentDraft, loading, saving, saveDraft, loadDraft, deleteDraft, setCurrentDraft } = useDraftPersistence();
  const [isOpen, setIsOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [showSaveDialog, setShowSaveDialog] = useState(false);

  const handleSave = async () => {
    const title = newTitle.trim() || currentDraft?.title || `Draft ${format(new Date(), 'MMM d, yyyy HH:mm')}`;
    await saveDraft(currentData, title);
    setShowSaveDialog(false);
    setNewTitle('');
  };

  const handleSaveNew = async () => {
    setCurrentDraft(null);
    setShowSaveDialog(true);
  };

  const handleLoad = async (draftId: string) => {
    const data = await loadDraft(draftId);
    if (data) {
      onLoadDraft(data);
      setIsOpen(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent, draftId: string) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this draft?')) {
      await deleteDraft(draftId);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-muted text-muted-foreground';
      case 'review': return 'bg-yellow-500/10 text-yellow-600';
      case 'pending_signatures': return 'bg-blue-500/10 text-blue-600';
      case 'finalized': return 'bg-green-500/10 text-green-600';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="flex items-center gap-2">
      {/* Save Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => currentDraft ? handleSave() : setShowSaveDialog(true)}
        disabled={saving}
      >
        {saving ? (
          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
        ) : (
          <Save className="h-4 w-4 mr-2" />
        )}
        {currentDraft ? 'Save' : 'Save Draft'}
      </Button>

      {/* Save As New */}
      {currentDraft && (
        <Button variant="ghost" size="sm" onClick={handleSaveNew}>
          <Plus className="h-4 w-4 mr-2" />
          Save As New
        </Button>
      )}

      {/* Load Drafts Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm">
            <FolderOpen className="h-4 w-4 mr-2" />
            Load Draft
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Your Drafts</DialogTitle>
          </DialogHeader>
          <ScrollArea className="h-[400px] pr-4">
            {loading ? (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : drafts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <FileText className="h-12 w-12 mb-4 opacity-50" />
                <p>No drafts saved yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {drafts.map((draft) => (
                  <Card
                    key={draft.id}
                    className={`cursor-pointer transition-colors hover:bg-muted/50 ${
                      currentDraft?.id === draft.id ? 'border-primary' : ''
                    }`}
                    onClick={() => handleLoad(draft.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium">{draft.title}</h4>
                            <Badge variant="secondary" className={getStatusColor(draft.status)}>
                              {draft.status}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              v{draft.version}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Updated {format(new Date(draft.updated_at), 'MMM d, yyyy HH:mm')}
                            </span>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={(e) => handleDelete(e, draft.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Save Dialog */}
      <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Save Draft</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Draft Name</label>
              <Input
                placeholder="Enter draft name..."
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowSaveDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleSave} disabled={saving}>
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  'Save'
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Current Draft Indicator */}
      {currentDraft && (
        <span className="text-xs text-muted-foreground ml-2">
          Editing: {currentDraft.title} (v{currentDraft.version})
        </span>
      )}
    </div>
  );
};
