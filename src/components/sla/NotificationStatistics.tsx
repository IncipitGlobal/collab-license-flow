import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, CheckCircle, XCircle, RefreshCw, Clock, TrendingUp, Mail, Webhook
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface DeliveryStats {
  total: number;
  delivered: number;
  failed: number;
  pending: number;
  retrying: number;
}

interface DailyStats {
  date: string;
  delivered: number;
  failed: number;
  retrying: number;
}

export const NotificationStatistics: React.FC = () => {
  const [stats, setStats] = useState<DeliveryStats>({ total: 0, delivered: 0, failed: 0, pending: 0, retrying: 0 });
  const [dailyStats, setDailyStats] = useState<DailyStats[]>([]);
  const [channelStats, setChannelStats] = useState<{ email: DeliveryStats; webhook: DeliveryStats }>({
    email: { total: 0, delivered: 0, failed: 0, pending: 0, retrying: 0 },
    webhook: { total: 0, delivered: 0, failed: 0, pending: 0, retrying: 0 }
  });
  const [isLoading, setIsLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('7d');
  const hasFetched = useRef(false);

  const fetchStats = useCallback(async () => {
    if (hasFetched.current) return;
    hasFetched.current = true;
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setIsLoading(false);
        return;
      }

      // Calculate date range
      const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      // Fetch notification delivery data
      const { data: deliveries, error } = await supabase
        .from('notification_delivery')
        .select(`
          *,
          notification_history!inner(user_id)
        `)
        .eq('notification_history.user_id', user.id)
        .gte('created_at', startDate.toISOString());

      if (error) {
        console.error('Error fetching delivery stats:', error);
        setIsLoading(false);
        return;
      }

      // Calculate overall stats
      const overall: DeliveryStats = {
        total: deliveries?.length || 0,
        delivered: deliveries?.filter(d => d.status === 'delivered').length || 0,
        failed: deliveries?.filter(d => d.status === 'failed').length || 0,
        pending: deliveries?.filter(d => d.status === 'pending').length || 0,
        retrying: deliveries?.filter(d => d.status === 'retrying').length || 0
      };
      setStats(overall);

      // Calculate channel-specific stats
      const emailDeliveries = deliveries?.filter(d => d.channel === 'email') || [];
      const webhookDeliveries = deliveries?.filter(d => d.channel === 'webhook') || [];

      setChannelStats({
        email: {
          total: emailDeliveries.length,
          delivered: emailDeliveries.filter(d => d.status === 'delivered').length,
          failed: emailDeliveries.filter(d => d.status === 'failed').length,
          pending: emailDeliveries.filter(d => d.status === 'pending').length,
          retrying: emailDeliveries.filter(d => d.status === 'retrying').length
        },
        webhook: {
          total: webhookDeliveries.length,
          delivered: webhookDeliveries.filter(d => d.status === 'delivered').length,
          failed: webhookDeliveries.filter(d => d.status === 'failed').length,
          pending: webhookDeliveries.filter(d => d.status === 'pending').length,
          retrying: webhookDeliveries.filter(d => d.status === 'retrying').length
        }
      });

      // Calculate daily stats for chart
      const dailyMap = new Map<string, DailyStats>();
      for (let i = 0; i < days; i++) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        dailyMap.set(dateStr, { date: dateStr, delivered: 0, failed: 0, retrying: 0 });
      }

      deliveries?.forEach(d => {
        const dateStr = new Date(d.created_at).toISOString().split('T')[0];
        const day = dailyMap.get(dateStr);
        if (day) {
          if (d.status === 'delivered') day.delivered++;
          else if (d.status === 'failed') day.failed++;
          else if (d.status === 'retrying') day.retrying++;
        }
      });

      setDailyStats(Array.from(dailyMap.values()).reverse().slice(-7));
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setIsLoading(false);
    }
  }, [timeRange]);

  useEffect(() => {
    hasFetched.current = false;
    fetchStats();
  }, [fetchStats, timeRange]);

  const getSuccessRate = (delivered: number, total: number) => {
    if (total === 0) return '0%';
    return `${Math.round((delivered / total) * 100)}%`;
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <RefreshCw className="w-6 h-6 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Notification Delivery Statistics
              </CardTitle>
              <CardDescription>
                Track delivery success rates and retry metrics
              </CardDescription>
            </div>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-[120px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          {/* Overall Stats */}
          <div className="grid grid-cols-5 gap-4 mb-6">
            <Card className="bg-accent/20">
              <CardContent className="pt-4 text-center">
                <div className="text-2xl font-bold">{stats.total}</div>
                <div className="text-xs text-muted-foreground">Total</div>
              </CardContent>
            </Card>
            <Card className="bg-green-500/10 border-green-500/20">
              <CardContent className="pt-4 text-center">
                <div className="text-2xl font-bold text-green-600">{stats.delivered}</div>
                <div className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                  <CheckCircle className="w-3 h-3" /> Delivered
                </div>
              </CardContent>
            </Card>
            <Card className="bg-red-500/10 border-red-500/20">
              <CardContent className="pt-4 text-center">
                <div className="text-2xl font-bold text-red-600">{stats.failed}</div>
                <div className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                  <XCircle className="w-3 h-3" /> Failed
                </div>
              </CardContent>
            </Card>
            <Card className="bg-amber-500/10 border-amber-500/20">
              <CardContent className="pt-4 text-center">
                <div className="text-2xl font-bold text-amber-600">{stats.retrying}</div>
                <div className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                  <RefreshCw className="w-3 h-3" /> Retrying
                </div>
              </CardContent>
            </Card>
            <Card className="bg-blue-500/10 border-blue-500/20">
              <CardContent className="pt-4 text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {getSuccessRate(stats.delivered, stats.total)}
                </div>
                <div className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                  <TrendingUp className="w-3 h-3" /> Success Rate
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Daily Chart */}
          {dailyStats.length > 0 && (
            <div className="h-64 mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyStats}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis 
                    dataKey="date" 
                    tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    className="text-xs"
                  />
                  <YAxis className="text-xs" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="delivered" fill="hsl(142, 76%, 36%)" name="Delivered" />
                  <Bar dataKey="failed" fill="hsl(0, 84%, 60%)" name="Failed" />
                  <Bar dataKey="retrying" fill="hsl(45, 93%, 47%)" name="Retrying" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Channel Breakdown */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-accent/10">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-3">
                  <Mail className="w-4 h-4" />
                  <span className="font-medium">Email Notifications</span>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center text-sm">
                  <div>
                    <div className="font-semibold">{channelStats.email.total}</div>
                    <div className="text-xs text-muted-foreground">Total</div>
                  </div>
                  <div>
                    <div className="font-semibold text-green-600">{channelStats.email.delivered}</div>
                    <div className="text-xs text-muted-foreground">Delivered</div>
                  </div>
                  <div>
                    <div className="font-semibold text-red-600">{channelStats.email.failed}</div>
                    <div className="text-xs text-muted-foreground">Failed</div>
                  </div>
                  <div>
                    <div className="font-semibold text-blue-600">
                      {getSuccessRate(channelStats.email.delivered, channelStats.email.total)}
                    </div>
                    <div className="text-xs text-muted-foreground">Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-accent/10">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-3">
                  <Webhook className="w-4 h-4" />
                  <span className="font-medium">Webhook Notifications</span>
                </div>
                <div className="grid grid-cols-4 gap-2 text-center text-sm">
                  <div>
                    <div className="font-semibold">{channelStats.webhook.total}</div>
                    <div className="text-xs text-muted-foreground">Total</div>
                  </div>
                  <div>
                    <div className="font-semibold text-green-600">{channelStats.webhook.delivered}</div>
                    <div className="text-xs text-muted-foreground">Delivered</div>
                  </div>
                  <div>
                    <div className="font-semibold text-red-600">{channelStats.webhook.failed}</div>
                    <div className="text-xs text-muted-foreground">Failed</div>
                  </div>
                  <div>
                    <div className="font-semibold text-blue-600">
                      {getSuccessRate(channelStats.webhook.delivered, channelStats.webhook.total)}
                    </div>
                    <div className="text-xs text-muted-foreground">Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
