import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { History, ArrowRight, Plus, Minus, RefreshCw, Loader2, RotateCcw } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { formatDistanceToNow } from 'date-fns';
import { PANDORAData } from '@/types/pandora';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface Version {
  id: string;
  version: number;
  draft_data: PANDORAData;
  change_summary: string | null;
  changed_by: string;
  created_at: string;
}

interface DiffResult {
  path: string;
  type: 'added' | 'removed' | 'changed';
  oldValue?: any;
  newValue?: any;
}

interface VersionHistoryComparisonProps {
  draftId: string;
  currentVersion: number;
  onRestoreVersion?: (data: PANDORAData) => void;
}

const getNestedValue = (obj: any, path: string): any => {
  return path.split('.').reduce((acc, key) => acc?.[key], obj);
};

const compareObjects = (
  oldObj: any,
  newObj: any,
  path: string = ''
): DiffResult[] => {
  const diffs: DiffResult[] = [];

  const allKeys = new Set([
    ...Object.keys(oldObj || {}),
    ...Object.keys(newObj || {}),
  ]);

  allKeys.forEach((key) => {
    const currentPath = path ? `${path}.${key}` : key;
    const oldVal = oldObj?.[key];
    const newVal = newObj?.[key];

    // Skip internal fields
    if (['completedSteps', 'validationErrors', 'moduleStates', 'aiRiskScore', 'aiSuggestions'].includes(key)) {
      return;
    }

    if (oldVal === undefined && newVal !== undefined) {
      diffs.push({ path: currentPath, type: 'added', newValue: newVal });
    } else if (oldVal !== undefined && newVal === undefined) {
      diffs.push({ path: currentPath, type: 'removed', oldValue: oldVal });
    } else if (typeof oldVal === 'object' && typeof newVal === 'object' && oldVal !== null && newVal !== null) {
      if (Array.isArray(oldVal) && Array.isArray(newVal)) {
        if (JSON.stringify(oldVal) !== JSON.stringify(newVal)) {
          diffs.push({ path: currentPath, type: 'changed', oldValue: oldVal, newValue: newVal });
        }
      } else {
        diffs.push(...compareObjects(oldVal, newVal, currentPath));
      }
    } else if (oldVal !== newVal) {
      diffs.push({ path: currentPath, type: 'changed', oldValue: oldVal, newValue: newVal });
    }
  });

  return diffs;
};

const formatPath = (path: string): string => {
  return path
    .split('.')
    .map((part) => part.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase()))
    .join(' → ');
};

const formatValue = (value: any): string => {
  if (value === null || value === undefined) return 'Not set';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (Array.isArray(value)) return value.length === 0 ? 'Empty list' : `${value.length} items`;
  if (typeof value === 'object') return JSON.stringify(value, null, 2);
  return String(value);
};

