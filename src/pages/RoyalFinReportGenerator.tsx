
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle, 
  CardFooter 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Select, 
  SelectContent, 
  SelectGroup, 
  SelectItem, 
  SelectLabel, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import {
  FileText,
  PieChart,
  BarChart3,
  Calendar,
  Download,
  Clock,
  Mail,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  Settings,
  ChevronRight
} from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';

// Import date picker components
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';

const RoyalFinReportGenerator = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeStep, setActiveStep] = useState(1);
  const [reportType, setReportType] = useState('royalty');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<{ from: Date | null; to: Date | null }>({
    from: new Date(),
    to: null,
  });
  const [deliveryMethod, setDeliveryMethod] = useState<string>('download');
  const [recipients, setRecipients] = useState<string>('');
  const [schedule, setSchedule] = useState<string>('once');
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Report templates based on type
  const reportTemplates = {
    royalty: [
      { id: 'r1', name: 'Quarterly Royalty Statement', description: 'Detailed breakdown of royalty earnings by agreement' },
      { id: 'r2', name: 'Annual Royalty Summary', description: 'Year-to-date overview of all royalty payments' },
      { id: 'r3', name: 'Partner Royalty Report', description: 'Royalty details for specific licensing partners' }
    ],
    financial: [
      { id: 'f1', name: 'Financial Performance', description: 'Revenue, expenses, and profit analysis' },
      { id: 'f2', name: 'Cash Flow Statement', description: 'Analysis of cash inflows and outflows' },
      { id: 'f3', name: 'Balance Sheet Report', description: 'Assets, liabilities and equity snapshot' }
    ],
    sales: [
      { id: 's1', name: 'Sales by Channel', description: 'Revenue breakdown across distribution channels' },
      { id: 's2', name: 'Sales by Region', description: 'Geographical analysis of sales performance' },
      { id: 's3', name: 'Product Performance', description: 'Sales metrics by product category' }
    ],
    analytics: [
      { id: 'a1', name: 'Performance Trends', description: 'Historical trend analysis with projections' },
      { id: 'a2', name: 'Agreement Comparison', description: 'Side-by-side analysis of agreement performance' },
      { id: 'a3', name: 'AI Insights Summary', description: 'Compilation of AI-generated insights and recommendations' }
    ]
  };
  
  const currentTemplates = reportTemplates[reportType as keyof typeof reportTemplates] || [];
  
  const handleGenerateReport = () => {
    setIsGenerating(true);
    
    setTimeout(() => {
      setIsGenerating(false);
      toast({
        title: "Report Generated Successfully",
        description: "Your report is now ready to view or download."
      });
      
      navigate('/royalfin/reports/preview');
    }, 2000);
  };
  
  const handleNext = () => {
    if (activeStep < 4) {
      setActiveStep(activeStep + 1);
    } else {
      handleGenerateReport();
    }
  };
  
  const handleBack = () => {
    if (activeStep > 1) {
      setActiveStep(activeStep - 1);
    }
  };
  
  const isNextDisabled = () => {
    if (activeStep === 1 && !selectedTemplate) return true;
    if (activeStep === 2 && !dateRange.from) return true;
    if (activeStep === 3 && deliveryMethod === 'email' && !recipients) return true;
    return false;
  };

  return (
    <Layout>
      <div className="flex items-center mb-6">
        <Button variant="ghost" onClick={() => navigate('/royalfin')} className="mr-2">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <h1 className="text-2xl font-bold">Generate Report</h1>
      </div>
      
      {/* Progress tracker */}
      <div className="mb-8">
        <div className="flex justify-between">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex flex-col items-center w-1/4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${
                step < activeStep ? 'bg-green-500 text-white' : 
                step === activeStep ? 'bg-brand-purple text-white' : 
                'bg-gray-200 text-gray-500'
              }`}>
                {step < activeStep ? <CheckCircle className="h-5 w-5" /> : step}
              </div>
              <div className="text-xs text-center">
                {step === 1 && 'Select Template'}
                {step === 2 && 'Configure Data'}
                {step === 3 && 'Delivery Method'}
                {step === 4 && 'Review & Generate'}
              </div>
            </div>
          ))}
        </div>
        <div className="relative mt-2">
          <div className="absolute top-0 left-0 w-full h-1 bg-gray-200"></div>
          <div 
            className="absolute top-0 left-0 h-1 bg-brand-purple transition-all duration-300" 
            style={{ width: `${((activeStep - 1) / 3) * 100}%` }}
          ></div>
        </div>
      </div>
      
      <Card className="mb-6">
        <CardContent className="pt-6">
          {/* Step 1: Template Selection */}
          {activeStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold mb-4">Select Report Type</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div
                    className={`border rounded-lg p-4 flex flex-col items-center hover:border-brand-purple cursor-pointer transition-all ${
                      reportType === 'royalty' ? 'border-brand-purple bg-purple-50' : ''
                    }`}
                    onClick={() => setReportType('royalty')}
                  >
                    <FileText className="h-8 w-8 text-brand-purple mb-2" />
                    <span className="font-medium">Royalty Reports</span>
                  </div>
                  
                  <div
                    className={`border rounded-lg p-4 flex flex-col items-center hover:border-brand-purple cursor-pointer transition-all ${
                      reportType === 'financial' ? 'border-brand-purple bg-purple-50' : ''
                    }`}
                    onClick={() => setReportType('financial')}
                  >
                    <PieChart className="h-8 w-8 text-blue-500 mb-2" />
                    <span className="font-medium">Financial Reports</span>
                  </div>
                  
                  <div
                    className={`border rounded-lg p-4 flex flex-col items-center hover:border-brand-purple cursor-pointer transition-all ${
                      reportType === 'sales' ? 'border-brand-purple bg-purple-50' : ''
                    }`}
                    onClick={() => setReportType('sales')}
                  >
                    <BarChart3 className="h-8 w-8 text-green-500 mb-2" />
                    <span className="font-medium">Sales Reports</span>
                  </div>
                  
                  <div
                    className={`border rounded-lg p-4 flex flex-col items-center hover:border-brand-purple cursor-pointer transition-all ${
                      reportType === 'analytics' ? 'border-brand-purple bg-purple-50' : ''
                    }`}
                    onClick={() => setReportType('analytics')}
                  >
                    <BarChart3 className="h-8 w-8 text-amber-500 mb-2" />
                    <span className="font-medium">Analytics Reports</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h2 className="text-lg font-semibold mb-4">Select Report Template</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {currentTemplates.map((template) => (
                    <div
                      key={template.id}
                      className={`border rounded-lg p-4 cursor-pointer hover:shadow-md transition-all ${
                        selectedTemplate === template.id ? 'border-brand-purple bg-purple-50' : ''
                      }`}
                      onClick={() => setSelectedTemplate(template.id)}
                    >
                      <div className="flex items-start mb-2">
                        <FileText className={`h-5 w-5 ${
                          reportType === 'royalty' ? 'text-brand-purple' :
                          reportType === 'financial' ? 'text-blue-500' :
                          reportType === 'sales' ? 'text-green-500' : 'text-amber-500'
                        } mr-2`} />
                        <h3 className="font-medium">{template.name}</h3>
                      </div>
                      <p className="text-sm text-gray-500 ml-7">{template.description}</p>
                      
                      {selectedTemplate === template.id && (
                        <div className="mt-3 ml-7">
                          <Button variant="outline" size="sm">
                            Preview Template
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          {/* Step 2: Data Configuration */}
          {activeStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold">Configure Report Data</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="date-range">Date Range</Label>
                  <div className="flex flex-wrap gap-4 mt-1.5">
                    <div className="grid gap-2">
                      <Label htmlFor="from">From</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            id="from"
                            variant="outline"
                            className="w-[240px] justify-start text-left font-normal"
                          >
                            <Calendar className="mr-2 h-4 w-4" />
                            {dateRange.from ? (
                              format(dateRange.from, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <CalendarComponent
                            mode="single"
                            selected={dateRange.from || undefined}
                            onSelect={(date) => setDateRange({ ...dateRange, from: date })}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    
                    <div className="grid gap-2">
                      <Label htmlFor="to">To</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            id="to"
                            variant="outline"
                            className="w-[240px] justify-start text-left font-normal"
                          >
                            <Calendar className="mr-2 h-4 w-4" />
                            {dateRange.to ? (
                              format(dateRange.to, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <CalendarComponent
                            mode="single"
                            selected={dateRange.to || undefined}
                            onSelect={(date) => setDateRange({ ...dateRange, to: date })}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="agreements">Select Agreements</Label>
                  <Select>
                    <SelectTrigger className="w-full mt-1.5">
                      <SelectValue placeholder="Select agreements to include" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Active Agreements</SelectLabel>
                        <SelectItem value="all">All Agreements</SelectItem>
                        <SelectItem value="ra-001">Sports Brand Inc. (RA-001)</SelectItem>
                        <SelectItem value="ra-002">Digital Content Distribution (RA-002)</SelectItem>
                        <SelectItem value="ra-003">Character Merchandise (RA-003)</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="data">Data Options</Label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                    <div className="flex items-start space-x-2">
                      <Checkbox id="option1" checked />
                      <div className="grid gap-1.5">
                        <Label htmlFor="option1">Revenue data</Label>
                        <p className="text-sm text-gray-500">Include all revenue sources</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Checkbox id="option2" checked />
                      <div className="grid gap-1.5">
                        <Label htmlFor="option2">Royalty calculations</Label>
                        <p className="text-sm text-gray-500">Show detailed royalty breakdowns</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Checkbox id="option3" checked />
                      <div className="grid gap-1.5">
                        <Label htmlFor="option3">Performance metrics</Label>
                        <p className="text-sm text-gray-500">Include YoY and QoQ comparisons</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Checkbox id="option4" />
                      <div className="grid gap-1.5">
                        <Label htmlFor="option4">AI insights</Label>
                        <p className="text-sm text-gray-500">Include AI-generated recommendations</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Step 3: Delivery Method */}
          {activeStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold">Delivery Method</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div
                    className={`border rounded-lg p-4 cursor-pointer hover:shadow-md transition-all ${
                      deliveryMethod === 'download' ? 'border-brand-purple bg-purple-50' : ''
                    }`}
                    onClick={() => setDeliveryMethod('download')}
                  >
                    <div className="flex flex-col items-center text-center">
                      <Download className="h-10 w-10 text-brand-purple mb-2" />
                      <h3 className="font-medium">Download</h3>
                      <p className="text-sm text-gray-500 mt-1">Download report immediately</p>
                    </div>
                  </div>
                  
                  <div
                    className={`border rounded-lg p-4 cursor-pointer hover:shadow-md transition-all ${
                      deliveryMethod === 'email' ? 'border-brand-purple bg-purple-50' : ''
                    }`}
                    onClick={() => setDeliveryMethod('email')}
                  >
                    <div className="flex flex-col items-center text-center">
                      <Mail className="h-10 w-10 text-blue-500 mb-2" />
                      <h3 className="font-medium">Email</h3>
                      <p className="text-sm text-gray-500 mt-1">Send report via email</p>
                    </div>
                  </div>
                  
                  <div
                    className={`border rounded-lg p-4 cursor-pointer hover:shadow-md transition-all ${
                      deliveryMethod === 'schedule' ? 'border-brand-purple bg-purple-50' : ''
                    }`}
                    onClick={() => setDeliveryMethod('schedule')}
                  >
                    <div className="flex flex-col items-center text-center">
                      <Clock className="h-10 w-10 text-green-500 mb-2" />
                      <h3 className="font-medium">Schedule</h3>
                      <p className="text-sm text-gray-500 mt-1">Set up recurring delivery</p>
                    </div>
                  </div>
                </div>
                
                {deliveryMethod === 'email' && (
                  <div className="mt-4">
                    <Label htmlFor="recipients">Email Recipients</Label>
                    <Input
                      id="recipients"
                      placeholder="Enter email addresses (comma separated)"
                      className="mt-1"
                      value={recipients}
                      onChange={(e) => setRecipients(e.target.value)}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Report will be delivered as soon as it's generated
                    </p>
                  </div>
                )}
                
                {deliveryMethod === 'schedule' && (
                  <div className="mt-4 space-y-4">
                    <div>
                      <Label htmlFor="schedule-type">Schedule Type</Label>
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mt-2">
                        <Button
                          variant={schedule === 'once' ? 'default' : 'outline'}
                          onClick={() => setSchedule('once')}
                          className="justify-start"
                        >
                          One-time
                        </Button>
                        <Button
                          variant={schedule === 'weekly' ? 'default' : 'outline'}
                          onClick={() => setSchedule('weekly')}
                          className="justify-start"
                        >
                          Weekly
                        </Button>
                        <Button
                          variant={schedule === 'monthly' ? 'default' : 'outline'}
                          onClick={() => setSchedule('monthly')}
                          className="justify-start"
                        >
                          Monthly
                        </Button>
                        <Button
                          variant={schedule === 'quarterly' ? 'default' : 'outline'}
                          onClick={() => setSchedule('quarterly')}
                          className="justify-start"
                        >
                          Quarterly
                        </Button>
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="schedule-date">First Delivery Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            id="schedule-date"
                            variant="outline"
                            className="w-[240px] justify-start text-left font-normal mt-1.5"
                          >
                            <Calendar className="mr-2 h-4 w-4" />
                            <span>Select a date</span>
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <CalendarComponent
                            mode="single"
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    
                    <div>
                      <Label htmlFor="schedule-recipients">Email Recipients</Label>
                      <Input
                        id="schedule-recipients"
                        placeholder="Enter email addresses (comma separated)"
                        className="mt-1"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
          
          {/* Step 4: Review & Generate */}
          {activeStep === 4 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold">Review Report Configuration</h2>
              
              <div className="space-y-4 rounded-md bg-gray-50 p-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Report Type</h3>
                  <p className="font-medium">
                    {reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report
                  </p>
                </div>
                
                <Separator />
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Selected Template</h3>
                  <p className="font-medium">
                    {currentTemplates.find(t => t.id === selectedTemplate)?.name || 'Custom Report'}
                  </p>
                </div>
                
                <Separator />
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Date Range</h3>
                  <p className="font-medium">
                    {dateRange.from ? format(dateRange.from, "MMM d, yyyy") : 'Not set'} 
                    {" to "}
                    {dateRange.to ? format(dateRange.to, "MMM d, yyyy") : 'Present'}
                  </p>
                </div>
                
                <Separator />
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Delivery Method</h3>
                  <p className="font-medium">
                    {deliveryMethod === 'download' && 'Download immediately'}
                    {deliveryMethod === 'email' && 'Email delivery'}
                    {deliveryMethod === 'schedule' && `${schedule.charAt(0).toUpperCase() + schedule.slice(1)} schedule`}
                  </p>
                  {deliveryMethod === 'email' && recipients && (
                    <p className="text-sm text-gray-500">Recipients: {recipients}</p>
                  )}
                </div>
              </div>
              
              <div className="bg-blue-50 rounded-md p-4 flex items-start">
                <Settings className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-800">
                    <span className="font-medium">Advanced Options:</span> You can further customize this report after generation with additional filters, visualizations, and export options.
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between border-t pt-6">
          <Button 
            variant="outline" 
            onClick={handleBack} 
            disabled={activeStep === 1}
          >
            Back
          </Button>
          
          <Button 
            onClick={handleNext}
            disabled={isNextDisabled()}
            className="bg-brand-purple hover:bg-brand-dark-purple"
          >
            {activeStep === 4 ? (
              isGenerating ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                  Generating...
                </>
              ) : (
                'Generate Report'
              )
            ) : (
              <>
                Next Step
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </Layout>
  );
};

export default RoyalFinReportGenerator;
