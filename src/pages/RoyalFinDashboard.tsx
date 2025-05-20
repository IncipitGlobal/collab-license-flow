
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from '@/components/ui/card';
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BarChart3,
  ArrowUp,
  ArrowDown,
  ChevronRight,
  DollarSign,
  Calendar,
  CreditCard,
  FileText,
  ArrowUpRight,
  ArrowDownRight,
  BarChart,
  PieChart
} from 'lucide-react';

const RoyalFinDashboard = () => {
  const navigate = useNavigate();
  
  const financialStats = [
    {
      title: "Total Royalties YTD",
      amount: "$742,580",
      trend: "up",
      percentage: "12.4%",
      period: "vs. last year"
    },
    {
      title: "Total Revenue YTD",
      amount: "$2.45M",
      trend: "up",
      percentage: "8.7%",
      period: "vs. last year"
    },
    {
      title: "Outstanding Payments",
      amount: "$186,450",
      trend: "down",
      percentage: "5.2%",
      period: "vs. last quarter"
    },
    {
      title: "Avg. Payment Time",
      amount: "18 days",
      trend: "down",
      percentage: "3 days",
      period: "improvement"
    },
  ];
  
  const upcomingPayments = [
    {
      id: "PAY-001",
      recipient: "Sports Brand Inc.",
      amount: "$42,780",
      due: "June 15, 2025",
      status: "Scheduled"
    },
    {
      id: "PAY-002",
      recipient: "Entertainment Group",
      amount: "$28,450",
      due: "June 20, 2025",
      status: "Pending"
    },
    {
      id: "PAY-003",
      recipient: "Character Design Co.",
      amount: "$15,780",
      due: "June 30, 2025",
      status: "Scheduled"
    },
  ];
  
  const recentTransactions = [
    {
      id: "TXN-001",
      type: "Payment",
      description: "Royalty Payment - Q1 Sports",
      amount: "$38,450",
      date: "May 15, 2025",
    },
    {
      id: "TXN-002",
      type: "Invoice",
      description: "Digital Content License",
      amount: "$24,780",
      date: "May 12, 2025",
    },
    {
      id: "TXN-003",
      type: "Payment",
      description: "Minimum Guarantee - Characters",
      amount: "$50,000",
      date: "May 10, 2025",
    },
  ];
  
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">RoyalFin Dashboard</h1>
          <p className="text-gray-500">Financial overview and key metrics</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            View Calendar
          </Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple">
            <FileText className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
        </div>
      </div>
      
      {/* Key Financial Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {financialStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.amount}</div>
              <div className="text-xs text-muted-foreground mt-1 flex items-center">
                {stat.trend === "up" ? (
                  <ArrowUp className="mr-1 h-4 w-4 text-green-500" />
                ) : (
                  <ArrowDown className="mr-1 h-4 w-4 text-red-500" />
                )}
                <span className={stat.trend === "up" ? "text-green-500 font-medium" : "text-red-500 font-medium"}>
                  {stat.percentage}
                </span>
                <span className="ml-1">{stat.period}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Revenue vs Royalties Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue vs Royalties</CardTitle>
              <CardDescription>
                Comparison of total revenue and royalty payments over time
              </CardDescription>
            </CardHeader>
            <CardContent className="h-80 flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="mx-auto h-16 w-16 text-gray-300" />
                <p className="mt-4 text-gray-500">
                  Interactive revenue and royalty chart will be displayed here
                </p>
              </div>
            </CardContent>
          </Card>
          
          {/* Upcoming Payments */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Upcoming Payments</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Recipient</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {upcomingPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>{payment.id}</TableCell>
                      <TableCell className="font-medium">{payment.recipient}</TableCell>
                      <TableCell>{payment.amount}</TableCell>
                      <TableCell>{payment.due}</TableCell>
                      <TableCell>
                        <span 
                          className={`px-2 py-1 rounded text-xs ${
                            payment.status === 'Scheduled' 
                              ? 'bg-blue-100 text-blue-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {payment.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" onClick={() => navigate('/royalfin/payments')}>
                          Details
                          <ChevronRight className="ml-1 h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
        
        {/* Right Column */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full justify-start" onClick={() => navigate('/royalfin/payments/new')}>
                <CreditCard className="mr-2 h-4 w-4" />
                Process New Payment
              </Button>
              <Button className="w-full justify-start" variant="outline" onClick={() => navigate('/royalfin')}>
                <FileText className="mr-2 h-4 w-4" />
                Generate Statement
              </Button>
              <Button className="w-full justify-start" variant="outline" onClick={() => navigate('/royalfin')}>
                <DollarSign className="mr-2 h-4 w-4" />
                Record Revenue
              </Button>
              <Button className="w-full justify-start" variant="outline" onClick={() => navigate('/royalfin')}>
                <BarChart className="mr-2 h-4 w-4" />
                View Analytics
              </Button>
            </CardContent>
          </Card>
          
          {/* Royalty Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Royalty Distribution</CardTitle>
              <CardDescription>By agreement type</CardDescription>
            </CardHeader>
            <CardContent className="h-60 flex items-center justify-center">
              <div className="text-center">
                <PieChart className="mx-auto h-16 w-16 text-gray-300" />
                <p className="mt-2 text-gray-500">
                  Distribution chart will be displayed here
                </p>
              </div>
            </CardContent>
          </Card>
          
          {/* Recent Transactions */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((txn) => (
                  <div key={txn.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium">{txn.description}</p>
                      <div className="flex items-center text-sm text-gray-500">
                        {txn.type === "Payment" ? (
                          <ArrowUpRight className="mr-1 h-3 w-3 text-green-500" />
                        ) : (
                          <ArrowDownRight className="mr-1 h-3 w-3 text-blue-500" />
                        )}
                        {txn.type} • {txn.date}
                      </div>
                    </div>
                    <div>
                      <span className="font-medium">{txn.amount}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default RoyalFinDashboard;
