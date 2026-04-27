import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { format as formatDate } from 'date-fns';
import { 
  Download, 
  FileText, 
  Calendar as CalendarIcon, 
  CheckCircle, 
  BarChart, 
  FileSpreadsheet,
  Mail,
  Clock
} from 'lucide-react';

interface ExportRoyaltyReportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: number;
}

const ExportRoyaltyReportDialog: React.FC<ExportRoyaltyReportDialogProps> = ({ open, onOpenChange, projectId }) => {
  const [reportType, setReportType] = useState('comprehensive');
  const [format, setFormat] = useState('pdf');
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [emailReport, setEmailReport] = useState(false);
  const [emailAddress, setEmailAddress] = useState('');
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  
  // Report sections
  const [includeSections, setIncludeSections] = useState({
    summary: true,
    calculations: true,
    breakdown: true,
    trends: true,
    projections: false,
    compliance: true,
    audit: false,
  });

  const handleSectionChange = (section: string, checked: boolean) => {
    setIncludeSections(prev => ({
      ...prev,
      [section]: checked
    }));
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setGenerating(true);

    // Simulate report generation
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
      
      toast({
        title: "Report Generated",
        description: "Your royalty report has been successfully generated.",
      });

      if (emailReport && emailAddress) {
        setTimeout(() => {
          toast({
            title: "Report Sent",
            description: `Report has been sent to ${emailAddress}`,
          });
        }, 1000);
      }
    }, 3000);
  };

  const handleDownload = () => {
    toast({
      title: "Downloading Report",
      description: "Your royalty report is being downloaded.",
    });
    onOpenChange(false);
    resetForm();
  };

  const resetForm = () => {
    setReportType('comprehensive');
    setFormat('pdf');
    setStartDate(undefined);
    setEndDate(undefined);
    setEmailReport(false);
    setEmailAddress('');
    setGenerating(false);
    setGenerated(false);
  };

  const getReportDescription = (type: string) => {
    switch (type) {
      case 'summary':
        return 'High-level overview with key metrics and totals';
      case 'detailed':
        return 'Comprehensive breakdown with all calculations and line items';
      case 'comprehensive':
        return 'Complete report with analysis, trends, and projections';
      case 'compliance':
        return 'Audit-ready report with all required legal documentation';
      default:
        return '';
    }
  };

  return (
    <Dialog open={open} onOpenChange={(value) => {
      if (!value) resetForm();
      onOpenChange(value);
    }}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BarChart className="h-5 w-5 text-primary" />
            Export Royalty Report
          </DialogTitle>
          <DialogDescription>
            Generate and download comprehensive royalty reports for analysis and compliance.
          </DialogDescription>
        </DialogHeader>

        {!generated ? (
          <form onSubmit={handleGenerate} className="space-y-6">
            {/* Report Type */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Report Type</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select report type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="summary">Executive Summary</SelectItem>
                  <SelectItem value="detailed">Detailed Analysis</SelectItem>
                  <SelectItem value="comprehensive">Comprehensive Report</SelectItem>
                  <SelectItem value="compliance">Compliance Report</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                {getReportDescription(reportType)}
              </p>
            </div>

            {/* Date Range */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Start Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !startDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {startDate ? formatDate(startDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={startDate}
                      onSelect={setStartDate}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label>End Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !endDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {endDate ? formatDate(endDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={endDate}
                      onSelect={setEndDate}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            {/* Report Sections */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Include Sections</Label>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(includeSections).map(([key, checked]) => (
                  <div key={key} className="flex items-center space-x-2">
                    <Checkbox 
                      id={key} 
                      checked={checked} 
                      onCheckedChange={(checked) => handleSectionChange(key, !!checked)} 
                    />
                    <label 
                      htmlFor={key} 
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 capitalize"
                    >
                      {key.replace(/([A-Z])/g, ' $1').trim().toLowerCase()}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Export Format */}
            <div className="space-y-3">
              <Label className="text-base font-medium">Export Format</Label>
              <Select value={format} onValueChange={setFormat}>
                <SelectTrigger>
                  <SelectValue placeholder="Select format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      PDF Document
                    </div>
                  </SelectItem>
                  <SelectItem value="excel">
                    <div className="flex items-center gap-2">
                      <FileSpreadsheet className="h-4 w-4" />
                      Excel Spreadsheet
                    </div>
                  </SelectItem>
                  <SelectItem value="csv">
                    <div className="flex items-center gap-2">
                      <FileSpreadsheet className="h-4 w-4" />
                      CSV File
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Email Options */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email Options
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="email-report" 
                    checked={emailReport} 
                    onCheckedChange={(checked) => setEmailReport(!!checked)} 
                  />
                  <label 
                    htmlFor="email-report" 
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Email report after generation
                  </label>
                </div>
                
                {emailReport && (
                  <div className="space-y-2">
                    <Label htmlFor="email-address">Email Address</Label>
                    <Input
                      id="email-address"
                      type="email"
                      placeholder="Enter email address"
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      required={emailReport}
                    />
                  </div>
                )}
              </CardContent>
            </Card>

            <DialogFooter>
              <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button 
                disabled={generating} 
                type="submit" 
                className="bg-primary hover:bg-primary/90"
              >
                {generating ? (
                  <>
                    <Clock className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <BarChart className="mr-2 h-4 w-4" />
                    Generate Report
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        ) : (
          <div className="py-6">
            <div className="flex flex-col items-center justify-center gap-4 py-8">
              <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
              <h3 className="text-xl font-semibold">Report Ready!</h3>
              <p className="text-center text-muted-foreground max-w-md">
                Your {reportType} royalty report has been successfully generated and is ready to download.
              </p>
              
              <Card className="w-full max-w-md bg-muted/40">
                <CardContent className="p-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Report Type:</span>
                      <span className="font-medium capitalize">{reportType.replace(/([A-Z])/g, ' $1').trim()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Format:</span>
                      <span className="font-medium uppercase">{format}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sections:</span>
                      <span className="font-medium">
                        {Object.values(includeSections).filter(Boolean).length} included
                      </span>
                    </div>
                    {emailReport && (
                      <div className="flex justify-between">
                        <span>Email:</span>
                        <span className="font-medium">Sent to {emailAddress}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <DialogFooter className="mt-6">
              <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
                Close
              </Button>
              <Button 
                onClick={handleDownload} 
                className="bg-primary hover:bg-primary/90"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Report
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ExportRoyaltyReportDialog;