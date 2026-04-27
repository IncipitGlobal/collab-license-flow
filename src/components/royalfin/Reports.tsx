
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  FileText,
  Download,
  Mail,
  BarChart3,
  Calendar,
  Filter,
  Clock,
  PieChart,
  Search,
  Sliders
} from "lucide-react";
import { useToast } from '@/hooks/use-toast';
import {
  FilterModal,
  DateRangeModal,
  NewCustomReportModal,
  ScheduleReportModal,
  ShareReportModal
} from './RoyalFinModals';

// Mock data for report templates
const reportTemplates = [
  {
    id: "RPT-001",
    name: "Quarterly Royalty Statement",
    type: "Royalty",
    lastGenerated: "May 1, 2025",
    frequency: "Quarterly"
  },
  {
    id: "RPT-002",
    name: "Monthly Sales Summary",
    type: "Sales",
    lastGenerated: "May 15, 2025",
    frequency: "Monthly"
  },
  {
    id: "RPT-003",
    name: "Annual Financial Report",
    type: "Finance",
    lastGenerated: "Jan 15, 2025",
    frequency: "Annual"
  },
  {
    id: "RPT-004",
    name: "Revenue by Channel",
    type: "Sales",
    lastGenerated: "May 10, 2025",
    frequency: "Monthly"
  },
  {
    id: "RPT-005",
    name: "Geographical Performance",
    type: "Sales",
    lastGenerated: "May 10, 2025",
    frequency: "Monthly"
  }
];

// Mock data for saved reports
const savedReports = [
  {
    id: "SR-001",
    name: "Q1 2025 Royalty Report",
    type: "Royalty",
    created: "Apr 1, 2025",
    format: "PDF"
  },
  {
    id: "SR-002",
    name: "Q1 2025 Financial Summary",
    type: "Finance",
    created: "Apr 5, 2025",
    format: "Excel"
  },
  {
    id: "SR-003",
    name: "March 2025 Sales Analysis",
    type: "Sales",
    created: "Apr 10, 2025",
    format: "PDF"
  }
];

// Mock data for scheduled reports
const scheduledReports = [
  {
    id: "SCH-001",
    name: "Monthly Royalty Statement",
    recipients: "finance@example.com, partners@example.com",
    nextRun: "Jun 1, 2025",
    frequency: "Monthly"
  },
  {
    id: "SCH-002",
    name: "Weekly Sales Update",
    recipients: "sales@example.com",
    nextRun: "May 22, 2025",
    frequency: "Weekly"
  },
  {
    id: "SCH-003",
    name: "Quarterly Financial Report",
    recipients: "executives@example.com, board@example.com",
    nextRun: "Jul 1, 2025",
    frequency: "Quarterly"
  }
];

const Reports = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showDateRangeModal, setShowDateRangeModal] = useState(false);
  const [showNewReportModal, setShowNewReportModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedReportName, setSelectedReportName] = useState('');
  
const handleGenerateReport = (templateId: string, templateName: string) => {
  toast({
    title: "Generating Report",
    description: `${templateName} is being generated. Redirecting to generator...`
  });
  navigate('/royalfin/reports/generate');
};
  
  const handleScheduleReport = (templateId: string, templateName?: string) => {
    setSelectedReportName(templateName || '');
    setShowScheduleModal(true);
  };
  
  const handleShareReport = (reportId: string, reportName: string) => {
    setSelectedReportName(reportName);
    setShowShareModal(true);
  };
  
