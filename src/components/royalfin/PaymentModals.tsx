import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from '@/hooks/use-toast';
import { format } from "date-fns";
import {
  CalendarIcon,
  DollarSign,
  Download,
  Edit,
  Eye,
  MoreHorizontal,
  Pause,
  Play,
  Trash,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  CreditCard,
  Building2
} from "lucide-react";

// Payment Schedule Modal
interface PaymentScheduleModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const PaymentScheduleModal: React.FC<PaymentScheduleModalProps> = ({ open, onOpenChange }) => {
  const { toast } = useToast();

  const upcomingPayments = [
    { id: 1, recipient: "Sports Brand Inc.", amount: "$42,780", date: "Jun 15, 2025", status: "Scheduled" },
    { id: 2, recipient: "Entertainment Group", amount: "$28,450", date: "Jun 20, 2025", status: "Pending" },
    { id: 3, recipient: "Digital Media Co.", amount: "$15,780", date: "Jun 30, 2025", status: "Scheduled" },
    { id: 4, recipient: "Toy Manufacturer", amount: "$32,500", date: "Jul 5, 2025", status: "Processing" },
    { id: 5, recipient: "Game Developer", amount: "$18,900", date: "Jul 10, 2025", status: "Draft" },
    { id: 6, recipient: "Creator Partners LLC", amount: "$18,450", date: "Jun 10, 2025", status: "Scheduled" },
    { id: 7, recipient: "Rights Management Inc.", amount: "$12,780", date: "Jun 15, 2025", status: "Processing" }
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      'Scheduled': 'bg-blue-50 text-blue-700 border-blue-200',
      'Pending': 'bg-yellow-50 text-yellow-700 border-yellow-200',
      'Processing': 'bg-purple-50 text-purple-700 border-purple-200',
      'Draft': 'bg-gray-50 text-gray-700 border-gray-200'
    };
    return <Badge variant="outline" className={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Payment Schedule</DialogTitle>
          <DialogDescription>
            View and manage all upcoming payment schedules
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-blue-600">14</div>
                <p className="text-sm text-muted-foreground mt-1">Scheduled</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-green-600">$138,410</div>
                <p className="text-sm text-muted-foreground mt-1">Total Amount</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-orange-600">7 Days</div>
                <p className="text-sm text-muted-foreground mt-1">Next Payment</p>
              </CardContent>
            </Card>
          </div>

          <Separator />

          <div className="space-y-3">
            <h4 className="font-medium">Upcoming Payments</h4>
            {upcomingPayments.map((payment) => (
              <Card key={payment.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-50 p-2 rounded-lg">
                      <DollarSign className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">{payment.recipient}</p>
                      <p className="text-sm text-muted-foreground flex items-center">
                        <CalendarIcon className="h-3 w-3 mr-1" />
                        {payment.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="font-semibold">{payment.amount}</p>
                      {getStatusBadge(payment.status)}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={() => {
            toast({
              title: "Exporting Schedule",
              description: "Payment schedule is being exported to PDF"
            });
          }}>
            <Download className="mr-2 h-4 w-4" />
            Export Schedule
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// Process Payment Modal
interface ProcessPaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  paymentId?: string;
}

export const ProcessPaymentModal: React.FC<ProcessPaymentModalProps> = ({ open, onOpenChange, paymentId }) => {
  const { toast } = useToast();
  const [paymentData, setPaymentData] = useState({
    paymentMethod: '',
    accountNumber: '',
    routingNumber: '',
    reference: '',
    notes: ''
  });

  const handleProcessPayment = () => {
    if (!paymentData.paymentMethod) {
      toast({
        title: "Missing Information",
        description: "Please select a payment method",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Payment Processed",
      description: `Payment ${paymentId || ''} has been submitted for processing.`
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Process Payment</DialogTitle>
          <DialogDescription>
            Complete payment details and submit for processing
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Payment Amount</span>
                <span className="text-2xl font-bold text-blue-600">$42,780.00</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Recipient</span>
                <span className="font-medium">Sports Brand Inc.</span>
              </div>
              <div className="flex justify-between items-center text-sm mt-1">
                <span className="text-muted-foreground">Agreement</span>
                <span className="font-medium">Merchandise Licensing</span>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="paymentMethod">Payment Method *</Label>
              <Select value={paymentData.paymentMethod} onValueChange={(value) => setPaymentData({...paymentData, paymentMethod: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select payment method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bank-transfer">Bank Transfer</SelectItem>
                  <SelectItem value="wire-transfer">Wire Transfer</SelectItem>
                  <SelectItem value="ach">ACH Payment</SelectItem>
                  <SelectItem value="check">Check</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {paymentData.paymentMethod && paymentData.paymentMethod !== 'check' && (
              <>
                <div className="grid gap-2">
                  <Label htmlFor="accountNumber">Account Number</Label>
                  <Input
                    id="accountNumber"
                    type="password"
                    value={paymentData.accountNumber}
                    onChange={(e) => setPaymentData({...paymentData, accountNumber: e.target.value})}
                    placeholder="Enter account number"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="routingNumber">Routing Number</Label>
                  <Input
                    id="routingNumber"
                    value={paymentData.routingNumber}
                    onChange={(e) => setPaymentData({...paymentData, routingNumber: e.target.value})}
                    placeholder="Enter routing number"
                  />
                </div>
              </>
            )}

            <div className="grid gap-2">
              <Label htmlFor="reference">Payment Reference</Label>
              <Input
                id="reference"
                value={paymentData.reference}
                onChange={(e) => setPaymentData({...paymentData, reference: e.target.value})}
                placeholder="Enter reference number"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                value={paymentData.notes}
                onChange={(e) => setPaymentData({...paymentData, notes: e.target.value})}
                placeholder="Add any additional notes"
              />
            </div>
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleProcessPayment}>
            <CreditCard className="mr-2 h-4 w-4" />
            Process Payment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// Payment Filter Modal
interface PaymentFilterModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const PaymentFilterModal: React.FC<PaymentFilterModalProps> = ({ open, onOpenChange }) => {
  const { toast } = useToast();
  const [filters, setFilters] = useState({
    status: '',
    method: '',
    amountMin: '',
    amountMax: '',
    agreement: ''
  });

  const handleApplyFilters = () => {
    toast({
      title: "Filters Applied",
      description: "Payment list has been filtered based on your criteria."
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Filter Payments</DialogTitle>
          <DialogDescription>
            Apply filters to narrow down payment results
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="status">Status</Label>
            <Select value={filters.status} onValueChange={(value) => setFilters({...filters, status: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="method">Payment Method</Label>
            <Select value={filters.method} onValueChange={(value) => setFilters({...filters, method: value})}>
              <SelectTrigger>
                <SelectValue placeholder="Select payment method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Methods</SelectItem>
                <SelectItem value="bank-transfer">Bank Transfer</SelectItem>
                <SelectItem value="wire-transfer">Wire Transfer</SelectItem>
                <SelectItem value="ach">ACH</SelectItem>
                <SelectItem value="check">Check</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="amountMin">Min Amount</Label>
              <Input
                id="amountMin"
                type="number"
                value={filters.amountMin}
                onChange={(e) => setFilters({...filters, amountMin: e.target.value})}
                placeholder="$0"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="amountMax">Max Amount</Label>
              <Input
                id="amountMax"
                type="number"
                value={filters.amountMax}
                onChange={(e) => setFilters({...filters, amountMax: e.target.value})}
                placeholder="$999,999"
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="agreement">Agreement</Label>
            <Input
              id="agreement"
              value={filters.agreement}
              onChange={(e) => setFilters({...filters, agreement: e.target.value})}
              placeholder="Search by agreement name"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => {
            setFilters({ status: '', method: '', amountMin: '', amountMax: '', agreement: '' });
          }}>
            Clear All
          </Button>
          <Button onClick={handleApplyFilters}>
            Apply Filters
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// Payment Date Range Modal
interface PaymentDateRangeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const PaymentDateRangeModal: React.FC<PaymentDateRangeModalProps> = ({ open, onOpenChange }) => {
  const { toast } = useToast();
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();

  const handleApplyDateRange = () => {
    if (startDate && endDate) {
      toast({
        title: "Date Range Applied",
        description: `Filtering payments from ${format(startDate, "PPP")} to ${format(endDate, "PPP")}`
      });
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Select Date Range</DialogTitle>
          <DialogDescription>
            Choose a date range to filter payments
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label>Start Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start text-left font-normal">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {startDate ? format(startDate, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={startDate}
                  onSelect={setStartDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <div className="grid gap-2">
            <Label>End Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="justify-start text-left font-normal">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {endDate ? format(endDate, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={endDate}
                  onSelect={setEndDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => {
              const now = new Date();
              setStartDate(new Date(now.getFullYear(), now.getMonth(), 1));
              setEndDate(new Date(now.getFullYear(), now.getMonth() + 1, 0));
            }}>
              This Month
            </Button>
            <Button variant="outline" size="sm" onClick={() => {
              const now = new Date();
              setStartDate(new Date(now.getFullYear(), now.getMonth() - 1, 1));
              setEndDate(new Date(now.getFullYear(), now.getMonth(), 0));
            }}>
              Last Month
            </Button>
            <Button variant="outline" size="sm" onClick={() => {
              const now = new Date();
              const quarter = Math.floor(now.getMonth() / 3);
              setStartDate(new Date(now.getFullYear(), quarter * 3, 1));
              setEndDate(new Date(now.getFullYear(), quarter * 3 + 3, 0));
            }}>
              This Quarter
            </Button>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleApplyDateRange}>
            Apply Range
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// Payment View Modal
interface PaymentViewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  payment?: any;
}

export const PaymentViewModal: React.FC<PaymentViewModalProps> = ({ open, onOpenChange, payment }) => {
  const { toast } = useToast();

  const mockPaymentDetails = {
    id: payment?.id || "IN-001",
    recipient: payment?.recipient || "Sports Brand Inc.",
    agreement: payment?.agreement || "Merchandise Licensing",
    amount: payment?.amount || "$42,780",
    date: payment?.date || "Jun 15, 2025",
    status: payment?.status || "Scheduled",
    method: payment?.method || "Bank Transfer",
    accountInfo: {
      accountName: "Sports Brand Inc.",
      accountNumber: "****7890",
      routingNumber: "021000021",
      bankName: "Chase Bank"
    },
    transactionDetails: {
      grossAmount: "$42,780",
      processingFee: "$0",
      netAmount: "$42,780",
      reference: "REF-2025-06-001"
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'Processing':
        return <Clock className="h-5 w-5 text-blue-600" />;
      case 'Scheduled':
        return <CalendarIcon className="h-5 w-5 text-blue-600" />;
      default:
        return <AlertCircle className="h-5 w-5 text-yellow-600" />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Payment Details</DialogTitle>
          <DialogDescription>
            View complete payment information
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          {/* Payment Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center">
                  {getStatusIcon(mockPaymentDetails.status)}
                  <span className="ml-2">Payment Overview</span>
                </span>
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  {mockPaymentDetails.status}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-muted-foreground">Payment ID</Label>
                  <p className="font-medium">{mockPaymentDetails.id}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Amount</Label>
                  <p className="font-medium text-green-600 text-lg">{mockPaymentDetails.amount}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Recipient</Label>
                  <p className="font-medium">{mockPaymentDetails.recipient}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Payment Date</Label>
                  <p className="font-medium">{mockPaymentDetails.date}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Agreement</Label>
                  <p className="font-medium">{mockPaymentDetails.agreement}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Payment Method</Label>
                  <p className="font-medium">{mockPaymentDetails.method}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Account Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Building2 className="h-5 w-5 mr-2" />
                Account Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-muted-foreground">Account Name</Label>
                  <p className="font-medium">{mockPaymentDetails.accountInfo.accountName}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Bank Name</Label>
                  <p className="font-medium">{mockPaymentDetails.accountInfo.bankName}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Account Number</Label>
                  <p className="font-medium">{mockPaymentDetails.accountInfo.accountNumber}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Routing Number</Label>
                  <p className="font-medium">{mockPaymentDetails.accountInfo.routingNumber}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Transaction Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Transaction Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Gross Amount</span>
                  <span className="font-medium">{mockPaymentDetails.transactionDetails.grossAmount}</span>
                </div>
                <div className="flex justify-between text-red-600">
                  <span>Processing Fee</span>
                  <span>{mockPaymentDetails.transactionDetails.processingFee}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Net Amount</span>
                  <span className="text-green-600">{mockPaymentDetails.transactionDetails.netAmount}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Reference</span>
                  <span className="font-mono">{mockPaymentDetails.transactionDetails.reference}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={() => {
            toast({
              title: "Downloading Receipt",
              description: "Payment receipt is being downloaded"
            });
          }}>
            <Download className="mr-2 h-4 w-4" />
            Download Receipt
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// Payment Actions Dropdown Menu
interface PaymentActionsMenuProps {
  paymentId: string;
  paymentStatus: string;
  onView: () => void;
  onEdit: () => void;
  onProcess: () => void;
  onCancel: () => void;
}

export const PaymentActionsMenu: React.FC<PaymentActionsMenuProps> = ({
  paymentId,
  paymentStatus,
  onView,
  onEdit,
  onProcess,
  onCancel
}) => {
  const { toast } = useToast();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onView}>
          <Eye className="mr-2 h-4 w-4" />
          View Details
        </DropdownMenuItem>
        {paymentStatus === 'Draft' && (
          <DropdownMenuItem onClick={onEdit}>
            <Edit className="mr-2 h-4 w-4" />
            Edit Payment
          </DropdownMenuItem>
        )}
        {(paymentStatus === 'Scheduled' || paymentStatus === 'Pending') && (
          <DropdownMenuItem onClick={onProcess}>
            <Play className="mr-2 h-4 w-4" />
            Process Now
          </DropdownMenuItem>
        )}
        <DropdownMenuItem onClick={() => {
          toast({
            title: "Downloading Receipt",
            description: `Receipt for ${paymentId} is being downloaded`
          });
        }}>
          <Download className="mr-2 h-4 w-4" />
          Download Receipt
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        {paymentStatus !== 'Completed' && (
          <DropdownMenuItem 
            onClick={onCancel}
            className="text-red-600"
          >
            <Trash className="mr-2 h-4 w-4" />
            Cancel Payment
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
