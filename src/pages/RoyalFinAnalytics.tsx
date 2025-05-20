
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import {
  TrendingUp,
  Lightbulb,
  BarChart3,
  Download,
  ChevronRight
} from 'lucide-react';

// Import our components
import PerformanceTracking from '@/components/royalfin/PerformanceTracking';
import PredictiveAnalytics from '@/components/royalfin/PredictiveAnalytics';
import SmartRecommendations from '@/components/royalfin/SmartRecommendations';
import AIAssistant from '@/components/royalfin/AIAssistant';
import AnalyticsDetail from '@/components/royalfin/AnalyticsDetail';
import AICalculator from '@/components/royalfin/AICalculator';

const RoyalFinAnalytics = () => {
  const [activeTab, setActiveTab] = useState('performance');
  const [showDetail, setShowDetail] = useState(false);
  const [detailType, setDetailType] = useState<'revenue' | 'royalty' | 'agreement' | 'market'>('royalty');
  const [showCalculator, setShowCalculator] = useState(false);

  const handleViewDetail = (type: 'revenue' | 'royalty' | 'agreement' | 'market') => {
    setDetailType(type);
    setShowDetail(true);
  };

  return (
    <Layout>
      {/* AI Assistant component */}
      <AIAssistant />
      
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Analytics & Insights</h1>
          <p className="text-gray-500">Performance tracking, predictions, and AI recommendations</p>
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
    </Layout>
  );
};

export default RoyalFinAnalytics;
