
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Download, FileText, Plus, Trash, Send } from 'lucide-react';

const InvoiceGenerator = () => {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  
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
    toast({
      title: "Invoice Sent",
      description: "Your invoice has been successfully sent to the recipient."
    });
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Invoice Generator</h1>
          <p className="text-gray-500">Create and manage professional invoices</p>
        </div>
        <div className="flex gap-2">
          {isGenerated && (
            <>
              <Button variant="outline" onClick={handleSendInvoice}>
                <Send size={18} className="mr-2" />
                Send Invoice
              </Button>
              <Button variant="outline">
                <Download size={18} className="mr-2" />
                Download PDF
              </Button>
            </>
          )}
        </div>
      </div>
      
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
                  <Input id="invoiceNumber" placeholder="INV-001" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="invoiceDate">Date</Label>
                  <Input id="invoiceDate" type="date" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input id="dueDate" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Select defaultValue="usd">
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
                  <Input id="fromName" placeholder="Your Company LLC" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fromEmail">Email</Label>
                  <Input id="fromEmail" type="email" placeholder="your@company.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fromAddress">Address</Label>
                  <Textarea id="fromAddress" placeholder="123 Business St, Suite 100, City, State, ZIP" />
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
                  <Input id="toName" placeholder="Client Company Inc." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="toEmail">Email</Label>
                  <Input id="toEmail" type="email" placeholder="client@company.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="toAddress">Address</Label>
                  <Textarea id="toAddress" placeholder="456 Client Ave, Floor 12, City, State, ZIP" />
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Invoice Items</CardTitle>
                <Button variant="outline" size="sm">
                  <Plus size={16} className="mr-1" /> Add Item
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-5">
                    <Label htmlFor="item1">Description</Label>
                    <Input id="item1" placeholder="Royalty Payment - Q1 2025" />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="quantity1">Quantity</Label>
                    <Input id="quantity1" type="number" defaultValue="1" />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="rate1">Rate</Label>
                    <Input id="rate1" placeholder="0.00" />
                  </div>
                  <div className="col-span-2">
                    <Label>Amount</Label>
                    <div className="text-sm font-medium py-2">$0.00</div>
                  </div>
                  <div className="col-span-1 flex items-end justify-center">
                    <Button variant="ghost" size="icon" className="text-gray-500 hover:text-red-500">
                      <Trash size={16} />
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-5">
                    <Input placeholder="License Fee" />
                  </div>
                  <div className="col-span-2">
                    <Input type="number" defaultValue="1" />
                  </div>
                  <div className="col-span-2">
                    <Input placeholder="0.00" />
                  </div>
                  <div className="col-span-2">
                    <div className="text-sm font-medium py-2">$0.00</div>
                  </div>
                  <div className="col-span-1 flex items-center justify-center">
                    <Button variant="ghost" size="icon" className="text-gray-500 hover:text-red-500">
                      <Trash size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-end border-t p-4">
              <div className="w-1/3 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (0%):</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span>$0.00</span>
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
                <Textarea id="notes" placeholder="Any additional information to include on the invoice..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="terms">Terms & Conditions</Label>
                <Textarea id="terms" placeholder="Payment terms, policies, etc..." />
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
                  <div className="p-4 bg-gray-50 border rounded-md w-full aspect-[3/4] relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <FileText size={64} className="text-gray-300" />
                    </div>
                    <div className="mt-6 pt-16 px-4">
                      <div className="h-3 bg-gray-200 rounded-full w-1/2 mb-3"></div>
                      <div className="h-3 bg-gray-200 rounded-full w-1/4 mb-6"></div>
                      
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div>
                          <div className="h-2 bg-gray-200 rounded-full w-1/2 mb-2"></div>
                          <div className="h-2 bg-gray-200 rounded-full w-3/4 mb-1"></div>
                          <div className="h-2 bg-gray-200 rounded-full w-2/3"></div>
                        </div>
                        <div>
                          <div className="h-2 bg-gray-200 rounded-full w-1/2 mb-2"></div>
                          <div className="h-2 bg-gray-200 rounded-full w-3/4 mb-1"></div>
                          <div className="h-2 bg-gray-200 rounded-full w-2/3"></div>
                        </div>
                      </div>
                      
                      <div className="h-32 bg-gray-200 rounded-md w-full mb-6"></div>
                      
                      <div className="h-2 bg-gray-200 rounded-full w-1/4 mb-3 ml-auto"></div>
                      <div className="h-2 bg-gray-200 rounded-full w-1/3 mb-1 ml-auto"></div>
                      <div className="h-3 bg-gray-300 rounded-full w-1/2 ml-auto"></div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 border border-dashed rounded-md flex flex-col items-center justify-center w-full aspect-[3/4] text-center">
                    <FileText size={48} className="text-gray-300 mb-4" />
                    <p className="text-gray-500">Generate an invoice to see the preview</p>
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
                <CardTitle>Templates</CardTitle>
                <CardDescription>Choose an invoice template</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <div className="border rounded-md p-2 flex flex-col items-center cursor-pointer bg-brand-purple/10 border-brand-purple">
                  <div className="h-16 w-full bg-gray-100 rounded mb-2"></div>
                  <span className="text-xs">Standard</span>
                </div>
                <div className="border rounded-md p-2 flex flex-col items-center cursor-pointer">
                  <div className="h-16 w-full bg-gray-100 rounded mb-2"></div>
                  <span className="text-xs">Modern</span>
                </div>
                <div className="border rounded-md p-2 flex flex-col items-center cursor-pointer">
                  <div className="h-16 w-full bg-gray-100 rounded mb-2"></div>
                  <span className="text-xs">Minimal</span>
                </div>
                <div className="border rounded-md p-2 flex flex-col items-center cursor-pointer">
                  <div className="h-16 w-full bg-gray-100 rounded mb-2"></div>
                  <span className="text-xs">Classic</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default InvoiceGenerator;
