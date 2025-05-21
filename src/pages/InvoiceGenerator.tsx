
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Download, FileText, Plus, Printer, Send, Trash } from 'lucide-react';
import { Link } from 'react-router-dom';

interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

const InvoiceGenerator = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('create');
  const [invoiceItems, setInvoiceItems] = useState<InvoiceItem[]>([
    { id: '1', description: 'Licensing Fee', quantity: 1, unitPrice: 1000 },
  ]);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [notes, setNotes] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('INV-2025-001');
  const [generatedInvoice, setGeneratedInvoice] = useState<boolean>(false);
  
  const addInvoiceItem = () => {
    const newId = String(invoiceItems.length + 1);
    setInvoiceItems([...invoiceItems, { id: newId, description: '', quantity: 1, unitPrice: 0 }]);
  };
  
  const updateInvoiceItem = (id: string, field: keyof InvoiceItem, value: string | number) => {
    setInvoiceItems(items => items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };
  
  const removeInvoiceItem = (id: string) => {
    if (invoiceItems.length > 1) {
      setInvoiceItems(items => items.filter(item => item.id !== id));
    } else {
      toast({
        title: "Cannot Remove",
        description: "Invoice must have at least one item.",
        variant: "destructive"
      });
    }
  };
  
  const calculateSubtotal = () => {
    return invoiceItems.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  };
  
  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    // You could add tax calculation here
    return subtotal;
  };
  
  const handleGenerateInvoice = () => {
    // Validate form
    if (!clientName || !clientEmail || !dueDate) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }
    
    // Check all line items have descriptions
    const emptyDescriptions = invoiceItems.some(item => !item.description);
    if (emptyDescriptions) {
      toast({
        title: "Incomplete Items",
        description: "Please provide descriptions for all invoice items.",
        variant: "destructive"
      });
      return;
    }
    
    // Generate invoice
    setGeneratedInvoice(true);
    toast({
      title: "Invoice Generated",
      description: "Your invoice has been created successfully."
    });
  };
  
  const handleSendInvoice = () => {
    toast({
      title: "Invoice Sent",
      description: `Invoice ${invoiceNumber} has been sent to ${clientEmail}.`
    });
  };
  
  const handleDownloadInvoice = () => {
    toast({
      title: "Invoice Downloaded",
      description: "Invoice has been downloaded as a PDF."
    });
  };
  
  const handlePrintInvoice = () => {
    toast({
      title: "Printing Invoice",
      description: "Sending invoice to printer..."
    });
  };

  return (
    <Layout>
      <div className="flex items-center mb-6">
        <Link to="/licensing">
          <Button variant="ghost" className="gap-1">
            <ArrowLeft size={16} />
            Back to Licensing
          </Button>
        </Link>
        <div className="flex-1 text-center">
          <h1 className="text-2xl font-bold">Invoice Generator</h1>
        </div>
        <div className="w-[100px]"></div> {/* Empty div to balance the layout */}
      </div>
      
      <Card className="mb-6">
        <CardHeader className="pb-3">
          <CardTitle>Create New Invoice</CardTitle>
          <CardDescription>Generate invoices for your licensing agreements</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-2 mb-6">
              <TabsTrigger value="create">Create Invoice</TabsTrigger>
              <TabsTrigger value="preview" disabled={!generatedInvoice}>Preview</TabsTrigger>
            </TabsList>
            
            {activeTab === 'create' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="invoiceNumber">Invoice Number</Label>
                      <Input 
                        id="invoiceNumber" 
                        value={invoiceNumber} 
                        onChange={(e) => setInvoiceNumber(e.target.value)} 
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="clientName">Client Name</Label>
                      <Input 
                        id="clientName" 
                        value={clientName} 
                        onChange={(e) => setClientName(e.target.value)} 
                        placeholder="Enter client name"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="clientEmail">Client Email</Label>
                      <Input 
                        id="clientEmail" 
                        type="email" 
                        value={clientEmail} 
                        onChange={(e) => setClientEmail(e.target.value)} 
                        placeholder="client@example.com"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="issueDate">Issue Date</Label>
                      <Input 
                        id="issueDate" 
                        type="date" 
                        defaultValue={new Date().toISOString().split('T')[0]} 
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="dueDate">Due Date</Label>
                      <Input 
                        id="dueDate" 
                        type="date" 
                        value={dueDate} 
                        onChange={(e) => setDueDate(e.target.value)} 
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="agreement">Related Agreement</Label>
                      <Select defaultValue="sports">
                        <SelectTrigger>
                          <SelectValue placeholder="Select an agreement" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sports">Sports Brand Licensing</SelectItem>
                          <SelectItem value="character">Character Licensing for Toys</SelectItem>
                          <SelectItem value="music">Music Distribution Rights</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium">Invoice Items</h3>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={addInvoiceItem}
                      className="flex items-center gap-1"
                    >
                      <Plus size={14} />
                      Add Item
                    </Button>
                  </div>
                  
                  <div className="space-y-3">
                    {invoiceItems.map(item => (
                      <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
                        <div className="col-span-5">
                          <Input 
                            placeholder="Item description" 
                            value={item.description} 
                            onChange={(e) => updateInvoiceItem(item.id, 'description', e.target.value)} 
                          />
                        </div>
                        <div className="col-span-2">
                          <Input 
                            type="number" 
                            placeholder="Qty" 
                            value={item.quantity} 
                            onChange={(e) => updateInvoiceItem(item.id, 'quantity', Number(e.target.value))} 
                            min={1}
                          />
                        </div>
                        <div className="col-span-3">
                          <Input 
                            type="number" 
                            placeholder="Unit Price" 
                            value={item.unitPrice} 
                            onChange={(e) => updateInvoiceItem(item.id, 'unitPrice', Number(e.target.value))} 
                            min={0}
                            step={0.01}
                          />
                        </div>
                        <div className="col-span-1 text-right font-medium">
                          ${(item.quantity * item.unitPrice).toFixed(2)}
                        </div>
                        <div className="col-span-1">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => removeInvoiceItem(item.id)}
                          >
                            <Trash size={14} className="text-red-500" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between border-t pt-2">
                      <span className="font-medium">Subtotal:</span>
                      <span>${calculateSubtotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="font-medium">Total:</span>
                      <span className="font-bold">${calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea 
                    id="notes" 
                    placeholder="Add any additional notes or payment instructions" 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="h-24"
                  />
                </div>
                
                <div className="flex justify-end">
                  <Button 
                    className="bg-brand-purple hover:bg-brand-dark-purple"
                    onClick={handleGenerateInvoice}
                  >
                    Generate Invoice
                  </Button>
                </div>
              </div>
            )}
            
            {activeTab === 'preview' && (
              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-lg border">
                  <div className="flex justify-between mb-8">
                    <div>
                      <h2 className="text-2xl font-bold text-brand-purple">INVOICE</h2>
                      <p className="text-gray-700">{invoiceNumber}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">Your Company Name</p>
                      <p>123 Business Street</p>
                      <p>City, State 12345</p>
                      <p>company@example.com</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-8 mb-8">
                    <div>
                      <h3 className="text-sm font-medium text-gray-500">BILL TO</h3>
                      <p className="font-medium">{clientName}</p>
                      <p>{clientEmail}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-500">ISSUE DATE</span>
                        <span>{new Date().toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-500">DUE DATE</span>
                        <span>{new Date(dueDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm font-medium text-gray-500">AMOUNT DUE</span>
                        <span className="font-bold">${calculateTotal().toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <table className="w-full mb-8">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-2">DESCRIPTION</th>
                        <th className="text-right py-2">QTY</th>
                        <th className="text-right py-2">UNIT PRICE</th>
                        <th className="text-right py-2">AMOUNT</th>
                      </tr>
                    </thead>
                    <tbody>
                      {invoiceItems.map(item => (
                        <tr key={item.id} className="border-b">
                          <td className="py-3">{item.description}</td>
                          <td className="text-right py-3">{item.quantity}</td>
                          <td className="text-right py-3">${item.unitPrice.toFixed(2)}</td>
                          <td className="text-right py-3">${(item.quantity * item.unitPrice).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  
                  <div className="flex justify-end mb-8">
                    <div className="w-1/3">
                      <div className="flex justify-between py-2">
                        <span className="font-medium">Subtotal</span>
                        <span>${calculateSubtotal().toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between py-2 border-t border-b">
                        <span className="font-bold">Total</span>
                        <span className="font-bold">${calculateTotal().toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  
                  {notes && (
                    <div className="border-t pt-4">
                      <h3 className="font-medium mb-2">Notes</h3>
                      <p className="text-gray-700">{notes}</p>
                    </div>
                  )}
                </div>
                
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={handlePrintInvoice}>
                    <Printer size={16} className="mr-2" />
                    Print
                  </Button>
                  <Button variant="outline" onClick={handleDownloadInvoice}>
                    <Download size={16} className="mr-2" />
                    Download PDF
                  </Button>
                  <Button 
                    className="bg-brand-purple hover:bg-brand-dark-purple"
                    onClick={handleSendInvoice}
                  >
                    <Send size={16} className="mr-2" />
                    Send to Client
                  </Button>
                </div>
              </div>
            )}
          </Tabs>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Invoice History</CardTitle>
          <CardDescription>Your recently created invoices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { id: 'INV-2025-004', client: 'Sports Brand Inc.', date: 'May 15, 2025', amount: '$2,500.00', status: 'Paid' },
              { id: 'INV-2025-003', client: 'Character Toys Ltd.', date: 'May 10, 2025', amount: '$4,200.00', status: 'Pending' },
              { id: 'INV-2025-002', client: 'Music Distribution Co.', date: 'May 5, 2025', amount: '$1,750.00', status: 'Overdue' }
            ].map(invoice => (
              <div key={invoice.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center">
                  <FileText size={20} className="text-brand-purple mr-3" />
                  <div>
                    <p className="font-medium">{invoice.id}</p>
                    <p className="text-sm text-gray-500">{invoice.client}</p>
                  </div>
                </div>
                <div className="text-sm">
                  <p>{invoice.date}</p>
                  <p className="font-medium">{invoice.amount}</p>
                </div>
                <div>
                  <Button variant="outline" size="sm">View</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter className="justify-center border-t pt-4">
          <Button variant="link">View All Invoices</Button>
        </CardFooter>
      </Card>
    </Layout>
  );
};

export default InvoiceGenerator;
