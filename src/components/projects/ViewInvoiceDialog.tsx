import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/hooks/use-toast';
import { Download, Mail, Eye, CreditCard, Calendar, MapPin, Phone } from 'lucide-react';

interface Invoice {
  id: string;
  title: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue';
  date: string;
  dueDate: string;
  clientName: string;
  clientEmail: string;
  clientAddress: string;
  items: Array<{
    description: string;
    quantity: number;
    rate: number;
    amount: number;
  }>;
}

interface ViewInvoiceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  invoice: Invoice | null;
}

const ViewInvoiceDialog: React.FC<ViewInvoiceDialogProps> = ({ open, onOpenChange, invoice }) => {
  if (!invoice) return null;

  const handleDownload = () => {
    toast({
      title: "Downloading Invoice",
      description: `Invoice ${invoice.id} is being downloaded as PDF.`,
    });
  };

  const handleSendEmail = () => {
    toast({
      title: "Email Sent",
      description: `Invoice ${invoice.id} has been sent to ${invoice.clientEmail}.`,
    });
  };

  const handleMarkAsPaid = () => {
    toast({
      title: "Invoice Updated",
      description: `Invoice ${invoice.id} has been marked as paid.`,
    });
    onOpenChange(false);
  };

  const subtotal = invoice.items.reduce((sum, item) => sum + item.amount, 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-success/10 text-success border-success/20';
      case 'pending': return 'bg-warning/10 text-warning border-warning/20';
      case 'overdue': return 'bg-destructive/10 text-destructive border-destructive/20';
      default: return 'bg-muted/40 text-foreground border-border';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-primary" />
              Invoice {invoice.id}
            </div>
            <Badge className={getStatusColor(invoice.status)}>
              {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
            </Badge>
          </DialogTitle>
          <DialogDescription>
            Invoice details and payment information
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Invoice Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    <strong>Date:</strong> {new Date(invoice.date).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    <strong>Due Date:</strong> {new Date(invoice.dueDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">
                    <strong>Amount:</strong> ${invoice.amount.toLocaleString()}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Client Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-sm">
                  <strong>{invoice.clientName}</strong>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{invoice.clientEmail}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <span className="text-sm">{invoice.clientAddress}</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Items Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Invoice Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {invoice.items.map((item, index) => (
                  <div key={index} className="grid grid-cols-4 gap-4 py-2 border-b last:border-b-0">
                    <div className="col-span-2">
                      <div className="font-medium text-sm">{item.description}</div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {item.quantity} × ${item.rate.toLocaleString()}
                    </div>
                    <div className="text-sm font-medium text-right">
                      ${item.amount.toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax (10%):</span>
                  <span>${tax.toLocaleString()}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold">
                  <span>Total:</span>
                  <span>${total.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Information */}
          {invoice.status === 'paid' && (
            <Card className="bg-success/10">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-success">
                  <CreditCard className="h-4 w-4" />
                  <span className="font-medium">Payment Received</span>
                </div>
                <div className="text-sm text-success mt-1">
                  Payment of ${invoice.amount.toLocaleString()} was received on {new Date(invoice.date).toLocaleDateString()}
                </div>
              </CardContent>
            </Card>
          )}

          {invoice.status === 'overdue' && (
            <Card className="bg-destructive/10">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 text-destructive">
                  <Calendar className="h-4 w-4" />
                  <span className="font-medium">Payment Overdue</span>
                </div>
                <div className="text-sm text-destructive mt-1">
                  This invoice was due on {new Date(invoice.dueDate).toLocaleDateString()}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <DialogFooter className="flex flex-col sm:flex-row gap-2">
          <div className="flex gap-2 flex-1">
            <Button variant="outline" onClick={handleDownload} className="flex-1 sm:flex-none">
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
            <Button variant="outline" onClick={handleSendEmail} className="flex-1 sm:flex-none">
              <Mail className="mr-2 h-4 w-4" />
              Send Email
            </Button>
          </div>
          <div className="flex gap-2">
            {invoice.status !== 'paid' && (
              <Button onClick={handleMarkAsPaid} className="bg-success hover:bg-success">
                <CreditCard className="mr-2 h-4 w-4" />
                Mark as Paid
              </Button>
            )}
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Close
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ViewInvoiceDialog;