import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart3, TrendingUp, Users, DollarSign, Globe, Zap, Target, AlertTriangle } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';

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
            <BarChart3 className="w-5 h-5 text-green-600" />
            Performance Dashboard Module
            <Badge variant={isActive ? "default" : "secondary"}>
              {isActive ? "Active" : "Inactive"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isActive ? (
            <div className="space-y-4">
              <p>Real-time analytics and KPI monitoring module is now active.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-green-50 rounded-lg text-center">
                  <TrendingUp className="w-8 h-8 mx-auto text-green-600 mb-2" />
                  <div className="font-medium">Revenue Growth</div>
                  <div className="text-sm text-gray-600">+15% YoY</div>
                </div>
                
                <div className="p-4 bg-blue-50 rounded-lg text-center">
                  <Users className="w-8 h-8 mx-auto text-blue-600 mb-2" />
                  <div className="font-medium">Active Users</div>
                  <div className="text-sm text-gray-600">12,500</div>
                </div>
                
                <div className="p-4 bg-orange-50 rounded-lg text-center">
                  <DollarSign className="w-8 h-8 mx-auto text-orange-600 mb-2" />
                  <div className="font-medium">Average Deal Size</div>
                  <div className="text-sm text-gray-600">$7,500</div>
                </div>
                
                <div className="p-4 bg-purple-50 rounded-lg text-center">
                  <Globe className="w-8 h-8 mx-auto text-purple-600 mb-2" />
                  <div className="font-medium">Global Reach</div>
                  <div className="text-sm text-gray-600">50+ countries</div>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground">
                Track real-time performance metrics, revenue, user engagement, and global reach.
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
