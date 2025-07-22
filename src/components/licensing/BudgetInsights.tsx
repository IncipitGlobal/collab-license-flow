
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, DollarSign, Calculator, BarChart, ArrowUp, ArrowDown, Target } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const BudgetInsights = () => {
  const [activeAnalysis, setActiveAnalysis] = useState<string | null>(null);

  const handleAnalysisClick = (analysisType: string) => {
    setActiveAnalysis(analysisType);
    toast({
      title: `${analysisType} Analysis`,
      description: `Loading ${analysisType.toLowerCase()} analysis and insights...`
    });
  };

  const revenueData = {
    currentMonth: 485000,
    projectedMonth: 520000,
    quarterGrowth: 12.5,
    yearlyGrowth: 28.3,
    topRevenueSources: [
      { source: 'Digital Licensing', amount: 185000, growth: 15.2 },
      { source: 'Merchandise Rights', amount: 145000, growth: 8.7 },
      { source: 'Distribution Deals', amount: 95000, growth: 22.1 },
      { source: 'Co-branding', amount: 60000, growth: 5.4 }
    ]
  };

  const costData = {
    totalCosts: 340000,
    budgetUtilization: 68,
    costCategories: [
      { category: 'Legal & Compliance', amount: 85000, percentage: 25, trend: 'up' },
      { category: 'Marketing & Promotion', amount: 102000, percentage: 30, trend: 'down' },
      { category: 'Operations', amount: 78000, percentage: 23, trend: 'stable' },
      { category: 'Technology', amount: 45000, percentage: 13, trend: 'up' },
      { category: 'Administrative', amount: 30000, percentage: 9, trend: 'stable' }
    ]
  };

  const roiData = {
    currentROI: 142.6,
    projectedROI: 165.3,
    breakEvenPoint: '8.5 months',
    riskScore: 'Low',
    scenarios: [
      { name: 'Conservative', roi: 125, probability: 85 },
      { name: 'Realistic', roi: 142, probability: 70 },
      { name: 'Optimistic', roi: 180, probability: 45 }
    ]
  };

  const analysisOptions = [
    {
      id: 'revenue-forecast',
      title: 'Revenue Forecast',
      icon: <TrendingUp size={24} />,
      description: 'AI-powered revenue projections and growth analysis'
    },
    {
      id: 'cost-analysis',
      title: 'Cost Analysis',
      icon: <BarChart size={24} />,
      description: 'Detailed cost breakdown and optimization recommendations'
    },
    {
      id: 'roi-calculator',
      title: 'ROI Calculator',
      icon: <Calculator size={24} />,
      description: 'Return on investment calculations and scenario modeling'
    }
  ];

  const renderAnalysisContent = () => {
    switch (activeAnalysis) {
      case 'Revenue Forecast':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">Current Month</p>
                      <p className="text-2xl font-bold">${(revenueData.currentMonth / 1000).toFixed(0)}K</p>
                    </div>
                    <DollarSign className="w-8 h-8 opacity-80" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">Projected</p>
                      <p className="text-2xl font-bold">${(revenueData.projectedMonth / 1000).toFixed(0)}K</p>
                    </div>
                    <TrendingUp className="w-8 h-8 opacity-80" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">Quarter Growth</p>
                      <p className="text-2xl font-bold">+{revenueData.quarterGrowth}%</p>
                    </div>
                    <ArrowUp className="w-8 h-8 opacity-80" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">Yearly Growth</p>
                      <p className="text-2xl font-bold">+{revenueData.yearlyGrowth}%</p>
                    </div>
                    <ArrowUp className="w-8 h-8 opacity-80" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Top Revenue Sources</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {revenueData.topRevenueSources.map((source, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">{source.source}</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold">${(source.amount / 1000).toFixed(0)}K</span>
                            <Badge className={`${source.growth > 10 ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                              +{source.growth}%
                            </Badge>
                          </div>
                        </div>
                        <Progress value={(source.amount / revenueData.currentMonth) * 100} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'Cost Analysis':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">Total Costs</p>
                      <p className="text-2xl font-bold">${(costData.totalCosts / 1000).toFixed(0)}K</p>
                    </div>
                    <BarChart className="w-8 h-8 opacity-80" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">Budget Used</p>
                      <p className="text-2xl font-bold">{costData.budgetUtilization}%</p>
                    </div>
                    <Target className="w-8 h-8 opacity-80" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">Remaining</p>
                      <p className="text-2xl font-bold">${((500000 - costData.totalCosts) / 1000).toFixed(0)}K</p>
                    </div>
                    <DollarSign className="w-8 h-8 opacity-80" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Cost Breakdown by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {costData.costCategories.map((category, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">{category.category}</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold">${(category.amount / 1000).toFixed(0)}K</span>
                            <span className="text-sm text-gray-500">({category.percentage}%)</span>
                            {category.trend === 'up' && <ArrowUp className="w-4 h-4 text-red-500" />}
                            {category.trend === 'down' && <ArrowDown className="w-4 h-4 text-green-500" />}
                          </div>
                        </div>
                        <Progress value={category.percentage} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'ROI Calculator':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">Current ROI</p>
                      <p className="text-2xl font-bold">{roiData.currentROI}%</p>
                    </div>
                    <Calculator className="w-8 h-8 opacity-80" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">Projected ROI</p>
                      <p className="text-2xl font-bold">{roiData.projectedROI}%</p>
                    </div>
                    <TrendingUp className="w-8 h-8 opacity-80" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-r from-violet-500 to-violet-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">Break Even</p>
                      <p className="text-xl font-bold">{roiData.breakEvenPoint}</p>
                    </div>
                    <Target className="w-8 h-8 opacity-80" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-r from-pink-500 to-pink-600 text-white">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm opacity-90">Risk Level</p>
                      <p className="text-2xl font-bold">{roiData.riskScore}</p>
                    </div>
                    <BarChart className="w-8 h-8 opacity-80" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>ROI Scenarios</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {roiData.scenarios.map((scenario, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">{scenario.name} Scenario</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold">{scenario.roi}% ROI</span>
                            <Badge className={`${scenario.probability > 70 ? 'bg-green-100 text-green-800' : 
                                            scenario.probability > 50 ? 'bg-yellow-100 text-yellow-800' : 
                                            'bg-red-100 text-red-800'}`}>
                              {scenario.probability}% likely
                            </Badge>
                          </div>
                        </div>
                        <Progress value={scenario.probability} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Analysis Options */}
      <Card>
        <CardHeader>
          <CardTitle>Analysis Options</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {analysisOptions.map((option) => (
              <Card 
                key={option.id}
                className="cursor-pointer transition-all hover:shadow-md border-2 hover:border-blue-300"
                onClick={() => handleAnalysisClick(option.title)}
              >
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center mb-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      {option.icon}
                    </div>
                  </div>
                  <h3 className="font-semibold mb-2">{option.title}</h3>
                  <p className="text-sm text-gray-600">{option.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Analysis Results */}
      {activeAnalysis && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{activeAnalysis} Results</span>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setActiveAnalysis(null)}
              >
                Close Analysis
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {renderAnalysisContent()}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BudgetInsights;
