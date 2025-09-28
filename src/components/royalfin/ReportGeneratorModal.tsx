import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  Download, 
  Eye, 
  Calendar, 
  BarChart3, 
  PieChart, 
  TrendingUp,
  DollarSign,
  Building2,
  Clock,
  Settings,
  Sparkles,
  CheckCircle,
  Filter
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ReportGeneratorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ReportGeneratorModal: React.FC<ReportGeneratorModalProps> = ({ open, onOpenChange }) => {
  const [activeStep, setActiveStep] = useState(1);
  const [reportConfig, setReportConfig] = useState({
    type: '',
    title: '',
    period: '',
    startDate: '',
    endDate: '',
    recipients: '',
    format: 'pdf',
    sections: {
      summary: true,
      payments: true,
      analytics: true,
      agreements: true,
      forecasts: false,
      appendix: false
    },
    customizations: {
      logo: true,
      branding: true,
      charts: true,
      tables: true
    }
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const reportTypes = [
    {
      id: 'quarterly',
      name: 'Quarterly Report',
      description: 'Comprehensive quarterly performance overview',
      icon: BarChart3,
      duration: '3 months',
      recommended: true
    },
    {
      id: 'monthly',
      name: 'Monthly Summary',
      description: 'Detailed monthly royalty and payment analysis',
      icon: Calendar,
      duration: '1 month',
      recommended: false
    },
    {
      id: 'annual',
      name: 'Annual Review',
      description: 'Complete yearly performance and trend analysis',
      icon: TrendingUp,
      duration: '12 months',
      recommended: false
    },
    {
      id: 'custom',
      name: 'Custom Period',
      description: 'Flexible date range for specific analysis needs',
      icon: Settings,
      duration: 'Variable',
      recommended: false
    }
  ];

  const handleReportTypeSelect = (type: string) => {
    setReportConfig(prev => ({ ...prev, type }));
    setActiveStep(2);
  };

  const handleSectionToggle = (section: string) => {
    setReportConfig(prev => ({
      ...prev,
      sections: {
        ...prev.sections,
        [section]: !prev.sections[section as keyof typeof prev.sections]
      }
    }));
  };

  const handleCustomizationToggle = (customization: string) => {
    setReportConfig(prev => ({
      ...prev,
      customizations: {
        ...prev.customizations,
        [customization]: !prev.customizations[customization as keyof typeof prev.customizations]
      }
    }));
  };

  const handleGenerateReport = async () => {
    if (!reportConfig.type || !reportConfig.title) {
      toast({
        title: "Missing Information",
        description: "Please complete all required fields before generating the report",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsGenerating(false);
    toast({
      title: "Report Generated Successfully",
      description: "Your custom report has been generated and is ready for download",
    });
    
    // Reset and close
    setActiveStep(1);
    onOpenChange(false);
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">Choose Report Type</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reportTypes.map(type => {
            const IconComponent = type.icon;
            return (
              <Card 
                key={type.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  reportConfig.type === type.id ? 'ring-2 ring-primary bg-primary/5' : ''
                }`}
                onClick={() => handleReportTypeSelect(type.id)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <IconComponent className="h-8 w-8 text-primary" />
                    {type.recommended && (
                      <Badge variant="default" className="bg-green-100 text-green-800">
                        Recommended
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-base">{type.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-2">{type.description}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>Duration: {type.duration}</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Report Configuration</h3>
        <Button variant="outline" size="sm" onClick={() => setActiveStep(1)}>
          Back
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="reportTitle">Report Title</Label>
            <Input
              id="reportTitle"
              placeholder="Q2 2025 Royalty Performance Report"
              value={reportConfig.title}
              onChange={(e) => setReportConfig(prev => ({ ...prev, title: e.target.value }))}
            />
          </div>
          
          <div>
            <Label htmlFor="period">Reporting Period</Label>
            <Select value={reportConfig.period} onValueChange={(value) => setReportConfig(prev => ({ ...prev, period: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current-quarter">Current Quarter</SelectItem>
                <SelectItem value="last-quarter">Last Quarter</SelectItem>
                <SelectItem value="current-month">Current Month</SelectItem>
                <SelectItem value="last-month">Last Month</SelectItem>
                <SelectItem value="ytd">Year to Date</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {reportConfig.period === 'custom' && (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label htmlFor="startDate">Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={reportConfig.startDate}
                  onChange={(e) => setReportConfig(prev => ({ ...prev, startDate: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="endDate">End Date</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={reportConfig.endDate}
                  onChange={(e) => setReportConfig(prev => ({ ...prev, endDate: e.target.value }))}
                />
              </div>
            </div>
          )}

          <div>
            <Label htmlFor="recipients">Email Recipients</Label>
            <Textarea
              id="recipients"
              placeholder="Enter email addresses separated by commas"
              value={reportConfig.recipients}
              onChange={(e) => setReportConfig(prev => ({ ...prev, recipients: e.target.value }))}
              rows={3}
            />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label>Report Format</Label>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {['pdf', 'excel', 'powerpoint'].map(format => (
                <Button
                  key={format}
                  variant={reportConfig.format === format ? "default" : "outline"}
                  size="sm"
                  onClick={() => setReportConfig(prev => ({ ...prev, format }))}
                >
                  {format.toUpperCase()}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-base font-medium">Include Sections</Label>
            <div className="space-y-3 mt-3">
              {Object.entries(reportConfig.sections).map(([key, value]) => (
                <div key={key} className="flex items-center space-x-2">
                  <Checkbox
                    id={key}
                    checked={value}
                    onCheckedChange={() => handleSectionToggle(key)}
                  />
                  <Label htmlFor={key} className="text-sm capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-base font-medium">Customizations</Label>
            <div className="space-y-3 mt-3">
              {Object.entries(reportConfig.customizations).map(([key, value]) => (
                <div key={key} className="flex items-center space-x-2">
                  <Checkbox
                    id={`custom-${key}`}
                    checked={value}
                    onCheckedChange={() => handleCustomizationToggle(key)}
                  />
                  <Label htmlFor={`custom-${key}`} className="text-sm capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between pt-4 border-t">
        <Button variant="outline" onClick={() => setActiveStep(3)}>
          Preview Report
        </Button>
        <Button onClick={handleGenerateReport} disabled={isGenerating}>
          {isGenerating ? (
            <>
              <Clock className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <FileText className="mr-2 h-4 w-4" />
              Generate Report
            </>
          )}
        </Button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Report Preview</h3>
        <Button variant="outline" size="sm" onClick={() => setActiveStep(2)}>
          Back to Configuration
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {reportConfig.title || 'Report Preview'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <DollarSign className="h-8 w-8 mx-auto mb-2 text-green-600" />
                <div className="text-2xl font-bold">$742,580</div>
                <div className="text-sm text-muted-foreground">Total Royalties</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <Building2 className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                <div className="text-2xl font-bold">23</div>
                <div className="text-sm text-muted-foreground">Active Agreements</div>
              </div>
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <TrendingUp className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                <div className="text-2xl font-bold">+12.4%</div>
                <div className="text-sm text-muted-foreground">Growth Rate</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-border rounded-lg">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Revenue Trends
                </h4>
                <div className="h-32 bg-muted/30 rounded flex items-center justify-center">
                  <span className="text-muted-foreground">Chart visualization</span>
                </div>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <PieChart className="h-4 w-4" />
                  Payment Distribution
                </h4>
                <div className="h-32 bg-muted/30 rounded flex items-center justify-center">
                  <span className="text-muted-foreground">Chart visualization</span>
                </div>
              </div>
            </div>

            <div className="p-4 border border-border rounded-lg">
              <h4 className="font-medium mb-2">Key Performance Indicators</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Payment Accuracy:</span>
                  <span className="ml-2 font-medium">99.8%</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Avg. Collection:</span>
                  <span className="ml-2 font-medium">18 days</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Top Performer:</span>
                  <span className="ml-2 font-medium">Sports Brand</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Risk Score:</span>
                  <span className="ml-2 font-medium text-green-600">Low</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between pt-4 border-t">
        <div className="flex items-center gap-2">
          <CheckCircle className="h-5 w-5 text-green-600" />
          <span className="text-sm text-muted-foreground">Ready to generate</span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Eye className="mr-2 h-4 w-4" />
            Full Preview
          </Button>
          <Button onClick={handleGenerateReport} disabled={isGenerating}>
            {isGenerating ? (
              <>
                <Clock className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Download className="mr-2 h-4 w-4" />
                Generate & Download
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Advanced Report Generator
          </DialogTitle>
          <DialogDescription>
            Create comprehensive royalty and financial reports with AI-powered insights
          </DialogDescription>
        </DialogHeader>

        {/* Step Indicator */}
        <div className="flex items-center space-x-4 py-4 border-b">
          {[1, 2, 3].map(step => (
            <div key={step} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                activeStep === step ? 'bg-primary text-primary-foreground' : 
                activeStep > step ? 'bg-green-500 text-white' : 'bg-muted text-muted-foreground'
              }`}>
                {activeStep > step ? <CheckCircle className="h-4 w-4" /> : step}
              </div>
              <span className="ml-2 text-sm font-medium">
                {step === 1 ? 'Type' : step === 2 ? 'Configure' : 'Preview'}
              </span>
              {step < 3 && <div className="w-8 h-0.5 bg-muted mx-4" />}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="py-4">
          {activeStep === 1 && renderStep1()}
          {activeStep === 2 && renderStep2()}
          {activeStep === 3 && renderStep3()}
        </div>
      </DialogContent>
    </Dialog>
  );
};