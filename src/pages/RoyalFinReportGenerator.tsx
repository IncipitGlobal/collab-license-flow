
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Calendar, CalendarClock, FileText } from 'lucide-react';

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
    <Card className="h-full">
      <CardContent className="p-6">
        <div className="mb-4">
          <div className="flex items-center mb-1">
            <FileText className="text-info mr-2" size={20} />
            <h3 className="text-lg font-semibold">{title}</h3>
          </div>
          <p className="text-sm text-foreground">Type: {type} | Frequency: {frequency}</p>
        </div>
        
        <p className="text-sm text-foreground mb-4">Last Generated: {lastGenerated}</p>
        
        <div className="flex space-x-2">
          <Button variant="outline" onClick={onSchedule}>
            <CalendarClock size={16} className="mr-2" />
            Schedule
          </Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple" onClick={onGenerate}>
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
  const [currentReport, setCurrentReport] = useState('');
  const [generatingReport, setGeneratingReport] = useState(false);
  
  const reportTemplates = [
    {
      id: 'quarterly-royalty',
      title: 'Quarterly Royalty Statement',
      type: 'Royalty',
      frequency: 'Quarterly',
      lastGenerated: 'May 1, 2025',
    },
    {
      id: 'monthly-sales',
      title: 'Monthly Sales Summary',
      type: 'Sales',
      frequency: 'Monthly',
      lastGenerated: 'May 15, 2025',
    },
    {
      id: 'annual-financial',
      title: 'Annual Financial Report',
      type: 'Finance',
      frequency: 'Annual',
      lastGenerated: 'Jan 15, 2025',
    },
    {
      id: 'revenue-channel',
      title: 'Revenue by Channel',
      type: 'Sales',
      frequency: 'Monthly',
      lastGenerated: 'May 10, 2025',
    },
    {
      id: 'geographical-performance',
      title: 'Geographical Performance',
      type: 'Sales',
      frequency: 'Monthly',
      lastGenerated: 'May 10, 2025',
    }
  ];

  const handleScheduleReport = (reportId: string) => {
    setCurrentReport(reportId);
    setScheduleDialogOpen(true);
  };

  const handleGenerateReport = (reportId: string) => {
    setGeneratingReport(true);
    setCurrentReport(reportId);
    
    // Simulate API call with timeout
    setTimeout(() => {
      setGeneratingReport(false);
      
      toast({
        title: "Report Generated",
        description: "Your report has been generated successfully.",
      });
      
      // Navigate to report preview
      navigate('/royalty/report-preview');
    }, 1500);
  };

  const handleConfirmSchedule = () => {
    setScheduleDialogOpen(false);
    
    toast({
      title: "Report Scheduled",
      description: "Your report has been scheduled successfully.",
    });
  };

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Report Generator</h1>
          <p className="text-foreground">Generate and schedule financial and royalty reports</p>
        </div>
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
            <CardContent className="text-center py-12">
              <p className="text-foreground">No saved reports yet. Generate a report to see it here.</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="scheduled">
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Reports</CardTitle>
              <CardDescription>Manage your scheduled report generation</CardDescription>
            </CardHeader>
            <CardContent className="text-center py-12">
              <p className="text-foreground">No scheduled reports yet. Schedule a report to see it here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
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
                <Calendar className="ml-2 text-muted-foreground" size={20} />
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
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-t-brand-purple border-border mx-auto mb-4"></div>
            <h3 className="text-lg font-medium mb-1">Generating Report</h3>
            <p className="text-foreground">Please wait while we compile your report...</p>
          </div>
        </div>
      )}
    </MainLayout>
  );
};

export default RoyalFinReportGenerator;