export const VersionHistoryComparison: React.FC<VersionHistoryComparisonProps> = ({
  draftId,
  currentVersion,
  onRestoreVersion,
}) => {
  const [versions, setVersions] = useState<Version[]>([]);
  const [selectedOldVersion, setSelectedOldVersion] = useState<string>('');
  const [selectedNewVersion, setSelectedNewVersion] = useState<string>('');
  const [diffs, setDiffs] = useState<DiffResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const fetchVersions = async () => {
    if (!draftId) return;

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('sla_draft_versions')
        .select('*')
        .eq('draft_id', draftId)
        .order('version', { ascending: false });

      if (error) throw error;

      const mappedVersions = (data || []).map((v) => ({
        ...v,
        draft_data: v.draft_data as unknown as PANDORAData,
      }));

      setVersions(mappedVersions);

      // Auto-select the two most recent versions
      if (mappedVersions.length >= 2) {
        setSelectedNewVersion(mappedVersions[0].id);
        setSelectedOldVersion(mappedVersions[1].id);
      } else if (mappedVersions.length === 1) {
        setSelectedNewVersion(mappedVersions[0].id);
      }
    } catch (error) {
      console.error('Error fetching versions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchVersions();
    }
  }, [draftId, isOpen]);

  useEffect(() => {
    if (selectedOldVersion && selectedNewVersion) {
      const oldVersion = versions.find((v) => v.id === selectedOldVersion);
      const newVersion = versions.find((v) => v.id === selectedNewVersion);

      if (oldVersion && newVersion) {
        const differences = compareObjects(oldVersion.draft_data, newVersion.draft_data);
        setDiffs(differences);
      }
    }
  }, [selectedOldVersion, selectedNewVersion, versions]);

  const handleRestoreVersion = async (versionId: string) => {
    const version = versions.find((v) => v.id === versionId);
    if (!version || !onRestoreVersion) return;

    setIsRestoring(true);
    try {
      onRestoreVersion(version.draft_data);
      toast.success(`Restored to version ${version.version}`);
      setIsOpen(false);
    } catch (error) {
      console.error('Error restoring version:', error);
      toast.error('Failed to restore version');
    } finally {
      setIsRestoring(false);
    }
  };

  const getVersionLabel = (version: Version) => {
    return `v${version.version} - ${formatDistanceToNow(new Date(version.created_at), { addSuffix: true })}`;
  };

  const selectedVersionForRestore = versions.find((v) => v.id === selectedOldVersion);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <History className="h-4 w-4" />
          <span className="hidden sm:inline">Version History</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <History className="h-5 w-5" />
            Version Comparison
          </DialogTitle>
          <DialogDescription>
            Compare versions and restore to a previous state
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : versions.length < 2 ? (
          <div className="text-center py-12 text-muted-foreground">
            <History className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">Not enough versions</p>
            <p className="text-sm mt-1">Make more changes to see version history</p>
          </div>
        ) : (
          <>
            {/* Version Selectors */}
            <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
              <div className="flex-1">
                <label className="text-sm font-medium text-muted-foreground mb-2 block">
                  Older Version
                </label>
                <Select value={selectedOldVersion} onValueChange={setSelectedOldVersion}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select version" />
                  </SelectTrigger>
                  <SelectContent>
                    {versions.map((v) => (
                      <SelectItem key={v.id} value={v.id} disabled={v.id === selectedNewVersion}>
                        {getVersionLabel(v)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <ArrowRight className="h-5 w-5 text-muted-foreground mt-6" />

              <div className="flex-1">
                <label className="text-sm font-medium text-muted-foreground mb-2 block">
                  Newer Version
                </label>
                <Select value={selectedNewVersion} onValueChange={setSelectedNewVersion}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select version" />
                  </SelectTrigger>
                  <SelectContent>
                    {versions.map((v) => (
                      <SelectItem key={v.id} value={v.id} disabled={v.id === selectedOldVersion}>
                        {getVersionLabel(v)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Restore Button */}
              {onRestoreVersion && selectedVersionForRestore && (
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" className="mt-6 gap-2" disabled={isRestoring}>
                      <RotateCcw className="h-4 w-4" />
                      Restore v{selectedVersionForRestore.version}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Restore Version?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This will restore the draft to version {selectedVersionForRestore.version} from{' '}
                        {formatDistanceToNow(new Date(selectedVersionForRestore.created_at), {
                          addSuffix: true,
                        })}
                        . Your current changes will be saved as a new version before restoring.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => handleRestoreVersion(selectedOldVersion)}
                        disabled={isRestoring}
                      >
                        {isRestoring ? (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <RotateCcw className="h-4 w-4 mr-2" />
                        )}
                        Restore
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              )}
            </div>

            {/* Diff Display */}
            <ScrollArea className="h-[400px] border rounded-lg">
              {diffs.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <RefreshCw className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>No differences found between selected versions</p>
                </div>
              ) : (
                <div className="divide-y">
                  {diffs.map((diff, index) => (
                    <div key={index} className="p-4 hover:bg-muted/30 transition-colors">
                      <div className="flex items-start gap-3">
                        {diff.type === 'added' && (
                          <Badge variant="default" className="bg-success/10 text-success border-success/40">
                            <Plus className="h-3 w-3 mr-1" />
                            Added
                          </Badge>
                        )}
                        {diff.type === 'removed' && (
                          <Badge variant="default" className="bg-destructive/10 text-destructive border-destructive/40">
                            <Minus className="h-3 w-3 mr-1" />
                            Removed
                          </Badge>
                        )}
                        {diff.type === 'changed' && (
                          <Badge variant="default" className="bg-warning/10 text-warning border-warning/40">
                            <RefreshCw className="h-3 w-3 mr-1" />
                            Changed
                          </Badge>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm">{formatPath(diff.path)}</p>
                          <div className="mt-2 space-y-1">
                            {(diff.type === 'removed' || diff.type === 'changed') && (
                              <div className="flex items-start gap-2 text-sm">
                                <span className="text-destructive font-mono">−</span>
                                <span className="text-muted-foreground bg-destructive/5 px-2 py-1 rounded font-mono text-xs break-all">
                                  {formatValue(diff.oldValue)}
                                </span>
                              </div>
                            )}
                            {(diff.type === 'added' || diff.type === 'changed') && (
                              <div className="flex items-start gap-2 text-sm">
                                <span className="text-success font-mono">+</span>
                                <span className="text-foreground bg-success/5 px-2 py-1 rounded font-mono text-xs break-all">
                                  {formatValue(diff.newValue)}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>

            <div className="flex justify-between items-center text-sm text-muted-foreground">
              <span>{diffs.length} difference{diffs.length !== 1 ? 's' : ''} found</span>
              <span>Current version: v{currentVersion}</span>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
