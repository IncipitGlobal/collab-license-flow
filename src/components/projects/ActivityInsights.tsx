
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Activity, TrendingUp, TrendingDown, CheckCircle, AlertTriangle } from 'lucide-react';
import { CustomProgress } from '@/components/ui/custom-progress';

interface ActivityInsightsProps {
  projectId: number;
}

const ActivityInsights: React.FC<ActivityInsightsProps> = ({ projectId }) => {
  // Mock health metrics
  const healthMetrics = [
    { title: 'Timeline Adherence', status: 'good', score: 92, change: 5 },
    { title: 'Budget Compliance', status: 'warning', score: 78, change: -12 },
    { title: 'Resource Allocation', status: 'good', score: 85, change: 3 },
    { title: 'Risk Management', status: 'warning', score: 65, change: -8 },
  ];

  // Mock risk predictions
  const riskPredictions = [
    { 
      title: 'Legal Review Delay',
      description: 'Legal review is taking longer than expected',
      impact: 'Medium',
      probabilityScore: 75,
      suggestedActions: [
        'Allocate additional legal resources',
        'Prioritize critical contract sections',
        'Set up daily check-in calls with legal team'
      ]
    },
    { 
      title: 'Budget Overrun in Marketing',
      description: 'Marketing expenses are exceeding planned budget',
      impact: 'High',
      probabilityScore: 85,
      suggestedActions: [
        'Freeze non-essential marketing spend',
        'Renegotiate vendor contracts',
        'Focus on digital marketing channels with better ROI'
      ]
    }
  ];

  // Mock recommended actions
  const recommendedActions = [
    { title: 'Schedule Legal Review Follow-up', priority: 'high', effort: 'low', impact: 'high' },
    { title: 'Revise Marketing Budget', priority: 'high', effort: 'medium', impact: 'high' },
    { title: 'Prepare Stakeholder Update', priority: 'medium', effort: 'low', impact: 'medium' },
    { title: 'Plan Resource Allocation for Q3', priority: 'medium', effort: 'medium', impact: 'high' },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'good': return 'bg-success';
      case 'warning': return 'bg-warning';
      case 'critical': return 'bg-destructive';
      default: return 'bg-muted';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return 'bg-destructive/10 text-destructive';
      case 'medium': return 'bg-warning/10 text-warning';
      case 'low': return 'bg-info/10 text-info';
      default: return 'bg-muted/40 text-foreground';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Activity Insights</h2>
        <p className="text-muted-foreground">Project health analysis and recommendations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Project Health Status</CardTitle>
              <CardDescription>Current performance indicators</CardDescription>
            </div>
            <Activity className="text-brand-purple" size={20} />
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {healthMetrics.map((metric, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{metric.title}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">{metric.score}/100</span>
                      <Badge 
                        className={metric.change > 0 
                          ? "bg-success/10 text-success" 
                          : "bg-warning/10 text-warning"}
                      >
                        {metric.change > 0 ? (
                          <TrendingUp size={14} className="mr-1" />
                        ) : (
                          <TrendingDown size={14} className="mr-1" />
                        )}
                        {Math.abs(metric.change)}%
                      </Badge>
                    </div>
                  </div>
                  <CustomProgress 
                    value={metric.score} 
                    className="h-2 bg-muted/40" 
                    indicatorClassName={getStatusColor(metric.status)} 
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recommended Actions</CardTitle>
            <CardDescription>Prioritized tasks to keep the project on track</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recommendedActions.map((action, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-md bg-muted/40">
                  <div className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${getPriorityColor(action.priority).split(' ')[0].replace('bg-', 'bg-')}`}></div>
                    <span className="font-medium">{action.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getPriorityColor(action.priority)}>
                      {action.priority}
                    </Badge>
                    <Button variant="outline" size="sm">Assign</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Potential Risk Prediction</CardTitle>
          <CardDescription>AI-detected issues that may delay the project</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {riskPredictions.map((risk, i) => (
              <div key={i} className="p-4 border rounded-md">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle size={18} className="text-warning" />
                    <h3 className="font-medium text-lg">{risk.title}</h3>
                  </div>
                  <Badge className={risk.impact === 'High' 
                    ? "bg-destructive/10 text-destructive" 
                    : "bg-warning/10 text-warning"}
                  >
                    {risk.impact} Impact
                  </Badge>
                </div>
                
                <p className="text-foreground mb-3">{risk.description}</p>
                
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-foreground">Probability</span>
                    <span className="text-sm font-medium">{risk.probabilityScore}%</span>
                  </div>
                  <CustomProgress 
                    value={risk.probabilityScore} 
                    className="h-2 bg-muted/40" 
                    indicatorClassName={risk.probabilityScore > 80 ? "bg-destructive" : "bg-warning"} 
                  />
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">Suggested Actions:</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    {risk.suggestedActions.map((action, j) => (
                      <li key={j} className="text-sm text-foreground">{action}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ActivityInsights;
