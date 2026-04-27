import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/shared/EmptyState';
import {
  History,
  Clock,
  RotateCcw,
  GitCompare,
  ChevronRight,
  User,
  ArrowRight,
  Plus,
  Minus,
  PencilLine,
  FileEdit,
  ListChecks
} from 'lucide-react';
import { useRoyaltyVersionControl, RoyaltyVersion } from '@/hooks/useRoyaltyVersionControl';
import { cn } from '@/lib/utils';

/**
 * Render the change_summary into a richer, scannable block.
 * Splits on bullet markers (- *) or newlines, keeps a leading sentence as the title.
 */
function formatChangeSummary(summary: string | null): { headline: string; bullets: string[] } {
  if (!summary) return { headline: '', bullets: [] };
  const lines = summary
    .split(/\r?\n|(?<=\.)\s+(?=[A-Z])/)
    .map(l => l.trim())
    .filter(Boolean);
  if (lines.length <= 1) return { headline: summary.trim(), bullets: [] };
  const [headline, ...rest] = lines;
  return {
    headline,
    bullets: rest.map(l => l.replace(/^[-*•]\s*/, '')),
  };
}

function shortValue(v: any): string {
  if (v === null || v === undefined) return '∅';
  if (typeof v === 'string') return v;
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  try {
    const json = JSON.stringify(v);
    return json.length > 80 ? json.slice(0, 77) + '…' : json;
  } catch {
    return String(v);
  }
}

function changeKind(oldVal: any, newVal: any): 'added' | 'removed' | 'modified' {
  if (oldVal === undefined || oldVal === null) return 'added';
  if (newVal === undefined || newVal === null) return 'removed';
  return 'modified';
}

export interface RoyaltyVersionHistoryProps {
  structureId?: string;
  structureName?: string;
}

