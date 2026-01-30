
import React from 'react';
import MainLayout from '@/components/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Layers, BarChart3 } from 'lucide-react';

// Renamed the component to avoid naming conflicts with imports
const IPYieldHubPrismPage = () => {
  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">IP Yield Hub - Prism</h1>
          <p className="text-gray-500">Advanced analytics and valuation tools for IP assets</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <div className="w-12 h-12 rounded-lg bg-indigo-500 flex items-center justify-center text-white mb-3">
              <BarChart3 size={24} />
            </div>
            <CardTitle>Asset Valuation</CardTitle>
            <CardDescription>Advanced AI-powered IP valuation tools</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Get precise valuations for your intellectual property using our advanced algorithms and market data.</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <div className="w-12 h-12 rounded-lg bg-amber-500 flex items-center justify-center text-white mb-3">
              <LineChart size={24} />
            </div>
            <CardTitle>Performance Analytics</CardTitle>
            <CardDescription>Track IP asset performance over time</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Comprehensive analytics to monitor and optimize your intellectual property portfolio.</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <div className="w-12 h-12 rounded-lg bg-teal-500 flex items-center justify-center text-white mb-3">
              <Layers size={24} />
            </div>
            <CardTitle>Market Insights</CardTitle>
            <CardDescription>Industry trends and competitive analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Stay ahead with real-time market insights and comprehensive competitive analysis.</p>
          </CardContent>
        </Card>
      </div>
      
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Portfolio Dashboard</CardTitle>
          <CardDescription>Visualize your IP portfolio performance and potential</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-center py-12 text-gray-500">Connect your portfolio to view performance analytics</p>
        </CardContent>
      </Card>
    </MainLayout>
  );
};

export default IPYieldHubPrismPage;
