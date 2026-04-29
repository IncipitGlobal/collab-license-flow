import React, { useEffect, useMemo, useState } from 'react';
import MainLayout from '@/components/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PageHeader } from '@/components/shared/PageHeader';
import { EmptyState } from '@/components/shared/EmptyState';
import { Palette, Search, AlertTriangle, FileCode, RefreshCw, ExternalLink, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { COVERAGE_STATS, PAGE_COVERAGE } from '@/lib/uiAuditCoverage';

interface AuditSample {
  line: number;
  text: string;
  matches: string[];
}

interface AuditFile {
  file: string;
  count: number;
  classes: string[];
  samples: AuditSample[];
}

interface AuditResponse {
  totalFiles: number;
  results: AuditFile[];
  error?: string;
}

const SEVERITY_LIMITS = { high: 8, medium: 3 } as const;

function severityFor(count: number): 'high' | 'medium' | 'low' {
  if (count >= SEVERITY_LIMITS.high) return 'high';
  if (count >= SEVERITY_LIMITS.medium) return 'medium';
  return 'low';
}

const severityStyle: Record<'high' | 'medium' | 'low', string> = {
  high: 'bg-destructive/15 text-destructive border-destructive/20',
  medium: 'bg-warning/20 text-warning-foreground border-warning/30',
  low: 'bg-info/15 text-info border-info/20',
};

const UIAudit: React.FC = () => {
  const [data, setData] = useState<AuditResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/__ui_audit');
      if (!res.ok) throw new Error(`Audit endpoint returned ${res.status}`);
      const json = (await res.json()) as AuditResponse;
      if (json.error) throw new Error(json.error);
      setData(json);
    } catch (err: any) {
      setError(err?.message || 'Failed to load audit data. The audit endpoint only runs in dev mode.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    if (!data) return [];
    return data.results.filter((r) => {
      const sev = severityFor(r.count);
      if (severityFilter !== 'all' && sev !== severityFilter) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        r.file.toLowerCase().includes(q) ||
        r.classes.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [data, search, severityFilter]);

  const stats = useMemo(() => {
    if (!data) return { total: 0, high: 0, medium: 0, low: 0, totalOccurrences: 0 };
    let high = 0, medium = 0, low = 0, totalOccurrences = 0;
    for (const r of data.results) {
      const s = severityFor(r.count);
      if (s === 'high') high++;
      else if (s === 'medium') medium++;
      else low++;
      totalOccurrences += r.count;
    }
    return { total: data.results.length, high, medium, low, totalOccurrences };
  }, [data]);

  const openInEditor = (file: string, line?: number) => {
    // Lovable's componentTagger exposes elements with data-lov-id; we can't open the IDE
    // directly from a custom page, but we can copy the path so the user can jump to it.
    const target = line ? `${file}:${line}` : file;
    void navigator.clipboard.writeText(target).catch(() => {});
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <PageHeader
          icon={<Palette className="h-6 w-6" />}
          title="UI Audit"
          description="Find every component that still uses hardcoded Tailwind color classes (bg-destructive, text-success, …) instead of semantic tokens (success, warning, info, primary)."
          actions={
            <Button variant="outline" size="sm" onClick={load} disabled={loading}>
              <RefreshCw className={cn('h-4 w-4 mr-2', loading && 'animate-spin')} />
              Rescan
            </Button>
          }
        />

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Files flagged</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground mt-1">{stats.totalOccurrences} unique color classes</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-destructive">High</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{stats.high}</div>
              <p className="text-xs text-muted-foreground mt-1">≥ {SEVERITY_LIMITS.high} classes</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-warning-foreground">Medium</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning-foreground">{stats.medium}</div>
              <p className="text-xs text-muted-foreground mt-1">{SEVERITY_LIMITS.medium}–{SEVERITY_LIMITS.high - 1} classes</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-info">Low</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-info">{stats.low}</div>
              <p className="text-xs text-muted-foreground mt-1">1–{SEVERITY_LIMITS.medium - 1} classes</p>
            </CardContent>
          </Card>
        </div>

        {/* Shared component coverage */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Shared layout coverage</CardTitle>
            <CardDescription>
              {COVERAGE_STATS.converted}/{COVERAGE_STATS.inScope} in-scope pages use &lt;PageHeader /&gt;
              ({COVERAGE_STATS.excluded} excluded by design).
              Pending: {COVERAGE_STATS.pending} pages.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-32">
              <ul className="text-xs space-y-1">
                {COVERAGE_STATS.missingHeader.map(p => (
                  <li key={p.path} className="flex items-center justify-between gap-2 py-0.5">
                    <code className="text-muted-foreground truncate">{p.path}</code>
                    <Badge variant="outline" className="text-[10px]">{p.route}</Badge>
                  </li>
                ))}
                {COVERAGE_STATS.missingHeader.length === 0 && (
                  <li className="text-success">All pages adopted PageHeader ✓</li>
                )}
              </ul>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search file path or class name (e.g. bg-destructive)…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-80 max-w-full"
                />
              </div>
              <Tabs value={severityFilter} onValueChange={(v) => setSeverityFilter(v as any)}>
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="high">High</TabsTrigger>
                  <TabsTrigger value="medium">Medium</TabsTrigger>
                  <TabsTrigger value="low">Low</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
        </Card>

        {/* Body */}
        {loading ? (
          <Card>
            <CardContent className="py-6 space-y-3">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="flex items-start gap-3">
                  <Skeleton className="h-10 w-10 rounded" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3 w-1/3" />
                    <Skeleton className="h-3 w-2/3" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ) : error ? (
          <Card>
            <CardContent className="py-4">
              <div className="flex items-start gap-3 p-4 rounded-lg bg-destructive/5 border border-destructive/20">
                <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-destructive">Audit endpoint unavailable</p>
                  <p className="text-sm text-muted-foreground mt-1">{error}</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    The audit endpoint <code className="text-xs px-1 py-0.5 rounded bg-muted">/__ui_audit</code> only runs while the dev server is active.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : filtered.length === 0 ? (
          <Card>
            <CardContent>
              <EmptyState
                icon={<CheckCircle2 className="h-5 w-5 text-success" />}
                title="Nothing flagged"
                description="No files match the current filters. Try widening your search or switching severity."
              />
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">{filtered.length} file{filtered.length === 1 ? '' : 's'} need attention</CardTitle>
              <CardDescription>
                Click a file row to expand the offending lines. Use “Copy path” to paste it into the file picker / editor.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px] pr-3">
                <div className="space-y-3">
                  {filtered.map((file) => {
                    const sev = severityFor(file.count);
                    return (
                      <details
                        key={file.file}
                        className="group border border-border rounded-lg overflow-hidden bg-card"
                      >
                        <summary className="flex items-center justify-between gap-3 p-3 cursor-pointer hover:bg-muted/40 list-none">
                          <div className="flex items-center gap-3 min-w-0">
                            <FileCode className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                            <code className="text-sm font-mono truncate">{file.file}</code>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <Badge variant="outline" className={cn('text-xs', severityStyle[sev])}>
                              {sev}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              {file.count} class{file.count === 1 ? '' : 'es'}
                            </Badge>
                          </div>
                        </summary>
                        <div className="border-t border-border bg-muted/20 p-3 space-y-3">
                          {/* Class chips */}
                          <div className="flex flex-wrap gap-1.5">
                            {file.classes.map((c) => (
                              <code
                                key={c}
                                className="text-[11px] px-1.5 py-0.5 rounded bg-destructive/10 text-destructive border border-destructive/20 font-mono"
                              >
                                {c}
                              </code>
                            ))}
                          </div>

                          {/* Sample lines */}
                          <div className="space-y-1.5">
                            {file.samples.map((s) => (
                              <button
                                key={`${file.file}:${s.line}`}
                                onClick={() => openInEditor(file.file, s.line)}
                                className="w-full text-left flex items-start gap-2 p-2 rounded bg-card border border-border hover:border-primary/40 transition-colors group/line"
                                title="Copy file:line to clipboard"
                              >
                                <span className="text-xs font-mono text-muted-foreground w-12 flex-shrink-0 text-right pr-2 border-r border-border">
                                  {s.line}
                                </span>
                                <code className="text-xs font-mono whitespace-pre-wrap break-all flex-1 text-foreground/80">
                                  {s.text}
                                </code>
                                <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover/line:opacity-100 transition-opacity flex-shrink-0 mt-0.5" />
                              </button>
                            ))}
                          </div>

                          <div className="flex items-center justify-between pt-1">
                            <p className="text-[11px] text-muted-foreground">
                              Click a line to copy <code className="font-mono">{file.file}:line</code>
                            </p>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openInEditor(file.file)}
                            >
                              Copy path
                            </Button>
                          </div>
                        </div>
                      </details>
                    );
                  })}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        )}
      </div>
    </MainLayout>
  );
};

export default UIAudit;