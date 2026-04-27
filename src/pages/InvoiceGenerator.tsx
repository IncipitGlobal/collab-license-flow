
import React, { useState } from 'react';
import MainLayout from '@/components/MainLayout';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Download, FileText, Plus, Trash, Send, ArrowRight, Check, AlertCircle, CreditCard, Calendar } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

// Invoice Item Type
type InvoiceItem = {
  id: number;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
};

// Invoice Template Type
type Template = {
  id: string;
  name: string;
  thumbnail: React.ReactNode;
  component: (props: InvoicePreviewProps) => JSX.Element;
};

// Invoice Preview Props
interface InvoicePreviewProps {
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  fromName: string;
  fromEmail: string;
  fromAddress: string;
  toName: string;
  toEmail: string;
  toAddress: string;
  items: InvoiceItem[];
  notes: string;
  terms: string;
  currency: string;
  subtotal: number;
  tax: number;
  taxRate: number;
  total: number;
}

// Invoice Template Components
const StandardInvoiceTemplate = ({ 
  invoiceNumber, invoiceDate, dueDate, fromName, fromEmail, fromAddress, 
  toName, toEmail, toAddress, items, notes, terms, currency, subtotal, tax, total 
}: InvoicePreviewProps) => {
  return (
    <div className="p-6 font-sans">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-2xl font-bold text-foreground">INVOICE</h2>
          <div className="text-foreground mt-1">{invoiceNumber}</div>
        </div>
        <div className="text-right">
          <div className="text-sm">
            <div className="font-medium">Date Issued</div>
            <div>{invoiceDate}</div>
          </div>
          <div className="text-sm mt-2">
            <div className="font-medium">Due Date</div>
            <div>{dueDate}</div>
          </div>
        </div>
      </div>
      
      <div className="flex justify-between mb-8">
        <div>
          <div className="text-sm font-medium text-foreground mb-1">FROM</div>
          <div className="font-medium">{fromName}</div>
          <div className="text-sm">{fromEmail}</div>
          <div className="text-sm whitespace-pre-line">{fromAddress}</div>
        </div>
        <div className="text-right">
          <div className="text-sm font-medium text-foreground mb-1">BILL TO</div>
          <div className="font-medium">{toName}</div>
          <div className="text-sm">{toEmail}</div>
          <div className="text-sm whitespace-pre-line">{toAddress}</div>
        </div>
      </div>
      
      <div className="border border-border rounded-md overflow-hidden mb-6">
        <table className="w-full text-sm">
          <thead className="bg-muted/40">
            <tr className="border-b border-border">
              <th className="py-3 px-4 text-left">Description</th>
              <th className="py-3 px-4 text-center">Qty</th>
              <th className="py-3 px-4 text-right">Rate</th>
              <th className="py-3 px-4 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-border">
                <td className="py-3 px-4">{item.description}</td>
                <td className="py-3 px-4 text-center">{item.quantity}</td>
                <td className="py-3 px-4 text-right">
                  {currency === 'usd' && '$'}{item.rate.toFixed(2)}
                </td>
                <td className="py-3 px-4 text-right">
                  {currency === 'usd' && '$'}{item.amount.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="flex justify-end mb-6">
        <div className="w-1/3">
          <div className="flex justify-between py-2">
            <span className="font-medium">Subtotal:</span>
            <span>{currency === 'usd' && '$'}{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-2 border-b">
            <span className="font-medium">Tax:</span>
            <span>{currency === 'usd' && '$'}{tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-2 font-bold text-lg">
            <span>Total:</span>
            <span>{currency === 'usd' && '$'}{total.toFixed(2)}</span>
          </div>
        </div>
      </div>
      
      {(notes || terms) && (
        <div className="border-t border-border pt-4 mt-6 text-sm">
          {notes && (
            <div className="mb-4">
              <div className="font-medium mb-1">Notes</div>
              <div className="text-foreground whitespace-pre-line">{notes}</div>
            </div>
          )}
          {terms && (
            <div>
              <div className="font-medium mb-1">Terms & Conditions</div>
              <div className="text-foreground whitespace-pre-line">{terms}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const ModernInvoiceTemplate = ({ 
  invoiceNumber, invoiceDate, dueDate, fromName, fromEmail, fromAddress, 
  toName, toEmail, toAddress, items, notes, terms, currency, subtotal, tax, total 
}: InvoicePreviewProps) => {
  return (
    <div className="p-6 font-sans">
      <div className="bg-brand-purple text-white p-6 rounded-t-lg">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold">INVOICE</h2>
            <div className="mt-1 opacity-80">{invoiceNumber}</div>
          </div>
          <div className="text-right">
            <div className="flex items-center justify-end mb-2">
              <Calendar size={16} className="mr-1" />
              <span>Issue Date: {invoiceDate}</span>
            </div>
            <div className="flex items-center justify-end">
              <Calendar size={16} className="mr-1" />
              <span>Due Date: {dueDate}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="border-x border-border p-6 bg-white">
        <div className="flex justify-between mb-8">
          <div>
            <div className="uppercase text-xs font-bold text-brand-purple tracking-wider mb-2">FROM</div>
            <div className="font-bold text-lg">{fromName}</div>
            <div>{fromEmail}</div>
            <div className="whitespace-pre-line text-foreground mt-1">{fromAddress}</div>
          </div>
          <div className="text-right">
            <div className="uppercase text-xs font-bold text-brand-purple tracking-wider mb-2">BILL TO</div>
            <div className="font-bold text-lg">{toName}</div>
            <div>{toEmail}</div>
            <div className="whitespace-pre-line text-foreground mt-1">{toAddress}</div>
          </div>
        </div>
        
        <div className="mb-8">
          <div className="bg-muted/40 rounded-t-lg border border-border px-4 py-3">
            <div className="grid grid-cols-12 font-medium text-foreground">
              <div className="col-span-5">Item Description</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Rate</div>
              <div className="col-span-3 text-right">Amount</div>
            </div>
          </div>
          
          <div className="border-x border-b border-border rounded-b-lg overflow-hidden">
            {items.map((item, index) => (
              <div 
                key={item.id} 
                className={`grid grid-cols-12 px-4 py-3 ${index % 2 === 0 ? 'bg-white' : 'bg-muted/40'}`}
              >
                <div className="col-span-5">{item.description}</div>
                <div className="col-span-2 text-center">{item.quantity}</div>
                <div className="col-span-2 text-right">
                  {currency === 'usd' && '$'}{item.rate.toFixed(2)}
                </div>
                <div className="col-span-3 text-right font-medium">
                  {currency === 'usd' && '$'}{item.amount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex justify-end mb-8">
          <div className="w-1/3">
            <div className="flex justify-between py-2">
              <span>Subtotal:</span>
              <span>{currency === 'usd' && '$'}{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span>Tax:</span>
              <span>{currency === 'usd' && '$'}{tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between pt-3 font-bold text-xl text-brand-purple">
              <span>Total:</span>
              <span>{currency === 'usd' && '$'}{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
        
        {(notes || terms) && (
          <div className="border-t border-border pt-4">
            {notes && (
              <div className="mb-4">
                <div className="uppercase text-xs font-bold text-brand-purple tracking-wider mb-2">Notes</div>
                <div className="text-foreground whitespace-pre-line">{notes}</div>
              </div>
            )}
            {terms && (
              <div>
                <div className="uppercase text-xs font-bold text-brand-purple tracking-wider mb-2">Terms & Conditions</div>
                <div className="text-foreground whitespace-pre-line">{terms}</div>
              </div>
            )}
          </div>
        )}
      </div>
      
      <div className="bg-muted/40 p-6 rounded-b-lg border-x border-b border-border text-center text-foreground text-sm">
        <div className="flex items-center justify-center">
          <CreditCard size={16} className="mr-2" />
          Thank you for your business!
        </div>
      </div>
    </div>
  );
};

const MinimalInvoiceTemplate = ({ 
  invoiceNumber, invoiceDate, dueDate, fromName, fromEmail, fromAddress, 
  toName, toEmail, toAddress, items, notes, terms, currency, subtotal, tax, total 
}: InvoicePreviewProps) => {
  return (
    <div className="p-6 font-sans bg-white">
      <div className="flex justify-between items-start mb-10">
        <div>
          <h2 className="text-2xl font-light">Invoice {invoiceNumber}</h2>
          <div className="mt-1 text-sm text-foreground">Issued on {invoiceDate}</div>
        </div>
        <div className="text-right">
          <div className="text-sm">
            <div className="text-sm text-foreground">Due Date</div>
            <div className="font-medium">{dueDate}</div>
          </div>
        </div>
      </div>
      
      <div className="flex justify-between mb-10">
        <div>
          <div className="text-sm text-muted-foreground uppercase mb-1">From</div>
          <div className="font-medium">{fromName}</div>
          <div className="text-sm">{fromEmail}</div>
          <div className="text-sm text-foreground whitespace-pre-line">{fromAddress}</div>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground uppercase mb-1">To</div>
          <div className="font-medium">{toName}</div>
          <div className="text-sm">{toEmail}</div>
          <div className="text-sm text-foreground whitespace-pre-line">{toAddress}</div>
        </div>
      </div>
      
      <table className="w-full text-sm mb-10">
        <thead>
          <tr className="border-b border-border">
            <th className="py-2 text-left font-normal text-foreground">Item</th>
            <th className="py-2 text-center font-normal text-foreground">Qty</th>
            <th className="py-2 text-right font-normal text-foreground">Rate</th>
            <th className="py-2 text-right font-normal text-foreground">Amount</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td className="py-4">{item.description}</td>
              <td className="py-4 text-center">{item.quantity}</td>
              <td className="py-4 text-right">
                {currency === 'usd' && '$'}{item.rate.toFixed(2)}
              </td>
              <td className="py-4 text-right">
                {currency === 'usd' && '$'}{item.amount.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div className="flex justify-end mb-10">
        <div className="w-1/3">
          <div className="flex justify-between py-2 text-sm">
            <span className="text-foreground">Subtotal</span>
            <span>{currency === 'usd' && '$'}{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-2 text-sm border-b border-border">
            <span className="text-foreground">Tax</span>
            <span>{currency === 'usd' && '$'}{tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-2 font-medium">
            <span>Total Due</span>
            <span>{currency === 'usd' && '$'}{total.toFixed(2)}</span>
          </div>
        </div>
      </div>
      
      {(notes || terms) && (
        <div className="text-sm">
          {notes && (
            <div className="mb-4">
              <div className="text-muted-foreground uppercase mb-1">Notes</div>
              <div className="text-foreground whitespace-pre-line">{notes}</div>
            </div>
          )}
          {terms && (
            <div>
              <div className="text-muted-foreground uppercase mb-1">Terms</div>
              <div className="text-foreground whitespace-pre-line">{terms}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const ClassicInvoiceTemplate = ({ 
  invoiceNumber, invoiceDate, dueDate, fromName, fromEmail, fromAddress, 
  toName, toEmail, toAddress, items, notes, terms, currency, subtotal, tax, total 
}: InvoicePreviewProps) => {
  return (
    <div className="p-6 font-serif bg-white">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold uppercase tracking-wide">Invoice</h1>
        <div className="text-sm mt-1">{invoiceNumber}</div>
      </div>
      
      <div className="flex justify-between mb-8">
        <div>
          <div className="font-bold mb-2">From:</div>
          <div className="font-medium">{fromName}</div>
          <div className="text-sm">{fromEmail}</div>
          <div className="text-sm whitespace-pre-line">{fromAddress}</div>
        </div>
        
        <div>
          <div className="text-sm">
            <div className="font-bold">Date:</div>
            <div>{invoiceDate}</div>
          </div>
          <div className="text-sm mt-2">
            <div className="font-bold">Due Date:</div>
            <div>{dueDate}</div>
          </div>
        </div>
        
        <div className="text-right">
          <div className="font-bold mb-2">To:</div>
          <div className="font-medium">{toName}</div>
          <div className="text-sm">{toEmail}</div>
          <div className="text-sm whitespace-pre-line">{toAddress}</div>
        </div>
      </div>
      
      <div className="border-t border-b border-border py-1 mb-6"></div>
      
      <table className="w-full text-sm mb-8">
        <thead>
          <tr className="border-b border-border">
            <th className="py-2 text-left">Description</th>
            <th className="py-2 text-center">Quantity</th>
            <th className="py-2 text-right">Rate</th>
            <th className="py-2 text-right">Amount</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b border-border">
              <td className="py-3">{item.description}</td>
              <td className="py-3 text-center">{item.quantity}</td>
              <td className="py-3 text-right">
                {currency === 'usd' && '$'}{item.rate.toFixed(2)}
              </td>
              <td className="py-3 text-right">
                {currency === 'usd' && '$'}{item.amount.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div className="flex justify-end mb-8">
        <div className="w-1/3">
          <div className="flex justify-between py-2 border-b border-border">
            <span>Subtotal:</span>
            <span>{currency === 'usd' && '$'}{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span>Tax:</span>
            <span>{currency === 'usd' && '$'}{tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-3 font-bold">
            <span>Total:</span>
            <span>{currency === 'usd' && '$'}{total.toFixed(2)}</span>
          </div>
        </div>
      </div>
      
      <div className="border-t border-border pt-6">
        {notes && (
          <div className="mb-4">
            <div className="font-bold mb-1">Notes:</div>
            <div className="text-sm text-foreground whitespace-pre-line">{notes}</div>
          </div>
        )}
        
        {terms && (
          <div>
            <div className="font-bold mb-1">Terms & Conditions:</div>
            <div className="text-sm text-foreground whitespace-pre-line">{terms}</div>
          </div>
        )}
        
        <div className="text-center mt-8 text-foreground text-sm">
          Thank you for your business.
        </div>
      </div>
    </div>
  );
};

const InvoiceGenerator = () => {
  const { toast } = useToast();
  
  // State variables
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('standard');
  const [activeTab, setActiveTab] = useState<string>('details');
  const [showEmailDialog, setShowEmailDialog] = useState(false);
  
  // Form state
  const [invoiceNumber, setInvoiceNumber] = useState('INV-001');
  const [invoiceDate, setInvoiceDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState('');
  const [currency, setCurrency] = useState('usd');
  const [fromName, setFromName] = useState('Your Company LLC');
  const [fromEmail, setFromEmail] = useState('your@company.com');
  const [fromAddress, setFromAddress] = useState('123 Business St, Suite 100\nCity, State, ZIP');
  const [toName, setToName] = useState('Client Company Inc.');
  const [toEmail, setToEmail] = useState('client@company.com');
  const [toAddress, setToAddress] = useState('456 Client Ave, Floor 12\nCity, State, ZIP');
  const [notes, setNotes] = useState('');
  const [terms, setTerms] = useState('Payment due within 30 days. Late payments subject to a 1.5% monthly fee.');
  const [taxRate, setTaxRate] = useState(0);
  
  // Invoice items
  const [items, setItems] = useState<InvoiceItem[]>([
    { 
      id: 1, 
      description: "Royalty Payment - Q1 2025", 
      quantity: 1, 
      rate: 2500, 
      amount: 2500 
    },
    { 
      id: 2, 
      description: "License Fee", 
      quantity: 1, 
      rate: 1000, 
      amount: 1000 
    }
  ]);
  
  // Calculate totals
  const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
  const tax = subtotal * (taxRate / 100);
  const total = subtotal + tax;
  
  // Template definitions
  const templates: Template[] = [
    {
      id: 'standard',
      name: 'Standard',
      thumbnail: (
        <div className="h-16 w-full bg-white rounded border-2 border-border flex flex-col justify-center items-center p-1">
          <div className="w-full h-2 bg-muted mb-1"></div>
          <div className="flex w-full">
            <div className="w-2/3 h-2 bg-muted mr-1"></div>
            <div className="w-1/3 h-2 bg-muted"></div>
          </div>
          <div className="w-full h-6 bg-muted/40 mt-1 flex items-center justify-center">
            <div className="w-1/2 h-1 bg-muted"></div>
          </div>
        </div>
      ),
      component: StandardInvoiceTemplate
    },
    {
      id: 'modern',
      name: 'Modern',
      thumbnail: (
        <div className="h-16 w-full bg-white rounded border-2 border-border flex flex-col justify-center items-center p-1">
          <div className="w-full h-4 bg-brand-purple mb-1"></div>
          <div className="flex w-full">
            <div className="w-1/2 h-2 bg-muted mr-1"></div>
            <div className="w-1/2 h-2 bg-muted"></div>
          </div>
          <div className="w-full h-4 bg-muted/40 mt-1 flex items-center justify-center">
            <div className="w-1/3 h-1 bg-brand-purple/30"></div>
          </div>
        </div>
      ),
      component: ModernInvoiceTemplate
    },
    {
      id: 'minimal',
      name: 'Minimal',
      thumbnail: (
        <div className="h-16 w-full bg-white rounded border-2 border-border flex flex-col justify-center items-center p-1">
          <div className="w-1/3 h-2 bg-muted mb-3"></div>
          <div className="flex w-full">
            <div className="w-2/3 h-1 bg-muted mr-1"></div>
            <div className="w-1/3 h-1 bg-muted"></div>
          </div>
          <div className="flex w-full mt-1">
            <div className="w-1/2 h-1 bg-muted mr-1"></div>
            <div className="w-1/2 h-1 bg-muted"></div>
          </div>
          <div className="w-1/4 h-2 bg-muted mt-3 ml-auto"></div>
        </div>
      ),
      component: MinimalInvoiceTemplate
    },
    {
      id: 'classic',
      name: 'Classic',
      thumbnail: (
        <div className="h-16 w-full bg-white rounded border-2 border-border flex flex-col justify-center items-center p-1">
          <div className="w-1/2 h-2 bg-muted mb-1 mx-auto"></div>
          <div className="w-full h-0.5 bg-muted my-1"></div>
          <div className="flex w-full">
            <div className="w-2/3 h-1 bg-muted mr-1"></div>
            <div className="w-1/3 h-1 bg-muted"></div>
          </div>
          <div className="w-full h-0.5 bg-muted mt-1"></div>
        </div>
      ),
      component: MinimalInvoiceTemplate
    }
  ];
  
  // Find the selected template
  const activeTemplate = templates.find(t => t.id === selectedTemplate) || templates[0];
  
  // Handlers
  const handleGenerate = () => {
    setIsGenerating(true);
    
    // Simulate API call with timeout
    setTimeout(() => {
      setIsGenerating(false);
      setIsGenerated(true);
      
      toast({
        title: "Invoice Generated",
        description: "Your invoice has been successfully generated and is ready to download."
      });
    }, 1500);
  };
  
  const handleSendInvoice = () => {
    setShowEmailDialog(true);
  };
  
  const handleSendConfirm = () => {
    setShowEmailDialog(false);
    
    toast({
      title: "Invoice Sent",
      description: "Your invoice has been successfully sent to the recipient."
    });
  };
  
  const handleAddItem = () => {
    const newId = items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1;
    
    setItems([
      ...items, 
      { 
        id: newId, 
        description: "", 
        quantity: 1, 
        rate: 0, 
        amount: 0 
      }
    ]);
  };
  
  const handleRemoveItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };
  
  const handleItemChange = (id: number, field: keyof InvoiceItem, value: string | number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        
        // Recalculate amount if quantity or rate changes
        if (field === 'quantity' || field === 'rate') {
          const quantity = field === 'quantity' ? Number(value) : item.quantity;
          const rate = field === 'rate' ? Number(value) : item.rate;
          updatedItem.amount = quantity * rate;
        }
        
        return updatedItem;
      }
      return item;
    }));
  };
  
  const handleDownloadPDF = () => {
    toast({
      title: "Download Started",
      description: "Your invoice is being downloaded as a PDF."
    });
  };
  
  // Invoice preview props
  const previewProps: InvoicePreviewProps = {
    invoiceNumber,
    invoiceDate,
    dueDate,
    fromName,
    fromEmail,
    fromAddress,
    toName,
    toEmail,
    toAddress,
    items,
    notes,
    terms,
    currency,
    subtotal,
    tax,
    taxRate,
    total
  };
  
  // Render selected template component
  const TemplateComponent = activeTemplate.component;

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Invoice Generator</h1>
          <p className="text-foreground">Create and manage professional invoices</p>
        </div>
        <div className="flex gap-2">
          {isGenerated && (
            <>
              <Button variant="outline" onClick={handleSendInvoice}>
                <Send size={18} className="mr-2" />
                Send Invoice
              </Button>
              <Button variant="outline" onClick={handleDownloadPDF}>
                <Download size={18} className="mr-2" />
                Download PDF
              </Button>
            </>
          )}
        </div>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="details">Invoice Details</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>
        
        <TabsContent value="details" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Invoice Information</CardTitle>
                  <CardDescription>Enter the basic invoice details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="invoiceNumber">Invoice Number</Label>
                      <Input 
                        id="invoiceNumber" 
                        placeholder="INV-001" 
                        value={invoiceNumber}
                        onChange={(e) => setInvoiceNumber(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="invoiceDate">Date</Label>
                      <Input 
                        id="invoiceDate" 
                        type="date" 
                        value={invoiceDate}
                        onChange={(e) => setInvoiceDate(e.target.value)}
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="dueDate">Due Date</Label>
                      <Input 
                        id="dueDate" 
                        type="date" 
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="currency">Currency</Label>
                      <Select value={currency} onValueChange={setCurrency}>
                        <SelectTrigger id="currency">
                          <SelectValue placeholder="Select currency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="usd">USD ($)</SelectItem>
                          <SelectItem value="eur">EUR (€)</SelectItem>
                          <SelectItem value="gbp">GBP (£)</SelectItem>
                          <SelectItem value="jpy">JPY (¥)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>From</CardTitle>
                    <CardDescription>Your company information</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="fromName">Company Name</Label>
                      <Input 
                        id="fromName" 
                        placeholder="Your Company LLC" 
                        value={fromName}
                        onChange={(e) => setFromName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fromEmail">Email</Label>
                      <Input 
                        id="fromEmail" 
                        type="email" 
                        placeholder="your@company.com" 
                        value={fromEmail}
                        onChange={(e) => setFromEmail(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fromAddress">Address</Label>
                      <Textarea 
                        id="fromAddress" 
                        placeholder="123 Business St, Suite 100, City, State, ZIP" 
                        value={fromAddress}
                        onChange={(e) => setFromAddress(e.target.value)}
                      />
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Bill To</CardTitle>
                    <CardDescription>Client information</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="toName">Client Name</Label>
                      <Input 
                        id="toName" 
                        placeholder="Client Company Inc." 
                        value={toName}
                        onChange={(e) => setToName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="toEmail">Email</Label>
                      <Input 
                        id="toEmail" 
                        type="email" 
                        placeholder="client@company.com" 
                        value={toEmail}
                        onChange={(e) => setToEmail(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="toAddress">Address</Label>
                      <Textarea 
                        id="toAddress" 
                        placeholder="456 Client Ave, Floor 12, City, State, ZIP" 
                        value={toAddress}
                        onChange={(e) => setToAddress(e.target.value)}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Invoice Items</CardTitle>
                    <Button variant="outline" size="sm" onClick={handleAddItem}>
                      <Plus size={16} className="mr-1" /> Add Item
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div key={item.id} className="grid grid-cols-12 gap-4 items-center">
                        <div className="col-span-5">
                          <Label htmlFor={`item-${item.id}`} className="sr-only">Description</Label>
                          <Input 
                            id={`item-${item.id}`} 
                            placeholder="Item description" 
                            value={item.description}
                            onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                          />
                        </div>
                        <div className="col-span-2">
                          <Label htmlFor={`quantity-${item.id}`} className="sr-only">Quantity</Label>
                          <Input 
                            id={`quantity-${item.id}`} 
                            type="number" 
                            min="1"
                            value={item.quantity}
                            onChange={(e) => handleItemChange(item.id, 'quantity', parseInt(e.target.value) || 0)}
                          />
                        </div>
                        <div className="col-span-2">
                          <Label htmlFor={`rate-${item.id}`} className="sr-only">Rate</Label>
                          <Input 
                            id={`rate-${item.id}`} 
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="0.00" 
                            value={item.rate === 0 ? "" : item.rate}
                            onChange={(e) => handleItemChange(item.id, 'rate', parseFloat(e.target.value) || 0)}
                          />
                        </div>
                        <div className="col-span-2">
                          <Label className="sr-only">Amount</Label>
                          <div className="text-sm font-medium py-2">
                            {currency === 'usd' && '$'}{item.amount.toFixed(2)}
                          </div>
                        </div>
                        <div className="col-span-1 flex items-center justify-center">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="text-foreground hover:text-destructive"
                            onClick={() => handleRemoveItem(item.id)}
                          >
                            <Trash size={16} />
                          </Button>
                        </div>
                      </div>
                    ))}
                    
                    {items.length === 0 && (
                      <div className="text-center py-6 text-foreground">
                        No items added yet. Click "Add Item" to start building your invoice.
                      </div>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end border-t p-4">
                  <div className="w-1/3 space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>{currency === 'usd' && '$'}{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="mr-2">Tax:</span>
                        <Input 
                          type="number" 
                          min="0"
                          max="100"
                          step="0.1"
                          className="w-16 h-7 text-xs px-2 py-1 inline-block"
                          value={taxRate}
                          onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
                        />
                        <span className="ml-1">%</span>
                      </div>
                      <span>{currency === 'usd' && '$'}{tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total:</span>
                      <span>{currency === 'usd' && '$'}{total.toFixed(2)}</span>
                    </div>
                  </div>
                </CardFooter>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Notes & Terms</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea 
                      id="notes" 
                      placeholder="Any additional information to include on the invoice..." 
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="terms">Terms & Conditions</Label>
                    <Textarea 
                      id="terms" 
                      placeholder="Payment terms, policies, etc..." 
                      value={terms}
                      onChange={(e) => setTerms(e.target.value)}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="lg:col-span-1">
              <div className="sticky top-6 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Invoice Preview</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col items-center">
                    {isGenerated ? (
                      <div className="p-2 bg-muted/40 border rounded-md w-full aspect-[3/4] overflow-hidden text-xs scale-[0.8] origin-top">
                        <TemplateComponent {...previewProps} />
                      </div>
                    ) : (
                      <div className="p-4 border border-dashed rounded-md flex flex-col items-center justify-center w-full aspect-[3/4] text-center">
                        <FileText size={48} className="text-muted-foreground mb-4" />
                        <p className="text-foreground">Generate an invoice to see the preview</p>
                      </div>
                    )}
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className="w-full bg-brand-purple hover:bg-brand-dark-purple"
                      disabled={isGenerating}
                      onClick={handleGenerate}
                    >
                      {isGenerating ? "Generating..." : isGenerated ? "Regenerate Invoice" : "Generate Invoice"}
                    </Button>
                  </CardFooter>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Current Template</CardTitle>
                    <CardDescription>
                      <Badge variant="outline" className="font-normal">
                        {activeTemplate.name}
                      </Badge>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-foreground mb-3">
                      You can change the template in the Templates tab.
                    </p>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => setActiveTab('templates')}
                    >
                      Change Template
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="preview" className="space-y-6">
          {isGenerated ? (
            <Card>
              <CardContent className="p-6">
                <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
                  <TemplateComponent {...previewProps} />
                </div>
              </CardContent>
              <CardFooter className="flex justify-end gap-2 border-t bg-muted/40 p-4">
                <Button variant="outline" onClick={handleSendInvoice}>
                  <Send size={18} className="mr-2" />
                  Send Invoice
                </Button>
                <Button variant="outline" onClick={handleDownloadPDF}>
                  <Download size={18} className="mr-2" />
                  Download PDF
                </Button>
              </CardFooter>
            </Card>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center border rounded-lg bg-muted/40">
              <FileText size={64} className="text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No Invoice Generated Yet</h3>
              <p className="text-foreground max-w-md mb-6">
                Complete your invoice details and generate a preview to see how your invoice will look.
              </p>
              <Button onClick={() => handleGenerate()}>
                Generate Invoice
              </Button>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="templates" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Choose a Template</CardTitle>
              <CardDescription>Select an invoice template style</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {templates.map((template) => (
                  <div 
                    key={template.id}
                    className={`border rounded-md p-2 flex flex-col items-center cursor-pointer hover:bg-muted/40 transition-colors ${
                      selectedTemplate === template.id ? 'bg-brand-purple/10 border-brand-purple ring-1 ring-brand-purple' : 'border-border'
                    }`}
                    onClick={() => setSelectedTemplate(template.id)}
                  >
                    <div className="relative w-full">
                      {template.thumbnail}
                      {selectedTemplate === template.id && (
                        <div className="absolute top-0 right-0 -mt-2 -mr-2 bg-brand-purple text-white rounded-full p-1">
                          <Check size={12} />
                        </div>
                      )}
                    </div>
                    <span className="text-xs mt-2 font-medium">{template.name}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6">
                <Button 
                  variant="default" 
                  className="w-full bg-brand-purple hover:bg-brand-dark-purple" 
                  onClick={() => setActiveTab('details')}
                >
                  Apply Template
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Template Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <TemplateComponent {...previewProps} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <Dialog open={showEmailDialog} onOpenChange={setShowEmailDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Invoice</DialogTitle>
            <DialogDescription>
              Send this invoice directly to your client via email.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="emailTo">To</Label>
              <Input id="emailTo" type="email" defaultValue={toEmail} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emailSubject">Subject</Label>
              <Input id="emailSubject" defaultValue={`Invoice ${invoiceNumber} from ${fromName}`} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emailMessage">Message</Label>
              <Textarea 
                id="emailMessage" 
                rows={4}
                defaultValue={`Dear ${toName},\n\nPlease find attached invoice ${invoiceNumber} for your recent services. Payment is due by ${dueDate}.\n\nThank you for your business.\n\nRegards,\n${fromName}`}
              />
            </div>
            <div className="flex items-center p-3 border rounded-md bg-muted/40">
              <FileText className="h-5 w-5 mr-2 text-foreground" />
              <div className="flex-1">
                <div className="text-sm font-medium">Invoice_{invoiceNumber}.pdf</div>
                <div className="text-xs text-foreground">PDF Document</div>
              </div>
              <Check className="h-5 w-5 text-success" />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEmailDialog(false)}>
              Cancel
            </Button>
            <Button 
              className="bg-brand-purple hover:bg-brand-dark-purple"
              onClick={handleSendConfirm}
            >
              <Send className="mr-2 h-4 w-4" />
              Send Invoice
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
};

export default InvoiceGenerator;
