
import React, { useState } from 'react';
import MainLayout from '@/components/MainLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import {
  TrendingUp,
  Lightbulb,
  BarChart3,
  Download,
  ChevronRight,
  Calendar,
  Settings,
  X,
  Check,
  ChevronDown
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { 
  Popover, 
  PopoverContent, 
  PopoverTrigger 
} from '@/components/ui/popover';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';

// Import our components
import PerformanceTracking from '@/components/royalfin/PerformanceTracking';
import PredictiveAnalytics from '@/components/royalfin/PredictiveAnalytics';
import SmartRecommendations from '@/components/royalfin/SmartRecommendations';
import AIAssistant from '@/components/royalfin/AIAssistant';
import AnalyticsDetail from '@/components/royalfin/AnalyticsDetail';
import AICalculator from '@/components/royalfin/AICalculator';

// New interfaces
interface DateRange {
  id: string;
  name: string;
}

interface AnalyticsMetric {
  id: string;
  name: string;
  selected: boolean;
}

const RoyalFinAnalytics = () => {
  const [activeTab, setActiveTab] = useState('performance');
  const [showDetail, setShowDetail] = useState(false);
  const [detailType, setDetailType] = useState<'revenue' | 'royalty' | 'agreement' | 'market'>('royalty');
  const [showCalculator, setShowCalculator] = useState(false);
  const [showDateRangePicker, setShowDateRangePicker] = useState(false);
  const [showCustomizeDialog, setShowCustomizeDialog] = useState(false);
  const { toast } = useToast();

  // Date range options
  const dateRangeOptions: DateRange[] = [
    { id: 'all', name: 'All Time' },
    { id: 'ytd', name: 'Year to Date' },
    { id: 'last-year', name: 'Last Year' },
    { id: 'last-6m', name: 'Last 6 Months' },
    { id: 'last-3m', name: 'Last 3 Months' },
    { id: 'last-30d', name: 'Last 30 Days' },
    { id: 'custom', name: 'Custom Range' },
  ];
  
  const [selectedDateRange, setSelectedDateRange] = useState('ytd');
  
  // Customizable metrics
  const [metrics, setMetrics] = useState<AnalyticsMetric[]>([
    { id: 'revenue', name: 'Revenue', selected: true },
    { id: 'royalties', name: 'Royalties', selected: true },
    { id: 'agreements', name: 'Agreement Count', selected: true },
    { id: 'avg-rate', name: 'Average Royalty Rate', selected: true },
    { id: 'distribution', name: 'Distribution Channels', selected: false },
    { id: 'territory', name: 'Territory Performance', selected: false },
    { id: 'trends', name: 'Seasonal Trends', selected: false },
    { id: 'projections', name: 'Future Projections', selected: true },
  ]);

  const handleViewDetail = (type: 'revenue' | 'royalty' | 'agreement' | 'market') => {
    setDetailType(type);
    setShowDetail(true);
  };
  
  const handleDateRangeChange = (rangeId: string) => {
    setSelectedDateRange(rangeId);
    setShowDateRangePicker(false);
    
    toast({
      title: "Date range updated",
      description: `Analytics displaying data for: ${dateRangeOptions.find(range => range.id === rangeId)?.name || rangeId}`
    });
  };
  
  const handleMetricToggle = (metricId: string) => {
    setMetrics(metrics.map(metric => 
      metric.id === metricId ? { ...metric, selected: !metric.selected } : metric
    ));
  };
  
  const handleApplyCustomization = () => {
    setShowCustomizeDialog(false);
    
    toast({
      title: "Analytics customized",
      description: `Showing ${metrics.filter(m => m.selected).length} of ${metrics.length} available metrics`
    });
  };

  return (
    <MainLayout>
      {/* AI Assistant component */}
      <AIAssistant />
      
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Analytics & Insights</h1>
          <p className="text-foreground">Performance tracking, predictions, and AI recommendations</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline"
            onClick={() => setShowCalculator(!showCalculator)}
          >
            <TrendingUp className="mr-2 h-4 w-4" />
            AI Calculator
          </Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple">
            <Download className="mr-2 h-4 w-4" />
            Export Reports
          </Button>
        </div>
      </div>
      
      {/* Date Range and Customization Controls */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Agreement Performance Analysis</h2>
        <div className="flex gap-2">
          <Popover open={showDateRangePicker} onOpenChange={setShowDateRangePicker}>
            <PopoverTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2" onClick={() => setShowDateRangePicker(true)}>
                <Calendar className="h-4 w-4" />
                <span>{dateRangeOptions.find(range => range.id === selectedDateRange)?.name || "Year to Date"}</span>
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-56 p-2" align="end">
              <div className="space-y-1">
                {dateRangeOptions.map(range => (
                  <Button 
                    key={range.id} 
                    variant={selectedDateRange === range.id ? "secondary" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => handleDateRangeChange(range.id)}
                  >
                    {range.name}
                    {selectedDateRange === range.id && (
                      <Check className="ml-auto h-4 w-4" />
                    )}
                  </Button>
                ))}
              </div>
            </PopoverContent>
          </Popover>
          
          <Button 
            variant="outline" 
            className="flex items-center gap-2"
            onClick={() => setShowCustomizeDialog(true)}
          >
            <Settings className="h-4 w-4" />
            Customize
          </Button>
        </div>
      </div>
      
      {/* Customize Metrics Dialog */}
      <Dialog open={showCustomizeDialog} onOpenChange={setShowCustomizeDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Customize Analytics</DialogTitle>
            <DialogDescription>
              Select the metrics you want to display in your analytics view
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="space-y-3">
              {metrics.map(metric => (
                <div key={metric.id} className="flex items-center space-x-2">
                  <Checkbox 
                    id={metric.id} 
                    checked={metric.selected}
                    onCheckedChange={() => handleMetricToggle(metric.id)}
                  />
                  <label 
                    htmlFor={metric.id} 
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {metric.name}
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCustomizeDialog(false)}>Cancel</Button>
            <Button onClick={handleApplyCustomization} className="bg-brand-purple hover:bg-brand-dark-purple">
              Apply Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Analytics Calculator Modal */}
      {showCalculator && (
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">AI Performance Calculator</h2>
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 px-2"
              onClick={() => setShowCalculator(false)}
            >
              Close
            </Button>
          </div>
          <AICalculator />
        </div>
      )}
      
      {/* Detail View */}
      {showDetail ? (
        <div className="mb-6">
          <AnalyticsDetail 
            onClose={() => setShowDetail(false)} 
            metricType={detailType}
          />
        </div>
      ) : (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="performance" className="flex items-center">
              <BarChart3 className="mr-2 h-4 w-4" />
              Performance Tracking
            </TabsTrigger>
            <TabsTrigger value="predictive" className="flex items-center">
              <TrendingUp className="mr-2 h-4 w-4" />
              Predictive Analytics
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="flex items-center">
              <Lightbulb className="mr-2 h-4 w-4" />
              Smart Recommendations
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="performance">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Performance Metrics</h2>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleViewDetail('revenue')}
                >
                  Revenue Details
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleViewDetail('royalty')}
                >
                  Royalty Details
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
            <PerformanceTracking />
          </TabsContent>
          
          <TabsContent value="predictive">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Predictive Analysis</h2>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleViewDetail('market')}
                >
                  Market Details
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
            <PredictiveAnalytics />
          </TabsContent>
          
          <TabsContent value="recommendations">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">AI Recommendations</h2>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleViewDetail('agreement')}
                >
                  Agreement Analysis
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
            <SmartRecommendations />
          </TabsContent>
        </Tabs>
      )}
    </MainLayout>
  );
};

export default RoyalFinAnalytics;
