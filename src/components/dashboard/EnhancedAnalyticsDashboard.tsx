import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, Legend
} from 'recharts';
import { 
  TrendingUp, DollarSign, Target, 
  AlertTriangle, Activity, Briefcase,
  BarChart3, PieChart as PieChartIcon,
  Download, FileSpreadsheet, Bell, BellRing,
  CheckCircle, XCircle, Eye, RefreshCw
} from 'lucide-react';
import { useProjects } from '@/hooks/useProjects';
import { useAnalyticsAnomalies, Anomaly } from '@/hooks/useAnalyticsAnomalies';
import jsPDF from 'jspdf';

const COLORS = ['hsl(var(--primary))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];

export const EnhancedAnalyticsDashboard: React.FC = () => {
  const { projects, isLoading } = useProjects();
  const { 
    anomalies, 
    detectAnomalies, 
    acknowledgeAnomaly,
    unacknowledgedCount,
    criticalCount 
  } = useAnalyticsAnomalies();
  
  const [showAnomalies, setShowAnomalies] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);

  // Calculate metrics
  const totalProjects = projects.length;
  const activeProjects = projects.filter(p => p.status === 'in_progress' || p.status === 'active').length;
  const completedProjects = projects.filter(p => p.status === 'completed' || p.status === 'done').length;
  const planningProjects = projects.filter(p => p.status === 'planning').length;

  const avgProgress = projects.length > 0 
    ? Math.round(projects.reduce((sum, p) => sum + (p.progress || 0), 0) / projects.length)
    : 0;

  // Chart data
  const statusDistribution = [
    { name: 'Planning', value: planningProjects, color: 'hsl(var(--chart-1))' },
    { name: 'In Progress', value: activeProjects, color: 'hsl(var(--chart-2))' },
    { name: 'Completed', value: completedProjects, color: 'hsl(var(--chart-3))' },
    { name: 'Review', value: projects.filter(p => p.status === 'review').length, color: 'hsl(var(--chart-4))' }
  ].filter(s => s.value > 0);

  const progressChartData = projects.slice(0, 8).map(p => ({
    name: p.title.length > 15 ? p.title.substring(0, 15) + '...' : p.title,
    progress: p.progress || 0,
    status: p.status
  }));

  const monthlyTrend = projects.reduce((acc, project) => {
    const month = new Date(project.created_at).toLocaleString('default', { month: 'short' });
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const trendData = Object.entries(monthlyTrend).map(([month, count]) => ({
    month,
    projects: count
  }));

  const budgetMetrics = projects.reduce((acc, project) => {
    const budget = project.budget as { total?: number; spent?: number } || {};
    acc.totalBudget += budget.total || 0;
    acc.totalSpent += budget.spent || 0;
    return acc;
  }, { totalBudget: 0, totalSpent: 0 });

  // Export functions
  const exportToPDF = () => {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text('Project Analytics Report', 20, 20);
    
    doc.setFontSize(12);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 30);
    
    doc.setFontSize(14);
    doc.text('Summary Metrics', 20, 50);
    
    doc.setFontSize(10);
    doc.text(`Total Projects: ${totalProjects}`, 25, 60);
    doc.text(`Active Projects: ${activeProjects}`, 25, 68);
    doc.text(`Completed Projects: ${completedProjects}`, 25, 76);
    doc.text(`Average Progress: ${avgProgress}%`, 25, 84);
    doc.text(`Total Budget: $${budgetMetrics.totalBudget.toLocaleString()}`, 25, 92);
    doc.text(`Total Spent: $${budgetMetrics.totalSpent.toLocaleString()}`, 25, 100);

    doc.setFontSize(14);
    doc.text('Project Details', 20, 120);

    let yPos = 130;
    projects.slice(0, 15).forEach((project, i) => {
      doc.setFontSize(10);
      doc.text(`${i + 1}. ${project.title}`, 25, yPos);
      doc.text(`   Status: ${project.status} | Progress: ${project.progress || 0}%`, 25, yPos + 6);
      yPos += 16;
      if (yPos > 270) {
        doc.addPage();
        yPos = 20;
      }
    });

    if (anomalies.length > 0) {
      doc.addPage();
      doc.setFontSize(14);
      doc.text('Anomalies & Alerts', 20, 20);
      
      yPos = 30;
      anomalies.slice(0, 10).forEach((anomaly, i) => {
        doc.setFontSize(10);
        doc.text(`${i + 1}. [${anomaly.severity.toUpperCase()}] ${anomaly.anomaly_type}`, 25, yPos);
        doc.text(`   ${anomaly.description.substring(0, 80)}...`, 25, yPos + 6);
        yPos += 16;
      });
    }
    
    doc.save('project-analytics-report.pdf');
  };

  const exportToCSV = () => {
    const headers = ['Title', 'Status', 'Progress', 'Type', 'Start Date', 'Due Date', 'Budget', 'Created'];
    const rows = projects.map(p => [
      p.title,
      p.status,
      `${p.progress || 0}%`,
      p.project_type || 'N/A',
      p.start_date || 'N/A',
      p.due_date || 'N/A',
      (p.budget as any)?.total ? `$${(p.budget as any).total}` : 'N/A',
      new Date(p.created_at).toLocaleDateString()
    ]);

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'project-analytics.csv';
    a.click();
  };

  const runAnomalyDetection = () => {
    detectAnomalies.mutate(projects);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="pt-6">
              <div className="h-20 bg-muted rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6" ref={chartRef}>
      {/* Action Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-bold">Analytics Dashboard</h2>
          {unacknowledgedCount > 0 && (
            <Badge variant="destructive" className="gap-1">
              <BellRing className="h-3 w-3" />
              {unacknowledgedCount} alerts
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={runAnomalyDetection} disabled={detectAnomalies.isPending}>
            <RefreshCw className={`h-4 w-4 mr-2 ${detectAnomalies.isPending ? 'animate-spin' : ''}`} />
            Detect Anomalies
          </Button>
          <Dialog open={showAnomalies} onOpenChange={setShowAnomalies}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="relative">
                <Bell className="h-4 w-4 mr-2" />
                Alerts
                {criticalCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center">
                    {criticalCount}
                  </span>
                )}
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Analytics Anomalies & Alerts</DialogTitle>
                <DialogDescription>
                  Real-time detection of unusual patterns and issues
                </DialogDescription>
              </DialogHeader>
              <ScrollArea className="max-h-[60vh]">
                <div className="space-y-3 pr-4">
                  {anomalies.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <CheckCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>No anomalies detected. Run detection to check for issues.</p>
                    </div>
                  ) : (
                    anomalies.map((anomaly) => (
                      <div 
                        key={anomaly.id} 
                        className={`p-4 rounded-lg border ${getSeverityColor(anomaly.severity)} ${anomaly.is_acknowledged ? 'opacity-60' : ''}`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline" className={getSeverityColor(anomaly.severity)}>
                                {anomaly.severity.toUpperCase()}
                              </Badge>
                              <span className="text-sm font-medium">{anomaly.anomaly_type.replace('_', ' ')}</span>
                            </div>
                            <p className="text-sm">{anomaly.description}</p>
                            {anomaly.deviation_percentage && (
                              <p className="text-xs mt-1">
                                Deviation: {anomaly.deviation_percentage.toFixed(1)}%
                              </p>
                            )}
                            <p className="text-xs text-muted-foreground mt-2">
                              Detected: {new Date(anomaly.created_at).toLocaleString()}
                            </p>
                          </div>
                          {!anomaly.is_acknowledged && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => acknowledgeAnomaly.mutate(anomaly.id)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </DialogContent>
          </Dialog>
          <Button variant="outline" size="sm" onClick={exportToCSV}>
            <FileSpreadsheet className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
          <Button size="sm" onClick={exportToPDF}>
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Projects</p>
                <p className="text-3xl font-bold">{totalProjects}</p>
              </div>
              <div className="p-3 rounded-full bg-primary/10">
                <Briefcase className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <Badge variant="outline" className="bg-green-50 text-green-700">
                +{completedProjects} completed
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Projects</p>
                <p className="text-3xl font-bold">{activeProjects}</p>
              </div>
              <div className="p-3 rounded-full bg-blue-100">
                <Activity className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <Progress value={(activeProjects / Math.max(totalProjects, 1)) * 100} className="mt-4" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Progress</p>
                <p className="text-3xl font-bold">{avgProgress}%</p>
              </div>
              <div className="p-3 rounded-full bg-green-100">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <Progress value={avgProgress} className="mt-4" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Budget Utilization</p>
                <p className="text-3xl font-bold">
                  {budgetMetrics.totalBudget > 0 
                    ? Math.round((budgetMetrics.totalSpent / budgetMetrics.totalBudget) * 100) 
                    : 0}%
                </p>
              </div>
              <div className="p-3 rounded-full bg-purple-100">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              ${budgetMetrics.totalSpent.toLocaleString()} of ${budgetMetrics.totalBudget.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview" className="gap-2">
            <BarChart3 className="w-4 h-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="status" className="gap-2">
            <PieChartIcon className="w-4 h-4" />
            Status
          </TabsTrigger>
          <TabsTrigger value="trends" className="gap-2">
            <TrendingUp className="w-4 h-4" />
            Trends
          </TabsTrigger>
          <TabsTrigger value="anomalies" className="gap-2">
            <AlertTriangle className="w-4 h-4" />
            Anomalies
            {unacknowledgedCount > 0 && (
              <Badge variant="destructive" className="ml-1 h-5 px-1.5">
                {unacknowledgedCount}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Project Progress</CardTitle>
                <CardDescription>Current progress across all projects</CardDescription>
              </CardHeader>
              <CardContent>
                {progressChartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={progressChartData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                      <XAxis type="number" domain={[0, 100]} />
                      <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 12 }} />
                      <Tooltip 
                        formatter={(value: number) => [`${value}%`, 'Progress']}
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--popover))', 
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px'
                        }}
                      />
                      <Bar 
                        dataKey="progress" 
                        fill="hsl(var(--primary))" 
                        radius={[0, 4, 4, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-[300px] text-muted-foreground">
                    No projects to display
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Status Distribution</CardTitle>
                <CardDescription>Projects by current status</CardDescription>
              </CardHeader>
              <CardContent>
                {statusDistribution.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={statusDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}`}
                      >
                        {statusDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-[300px] text-muted-foreground">
                    No data available
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="status">
          <Card>
            <CardHeader>
              <CardTitle>Status Summary</CardTitle>
              <CardDescription>Quick overview of project states</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-blue-50 border border-blue-200">
                <div className="flex items-center gap-3">
                  <Activity className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">Planning</span>
                </div>
                <Badge variant="secondary">{planningProjects}</Badge>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-amber-50 border border-amber-200">
                <div className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-amber-600" />
                  <span className="font-medium">In Progress</span>
                </div>
                <Badge variant="secondary">{activeProjects}</Badge>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-purple-50 border border-purple-200">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-purple-600" />
                  <span className="font-medium">In Review</span>
                </div>
                <Badge variant="secondary">{projects.filter(p => p.status === 'review').length}</Badge>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg bg-green-50 border border-green-200">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium">Completed</span>
                </div>
                <Badge variant="secondary">{completedProjects}</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends">
          <Card>
            <CardHeader>
              <CardTitle>Project Creation Trend</CardTitle>
              <CardDescription>Number of projects created over time</CardDescription>
            </CardHeader>
            <CardContent>
              {trendData.length > 0 ? (
                <ResponsiveContainer width="100%" height={350}>
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="colorProjects" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis allowDecimals={false} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--popover))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="projects" 
                      stroke="hsl(var(--primary))" 
                      fillOpacity={1} 
                      fill="url(#colorProjects)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-[350px] text-muted-foreground">
                  Not enough data for trend analysis
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="anomalies">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Anomaly Detection</CardTitle>
                  <CardDescription>Real-time monitoring for unusual patterns</CardDescription>
                </div>
                <Button onClick={runAnomalyDetection} disabled={detectAnomalies.isPending}>
                  <RefreshCw className={`h-4 w-4 mr-2 ${detectAnomalies.isPending ? 'animate-spin' : ''}`} />
                  Run Detection
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {anomalies.filter(a => !a.is_acknowledged).length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No unacknowledged anomalies. Your projects look healthy!</p>
                  </div>
                ) : (
                  anomalies.filter(a => !a.is_acknowledged).map((anomaly) => (
                    <div 
                      key={anomaly.id} 
                      className={`p-4 rounded-lg border ${getSeverityColor(anomaly.severity)}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className={getSeverityColor(anomaly.severity)}>
                              {anomaly.severity.toUpperCase()}
                            </Badge>
                            <span className="text-sm font-medium capitalize">
                              {anomaly.anomaly_type.replace(/_/g, ' ')}
                            </span>
                          </div>
                          <p className="text-sm">{anomaly.description}</p>
                          <p className="text-xs text-muted-foreground mt-2">
                            Detected: {new Date(anomaly.created_at).toLocaleString()}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => acknowledgeAnomaly.mutate(anomaly.id)}
                        >
                          Acknowledge
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
