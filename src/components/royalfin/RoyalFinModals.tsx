import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from '@/hooks/use-toast';
import { format } from "date-fns";
import {
  CalendarIcon,
  Filter,
  FileText,
  BarChart3,
  Download,
  Mail,
  Plus,
  Eye,
  Clock,
  DollarSign,
  Share,
  Settings,
  Users,
  Calendar as CalendarLucide,
  TrendingUp,
  PieChart,
  Receipt
} from "lucide-react";

// Filter Modal Component
interface FilterModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const FilterModal: React.FC<FilterModalProps> = ({ open, onOpenChange }) => {
  const { toast } = useToast();
  const [filters, setFilters] = useState({
    reportType: '',
    status: '',
    dateRange: '',
    frequency: ''
  });

  const handleApplyFilters = () => {
    toast({
      title: "Filters Applied",
      description: "Report list has been filtered based on your criteria."
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Filter Reports</DialogTitle>
          <DialogDescription>
            Apply filters to narrow down your report results
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="reportType">Report Type</Label>
            <Select value={filters.reportType} onValueChange={(value) => setFilters({...filters, reportType: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Select report type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="royalty">Royalty Reports</SelectItem>
                <SelectItem value="financial">Financial Reports</SelectItem>
                <SelectItem value="sales">Sales Reports</SelectItem>
                <SelectItem value="compliance">Compliance Reports</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="status">Status</Label>
            <Select value={filters.status} onValueChange={(value) => setFilters({...filters, status: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="frequency">Frequency</Label>
            <Select value={filters.frequency} onValueChange={(value) => setFilters({...filters, frequency: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Select frequency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="quarterly">Quarterly</SelectItem>
                <SelectItem value="annually">Annually</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleApplyFilters}>
            Apply Filters
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// Date Range Modal Component
interface DateRangeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const DateRangeModal: React.FC<DateRangeModalProps> = ({ open, onOpenChange }) => {
  const { toast } = useToast();
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();

  const handleApplyDateRange = () => {
    if (startDate && endDate) {
      toast({
        title: "Date Range Applied",
        description: `Filtering reports from ${format(startDate, "PPP")} to ${format(endDate, "PPP")}`
      });
    } else {
      toast({
        title: "Date Range Applied",
        description: "Showing all available reports"
      });
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Select Date Range</DialogTitle>
          <DialogDescription>
            Choose a date range to filter your reports
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label>Start Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start text-left font-normal">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {startDate ? format(startDate, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={startDate}
                  onSelect={setStartDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <div className="grid gap-2">
            <Label>End Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start text-left font-normal">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {endDate ? format(endDate, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={endDate}
                  onSelect={setEndDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => {
              const now = new Date();
              setStartDate(new Date(now.getFullYear(), now.getMonth(), 1));
              setEndDate(new Date(now.getFullYear(), now.getMonth() + 1, 0));
            }}>
              This Month
            </Button>
            <Button variant="outline" size="sm" onClick={() => {
              const now = new Date();
              setStartDate(new Date(now.getFullYear(), now.getMonth() - 1, 1));
              setEndDate(new Date(now.getFullYear(), now.getMonth(), 0));
            }}>
              Last Month
            </Button>
            <Button variant="outline" size="sm" onClick={() => {
              const now = new Date();
              setStartDate(new Date(now.getFullYear(), 0, 1));
              setEndDate(new Date(now.getFullYear(), 11, 31));
            }}>
              This Year
            </Button>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleApplyDateRange}>
            Apply Range
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// New Custom Report Modal Component
interface NewCustomReportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const NewCustomReportModal: React.FC<NewCustomReportModalProps> = ({ open, onOpenChange }) => {
  const { toast } = useToast();
  const [reportDetails, setReportDetails] = useState({
    name: '',
    description: '',
    type: '',
    frequency: '',
    format: '',
    recipients: ''
  });

  const handleCreateReport = () => {
    if (!reportDetails.name || !reportDetails.type) {
      toast({
        title: "Missing Information",
        description: "Please fill in the required fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Custom Report Created",
      description: `${reportDetails.name} has been created and added to your templates.`
    });
    onOpenChange(false);
    setReportDetails({
      name: '',
      description: '',
      type: '',
      frequency: '',
      format: '',
      recipients: ''
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Create New Custom Report</DialogTitle>
          <DialogDescription>
            Design a custom report template for your specific needs
          </DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="data">Data Sources</TabsTrigger>
            <TabsTrigger value="delivery">Delivery</TabsTrigger>
          </TabsList>
          
          <TabsContent value="basic" className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Report Name *</Label>
              <Input
                id="name"
                value={reportDetails.name}
                onChange={(e) => setReportDetails({...reportDetails, name: e.target.value})}
                placeholder="Enter report name"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={reportDetails.description}
                onChange={(e) => setReportDetails({...reportDetails, description: e.target.value})}
                placeholder="Describe what this report covers"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="type">Report Type *</Label>
              <Select value={reportDetails.type} onValueChange={(value) => setReportDetails({...reportDetails, type: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select report type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="royalty">Royalty Report</SelectItem>
                  <SelectItem value="financial">Financial Report</SelectItem>
                  <SelectItem value="sales">Sales Report</SelectItem>
                  <SelectItem value="compliance">Compliance Report</SelectItem>
                  <SelectItem value="custom">Custom Analytics</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </TabsContent>
          
          <TabsContent value="data" className="space-y-4">
            <div className="space-y-4">
              <h4 className="font-medium">Data Sources</h4>
              <div className="grid grid-cols-2 gap-2">
                <Card className="p-3 cursor-pointer hover:bg-accent">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="royalty-data" />
                    <Label htmlFor="royalty-data">Royalty Agreements</Label>
                  </div>
                </Card>
                <Card className="p-3 cursor-pointer hover:bg-accent">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="payment-data" />
                    <Label htmlFor="payment-data">Payment Records</Label>
                  </div>
                </Card>
                <Card className="p-3 cursor-pointer hover:bg-accent">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="sales-data" />
                    <Label htmlFor="sales-data">Sales Data</Label>
                  </div>
                </Card>
                <Card className="p-3 cursor-pointer hover:bg-accent">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="financial-data" />
                    <Label htmlFor="financial-data">Financial Records</Label>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="delivery" className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="frequency">Report Frequency</Label>
              <Select value={reportDetails.frequency} onValueChange={(value) => setReportDetails({...reportDetails, frequency: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="annually">Annually</SelectItem>
                  <SelectItem value="on-demand">On Demand</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="format">Output Format</Label>
              <Select value={reportDetails.format} onValueChange={(value) => setReportDetails({...reportDetails, format: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF Document</SelectItem>
                  <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                  <SelectItem value="csv">CSV File</SelectItem>
                  <SelectItem value="dashboard">Interactive Dashboard</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="recipients">Email Recipients</Label>
              <Textarea
                id="recipients"
                value={reportDetails.recipients}
                onChange={(e) => setReportDetails({...reportDetails, recipients: e.target.value})}
                placeholder="Enter email addresses separated by commas"
              />
            </div>
          </TabsContent>
        </Tabs>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleCreateReport}>
            Create Report Template
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// New Agreement Modal Component
interface NewAgreementModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const NewAgreementModal: React.FC<NewAgreementModalProps> = ({ open, onOpenChange }) => {
  const { toast } = useToast();
  const [agreementData, setAgreementData] = useState({
    name: '',
    type: '',
    rate: '',
    partner: '',
    startDate: undefined as Date | undefined,
    endDate: undefined as Date | undefined
  });

  const handleCreateAgreement = () => {
    if (!agreementData.name || !agreementData.type || !agreementData.rate) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Agreement Created",
      description: `${agreementData.name} has been created successfully.`
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create New Royalty Agreement</DialogTitle>
          <DialogDescription>
            Set up a new royalty agreement with terms and conditions
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="agreementName">Agreement Name *</Label>
            <Input
              id="agreementName"
              value={agreementData.name}
              onChange={(e) => setAgreementData({...agreementData, name: e.target.value})}
              placeholder="Enter agreement name"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="agreementType">Agreement Type *</Label>
            <Select value={agreementData.type} onValueChange={(value) => setAgreementData({...agreementData, type: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Select agreement type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="percentage">Percentage Royalty</SelectItem>
                <SelectItem value="tiered">Tiered Royalty</SelectItem>
                <SelectItem value="minimum">Minimum Guarantee</SelectItem>
                <SelectItem value="revenue-share">Revenue Share</SelectItem>
                <SelectItem value="fixed">Fixed Rate</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="rate">Royalty Rate *</Label>
            <Input
              id="rate"
              value={agreementData.rate}
              onChange={(e) => setAgreementData({...agreementData, rate: e.target.value})}
              placeholder="e.g., 5%, $1000, etc."
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="partner">Partner/Licensee</Label>
            <Input
              id="partner"
              value={agreementData.partner}
              onChange={(e) => setAgreementData({...agreementData, partner: e.target.value})}
              placeholder="Enter partner name"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Start Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="justify-start text-left font-normal">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {agreementData.startDate ? format(agreementData.startDate, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={agreementData.startDate}
                    onSelect={(date) => setAgreementData({...agreementData, startDate: date})}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="grid gap-2">
              <Label>End Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="justify-start text-left font-normal">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {agreementData.endDate ? format(agreementData.endDate, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={agreementData.endDate}
                    onSelect={(date) => setAgreementData({...agreementData, endDate: date})}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleCreateAgreement}>
            Create Agreement
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// Schedule Report Modal Component
interface ScheduleReportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reportName?: string;
}

export const ScheduleReportModal: React.FC<ScheduleReportModalProps> = ({ open, onOpenChange, reportName }) => {
  const { toast } = useToast();
  const [scheduleData, setScheduleData] = useState({
    frequency: '',
    startDate: undefined as Date | undefined,
    recipients: '',
    format: 'pdf'
  });

  const handleScheduleReport = () => {
    if (!scheduleData.frequency || !scheduleData.startDate) {
      toast({
        title: "Missing Information",
        description: "Please select frequency and start date",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Report Scheduled",
      description: `${reportName || 'Report'} has been scheduled for ${scheduleData.frequency} delivery.`
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Schedule Report</DialogTitle>
          <DialogDescription>
            {reportName ? `Schedule "${reportName}" for automatic generation` : 'Schedule report for automatic generation'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="frequency">Frequency</Label>
            <Select value={scheduleData.frequency} onValueChange={(value) => setScheduleData({...scheduleData, frequency: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Select frequency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="quarterly">Quarterly</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>Start Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start text-left font-normal">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {scheduleData.startDate ? format(scheduleData.startDate, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={scheduleData.startDate}
                  onSelect={(date) => setScheduleData({...scheduleData, startDate: date})}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="recipients">Email Recipients</Label>
            <Textarea
              id="recipients"
              value={scheduleData.recipients}
              onChange={(e) => setScheduleData({...scheduleData, recipients: e.target.value})}
              placeholder="Enter email addresses separated by commas"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleScheduleReport}>
            Schedule Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// Share Report Modal Component
interface ShareReportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reportName?: string;
}

export const ShareReportModal: React.FC<ShareReportModalProps> = ({ open, onOpenChange, reportName }) => {
  const { toast } = useToast();
  const [shareData, setShareData] = useState({
    emails: '',
    message: '',
    includeLink: true,
    password: ''
  });

  const handleShareReport = () => {
    if (!shareData.emails) {
      toast({
        title: "Missing Information",
        description: "Please enter at least one email address",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Report Shared",
      description: `${reportName || 'Report'} has been shared successfully.`
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Share Report</DialogTitle>
          <DialogDescription>
            {reportName ? `Share "${reportName}" with others` : 'Share report with others'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="emails">Email Addresses</Label>
            <Textarea
              id="emails"
              value={shareData.emails}
              onChange={(e) => setShareData({...shareData, emails: e.target.value})}
              placeholder="Enter email addresses separated by commas"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="message">Message (Optional)</Label>
            <Textarea
              id="message"
              value={shareData.message}
              onChange={(e) => setShareData({...shareData, message: e.target.value})}
              placeholder="Add a personal message"
            />
          </div>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="includeLink"
              checked={shareData.includeLink}
              onChange={(e) => setShareData({...shareData, includeLink: e.target.checked})}
            />
            <Label htmlFor="includeLink">Include download link</Label>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleShareReport}>
            <Mail className="mr-2 h-4 w-4" />
            Share Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// Statement View Modal Component
interface StatementViewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  statementName?: string;
}

export const StatementViewModal: React.FC<StatementViewModalProps> = ({ open, onOpenChange, statementName }) => {
  const { toast } = useToast();

  const handleDownload = () => {
    toast({
      title: "Downloading Statement",
      description: `${statementName || 'Statement'} is being downloaded.`
    });
  };

  const mockStatementData = {
    id: "STMT-2025-Q2-001",
    period: "Q2 2025",
    agreement: "Sports Apparel Licensing",
    totalSales: "$2,450,000",
    royaltyRate: "8%",
    grossRoyalty: "$196,000",
    deductions: "$12,500",
    netRoyalty: "$183,500",
    paymentDate: "June 30, 2025",
    transactions: [
      { product: "Athletic Shoes", units: 15420, unitPrice: "$89.99", totalSales: "$1,387,558" },
      { product: "Sports Apparel", units: 8750, unitPrice: "$45.50", totalSales: "$398,125" },
      { product: "Accessories", units: 12300, unitPrice: "$23.75", totalSales: "$292,125" }
    ]
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Royalty Statement Details</DialogTitle>
          <DialogDescription>
            {statementName || `Statement ${mockStatementData.id}`}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Statement Header */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Statement Summary</span>
                <Badge variant="secondary">{mockStatementData.period}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <Label className="text-sm text-muted-foreground">Agreement</Label>
                  <p className="font-medium">{mockStatementData.agreement}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Total Sales</Label>
                  <p className="font-medium text-green-600">{mockStatementData.totalSales}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Royalty Rate</Label>
                  <p className="font-medium">{mockStatementData.royaltyRate}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Net Royalty</Label>
                  <p className="font-medium text-blue-600">{mockStatementData.netRoyalty}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Financial Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle>Financial Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Gross Royalty</span>
                  <span className="font-medium">{mockStatementData.grossRoyalty}</span>
                </div>
                <div className="flex justify-between text-red-600">
                  <span>Less: Deductions</span>
                  <span>-{mockStatementData.deductions}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Net Royalty Payable</span>
                  <span className="text-green-600">{mockStatementData.netRoyalty}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Transaction Details */}
          <Card>
            <CardHeader>
              <CardTitle>Transaction Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockStatementData.transactions.map((transaction, index) => (
                  <div key={index} className="grid grid-cols-4 gap-4 p-3 bg-muted rounded-lg">
                    <div>
                      <Label className="text-sm text-muted-foreground">Product</Label>
                      <p className="font-medium">{transaction.product}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Units Sold</Label>
                      <p className="font-medium">{transaction.units.toLocaleString()}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Unit Price</Label>
                      <p className="font-medium">{transaction.unitPrice}</p>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Total Sales</Label>
                      <p className="font-medium text-green-600">{transaction.totalSales}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Payment Information */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-muted-foreground">Payment Due Date</Label>
                  <p className="font-medium">{mockStatementData.paymentDate}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Payment Status</Label>
                  <Badge variant="outline" className="text-orange-600">Pending</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};