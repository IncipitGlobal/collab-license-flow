
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Globe, BarChart3, Shield, Settings, Brain, CheckCircle } from 'lucide-react';

export const PANDORAPostTokenizationModules: React.FC = () => {
  const postTokenizationModules = [
    { 
      id: 'performance', 
      title: 'Performance Dashboard', 
      icon: BarChart3, 
      description: 'Real-time analytics and KPI monitoring'
    },
    { 
      id: 'audit', 
      title: 'Audit Trail', 
      icon: Shield, 
      description: 'Immutable transaction and compliance history'
    },
    { 
      id: 'amendment', 
      title: 'Amendment Engine', 
      icon: Settings, 
      description: 'Smart contract updates and versioning'
    },
    { 
      id: 'compliance', 
      title: 'Performance Compliance', 
      icon: CheckCircle, 
      description: 'Automated compliance monitoring and reporting'
    },
    { 
      id: 'simulation', 
      title: 'What-If Scenarios', 
      icon: Brain, 
      description: 'AI-powered deal comparison and revenue modeling'
    }
  ];

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-3 text-green-700">
        <Globe className="w-5 h-5 inline mr-2" />
        Active Modules
      </h3>
      <div className="space-y-2">
        {postTokenizationModules.map(module => (
          <Card key={module.id} className="cursor-pointer hover:shadow-md transition-shadow bg-green-50 border-green-200">
            <CardContent className="p-3">
              <div className="flex items-center gap-2">
                <module.icon className="w-4 h-4 text-green-600" />
                <div>
                  <div className="font-medium text-green-800 text-sm">{module.title}</div>
                  <div className="text-xs text-green-600">{module.description}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
