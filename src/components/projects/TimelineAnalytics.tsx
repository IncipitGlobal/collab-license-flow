
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, ChartGantt } from 'lucide-react';

interface TimelineAnalyticsProps {
  projectId: number;
}

// Custom component to render Gantt bars
const GanttBar = ({ 
  task, 
  startDate, 
  dueDate, 
  status, 
  delay = 0,
  totalDays,
  startOfChart 
}: { 
  task: string; 
  startDate: string; 
  dueDate: string; 
  status: 'completed' | 'inProgress' | 'delayed' | 'notStarted';
  delay?: number;
  totalDays: number;
  startOfChart: Date;
}) => {
  const start = new Date(startDate);
  const due = new Date(dueDate);
  
  // Calculate positions
  const startPos = Math.max(0, (start.getTime() - startOfChart.getTime()) / (1000 * 60 * 60 * 24));
  const duration = Math.max(1, (due.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  
  const startPercent = (startPos / totalDays) * 100;
  const widthPercent = (duration / totalDays) * 100;
  
  // Determine colors based on status
  const getBarColor = () => {
    switch(status) {
      case 'completed': return 'bg-success';
      case 'inProgress': return 'bg-brand-purple';
      case 'delayed': return 'bg-destructive';
      case 'notStarted': return 'bg-muted';
      default: return 'bg-muted';
    }
  };
  
  return (
    <div className="h-10 flex items-center mb-2 relative">
      <div className="w-1/4 pr-4 text-sm font-medium text-right">{task}</div>
      <div className="w-3/4 bg-muted/40 h-6 rounded-md relative">
        <div 
          className={`absolute h-full rounded-md ${getBarColor()}`}
          style={{ 
            left: `${startPercent}%`, 
            width: `${widthPercent}%`,
            minWidth: '10px'
          }}
        >
          {delay > 0 && (
            <div className="absolute top-0 right-0 transform translate-x-full -translate-y-1/2 whitespace-nowrap">
              <Badge className="bg-destructive/10 text-destructive text-xs">+{delay} days</Badge>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const TimelineAnalytics: React.FC<TimelineAnalyticsProps> = ({ projectId }) => {
  const [view, setView] = useState<'gantt' | 'timeline'>('gantt');
  
  // Mock timeline data
  const timelineData = [
    { 
      id: 1,
      task: 'Project Kickoff', 
      startDate: '2025-01-15', 
      dueDate: '2025-01-20', 
      status: 'completed' as const,
      delay: 0
    },
    { 
      id: 2,
      task: 'Requirements Gathering', 
      startDate: '2025-01-20', 
      dueDate: '2025-02-10', 
      status: 'completed' as const,
      delay: 0
    },
    { 
      id: 3,
      task: 'Contract Drafting', 
      startDate: '2025-02-10', 
      dueDate: '2025-03-15', 
      status: 'completed' as const,
      delay: 0
    },
    { 
      id: 4,
      task: 'Legal Review', 
      startDate: '2025-03-15', 
      dueDate: '2025-04-05', 
      status: 'inProgress' as const,
      delay: 5
    },
    { 
      id: 5,
      task: 'Stakeholder Approval', 
      startDate: '2025-04-05', 
      dueDate: '2025-04-20', 
      status: 'delayed' as const,
      delay: 10
    },
    { 
      id: 6,
      task: 'Contract Signing', 
      startDate: '2025-04-20', 
      dueDate: '2025-05-05', 
      status: 'notStarted' as const,
      delay: 0
    },
    { 
      id: 7,
      task: 'Implementation', 
      startDate: '2025-05-05', 
      dueDate: '2025-06-15', 
      status: 'notStarted' as const,
      delay: 0
    },
    { 
      id: 8,
      task: 'Project Closure', 
      startDate: '2025-06-15', 
      dueDate: '2025-06-30', 
      status: 'notStarted' as const,
      delay: 0
    }
  ];

  // Calculate chart metrics
  const startOfChart = new Date('2025-01-15');
  const endOfChart = new Date('2025-06-30');
  const totalDays = (endOfChart.getTime() - startOfChart.getTime()) / (1000 * 60 * 60 * 24);

  // Generate month markers for the timeline
  const generateMonthMarkers = () => {
    const months = [];
    const currentDate = new Date(startOfChart);
    while (currentDate <= endOfChart) {
      months.push({
        month: currentDate.toLocaleDateString('en-US', { month: 'short' }),
        year: currentDate.getFullYear(),
        position: ((currentDate.getTime() - startOfChart.getTime()) / (1000 * 60 * 60 * 24) / totalDays) * 100
      });
      
      // Move to next month
      currentDate.setMonth(currentDate.getMonth() + 1);
    }
    return months;
  };

  const monthMarkers = generateMonthMarkers();

  // Count tasks by status
  const statusCounts = timelineData.reduce((acc, task) => {
    acc[task.status] = (acc[task.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Count delayed days
  const totalDelayedDays = timelineData.reduce((sum, task) => sum + task.delay, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Timeline Analytics</h2>
          <p className="text-muted-foreground">Visualize project schedule and identify delays</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant={view === 'gantt' ? 'default' : 'outline'} 
            className={view === 'gantt' ? 'bg-brand-purple hover:bg-brand-dark-purple' : ''}
            onClick={() => setView('gantt')}
          >
            <ChartGantt size={16} className="mr-2" />
            Gantt View
          </Button>
          <Button 
            variant={view === 'timeline' ? 'default' : 'outline'}
            className={view === 'timeline' ? 'bg-brand-purple hover:bg-brand-dark-purple' : ''}
            onClick={() => setView('timeline')}
          >
            <Calendar size={16} className="mr-2" />
            Timeline View
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex flex-col items-center justify-center">
            <div className="h-8 w-8 rounded-full bg-success/10 flex items-center justify-center mb-2">
              <div className="h-3 w-3 rounded-full bg-success"></div>
            </div>
            <p className="text-xs text-foreground">Completed</p>
            <p className="font-medium">{statusCounts.completed || 0} Tasks</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex flex-col items-center justify-center">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center mb-2">
              <div className="h-3 w-3 rounded-full bg-brand-purple"></div>
            </div>
            <p className="text-xs text-foreground">In Progress</p>
            <p className="font-medium">{statusCounts.inProgress || 0} Tasks</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex flex-col items-center justify-center">
            <div className="h-8 w-8 rounded-full bg-destructive/10 flex items-center justify-center mb-2">
              <div className="h-3 w-3 rounded-full bg-destructive"></div>
            </div>
            <p className="text-xs text-foreground">Delayed</p>
            <p className="font-medium">{statusCounts.delayed || 0} Tasks</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex flex-col items-center justify-center">
            <div className="h-8 w-8 rounded-full bg-warning/10 flex items-center justify-center mb-2">
              <span className="font-medium text-warning">{totalDelayedDays}</span>
            </div>
            <p className="text-xs text-foreground">Total Delay</p>
            <p className="font-medium">Days</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Project Schedule</CardTitle>
          <CardDescription>
            {view === 'gantt' 
              ? 'Gantt chart showing task timeline and dependencies' 
              : 'Timeline view of project milestones and tasks'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Month markers at the top */}
          <div className="w-3/4 ml-auto mb-2 flex relative h-6">
            {monthMarkers.map((marker, i) => (
              <div 
                key={i} 
                className="absolute text-xs text-foreground"
                style={{ left: `${marker.position}%` }}
              >
                {marker.month}
              </div>
            ))}
          </div>
          
          {/* Timeline/Gantt chart */}
          <div className="mb-6">
            {timelineData.map((task) => (
              <GanttBar 
                key={task.id}
                task={task.task}
                startDate={task.startDate}
                dueDate={task.dueDate}
                status={task.status}
                delay={task.delay}
                totalDays={totalDays}
                startOfChart={startOfChart}
              />
            ))}
          </div>
          
          {/* Legend */}
          <div className="flex gap-4 justify-center border-t pt-3">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-success rounded-sm"></div>
              <span className="text-xs text-foreground">Completed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-brand-purple rounded-sm"></div>
              <span className="text-xs text-foreground">In Progress</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-destructive rounded-sm"></div>
              <span className="text-xs text-foreground">Delayed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-muted rounded-sm"></div>
              <span className="text-xs text-foreground">Not Started</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Delayed Tasks</CardTitle>
          <CardDescription>Tasks that require immediate attention</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {timelineData.filter(task => task.delay > 0).map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 rounded-md bg-muted/40 border-l-4 border-destructive/40">
                <div>
                  <h4 className="font-medium">{task.task}</h4>
                  <div className="flex items-center gap-3 text-sm text-foreground">
                    <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                    <Badge className="bg-destructive/10 text-destructive">{task.delay} days overdue</Badge>
                  </div>
                </div>
                <Button variant="outline" size="sm">Resolve</Button>
              </div>
            ))}
            {timelineData.filter(task => task.delay > 0).length === 0 && (
              <p className="text-center text-foreground py-4">No delayed tasks found.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TimelineAnalytics;
