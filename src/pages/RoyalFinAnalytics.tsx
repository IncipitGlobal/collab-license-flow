
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import {
  TrendingUp,
  Lightbulb,
  BarChart3,
  Download
} from 'lucide-react';

// Import our components
import PerformanceTracking from '@/components/royalfin/PerformanceTracking';
import PredictiveAnalytics from '@/components/royalfin/PredictiveAnalytics';
import SmartRecommendations from '@/components/royalfin/SmartRecommendations';
import AIAssistant from '@/components/royalfin/AIAssistant';

const RoyalFinAnalytics = () => {
  const [activeTab, setActiveTab] = useState('performance');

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
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Reports
          </Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple">
            <TrendingUp className="mr-2 h-4 w-4" />
            Refresh Data
          </Button>
        </div>
      </div>
      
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
          <PerformanceTracking />
        </TabsContent>
        
        <TabsContent value="predictive">
          <PredictiveAnalytics />
        </TabsContent>
        
        <TabsContent value="recommendations">
          <SmartRecommendations />
        </TabsContent>
      </Tabs>
    </Layout>
  );
};

export default RoyalFinAnalytics;
