import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Upload } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

interface GenerateInvoiceModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const GenerateInvoiceModal = ({ open, onOpenChange }: GenerateInvoiceModalProps) => {
  const { toast } = useToast();
  const [date, setDate] = useState<Date>();

  const handleGenerate = () => {
    toast({
      title: 'Invoice Generated',
      description: 'Your invoice has been created successfully.',
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Generate New Invoice</DialogTitle>
          <DialogDescription>
            Create a new invoice for royalty payments or services
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="client">Client Name</Label>
              <Input id="client" placeholder="Enter client name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="invoice-id">Invoice ID</Label>
              <Input id="invoice-id" placeholder="Auto-generated" disabled />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" type="number" placeholder="0.00" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Select>
                <SelectTrigger id="currency">
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="usd">USD</SelectItem>
                  <SelectItem value="eur">EUR</SelectItem>
                  <SelectItem value="gbp">GBP</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Invoice Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, 'PPP') : 'Select date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={date} onSelect={setDate} />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label htmlFor="payment-terms">Payment Terms (days)</Label>
              <Input id="payment-terms" type="number" placeholder="30" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Enter invoice description or line items"
              rows={4}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleGenerate} className="bg-brand-purple hover:bg-brand-dark-purple">
            Generate Invoice
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

interface ProcessPaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vendor?: string;
  amount?: string;
}

export const ProcessPaymentModal = ({ open, onOpenChange, vendor, amount }: ProcessPaymentModalProps) => {
  const { toast } = useToast();
  const [date, setDate] = useState<Date>();

  const handleProcess = () => {
    toast({
      title: 'Payment Processed',
      description: 'The payment has been scheduled successfully.',
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Process Payment</DialogTitle>
          <DialogDescription>
            Process an accounts payable payment
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          {vendor && (
            <div className="rounded-md bg-muted p-3 text-sm">
              Processing payment for <span className="font-medium">{vendor}</span>
              {amount ? <span> — <span className="font-medium">{amount}</span></span> : null}
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="vendor">Vendor</Label>
              <Select>
                <SelectTrigger id="vendor">
                  <SelectValue placeholder={vendor || "Select vendor"} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vendor1">Licensor Partners</SelectItem>
                  <SelectItem value="vendor2">Design Studio Inc</SelectItem>
                  <SelectItem value="vendor3">Legal Services Ltd</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="payment-amount">Amount</Label>
              <Input id="payment-amount" type="number" placeholder="0.00" defaultValue={amount ? amount.replace(/[^0-9.]/g, '') : undefined} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="payment-method">Payment Method</Label>
              <Select>
                <SelectTrigger id="payment-method">
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bank">Bank Transfer</SelectItem>
                  <SelectItem value="check">Check</SelectItem>
                  <SelectItem value="wire">Wire Transfer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Payment Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, 'PPP') : 'Select date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={date} onSelect={setDate} />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="account">Account Number</Label>
            <Input id="account" placeholder="Enter account number" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reference">Reference/Note</Label>
            <Textarea
              id="reference"
              placeholder="Enter payment reference or notes"
              rows={3}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleProcess} className="bg-brand-purple hover:bg-brand-dark-purple">
            Process Payment
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

interface GenerateForecastModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onGenerated?: (data: { month: string; revenue: number; expenses: number }[]) => void;
}

export const GenerateForecastModal = ({ open, onOpenChange, onGenerated }: GenerateForecastModalProps) => {
  const { toast } = useToast();

  const handleGenerate = () => {
    const data = [
      { month: 'Jul', revenue: 92, expenses: 64 },
      { month: 'Aug', revenue: 96, expenses: 66 },
      { month: 'Sep', revenue: 101, expenses: 70 },
      { month: 'Oct', revenue: 108, expenses: 74 },
      { month: 'Nov', revenue: 112, expenses: 78 },
      { month: 'Dec', revenue: 118, expenses: 82 },
    ];
    onGenerated?.(data);
    toast({
      title: 'Forecast Generated',
      description: 'Your financial forecast has been created successfully.',
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Generate Financial Forecast</DialogTitle>
          <DialogDescription>
            Create a financial projection based on historical data and trends
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="forecast-period">Forecast Period</Label>
              <Select>
                <SelectTrigger id="forecast-period">
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="6months">Next 6 Months</SelectItem>
                  <SelectItem value="12months">Next 12 Months</SelectItem>
                  <SelectItem value="24months">Next 24 Months</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="forecast-method">Forecasting Method</Label>
              <Select>
                <SelectTrigger id="forecast-method">
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="linear">Linear Trend</SelectItem>
                  <SelectItem value="exponential">Exponential Growth</SelectItem>
                  <SelectItem value="seasonal">Seasonal Analysis</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="data-source">Historical Data Source</Label>
            <Select>
              <SelectTrigger id="data-source">
                <SelectValue placeholder="Select data source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Revenue Sources</SelectItem>
                <SelectItem value="royalty">Royalty Revenue Only</SelectItem>
                <SelectItem value="sales">Sales Revenue Only</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="assumptions">Growth Assumptions (%)</Label>
            <Input id="assumptions" type="number" placeholder="Enter growth rate" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              placeholder="Enter any assumptions or special considerations"
              rows={3}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleGenerate} className="bg-brand-purple hover:bg-brand-dark-purple">
            Generate Forecast
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

interface ImportSalesDataModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ImportSalesDataModal = ({ open, onOpenChange }: ImportSalesDataModalProps) => {
  const { toast } = useToast();

  const handleImport = () => {
    toast({
      title: 'Data Imported',
      description: 'Your sales data has been imported successfully.',
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Import Sales Data</DialogTitle>
          <DialogDescription>
            Upload sales data from various sources and formats
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="data-source-import">Data Source</Label>
            <Select>
              <SelectTrigger id="data-source-import">
                <SelectValue placeholder="Select data source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="manual">Manual Upload</SelectItem>
                <SelectItem value="api">API Integration</SelectItem>
                <SelectItem value="partner">Partner Portal</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="file-format">File Format</Label>
            <Select>
              <SelectTrigger id="file-format">
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="csv">CSV</SelectItem>
                <SelectItem value="excel">Excel (XLSX)</SelectItem>
                <SelectItem value="json">JSON</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Upload File</Label>
            <div className="border-2 border-dashed rounded-lg p-8 text-center hover:bg-muted/40 cursor-pointer">
              <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
              <p className="mt-2 text-sm text-foreground">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-foreground">
                CSV, XLSX, or JSON (max. 10MB)
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="mapping">Data Mapping</Label>
            <Select>
              <SelectTrigger id="mapping">
                <SelectValue placeholder="Select mapping template" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="standard">Standard Format</SelectItem>
                <SelectItem value="custom1">Custom Template 1</SelectItem>
                <SelectItem value="custom2">Custom Template 2</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleImport} className="bg-brand-purple hover:bg-brand-dark-purple">
            Import Data
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
