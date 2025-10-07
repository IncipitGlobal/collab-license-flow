import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { FileText, Download, Calendar, TrendingUp, DollarSign, BarChart3 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ReportsGenerator = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [reportType, setReportType] = useState('');
  const [dateRange, setDateRange] = useState('');
  const [includeCharts, setIncludeCharts] = useState(true);

  const reportTemplates = [
    { id: 'royalty-statement', name: 'Royalty Statement', icon: DollarSign, description: 'Comprehensive royalty payment report' },
    { id: 'revenue-analysis', name: 'Revenue Analysis', icon: TrendingUp, description: 'Detailed revenue breakdown and trends' },
    { id: 'compliance-report', name: 'Compliance Report', icon: FileText, description: 'Audit trail and compliance documentation' },
    { id: 'performance-summary', name: 'Performance Summary', icon: BarChart3, description: 'Agreement performance metrics' }
  ];

  const handleGenerateReport = () => {
    if (!reportType || !dateRange) {
      toast({
        title: "Missing Information",
        description: "Please select a report type and date range.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Generating Report",
      description: "Your report is being generated. This may take a few moments.",
    });

    setTimeout(() => {
      toast({
        title: "Report Ready",
        description: "Your report has been generated successfully.",
      });
      navigate('/royalty/report-preview');
    }, 2000);
  };

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2">Report Generator</h1>
        <p className="text-gray-500">Create custom financial and compliance reports</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Generate New Report</CardTitle>
              <CardDescription>Configure your report parameters and generate custom reports</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-2">
                <Label htmlFor="report-type">Report Type</Label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger id="report-type">
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    {reportTemplates.map(template => (
                      <SelectItem key={template.id} value={template.id}>
                        {template.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="date-range">Date Range</Label>
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger id="date-range">
                    <SelectValue placeholder="Select date range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="current-quarter">Current Quarter</SelectItem>
                    <SelectItem value="ytd">Year to Date</SelectItem>
                    <SelectItem value="last-12-months">Last 12 Months</SelectItem>
                    <SelectItem value="last-year">Last Year</SelectItem>
                    <SelectItem value="custom">Custom Range</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="report-name">Report Name</Label>
                <Input id="report-name" placeholder="Enter report name (optional)" />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" placeholder="Add any notes or comments about this report" rows={3} />
              </div>

              <div className="space-y-3">
                <Label>Report Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="include-charts" checked={includeCharts} onCheckedChange={(checked) => setIncludeCharts(checked as boolean)} />
                    <label htmlFor="include-charts" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      Include charts and visualizations
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="include-summary" defaultChecked />
                    <label htmlFor="include-summary" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      Include executive summary
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="include-details" defaultChecked />
                    <label htmlFor="include-details" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      Include detailed breakdowns
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button onClick={handleGenerateReport} className="bg-brand-purple hover:bg-brand-dark-purple flex-1">
                  <FileText className="mr-2 h-4 w-4" />
                  Generate Report
                </Button>
                <Button variant="outline" onClick={() => navigate('/royalfin')}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Report Templates</CardTitle>
              <CardDescription>Quick access to common reports</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {reportTemplates.map(template => {
                const Icon = template.icon;
                return (
                  <Button
                    key={template.id}
                    variant="outline"
                    className="w-full justify-start h-auto p-3"
                    onClick={() => setReportType(template.id)}
                  >
                    <div className="flex items-start gap-3">
                      <Icon className="h-5 w-5 mt-0.5 text-brand-purple" />
                      <div className="text-left">
                        <p className="font-medium text-sm">{template.name}</p>
                        <p className="text-xs text-gray-500">{template.description}</p>
                      </div>
                    </div>
                  </Button>
                );
              })}
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Recent Reports</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { name: 'Q3 Royalty Statement', date: 'Oct 1, 2025' },
                { name: 'Revenue Analysis YTD', date: 'Sep 28, 2025' },
                { name: 'Compliance Report', date: 'Sep 15, 2025' }
              ].map((report, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <div>
                    <p className="text-sm font-medium">{report.name}</p>
                    <p className="text-xs text-gray-500">{report.date}</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default ReportsGenerator;
