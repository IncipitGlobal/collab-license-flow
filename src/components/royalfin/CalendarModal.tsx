import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  DollarSign, 
  Building2, 
  AlertTriangle,
  CheckCircle,
  Filter
} from 'lucide-react';

interface CalendarModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CalendarModal: React.FC<CalendarModalProps> = ({ open, onOpenChange }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [viewType, setViewType] = useState<'month' | 'week' | 'agenda'>('month');

  const mockPayments = [
    {
      id: 'PAY-001',
      date: '2025-06-15',
      title: 'Sports Brand Inc.',
      amount: '$42,780',
      status: 'scheduled',
      type: 'royalty'
    },
    {
      id: 'PAY-002',
      date: '2025-06-20',
      title: 'Entertainment Group',
      amount: '$28,450',
      status: 'pending',
      type: 'royalty'
    },
    {
      id: 'PAY-003',
      date: '2025-06-30',
      title: 'Character Design Co.',
      amount: '$15,780',
      status: 'scheduled',
      type: 'minimum_guarantee'
    },
    {
      id: 'PAY-004',
      date: '2025-06-05',
      title: 'Digital Content Inc.',
      amount: '$38,200',
      status: 'overdue',
      type: 'royalty'
    },
    {
      id: 'PAY-005',
      date: '2025-06-25',
      title: 'Gaming Studio LLC',
      amount: '$52,100',
      status: 'scheduled',
      type: 'revenue_share'
    }
  ];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const days = [];
    
    // Previous month's trailing days
    for (let i = startingDay - 1; i >= 0; i--) {
      const prevDate = new Date(year, month, -i);
      days.push({ date: prevDate, isCurrentMonth: false });
    }
    
    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      days.push({ date, isCurrentMonth: true });
    }
    
    // Next month's leading days
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      const nextDate = new Date(year, month + 1, day);
      days.push({ date: nextDate, isCurrentMonth: false });
    }
    
    return days;
  };

  const getPaymentsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return mockPayments.filter(payment => payment.date === dateStr);
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentMonth(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + (direction === 'next' ? 1 : -1));
      return newDate;
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-info/10 text-info';
      case 'pending': return 'bg-warning/10 text-warning';
      case 'overdue': return 'bg-destructive/10 text-destructive';
      case 'completed': return 'bg-success/10 text-success';
      default: return 'bg-muted/40 text-foreground';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'royalty': return <DollarSign className="h-3 w-3" />;
      case 'minimum_guarantee': return <CheckCircle className="h-3 w-3" />;
      case 'revenue_share': return <Building2 className="h-3 w-3" />;
      default: return <Clock className="h-3 w-3" />;
    }
  };

  const renderMonthView = () => {
    const days = getDaysInMonth(currentMonth);
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
      <div className="space-y-4">
        {/* Month Navigation */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">
            {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h3>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => navigateMonth('prev')}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => navigateMonth('next')}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Week Day Headers */}
          {weekDays.map(day => (
            <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
              {day}
            </div>
          ))}
          
          {/* Calendar Days */}
          {days.map((day, index) => {
            const payments = getPaymentsForDate(day.date);
            const isToday = day.date.toDateString() === new Date().toDateString();
            
            return (
              <div
                key={index}
                className={`min-h-[80px] p-1 border border-border ${
                  day.isCurrentMonth ? 'bg-background' : 'bg-muted/30'
                } ${isToday ? 'ring-2 ring-primary' : ''}`}
              >
                <div className={`text-sm ${
                  day.isCurrentMonth ? 'text-foreground' : 'text-muted-foreground'
                } ${isToday ? 'font-bold' : ''}`}>
                  {day.date.getDate()}
                </div>
                
                {payments.length > 0 && (
                  <div className="space-y-1 mt-1">
                    {payments.slice(0, 2).map(payment => (
                      <div
                        key={payment.id}
                        className={`text-xs p-1 rounded ${getStatusColor(payment.status)} truncate`}
                      >
                        {payment.title}
                      </div>
                    ))}
                    {payments.length > 2 && (
                      <div className="text-xs text-muted-foreground">
                        +{payments.length - 2} more
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderAgendaView = () => {
    const sortedPayments = [...mockPayments].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Payment Agenda</h3>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>
        
        <div className="space-y-3">
          {sortedPayments.map(payment => (
            <div key={payment.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    {getTypeIcon(payment.type)}
                    <span className="font-medium">{payment.title}</span>
                  </div>
                  <Badge variant="outline" className={getStatusColor(payment.status)}>
                    {payment.status}
                  </Badge>
                </div>
                <div className="text-right">
                  <div className="font-semibold">{payment.amount}</div>
                  <div className="text-sm text-muted-foreground">
                    {new Date(payment.date).toLocaleDateString()}
                  </div>
                </div>
              </div>
              
              {payment.status === 'overdue' && (
                <div className="mt-3 flex items-center gap-2 text-destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <span className="text-sm">Payment overdue - requires immediate attention</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Payment Calendar
          </DialogTitle>
          <DialogDescription>
            View and manage upcoming royalty payments and schedules
          </DialogDescription>
        </DialogHeader>

        <Tabs value={viewType} onValueChange={(value) => setViewType(value as any)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="month">Month View</TabsTrigger>
            <TabsTrigger value="week">Week View</TabsTrigger>
            <TabsTrigger value="agenda">Agenda View</TabsTrigger>
          </TabsList>

          <TabsContent value="month" className="mt-6">
            {renderMonthView()}
          </TabsContent>

          <TabsContent value="week" className="mt-6">
            <div className="text-center py-8 text-muted-foreground">
              Week view functionality coming soon
            </div>
          </TabsContent>

          <TabsContent value="agenda" className="mt-6">
            {renderAgendaView()}
          </TabsContent>
        </Tabs>

        <div className="flex justify-between items-center pt-4 border-t">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-info rounded"></div>
              <span>Scheduled</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-warning rounded"></div>
              <span>Pending</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-destructive rounded"></div>
              <span>Overdue</span>
            </div>
          </div>
          <Button onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};