
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart3, TrendingUp, Users, Globe } from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';

interface PerformanceDashboardProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const PerformanceDashboard: React.FC<PerformanceDashboardProps> = ({ data, updateData }) => {
  const isActive = data.moduleStates?.performanceDashboard;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Performance Dashboard Module
            <Badge variant={isActive ? "default" : "secondary"}>
              {isActive ? "Active" : "Inactive"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isActive ? (
            <div className="space-y-4">
              <p>Real-time KPI tracking and territory performance monitoring is now active.</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-3 bg-blue-50 rounded-lg text-center">
                  <TrendingUp className="w-6 h-6 mx-auto text-blue-600 mb-1" />
                  <div className="text-sm font-medium">Revenue Growth</div>
                  <div className="text-lg font-bold text-blue-700">+23%</div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg text-center">
                  <Users className="w-6 h-6 mx-auto text-green-600 mb-1" />
                  <div className="text-sm font-medium">Fan Engagement</div>
                  <div className="text-lg font-bold text-green-700">87.5%</div>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg text-center">
                  <Globe className="w-6 h-6 mx-auto text-purple-600 mb-1" />
                  <div className="text-sm font-medium">Active Territories</div>
                  <div className="text-lg font-bold text-purple-700">{data.territories?.length || 0}</div>
                </div>
                <div className="p-3 bg-orange-50 rounded-lg text-center">
                  <BarChart3 className="w-6 h-6 mx-auto text-orange-600 mb-1" />
                  <div className="text-sm font-medium">Platform Sales</div>
                  <div className="text-lg font-bold text-orange-700">$45.2K</div>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground">
                Dashboard pulls licensing terms and sales data from linked commerce accounts, 
                tracks fan/media activity, and provides territory performance heatmaps.
              </p>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Performance Dashboard will be activated after agreement tokenization (Step 16)</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
