
import React from 'react';
import MainLayout from '@/components/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Layers, BarChart3 } from 'lucide-react';
import PageHeader from '@/components/shared/PageHeader';
import EmptyState from '@/components/shared/EmptyState';

// Renamed the component to avoid naming conflicts with imports
const IPYieldHubPrismPage = () => {
  return (
    <MainLayout>
      <PageHeader
        title="IP Yield Hub — Prism"
        description="Advanced analytics and valuation tools for IP assets"
        icon={<BarChart3 />}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <div className="w-12 h-12 rounded-lg bg-info flex items-center justify-center text-white mb-3">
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
            <div className="w-12 h-12 rounded-lg bg-warning flex items-center justify-center text-white mb-3">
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
            <div className="w-12 h-12 rounded-lg bg-success flex items-center justify-center text-white mb-3">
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
          <EmptyState
            icon={<LineChart />}
            title="No portfolio connected"
            description="Connect your portfolio to view performance analytics."
          />
        </CardContent>
      </Card>
    </MainLayout>
  );
};

export default IPYieldHubPrismPage;
