
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarIcon, CreditCard, Receipt } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CheckCircle } from 'lucide-react';

interface CreateInvoiceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: number;
}

const CreateInvoiceDialog: React.FC<CreateInvoiceDialogProps> = ({ open, onOpenChange, projectId }) => {
  const [invoiceDate, setInvoiceDate] = useState<Date>(new Date());
  const [dueDate, setDueDate] = useState<Date | undefined>(
    new Date(new Date().setDate(new Date().getDate() + 30))
  );
  const [invoiceNumber, setInvoiceNumber] = useState(`INV-${Math.floor(Math.random() * 10000)}`);
  const [paymentTerms, setPaymentTerms] = useState('30');
  const [currentStep, setCurrentStep] = useState(1);
  const [items, setItems] = useState([
    { id: 1, description: 'License Fee', quantity: 1, rate: 5000, amount: 5000 }
  ]);
  const [newItem, setNewItem] = useState({
    description: '',
    quantity: 1,
    rate: 0,
    amount: 0
  });

  const handleItemChange = (field: string, value: string | number) => {
    const updatedItem = { ...newItem };
    
    if (field === 'description') {
      updatedItem.description = value as string;
    } else if (field === 'quantity' || field === 'rate') {
      const numValue = typeof value === 'string' ? parseFloat(value) : value;
      updatedItem[field as 'quantity' | 'rate'] = numValue;
      updatedItem.amount = updatedItem.quantity * updatedItem.rate;
    }
    
    setNewItem(updatedItem);
  };

  const addItem = () => {
    if (!newItem.description || newItem.rate <= 0) return;
    
    setItems([...items, { 
      ...newItem, 
      id: Date.now() 
    }]);
    
    setNewItem({
      description: '',
      quantity: 1,
      rate: 0,
      amount: 0
    });
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const calculateTotal = () => {
    return items.reduce((total, item) => total + item.amount, 0);
  };

  const handleNext = () => {
    setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleCreate = () => {
    toast({
      title: "Invoice Created",
      description: `Invoice ${invoiceNumber} has been created successfully.`,
    });
    onOpenChange(false);
    resetForm();
  };

  const resetForm = () => {
    setInvoiceDate(new Date());
    setDueDate(new Date(new Date().setDate(new Date().getDate() + 30)));
    setInvoiceNumber(`INV-${Math.floor(Math.random() * 10000)}`);
    setPaymentTerms('30');
    setCurrentStep(1);
    setItems([{ id: 1, description: 'License Fee', quantity: 1, rate: 5000, amount: 5000 }]);
    setNewItem({
      description: '',
      quantity: 1,
      rate: 0,
      amount: 0
    });
  };

  return (
    <Dialog open={open} onOpenChange={(value) => {
      if (!value) resetForm();
      onOpenChange(value);
    }}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Create Invoice</DialogTitle>
          <DialogDescription>
            Generate a new invoice for this project.
          </DialogDescription>
        </DialogHeader>
        
        {currentStep === 1 && (
          <div className="py-4">
            <div className="grid gap-4 mb-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="invoice-number">Invoice Number</Label>
                  <Input
                    id="invoice-number"
                    value={invoiceNumber}
                    onChange={(e) => setInvoiceNumber(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="payment-terms">Payment Terms</Label>
                  <Select value={paymentTerms} onValueChange={setPaymentTerms}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment terms" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Due on Receipt</SelectItem>
                      <SelectItem value="15">Net 15</SelectItem>
                      <SelectItem value="30">Net 30</SelectItem>
                      <SelectItem value="60">Net 60</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Invoice Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "justify-start text-left font-normal",
                          !invoiceDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {invoiceDate ? format(invoiceDate, "PPP") : "Select date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={invoiceDate}
                        onSelect={(date) => setInvoiceDate(date || new Date())}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                
                <div className="grid gap-2">
                  <Label>Due Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "justify-start text-left font-normal",
                          !dueDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dueDate ? format(dueDate, "PPP") : "Select date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={dueDate}
                        onSelect={setDueDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>
            
            <DialogFooter>
              <Button 
                variant="outline" 
                type="button" 
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleNext}
                className="bg-brand-purple hover:bg-brand-dark-purple"
              >
                Next
              </Button>
            </DialogFooter>
          </div>
        )}
        
        {currentStep === 2 && (
          <div className="py-4">
            <div className="space-y-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Description</TableHead>
                    <TableHead className="w-[100px] text-right">Quantity</TableHead>
                    <TableHead className="w-[120px] text-right">Rate</TableHead>
                    <TableHead className="w-[120px] text-right">Amount</TableHead>
                    <TableHead className="w-[60px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.description}</TableCell>
                      <TableCell className="text-right">{item.quantity}</TableCell>
                      <TableCell className="text-right">${item.rate.toLocaleString()}</TableCell>
                      <TableCell className="text-right">${item.amount.toLocaleString()}</TableCell>
                      <TableCell>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => removeItem(item.id)}
                          className="h-8 w-8 p-0"
                        >
                          &times;
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              
              <div className="grid grid-cols-[1fr,100px,120px,120px,60px] gap-2">
                <Input 
                  placeholder="Description" 
                  value={newItem.description} 
                  onChange={(e) => handleItemChange('description', e.target.value)} 
                />
                <Input 
                  type="number" 
                  min="1" 
                  placeholder="Quantity" 
                  value={newItem.quantity} 
                  onChange={(e) => handleItemChange('quantity', e.target.value)} 
                />
                <Input 
                  type="number" 
                  min="0" 
                  placeholder="Rate" 
                  value={newItem.rate || ''} 
                  onChange={(e) => handleItemChange('rate', e.target.value)} 
                />
                <Input 
                  readOnly 
                  placeholder="Amount" 
                  value={`$${newItem.amount.toLocaleString()}`} 
                />
                <Button 
                  type="button" 
                  onClick={addItem}
                  className="bg-brand-purple hover:bg-brand-dark-purple"
                >
                  +
                </Button>
              </div>
              
              <div className="flex justify-end pt-4 border-t">
                <div className="space-y-1 text-right">
                  <div className="text-sm text-muted-foreground">Total</div>
                  <div className="text-xl font-bold">${calculateTotal().toLocaleString()}</div>
                </div>
              </div>
            </div>
            
            <DialogFooter className="mt-6">
              <Button 
                variant="outline" 
                type="button" 
                onClick={handleBack}
              >
                Back
              </Button>
              <Button 
                onClick={handleNext}
                className="bg-brand-purple hover:bg-brand-dark-purple"
              >
                Next
              </Button>
            </DialogFooter>
          </div>
        )}
        
        {currentStep === 3 && (
          <div className="py-4">
            <div className="flex flex-col items-center justify-center gap-4 py-8">
              <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold">Ready to Create</h3>
              <p className="text-center text-muted-foreground">
                Your invoice has been prepared with {items.length} item(s) totaling ${calculateTotal().toLocaleString()}.
              </p>
            </div>
            <DialogFooter>
              <Button 
                variant="outline" 
                type="button" 
                onClick={handleBack}
              >
                Back
              </Button>
              <Button 
                onClick={handleCreate}
                className="bg-brand-purple hover:bg-brand-dark-purple"
              >
                <Receipt className="mr-2 h-4 w-4" />
                Create Invoice
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CreateInvoiceDialog;