const handleDownloadReport = (reportId: string, reportName: string) => {
  const content = `Sample content for ${reportName}`;
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${reportName.replace(/\s+/g, '_')}.txt`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast({ title: "Download Started", description: `${reportName} is downloading.` });
};
  
  const handleNewScheduledReport = () => {
    setSelectedReportName('');
    setShowScheduleModal(true);
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground" />
          <Input 
            placeholder="Search reports and templates..." 
            className="pl-8 w-full"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowFilterModal(true)}>
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" onClick={() => setShowDateRangeModal(true)}>
            <Calendar className="mr-2 h-4 w-4" />
            Date Range
          </Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple" onClick={() => setShowNewReportModal(true)}>
            <BarChart3 className="mr-2 h-4 w-4" />
            New Custom Report
          </Button>
        </div>
      </div>

      <Tabs defaultValue="templates">
        <TabsList>
          <TabsTrigger value="templates">Report Templates</TabsTrigger>
          <TabsTrigger value="saved">Saved Reports</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
        </TabsList>
        
        <TabsContent value="templates" className="pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reportTemplates.map((template) => (
              <Card key={template.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <FileText className="mr-2 h-5 w-5 text-brand-purple" />
                    {template.name}
                  </CardTitle>
                  <CardDescription>
                    Type: {template.type} | Frequency: {template.frequency}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground">
                    Last Generated: {template.lastGenerated}
                  </p>
                </CardContent>
                <CardFooter className="flex justify-between border-t pt-4">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleScheduleReport(template.id, template.name)}
                  >
                    <Clock className="mr-2 h-4 w-4" />
                    Schedule
                  </Button>
                  <Button 
                    size="sm"
                    className="bg-brand-purple hover:bg-brand-dark-purple text-white"
                    onClick={() => handleGenerateReport(template.id, template.name)}
                  >
                    <BarChart3 className="mr-2 h-4 w-4" />
                    Generate
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="saved" className="pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedReports.map((report) => (
              <Card key={report.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    {report.format === "PDF" ? 
                      <FileText className="mr-2 h-5 w-5 text-destructive" /> : 
                      <PieChart className="mr-2 h-5 w-5 text-success" />
                    }
                    {report.name}
                  </CardTitle>
                  <CardDescription>
                    Type: {report.type} | Format: {report.format}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground">
                    Created: {report.created}
                  </p>
                </CardContent>
                <CardFooter className="flex justify-between border-t pt-4">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleShareReport(report.id, report.name)}
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    Share
                  </Button>
                  <Button 
                    size="sm"
                    className="bg-brand-purple hover:bg-brand-dark-purple text-white"
                    onClick={() => handleDownloadReport(report.id, report.name)}
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="scheduled" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Report Deliveries</CardTitle>
              <CardDescription>
                Automatically generated and distributed reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {scheduledReports.map((report) => (
                  <div key={report.id} className="flex flex-col md:flex-row justify-between items-start md:items-center p-4 bg-muted/40 rounded-lg hover:bg-muted/40 transition-colors">
                    <div>
                      <h3 className="font-medium flex items-center">
                        <Clock className="mr-2 h-4 w-4 text-brand-purple" />
                        {report.name}
                      </h3>
                      <p className="text-sm text-foreground mt-1">
                        Recipients: {report.recipients}
                      </p>
                    </div>
                    <div className="flex flex-col items-start md:items-end mt-2 md:mt-0">
                      <p className="text-sm">
                        Next Run: <span className="font-medium">{report.nextRun}</span>
                      </p>
                      <p className="text-xs text-foreground">Frequency: {report.frequency}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="border-t pt-4">
              <Button className="ml-auto bg-brand-purple hover:bg-brand-dark-purple" onClick={handleNewScheduledReport}>
                <Calendar className="mr-2 h-4 w-4" />
                Schedule New Report
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
      
      {/* Modals */}
      <FilterModal open={showFilterModal} onOpenChange={setShowFilterModal} />
      <DateRangeModal open={showDateRangeModal} onOpenChange={setShowDateRangeModal} />
      <NewCustomReportModal open={showNewReportModal} onOpenChange={setShowNewReportModal} />
      <ScheduleReportModal 
        open={showScheduleModal} 
        onOpenChange={setShowScheduleModal} 
        reportName={selectedReportName}
      />
      <ShareReportModal 
        open={showShareModal} 
        onOpenChange={setShowShareModal} 
        reportName={selectedReportName}
      />
    </div>
  );
};

export default Reports;
