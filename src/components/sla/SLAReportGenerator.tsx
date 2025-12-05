import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Download, Calendar as CalendarIcon, Loader2, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';
import { format, subDays, subMonths } from 'date-fns';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

interface ReportData {
  summary: {
    totalViolations: number;
    resolvedViolations: number;
    pendingViolations: number;
    complianceRate: number;
    avgResolutionTime: number;
  };
  violations: Array<{
    id: string;
    severity: string;
    violation_description: string;
    detected_at: string;
    is_resolved: boolean;
    resolved_at: string | null;
  }>;
  resolutions: Array<{
    id: string;
    resolution_type: string;
    status: string;
    submitted_at: string;
    reviewed_at: string | null;
  }>;
  escalations: Array<{
    id: string;
    escalation_level: number;
    escalated_to: string;
    escalated_at: string;
    notification_sent: boolean;
  }>;
  metrics: Array<{
    metric_name: string;
    metric_value: number;
    recorded_at: string;
  }>;
}

interface Agreement {
  id: string;
  agreement_data: {
    basicInfo?: {
      agreementTitle?: string;
    };
  };
  status: string;
}

export const SLAReportGenerator: React.FC = () => {
  const { user } = useAuth();
  const [agreements, setAgreements] = useState<Agreement[]>([]);
  const [selectedAgreement, setSelectedAgreement] = useState<string>('');
  const [reportType, setReportType] = useState<string>('full');
  const [dateRange, setDateRange] = useState<{ start: Date; end: Date }>({
    start: subMonths(new Date(), 1),
    end: new Date()
  });
  const [generating, setGenerating] = useState(false);
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const fetchedRef = useRef(false);

  const fetchAgreements = useCallback(async () => {
    if (!user || fetchedRef.current) return;
    fetchedRef.current = true;

    try {
      const { data, error } = await supabase
        .from('sla_agreements')
        .select('id, agreement_data, status')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAgreements((data || []) as Agreement[]);
    } catch (err) {
      console.error('Error fetching agreements:', err);
    }
  }, [user]);

  useEffect(() => {
    fetchAgreements();
  }, [fetchAgreements]);

  const generateReport = async () => {
    if (!user) return;
    setGenerating(true);

    try {
      // Fetch violations
      let violationsQuery = supabase
        .from('sla_violations')
        .select('*')
        .gte('detected_at', dateRange.start.toISOString())
        .lte('detected_at', dateRange.end.toISOString());

      if (selectedAgreement) {
        violationsQuery = violationsQuery.eq('agreement_id', selectedAgreement);
      }

      const { data: violations, error: violationsError } = await violationsQuery;
      if (violationsError) throw violationsError;

      // Fetch resolutions
      const violationIds = (violations || []).map(v => v.id);
      let resolutions: any[] = [];
      if (violationIds.length > 0) {
        const { data: resData, error: resError } = await supabase
          .from('violation_resolutions')
          .select('*')
          .in('violation_id', violationIds);
        if (resError) throw resError;
        resolutions = resData || [];
      }

      // Fetch escalations
      let escalations: any[] = [];
      if (violationIds.length > 0) {
        const { data: escData, error: escError } = await supabase
          .from('escalation_history')
          .select('*')
          .in('violation_id', violationIds);
        if (escError) throw escError;
        escalations = escData || [];
      }

      // Fetch metrics
      let metricsQuery = supabase
        .from('agreement_metrics')
        .select('*')
        .gte('recorded_at', dateRange.start.toISOString())
        .lte('recorded_at', dateRange.end.toISOString());

      if (selectedAgreement) {
        metricsQuery = metricsQuery.eq('agreement_id', selectedAgreement);
      }

      const { data: metrics, error: metricsError } = await metricsQuery;
      if (metricsError) throw metricsError;

      // Calculate summary
      const totalViolations = violations?.length || 0;
      const resolvedViolations = violations?.filter(v => v.is_resolved).length || 0;
      const pendingViolations = totalViolations - resolvedViolations;
      const complianceRate = totalViolations > 0 ? Math.round((resolvedViolations / totalViolations) * 100) : 100;

      // Calculate avg resolution time
      let avgResolutionTime = 0;
      const resolvedWithTime = violations?.filter(v => v.is_resolved && v.resolved_at) || [];
      if (resolvedWithTime.length > 0) {
        const totalTime = resolvedWithTime.reduce((acc, v) => {
          const detected = new Date(v.detected_at).getTime();
          const resolved = new Date(v.resolved_at!).getTime();
          return acc + (resolved - detected);
        }, 0);
        avgResolutionTime = Math.round(totalTime / resolvedWithTime.length / (1000 * 60 * 60)); // hours
      }

      setReportData({
        summary: {
          totalViolations,
          resolvedViolations,
          pendingViolations,
          complianceRate,
          avgResolutionTime
        },
        violations: violations || [],
        resolutions,
        escalations,
        metrics: metrics || []
      });

      // Save report to database
      await supabase.from('sla_reports').insert({
        user_id: user.id,
        agreement_id: selectedAgreement || null,
        report_type: reportType,
        date_range_start: dateRange.start.toISOString(),
        date_range_end: dateRange.end.toISOString(),
        report_data: {
          summary: {
            totalViolations,
            resolvedViolations,
            pendingViolations,
            complianceRate,
            avgResolutionTime
          },
          generatedAt: new Date().toISOString()
        }
      });

      toast.success('Report generated successfully');
    } catch (err) {
      console.error('Error generating report:', err);
      toast.error('Failed to generate report');
    } finally {
      setGenerating(false);
    }
  };

  const downloadPDF = async () => {
    if (!reportData) return;

    try {
      const { data, error } = await supabase.functions.invoke('generate-compliance-report', {
        body: {
          reportData,
          dateRange: {
            start: dateRange.start.toISOString(),
            end: dateRange.end.toISOString()
          },
          reportType
        }
      });

      if (error) throw error;
      
      // Open HTML in new window for printing
      const newWindow = window.open('', '_blank');
      if (newWindow) {
        newWindow.document.write(data);
        newWindow.document.close();
      }
      toast.success('Report opened - use Print to save as PDF');
    } catch (err) {
      console.error('Error downloading PDF:', err);
      toast.error('PDF generation failed');
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500/10 text-red-600';
      case 'material': return 'bg-yellow-500/10 text-yellow-600';
      default: return 'bg-blue-500/10 text-blue-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Generate Compliance Report
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Agreement</Label>
              <Select value={selectedAgreement} onValueChange={setSelectedAgreement}>
                <SelectTrigger>
                  <SelectValue placeholder="All agreements" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Agreements</SelectItem>
                  {agreements.map((agreement) => (
                    <SelectItem key={agreement.id} value={agreement.id}>
                      {agreement.agreement_data?.basicInfo?.agreementTitle || 'Untitled Agreement'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Report Type</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full">Full Report</SelectItem>
                  <SelectItem value="violations">Violations Only</SelectItem>
                  <SelectItem value="resolutions">Resolutions Only</SelectItem>
                  <SelectItem value="escalations">Escalations Only</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Quick Date Range</Label>
              <Select
                value=""
                onValueChange={(value) => {
                  const end = new Date();
                  let start = end;
                  switch (value) {
                    case '7d': start = subDays(end, 7); break;
                    case '30d': start = subDays(end, 30); break;
                    case '90d': start = subDays(end, 90); break;
                    case '6m': start = subMonths(end, 6); break;
                    case '1y': start = subMonths(end, 12); break;
                  }
                  setDateRange({ start, end });
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="90d">Last 90 days</SelectItem>
                  <SelectItem value="6m">Last 6 months</SelectItem>
                  <SelectItem value="1y">Last year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div className="text-sm text-muted-foreground">
              <CalendarIcon className="h-4 w-4 inline mr-2" />
              {format(dateRange.start, 'MMM d, yyyy')} - {format(dateRange.end, 'MMM d, yyyy')}
            </div>
            <Button onClick={generateReport} disabled={generating}>
              {generating ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Report
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Report Preview */}
      {reportData && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Report Preview</CardTitle>
            <Button variant="outline" onClick={downloadPDF}>
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="summary">
              <TabsList className="mb-4">
                <TabsTrigger value="summary">Summary</TabsTrigger>
                <TabsTrigger value="violations">Violations ({reportData.violations.length})</TabsTrigger>
                <TabsTrigger value="resolutions">Resolutions ({reportData.resolutions.length})</TabsTrigger>
                <TabsTrigger value="escalations">Escalations ({reportData.escalations.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="summary">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <Card className="p-4 text-center">
                    <div className="text-3xl font-bold text-primary">{reportData.summary.totalViolations}</div>
                    <div className="text-sm text-muted-foreground">Total Violations</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <div className="text-3xl font-bold text-green-600">{reportData.summary.resolvedViolations}</div>
                    <div className="text-sm text-muted-foreground">Resolved</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <div className="text-3xl font-bold text-yellow-600">{reportData.summary.pendingViolations}</div>
                    <div className="text-sm text-muted-foreground">Pending</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <div className="text-3xl font-bold text-primary">{reportData.summary.complianceRate}%</div>
                    <div className="text-sm text-muted-foreground">Compliance Rate</div>
                  </Card>
                  <Card className="p-4 text-center">
                    <div className="text-3xl font-bold">{reportData.summary.avgResolutionTime}h</div>
                    <div className="text-sm text-muted-foreground">Avg Resolution</div>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="violations">
                <ScrollArea className="h-[300px]">
                  <div className="space-y-2">
                    {reportData.violations.map((violation) => (
                      <Card key={violation.id} className="p-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            {violation.is_resolved ? (
                              <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                            ) : (
                              <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
                            )}
                            <div>
                              <div className="flex items-center gap-2">
                                <Badge className={getSeverityColor(violation.severity)}>
                                  {violation.severity}
                                </Badge>
                              </div>
                              <p className="text-sm mt-1">{violation.violation_description}</p>
                            </div>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {format(new Date(violation.detected_at), 'MMM d, yyyy')}
                          </span>
                        </div>
                      </Card>
                    ))}
                    {reportData.violations.length === 0 && (
                      <div className="text-center text-muted-foreground py-8">
                        No violations in selected period
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="resolutions">
                <ScrollArea className="h-[300px]">
                  <div className="space-y-2">
                    {reportData.resolutions.map((resolution) => (
                      <Card key={resolution.id} className="p-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <Badge variant="outline">{resolution.resolution_type}</Badge>
                            <Badge className="ml-2" variant={resolution.status === 'approved' ? 'default' : 'secondary'}>
                              {resolution.status}
                            </Badge>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {format(new Date(resolution.submitted_at), 'MMM d, yyyy')}
                          </span>
                        </div>
                      </Card>
                    ))}
                    {reportData.resolutions.length === 0 && (
                      <div className="text-center text-muted-foreground py-8">
                        No resolutions in selected period
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="escalations">
                <ScrollArea className="h-[300px]">
                  <div className="space-y-2">
                    {reportData.escalations.map((escalation) => (
                      <Card key={escalation.id} className="p-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <TrendingUp className="h-5 w-5 text-orange-500" />
                            <div>
                              <p className="font-medium">Level {escalation.escalation_level}</p>
                              <p className="text-sm text-muted-foreground">{escalation.escalated_to}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant={escalation.notification_sent ? 'default' : 'secondary'}>
                              {escalation.notification_sent ? 'Notified' : 'Pending'}
                            </Badge>
                            <p className="text-xs text-muted-foreground mt-1">
                              {format(new Date(escalation.escalated_at), 'MMM d, yyyy')}
                            </p>
                          </div>
                        </div>
                      </Card>
                    ))}
                    {reportData.escalations.length === 0 && (
                      <div className="text-center text-muted-foreground py-8">
                        No escalations in selected period
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
