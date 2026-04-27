
import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import {
  DollarSign,
  BarChart3,
  FileText,
  Download,
  MoreHorizontal,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { useToast } from '@/hooks/use-toast';
import { GenerateInvoiceModal, ProcessPaymentModal, GenerateForecastModal } from './FinancialModals';

// Mock data for invoices
const invoices = [
  {
    id: "INV-001",
    client: "XYZ Sports",
    amount: "$24,500",
    currency: "USD",
    date: "May 5, 2025",
    dueDate: "Jun 5, 2025",
    status: "Paid"
  },
  {
    id: "INV-002",
    client: "Global Media Group",
    amount: "$18,750",
    currency: "EUR",
    date: "May 7, 2025",
    dueDate: "Jun 7, 2025",
    status: "Pending"
  },
  {
    id: "INV-003",
    client: "Toymakers Inc.",
    amount: "$32,400",
    currency: "USD",
    date: "May 10, 2025",
    dueDate: "Jun 10, 2025",
    status: "Overdue"
  },
  {
    id: "INV-004",
    client: "Digital Entertainment Ltd",
    amount: "$41,200",
    currency: "GBP",
    date: "May 12, 2025",
    dueDate: "Jun 12, 2025",
    status: "Draft"
  }
];

// Mock data for accounts payable
const accountsPayable = [
  {
    id: "AP-001",
    vendor: "Licensor Partners",
    amount: "$15,750",
    currency: "USD",
    dueDate: "May 20, 2025",
    status: "Scheduled"
  },
  {
    id: "AP-002",
    vendor: "Design Studio Inc",
    amount: "$8,400",
    currency: "USD",
    dueDate: "May 22, 2025",
    status: "Pending"
  },
  {
    id: "AP-003",
    vendor: "Legal Services Ltd",
    amount: "$3,200",
    currency: "EUR",
    dueDate: "May 25, 2025",
    status: "Scheduled"
  }
];

// Mock data for financial metrics
const financialMetrics = [
  { name: "Q1 Revenue", current: "$680K", previous: "$520K", change: 30.8 },
  { name: "Q1 Expenses", current: "$410K", previous: "$380K", change: 7.9 },
  { name: "Q1 Profit", current: "$270K", previous: "$140K", change: 92.9 },
  { name: "Cash on Hand", current: "$1.2M", previous: "$850K", change: 41.2 }
];

const FinancialOperations = () => {
  const { toast } = useToast();
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showForecastModal, setShowForecastModal] = useState(false);
  const [selectedPayable, setSelectedPayable] = useState<{ vendor: string; amount: string } | null>(null);
  const [forecastData, setForecastData] = useState<{ month: string; revenue: number; expenses: number }[] | null>(null);
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid':
        return <span className="px-2 py-1 rounded text-xs bg-success/10 text-success">{status}</span>;
      case 'Pending':
        return <span className="px-2 py-1 rounded text-xs bg-warning/10 text-warning">{status}</span>;
      case 'Overdue':
        return <span className="px-2 py-1 rounded text-xs bg-destructive/10 text-destructive">{status}</span>;
      case 'Draft':
        return <span className="px-2 py-1 rounded text-xs bg-muted/40 text-foreground">{status}</span>;
      case 'Scheduled':
        return <span className="px-2 py-1 rounded text-xs bg-info/10 text-info">{status}</span>;
      default:
        return <span className="px-2 py-1 rounded text-xs bg-muted/40 text-foreground">{status}</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Financial Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {financialMetrics.map((metric, index) => (
          <Card key={index}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                {metric.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.current}</div>
              <div className="text-xs text-muted-foreground mt-1 flex items-center">
                {metric.change > 0 ? (
                  <ArrowUp className="mr-1 h-4 w-4 text-success" />
                ) : (
                  <ArrowDown className="mr-1 h-4 w-4 text-destructive" />
                )}
                <span className={metric.change > 0 ? "text-success font-medium" : "text-destructive font-medium"}>
                  {metric.change}%
                </span>
                <span className="ml-1">from previous quarter</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="invoices">
        <TabsList>
          <TabsTrigger value="invoices">Accounts Receivable</TabsTrigger>
          <TabsTrigger value="payables">Accounts Payable</TabsTrigger>
          <TabsTrigger value="forecast">Financial Forecast</TabsTrigger>
        </TabsList>
        
        <TabsContent value="invoices" className="pt-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex justify-between">
                <CardTitle>Invoices</CardTitle>
                <Button size="sm" className="bg-brand-purple hover:bg-brand-dark-purple" onClick={() => setShowInvoiceModal(true)}>
                  <FileText className="mr-2 h-4 w-4" />
                  Generate Invoice
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Currency</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell>{invoice.id}</TableCell>
                      <TableCell className="font-medium">{invoice.client}</TableCell>
                      <TableCell>{invoice.amount}</TableCell>
                      <TableCell>{invoice.currency}</TableCell>
                      <TableCell>{invoice.date}</TableCell>
                      <TableCell>{invoice.dueDate}</TableCell>
                      <TableCell>{getStatusBadge(invoice.status)}</TableCell>
        <TableCell className="text-right">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => toast({ title: 'View Invoice', description: `Viewing ${invoice.id}` })}>View</DropdownMenuItem>
              <DropdownMenuItem onClick={() => toast({ title: 'Send Invoice', description: `Sending ${invoice.id} to client` })}>Send</DropdownMenuItem>
              <DropdownMenuItem onClick={() => toast({ title: 'Download', description: `${invoice.id} is downloading` })}>Download</DropdownMenuItem>
              <DropdownMenuItem onClick={() => toast({ title: 'Record Payment', description: `Recording payment for ${invoice.id}` })}>Record Payment</DropdownMenuItem>
              <DropdownMenuItem onClick={() => toast({ title: 'Void Invoice', description: `${invoice.id} has been voided` })}>Void</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="payables" className="pt-4">
          <Card>
<CardHeader className="pb-3">
  <div className="flex justify-between items-center">
    <CardTitle>Accounts Payable</CardTitle>
    <Button size="sm" variant="outline" onClick={() => { setSelectedPayable(null); setShowPaymentModal(true); }}>
      <DollarSign className="mr-2 h-4 w-4" />
      Process Payment
    </Button>
  </div>
</CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Currency</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {accountsPayable.map((ap) => (
                    <TableRow key={ap.id}>
                      <TableCell>{ap.id}</TableCell>
                      <TableCell className="font-medium">{ap.vendor}</TableCell>
                      <TableCell>{ap.amount}</TableCell>
                      <TableCell>{ap.currency}</TableCell>
                      <TableCell>{ap.dueDate}</TableCell>
                      <TableCell>{getStatusBadge(ap.status)}</TableCell>
        <TableCell className="text-right">
          <Button variant="ghost" size="sm" onClick={() => { setSelectedPayable({ vendor: ap.vendor, amount: ap.amount }); setShowPaymentModal(true); }}>Pay Now</Button>
        </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="forecast" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Financial Forecast</CardTitle>
              <CardDescription>
                Projected revenue and expenses for the next 12 months
              </CardDescription>
            </CardHeader>
<CardContent className="h-[400px]">
  {forecastData ? (
    <div className="space-y-3">
      {forecastData.map((d) => (
        <div key={d.month} className="space-y-1">
          <div className="flex justify-between text-xs text-foreground">
            <span>{d.month}</span>
            <span>Rev: ${d.revenue}K • Exp: ${d.expenses}K</span>
          </div>
          <div className="flex gap-1 h-4">
            <div className="bg-info rounded" style={{ width: `${d.revenue}%` }} />
            <div className="bg-destructive rounded" style={{ width: `${d.expenses}%` }} />
          </div>
        </div>
      ))}
    </div>
  ) : (
    <div className="h-full flex items-center justify-center">
      <div className="text-center">
        <BarChart3 className="mx-auto h-16 w-16 text-muted-foreground" />
        <p className="mt-4 text-foreground">Interactive financial forecast chart will be displayed here</p>
        <Button className="mt-4 bg-brand-purple hover:bg-brand-dark-purple" onClick={() => setShowForecastModal(true)}>
          <BarChart3 className="mr-2 h-4 w-4" />
          Generate Forecast
        </Button>
      </div>
    </div>
  )}
</CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modals */}
<GenerateInvoiceModal open={showInvoiceModal} onOpenChange={setShowInvoiceModal} />
<ProcessPaymentModal open={showPaymentModal} onOpenChange={setShowPaymentModal} vendor={selectedPayable?.vendor} amount={selectedPayable?.amount} />
<GenerateForecastModal open={showForecastModal} onOpenChange={setShowForecastModal} onGenerated={(data)=> setForecastData(data)} />
    </div>
  );
};

export default FinancialOperations;
