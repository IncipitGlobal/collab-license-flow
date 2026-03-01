import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import {
  History,
  Clock,
  RotateCcw,
  GitCompare,
  ChevronRight,
  User,
  ArrowRight
} from 'lucide-react';
import { useRoyaltyVersionControl, RoyaltyVersion } from '@/hooks/useRoyaltyVersionControl';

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
        <CardContent className="py-8">
          <div className="flex items-center justify-center">
            <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full" />
          </div>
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
          <div className="text-center py-8 text-muted-foreground">
            <History className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No version history yet. Changes will be tracked automatically.</p>
          </div>
        ) : (
          <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-4">
              {versions.map((version, index) => {
                const isSelected = selectedVersions.some(v => v.id === version.id);
                const isLatest = index === 0;

                return (
                  <div
                    key={version.id}
                    className={`relative p-4 border rounded-lg transition-all cursor-pointer ${
                      isSelected ? 'border-primary bg-primary/5' : 'hover:border-muted-foreground/30'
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

                        {version.change_summary && (
                          <p className="text-sm mb-2">{version.change_summary}</p>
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
                <div className="text-center py-8 text-muted-foreground">
                  No differences found between these versions.
                </div>
              ) : (
                <ScrollArea className="h-[400px]">
                  <div className="space-y-3">
                    {comparisonResult.map((change, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline">{change.field}</Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="p-2 bg-red-50 dark:bg-red-950/30 rounded">
                            <span className="text-xs text-muted-foreground block mb-1">Old Value</span>
                            <code className="text-xs">
                              {JSON.stringify(change.oldValue, null, 2)}
                            </code>
                          </div>
                          <div className="p-2 bg-green-50 dark:bg-green-950/30 rounded">
                            <span className="text-xs text-muted-foreground block mb-1">New Value</span>
                            <code className="text-xs">
                              {JSON.stringify(change.newValue, null, 2)}
                            </code>
                          </div>
                        </div>
                      </div>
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
