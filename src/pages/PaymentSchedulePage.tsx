import React from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, DollarSign, Clock } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const PaymentSchedulePage = () => {
  const navigate = useNavigate();

  const upcomingPayments = [
    {
      id: 'PAY-001',
      agreement: 'Movie Merchandise Deal',
      amount: '$24,500',
      dueDate: 'June 1, 2025',
      status: 'Scheduled',
      recipient: 'ABC Studios'
    },
    {
      id: 'PAY-002',
      agreement: 'Sports Brand Partnership',
      amount: '$18,750',
      dueDate: 'June 5, 2025',
      status: 'Pending Approval',
      recipient: 'XYZ Sports'
    },
    {
      id: 'PAY-003',
      agreement: 'Digital Content License',
      amount: '$32,400',
      dueDate: 'June 10, 2025',
      status: 'Scheduled',
      recipient: 'Digital Media Group'
    },
    {
      id: 'PAY-004',
      agreement: 'Character Rights Deal',
      amount: '$41,200',
      dueDate: 'June 15, 2025',
      status: 'Under Review',
      recipient: 'Entertainment Inc'
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Scheduled':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">{status}</Badge>;
      case 'Pending Approval':
        return <Badge className="bg-amber-100 text-amber-800 border-amber-200">{status}</Badge>;
      case 'Under Review':
        return <Badge className="bg-purple-100 text-purple-800 border-purple-200">{status}</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <Button
            variant="ghost"
            onClick={() => navigate('/royalfin')}
            className="mb-4"
          >
            <ArrowLeft size={18} className="mr-2" />
            Back to RoyalFin
          </Button>
          <h1 className="text-2xl font-bold">Payment Schedule</h1>
          <p className="text-gray-500">View and manage upcoming royalty payments</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center">
                <DollarSign className="mr-2 h-4 w-4" />
                Total Scheduled
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$116,850</div>
              <div className="text-xs text-gray-500 mt-1">4 payments this month</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center">
                <Clock className="mr-2 h-4 w-4" />
                Next Payment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">June 1</div>
              <div className="text-xs text-gray-500 mt-1">7 days remaining</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center">
                <Calendar className="mr-2 h-4 w-4" />
                Active Agreements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <div className="text-xs text-gray-500 mt-1">With scheduled payments</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Payments</CardTitle>
            <CardDescription>Payments scheduled for the next 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Payment ID</TableHead>
                  <TableHead>Agreement</TableHead>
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
                    <TableCell className="font-medium">{payment.id}</TableCell>
                    <TableCell>{payment.agreement}</TableCell>
                    <TableCell>{payment.recipient}</TableCell>
                    <TableCell>{payment.amount}</TableCell>
                    <TableCell>{payment.dueDate}</TableCell>
                    <TableCell>{getStatusBadge(payment.status)}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">View Details</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default PaymentSchedulePage;
