
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Calendar, CalendarClock, FileText, BarChart3, Download, Eye, Clock } from 'lucide-react';

const ReportTemplateCard = ({ 
  title, 
  type, 
  frequency, 
  lastGenerated, 
  onSchedule, 
  onGenerate 
}: { 
  title: string;
  type: string;
  frequency: string;
  lastGenerated: string;
  onSchedule: () => void;
  onGenerate: () => void;
}) => {
  return (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="mb-4">
          <div className="flex items-center mb-2">
            <FileText className="text-blue-500 mr-3" size={24} />
            <h3 className="text-lg font-semibold">{title}</h3>
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span className="flex items-center">
              <BarChart3 className="w-4 h-4 mr-1" />
              {type}
            </span>
            <span className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {frequency}
            </span>
          </div>
        </div>
        
        <p className="text-sm text-gray-500 mb-4">Last Generated: {lastGenerated}</p>
        
        <div className="flex space-x-2">
          <Button variant="outline" onClick={onSchedule} className="flex-1">
            <CalendarClock size={16} className="mr-2" />
            Schedule
          </Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple flex-1" onClick={onGenerate}>
            <FileText size={16} className="mr-2" />
            Generate
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const RoyalFinReportGenerator = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false);
  const [generateDialogOpen, setGenerateDialogOpen] = useState(false);
  const [currentReport, setCurrentReport] = useState('');
  const [generatingReport, setGeneratingReport] = useState(false);
  const [reportConfig, setReportConfig] = useState({
    format: 'pdf',
    dateRange: 'last_quarter',
    includeCharts: true,
    detailLevel: 'standard'
  });
  
  const reportTemplates = [
    {
      id: 'quarterly-royalty',
      title: 'Quarterly Royalty Statement',
      type: 'Royalty',
      frequency: 'Quarterly',
      lastGenerated: 'May 1, 2025',
      description: 'Comprehensive quarterly royalty report with payment details and performance metrics'
    },
    {
      id: 'monthly-sales',
      title: 'Monthly Sales Summary',
      type: 'Sales',
      frequency: 'Monthly',
      lastGenerated: 'May 15, 2025',
      description: 'Monthly sales performance across all channels and territories'
    },
    {
      id: 'annual-financial',
      title: 'Annual Financial Report',
      type: 'Finance',
      frequency: 'Annual',
      lastGenerated: 'Jan 15, 2025',
      description: 'Complete financial overview with year-over-year comparisons'
    },
    {
      id: 'revenue-channel',
      title: 'Revenue by Channel',
      type: 'Sales',
      frequency: 'Monthly',
      lastGenerated: 'May 10, 2025',
      description: 'Channel-specific revenue analysis with trend insights'
    },
    {
      id: 'geographical-performance',
      title: 'Geographical Performance',
      type: 'Sales',
      frequency: 'Monthly',
      lastGenerated: 'May 10, 2025',
      description: 'Regional performance metrics and market analysis'
    }
  ];

  const handleScheduleReport = (reportId: string) => {
    setCurrentReport(reportId);
    setScheduleDialogOpen(true);
  };

  const handleGenerateReport = (reportId: string) => {
    const report = reportTemplates.find(r => r.id === reportId);
    setCurrentReport(reportId);
    setGenerateDialogOpen(true);
  };

  const handleConfirmGenerate = () => {
    setGenerateDialogOpen(false);
    setGeneratingReport(true);
    
    const report = reportTemplates.find(r => r.id === currentReport);
    
    // Simulate report generation with realistic timing
    setTimeout(() => {
      setGeneratingReport(false);
      
      toast({
        title: "Report Generated Successfully",
        description: `${report?.title} has been generated and is ready for download.`,
      });
      
      // Show success actions
      setTimeout(() => {
        const shouldDownload = window.confirm("Would you like to download the report now?");
        if (shouldDownload) {
          toast({
            title: "Download Started",
            description: "Your report is being downloaded...",
          });
        }
      }, 1000);
      
    }, 2500);
  };

  const handleConfirmSchedule = () => {
    setScheduleDialogOpen(false);
    
    toast({
      title: "Report Scheduled",
      description: "Your report has been scheduled successfully.",
    });
  };

  const getCurrentReportTitle = () => {
    const report = reportTemplates.find(r => r.id === currentReport);
    return report ? report.title : 'Report';
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Report Generator</h1>
          <p className="text-gray-500">Generate and schedule financial and royalty reports</p>
        </div>
        <Button className="bg-brand-purple hover:bg-brand-dark-purple">
          <FileText className="mr-2 h-4 w-4" />
          Custom Report Builder
        </Button>
      </div>
      
      <Tabs defaultValue="templates" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="templates">Report Templates</TabsTrigger>
          <TabsTrigger value="saved">Saved Reports</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
        </TabsList>
        
        <TabsContent value="templates">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reportTemplates.map((report) => (
              <ReportTemplateCard
                key={report.id}
                title={report.title}
                type={report.type}
                frequency={report.frequency}
                lastGenerated={report.lastGenerated}
                onSchedule={() => handleScheduleReport(report.id)}
                onGenerate={() => handleGenerateReport(report.id)}
              />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="saved">
          <Card>
            <CardHeader>
              <CardTitle>Saved Reports</CardTitle>
              <CardDescription>Access your previously generated reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Q1 2025 Royalty Statement", date: "2025-04-01", format: "PDF", size: "2.3 MB" },
                  { name: "March Sales Summary", date: "2025-04-05", format: "Excel", size: "1.8 MB" },
                  { name: "Channel Performance Report", date: "2025-04-10", format: "PDF", size: "3.1 MB" }
                ].map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-5 h-5 text-blue-500" />
                      <div>
                        <h4 className="font-medium">{report.name}</h4>
                        <p className="text-sm text-gray-500">{report.date} • {report.format} • {report.size}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="scheduled">
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Reports</CardTitle>
              <CardDescription>Manage your scheduled report generation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Monthly Royalty Statement", frequency: "Monthly", nextRun: "Jun 1, 2025", recipients: 2 },
                  { name: "Weekly Sales Update", frequency: "Weekly", nextRun: "May 22, 2025", recipients: 5 },
                  { name: "Quarterly Financial Report", frequency: "Quarterly", nextRun: "Jul 1, 2025", recipients: 3 }
                ].map((schedule, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CalendarClock className="w-5 h-5 text-green-500" />
                      <div>
                        <h4 className="font-medium">{schedule.name}</h4>
                        <p className="text-sm text-gray-500">{schedule.frequency} • Next: {schedule.nextRun} • {schedule.recipients} recipients</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Edit Schedule
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      {/* Generate Report Dialog */}
      <Dialog open={generateDialogOpen} onOpenChange={setGenerateDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Generate {getCurrentReportTitle()}</DialogTitle>
            <DialogDescription>
              Configure report settings before generation
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="format">Output Format</Label>
              <Select value={reportConfig.format} onValueChange={(value) => setReportConfig(prev => ({...prev, format: value}))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF Document</SelectItem>
                  <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                  <SelectItem value="csv">CSV Data</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="dateRange">Date Range</Label>
              <Select value={reportConfig.dateRange} onValueChange={(value) => setReportConfig(prev => ({...prev, dateRange: value}))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="last_month">Last Month</SelectItem>
                  <SelectItem value="last_quarter">Last Quarter</SelectItem>
                  <SelectItem value="last_year">Last Year</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="detailLevel">Detail Level</Label>
              <Select value={reportConfig.detailLevel} onValueChange={(value) => setReportConfig(prev => ({...prev, detailLevel: value}))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="summary">Summary Only</SelectItem>
                  <SelectItem value="standard">Standard Detail</SelectItem>
                  <SelectItem value="detailed">Comprehensive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setGenerateDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleConfirmGenerate} className="bg-brand-purple hover:bg-brand-dark-purple">
              Generate Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Schedule Dialog */}
      <Dialog open={scheduleDialogOpen} onOpenChange={setScheduleDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule Report</DialogTitle>
            <DialogDescription>
              Set up recurring generation for this report
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="frequency">Frequency</Label>
              <Select defaultValue="monthly">
                <SelectTrigger>
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="startDate">Start Date</Label>
              <div className="flex items-center">
                <Input id="startDate" type="date" className="flex-1" />
                <Calendar className="ml-2 text-gray-400" size={20} />
              </div>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="deliveryMethod">Delivery Method</Label>
              <Select defaultValue="email">
                <SelectTrigger>
                  <SelectValue placeholder="Select delivery method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="download">Download Link</SelectItem>
                  <SelectItem value="dashboard">Dashboard</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="recipients">Recipients (for email delivery)</Label>
              <Input id="recipients" placeholder="Enter email addresses separated by commas" />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setScheduleDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleConfirmSchedule}>Schedule Report</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Loading Overlay - shown when generating report */}
      {generatingReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg text-center max-w-sm">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-t-brand-purple border-gray-200 mx-auto mb-6"></div>
            <h3 className="text-xl font-semibold mb-2">Generating Report</h3>
            <p className="text-gray-600 mb-4">Processing data and creating your {getCurrentReportTitle()}...</p>
            <div className="bg-gray-200 rounded-full h-2 mb-2">
              <div className="bg-brand-purple h-2 rounded-full animate-pulse" style={{width: '70%'}}></div>
            </div>
            <p className="text-xs text-gray-500">This may take a few moments</p>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default RoyalFinReportGenerator;