export const RoyaltyVersionHistory: React.FC<RoyaltyVersionHistoryProps> = ({
  structureId = 'all',
  structureName = 'All Structures'
}) => {
  const { versions, isLoading, restoreVersion, compareVersions } = useRoyaltyVersionControl(structureId);
  const [showCompareDialog, setShowCompareDialog] = useState(false);
  const [selectedVersions, setSelectedVersions] = useState<RoyaltyVersion[]>([]);
  const [comparisonResult, setComparisonResult] = useState<{ field: string; oldValue: any; newValue: any }[]>([]);

  const handleCompare = () => {
    if (selectedVersions.length === 2) {
      const changes = compareVersions(selectedVersions[0], selectedVersions[1]);
      setComparisonResult(changes);
      setShowCompareDialog(true);
    }
  };

  const toggleVersionSelection = (version: RoyaltyVersion) => {
    const isSelected = selectedVersions.some(v => v.id === version.id);
    if (isSelected) {
      setSelectedVersions(prev => prev.filter(v => v.id !== version.id));
    } else if (selectedVersions.length < 2) {
      setSelectedVersions(prev => [...prev, version]);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-primary" />
            <div>
              <CardTitle>Version History</CardTitle>
              <CardDescription>Loading change history…</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {[0, 1, 2].map(i => (
            <div key={i} className="flex items-start gap-4 p-4 border border-border rounded-lg">
              <Skeleton className="h-8 w-8 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-1/3" />
                <Skeleton className="h-3 w-2/3" />
                <Skeleton className="h-3 w-1/4" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-primary" />
            <div>
              <CardTitle>Version History</CardTitle>
              <CardDescription>Track changes to "{structureName}"</CardDescription>
            </div>
          </div>
          {selectedVersions.length === 2 && (
            <Button onClick={handleCompare} size="sm">
              <GitCompare className="h-4 w-4 mr-2" />
              Compare Selected
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {versions.length === 0 ? (
          <EmptyState
            icon={<History className="h-5 w-5" />}
            title="No versions yet"
            description="Each time this structure is edited, a snapshot will appear here so you can review or restore previous versions."
          />
        ) : (
          <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-4">
              {versions.map((version, index) => {
                const isSelected = selectedVersions.some(v => v.id === version.id);
                const isLatest = index === 0;
                const summary = formatChangeSummary(version.change_summary);

                return (
                  <div
                    key={version.id}
                    className={`relative p-4 border rounded-lg transition-all cursor-pointer ${
                      isSelected ? 'border-primary bg-primary/5' : 'border-border hover:border-muted-foreground/30 hover:bg-muted/30'
                    }`}
                    onClick={() => toggleVersionSelection(version)}
                  >
                    {/* Timeline connector */}
                    {index < versions.length - 1 && (
                      <div className="absolute left-8 top-full h-4 w-0.5 bg-muted" />
                    )}

                    <div className="flex items-start gap-4">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        isLatest ? 'bg-primary text-primary-foreground' : 'bg-muted'
                      }`}>
                        <span className="text-sm font-medium">v{version.version}</span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {isLatest && (
                            <Badge variant="default" className="text-xs">Latest</Badge>
                          )}
                          <span className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {new Date(version.created_at).toLocaleString()}
                          </span>
                        </div>

                        {summary.headline && (
                          <div className="mb-1.5 flex items-start gap-2">
                            <FileEdit className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                            <p className="text-sm font-semibold text-foreground leading-snug">{summary.headline}</p>
                            {summary.bullets.length > 0 && (
                              <Badge
                                variant="secondary"
                                className="ml-auto text-[10px] flex items-center gap-1 flex-shrink-0"
                              >
                                <ListChecks className="h-3 w-3" />
                                {summary.bullets.length} change{summary.bullets.length === 1 ? '' : 's'}
                              </Badge>
                            )}
                          </div>
                        )}
                        {summary.bullets.length > 0 && (
                          <ul className="text-sm space-y-1 mb-2 pl-6 border-l-2 border-primary/20 ml-1.5">
                            {summary.bullets.map((b, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <ArrowRight className="h-3 w-3 mt-1 flex-shrink-0 text-primary" />
                                <span className="text-foreground/80">{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            User ID: {version.changed_by.substring(0, 8)}...
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        {!isLatest && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              restoreVersion.mutate(version.id);
                            }}
                            disabled={restoreVersion.isPending}
                          >
                            <RotateCcw className="h-3 w-3 mr-1" />
                            Restore
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        )}

        {/* Comparison Dialog */}
        <Dialog open={showCompareDialog} onOpenChange={setShowCompareDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Version Comparison</DialogTitle>
              <DialogDescription>
                Comparing v{selectedVersions[0]?.version} with v{selectedVersions[1]?.version}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 mt-4">
              {comparisonResult.length === 0 ? (
                <EmptyState
                  variant="compact"
                  icon={<GitCompare className="h-5 w-5" />}
                  title="No differences"
                  description="These two versions are identical."
                />
              ) : (
                <ScrollArea className="h-[400px]">
                  <div className="space-y-3">
                    {comparisonResult.map((change, index) => (
                      (() => {
                        const kind = changeKind(change.oldValue, change.newValue);
                        const KindIcon = kind === 'added' ? Plus : kind === 'removed' ? Minus : PencilLine;
                        const tone =
                          kind === 'added'
                            ? 'bg-success/10 text-success border-success/20'
                            : kind === 'removed'
                              ? 'bg-destructive/10 text-destructive border-destructive/20'
                              : 'bg-info/10 text-info border-info/20';
                        return (
                          <div key={index} className="p-3 border border-border rounded-lg">
                            <div className="flex items-center gap-2 mb-3">
                              <span className={cn("inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full border", tone)}>
                                <KindIcon className="h-3 w-3" />
                                {kind}
                              </span>
                              <Badge variant="outline" className="font-mono text-xs">{change.field}</Badge>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                              <div className="p-2 bg-destructive/5 border border-destructive/15 rounded">
                                <span className="text-xs text-muted-foreground block mb-1">Before</span>
                                <code className="text-xs break-all text-destructive">
                                  {shortValue(change.oldValue)}
                                </code>
                              </div>
                              <div className="p-2 bg-success/5 border border-success/15 rounded">
                                <span className="text-xs text-muted-foreground block mb-1">After</span>
                                <code className="text-xs break-all text-success">
                                  {shortValue(change.newValue)}
                                </code>
                              </div>
                            </div>
                          </div>
                        );
                      })()
                    ))}
                  </div>
                </ScrollArea>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};
