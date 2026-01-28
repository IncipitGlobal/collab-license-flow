
import React, { useState } from 'react';
import MainLayout from '@/components/MainLayout';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardFooter 
} from '@/components/ui/card';
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CreditCard,
  Filter,
  Search,
  Clock,
  ArrowUp,
  ArrowDown,
  Download,
  CheckCircle,
  AlertCircle,
  MoreHorizontal,
  Eye,
  Calendar,
  DollarSign
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  PaymentScheduleModal,
  ProcessPaymentModal,
  PaymentFilterModal,
  PaymentDateRangeModal,
  PaymentViewModal,
  PaymentActionsMenu
} from '@/components/royalfin/PaymentModals';

interface Payment {
  id: string;
  recipient: string;
  agreement: string;
  amount: string;
  date: string;
  status: string;
  method: string;
}

const RoyalFinPayments = () => {
  const [activeTab, setActiveTab] = useState('incoming');
  const { toast } = useToast();
  
  // Modal states
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showProcessModal, setShowProcessModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showDateRangeModal, setShowDateRangeModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  
  // Mock data for payments
  const incomingPayments: Payment[] = [
    {
      id: "IN-001",
      recipient: "Sports Brand Inc.",
      agreement: "Merchandise Licensing",
      amount: "$42,780",
      date: "Jun 15, 2025",
      status: "Scheduled",
      method: "Bank Transfer"
    },
    {
      id: "IN-002",
      recipient: "Entertainment Group",
      agreement: "Character Licensing",
      amount: "$28,450",
      date: "Jun 20, 2025",
      status: "Pending",
      method: "Wire Transfer"
    },
    {
      id: "IN-003",
      recipient: "Digital Media Co.",
      agreement: "Digital Content",
      amount: "$15,780",
      date: "Jun 30, 2025",
      status: "Scheduled",
      method: "ACH"
    },
    {
      id: "IN-004",
      recipient: "Toy Manufacturer",
      agreement: "Product Licensing",
      amount: "$32,500",
      date: "Jul 5, 2025",
      status: "Processing",
      method: "Bank Transfer"
    },
    {
      id: "IN-005",
      recipient: "Game Developer",
      agreement: "Game Integration",
      amount: "$18,900",
      date: "Jul 10, 2025",
      status: "Draft",
      method: "Wire Transfer"
    }
  ];

  const outgoingPayments: Payment[] = [
    {
      id: "OUT-001",
      recipient: "Creator Partners LLC",
      agreement: "Revenue Share",
      amount: "$18,450",
      date: "Jun 10, 2025",
      status: "Scheduled",
      method: "Bank Transfer"
    },
    {
      id: "OUT-002",
      recipient: "Rights Management Inc.",
      agreement: "Rights Fee",
      amount: "$12,780",
      date: "Jun 15, 2025",
      status: "Processing",
      method: "Wire Transfer"
    },
    {
      id: "OUT-003",
      recipient: "Artist Collective",
      agreement: "Royalty Share",
      amount: "$7,820",
      date: "Jun 25, 2025",
      status: "Pending",
      method: "ACH"
    }
  ];

  const historyPayments: Payment[] = [
    {
      id: "HIST-001",
      recipient: "Sports Brand Inc.",
      agreement: "Merchandise Licensing",
      amount: "$38,450",
      date: "May 15, 2025",
      status: "Completed",
      method: "Bank Transfer"
    },
    {
      id: "HIST-002",
      recipient: "Rights Management Inc.",
      agreement: "Rights Fee",
      amount: "$10,520",
      date: "May 10, 2025",
      status: "Completed",
      method: "Wire Transfer"
    },
    {
      id: "HIST-003",
      recipient: "Creator Partners LLC",
      agreement: "Revenue Share",
      amount: "$15,780",
      date: "May 5, 2025",
      status: "Completed",
      method: "ACH"
    },
    {
      id: "HIST-004",
      recipient: "Entertainment Group",
      agreement: "Character Licensing",
      amount: "$24,650",
      date: "Apr 20, 2025",
      status: "Completed",
      method: "Bank Transfer"
    }
  ];
  
  const handleViewPayment = (payment: Payment) => {
    setSelectedPayment(payment);
    setShowViewModal(true);
  };

  const handleProcessPayment = (paymentId: string) => {
    setShowProcessModal(true);
  };
  
  const handleDownloadReceipt = (paymentId: string) => {
    toast({
      title: "Downloading Receipt",
      description: `Receipt for payment ${paymentId} is being downloaded.`
    });
  };

  const handleEditPayment = (paymentId: string) => {
    toast({
      title: "Edit Payment",
      description: `Opening payment editor for ${paymentId}`
    });
  };

  const handleCancelPayment = (paymentId: string) => {
    toast({
      title: "Cancel Payment",
      description: `Payment ${paymentId} has been cancelled`,
      variant: "destructive"
    });
  };
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Scheduled':
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">{status}</Badge>;
      case 'Pending':
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">{status}</Badge>;
      case 'Processing':
        return <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">{status}</Badge>;
      case 'Completed':
        return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">{status}</Badge>;
      case 'Draft':
        return <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">{status}</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };
  
  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Payments</h1>
          <p className="text-gray-500">Manage incoming and outgoing payments</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowScheduleModal(true)}>
            <Calendar className="mr-2 h-4 w-4" />
            Payment Schedule
          </Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple" onClick={() => setShowProcessModal(true)}>
            <CreditCard className="mr-2 h-4 w-4" />
            Process Payment
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Incoming (Due)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$138,410</div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center">
              <Clock className="mr-1 h-4 w-4 text-yellow-500" />
              <span>Next 30 days</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Outgoing (Due)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$39,050</div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center">
              <Clock className="mr-1 h-4 w-4 text-blue-500" />
              <span>Next 30 days</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Payment Success Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98.7%</div>
            <div className="text-xs text-muted-foreground mt-1 flex items-center">
              <ArrowUp className="mr-1 h-4 w-4 text-green-500" />
              <span className="text-green-500 font-medium">1.2%</span>
              <span className="ml-1">from last quarter</span>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex relative flex-1">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input 
                placeholder="Search payments..." 
                className="pl-8 flex-1"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setShowFilterModal(true)}>
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" onClick={() => setShowDateRangeModal(true)}>
                <Calendar className="mr-2 h-4 w-4" />
                Date Range
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="incoming">Incoming Payments</TabsTrigger>
          <TabsTrigger value="outgoing">Outgoing Payments</TabsTrigger>
          <TabsTrigger value="history">Payment History</TabsTrigger>
        </TabsList>
        
        <TabsContent value="incoming" className="pt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Upcoming Incoming Payments</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Recipient</TableHead>
                    <TableHead>Agreement</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {incomingPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>{payment.id}</TableCell>
                      <TableCell className="font-medium">{payment.recipient}</TableCell>
                      <TableCell>{payment.agreement}</TableCell>
                      <TableCell>{payment.amount}</TableCell>
                      <TableCell>{payment.date}</TableCell>
                      <TableCell>{getStatusBadge(payment.status)}</TableCell>
                      <TableCell>{payment.method}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => handleViewPayment(payment)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <PaymentActionsMenu
                            paymentId={payment.id}
                            paymentStatus={payment.status}
                            onView={() => handleViewPayment(payment)}
                            onEdit={() => handleEditPayment(payment.id)}
                            onProcess={() => handleProcessPayment(payment.id)}
                            onCancel={() => handleCancelPayment(payment.id)}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="outgoing" className="pt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Upcoming Outgoing Payments</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Recipient</TableHead>
                    <TableHead>Agreement</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {outgoingPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>{payment.id}</TableCell>
                      <TableCell className="font-medium">{payment.recipient}</TableCell>
                      <TableCell>{payment.agreement}</TableCell>
                      <TableCell>{payment.amount}</TableCell>
                      <TableCell>{payment.date}</TableCell>
                      <TableCell>{getStatusBadge(payment.status)}</TableCell>
                      <TableCell>{payment.method}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => handleViewPayment(payment)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <PaymentActionsMenu
                            paymentId={payment.id}
                            paymentStatus={payment.status}
                            onView={() => handleViewPayment(payment)}
                            onEdit={() => handleEditPayment(payment.id)}
                            onProcess={() => handleProcessPayment(payment.id)}
                            onCancel={() => handleCancelPayment(payment.id)}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="history" className="pt-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Payment History</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Recipient</TableHead>
                    <TableHead>Agreement</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {historyPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>{payment.id}</TableCell>
                      <TableCell className="font-medium">{payment.recipient}</TableCell>
                      <TableCell>{payment.agreement}</TableCell>
                      <TableCell>{payment.amount}</TableCell>
                      <TableCell>{payment.date}</TableCell>
                      <TableCell>{getStatusBadge(payment.status)}</TableCell>
                      <TableCell>{payment.method}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => handleViewPayment(payment)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => handleDownloadReceipt(payment.id)}
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <PaymentScheduleModal open={showScheduleModal} onOpenChange={setShowScheduleModal} />
      <ProcessPaymentModal open={showProcessModal} onOpenChange={setShowProcessModal} />
      <PaymentFilterModal open={showFilterModal} onOpenChange={setShowFilterModal} />
      <PaymentDateRangeModal open={showDateRangeModal} onOpenChange={setShowDateRangeModal} />
      <PaymentViewModal 
        open={showViewModal} 
        onOpenChange={setShowViewModal}
        payment={selectedPayment}
      />
    </MainLayout>
  );
};

export default RoyalFinPayments;
