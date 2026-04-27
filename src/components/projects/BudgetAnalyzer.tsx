
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart } from '@/components/ui/bar-chart';
import { Badge } from '@/components/ui/badge';
import { BarChart as BarChartIcon, PieChart, TrendingUp, TrendingDown } from 'lucide-react';

interface BudgetAnalyzerProps {
  projectId: number;
}

const BudgetAnalyzer: React.FC<BudgetAnalyzerProps> = ({ projectId }) => {
  // Mock budget variance data
  const budgetVarianceData = [
    { category: 'Legal', proposed: 25000, actual: 22500, variance: -10 },
    { category: 'Marketing', proposed: 15000, actual: 18000, variance: 20 },
    { category: 'Design', proposed: 10000, actual: 9500, variance: -5 },
    { category: 'Production', proposed: 30000, actual: 32000, variance: 6.7 },
    { category: 'Distribution', proposed: 20000, actual: 15000, variance: -25 },
  ];

  // Format chart data
  const chartData = budgetVarianceData.map(item => ({
    category: item.category,
    Proposed: item.proposed,
    Actual: item.actual
  }));

  // Mock optimization suggestions
  const optimizations = [
    {
      title: 'Reduce Legal Costs',
      description: 'Consider using template agreements for standard licensing cases',
      savingsEstimate: '$3,500',
      impact: 'high'
    },
    {
      title: 'Optimize Marketing Spend',
      description: 'Focus on digital channels with higher ROI',
      savingsEstimate: '$5,000',
      impact: 'medium'
    },
    {
      title: 'Consolidate Production Vendors',
      description: 'Use a single vendor for all production needs',
      savingsEstimate: '$7,000',
      impact: 'high'
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Budget Analysis</h2>
        <p className="text-muted-foreground">Compare proposed vs. actual budgets and find optimizations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Budget Variance</CardTitle>
              <CardDescription>Comparison between proposed and actual spending</CardDescription>
            </div>
            <BarChartIcon className="text-brand-purple" size={20} />
          </CardHeader>
          <CardContent className="h-80">
            <BarChart 
              data={chartData}
              index="category"
              categories={['Proposed', 'Actual']}
              colors={['#9b87f5', '#33C3F0']}
            />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Variance Summary</CardTitle>
              <CardDescription>Key areas of deviation</CardDescription>
            </div>
            <PieChart className="text-brand-purple" size={20} />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {budgetVarianceData.map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-muted/40 rounded-md">
                  <div>
                    <p className="font-medium">{item.category}</p>
                    <div className="flex items-center gap-1 text-sm">
                      <span>${item.proposed.toLocaleString()}</span>
                      <span className="text-muted-foreground mx-1">→</span>
                      <span>${item.actual.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge 
                      className={
                        item.variance < 0 
                          ? "bg-success/10 text-success" 
                          : "bg-warning/10 text-warning"
                      }
                    >
                      {item.variance < 0 ? (
                        <TrendingDown size={14} className="mr-1" />
                      ) : (
                        <TrendingUp size={14} className="mr-1" />
                      )}
                      {Math.abs(item.variance)}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Cost Optimization Recommendations</CardTitle>
          <CardDescription>Suggestions to improve budget efficiency</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {optimizations.map((opt, i) => (
              <div key={i} className="p-4 bg-muted/40 rounded-md">
                <div className="flex justify-between items-start">
                  <h3 className="font-medium text-lg">{opt.title}</h3>
                  <Badge 
                    className={
                      opt.impact === 'high' 
                        ? "bg-success/10 text-success" 
                        : opt.impact === 'medium'
                          ? "bg-warning/10 text-warning"
                          : "bg-info/10 text-info"
                    }
                  >
                    {opt.impact}
                  </Badge>
                </div>
                <p className="mt-2 text-foreground text-sm">{opt.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-foreground text-sm">Potential Savings</span>
                  <span className="font-bold text-brand-purple">{opt.savingsEstimate}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BudgetAnalyzer;
