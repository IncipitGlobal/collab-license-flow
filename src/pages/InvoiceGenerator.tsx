import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Save, 
  Eye, 
  Download, 
  Share, 
  MessageSquare, 
  Clock,
  FileText,
  Users,
  Lightbulb,
  CheckCircle,
  AlertTriangle,
  Plus,
  Minus,
  Edit,
  History
} from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { InvoiceTemplates } from '@/components/invoices/InvoiceTemplates';

const InvoiceGenerator = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [invoiceData, setInvoiceData] = useState({
    title: 'New Invoice',
    client: '',
    dueDate: '',
    status: 'draft',
    description: ''
  });

  const [items, setItems] = useState([
    { id: '1', name: 'Consulting Services', quantity: 1, price: 500 },
    { id: '2', name: 'Project Management', quantity: 1, price: 800 }
  ]);

  const [aiInsights, setAiInsights] = useState([
    {
      type: 'optimization',
      message: 'Consider offering early payment discounts',
      severity: 'medium'
    },
    {
      type: 'risk',
      message: 'Check client credit history to minimize payment risks',
      severity: 'high'
    }
  ]);

  const handleSave = () => {
    toast({
      title: "Invoice saved",
      description: "Your invoice has been saved successfully"
    });
  };

  const handleAIAnalysis = () => {
    toast({
      title: "AI Analysis Started",
      description: "Analyzing invoice for optimization opportunities..."
    });
  };

  const addItem = () => {
    const newItem = {
      id: Date.now().toString(),
      name: '',
      quantity: 1,
      price: 0
    };
    setItems([...items, newItem]);
  };

  const updateItem = (id: string, field: string, value: any) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const deleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };
  
  const [selectedTemplate, setSelectedTemplate] = useState('classic');
  const [showTemplates, setShowTemplates] = useState(true);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">
              Create New Invoice
            </h1>
            <p className="text-muted-foreground">
              Generate professional invoices quickly and efficiently
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate('/invoices')}>
              <History className="mr-2 h-4 w-4" />
              Back to Invoices
            </Button>
            <Button variant="outline">
              <Eye className="mr-2 h-4 w-4" />
              Preview
            </Button>
            <Button onClick={handleSave} className="bg-primary hover:bg-primary/90">
              <Save className="mr-2 h-4 w-4" />
              Save Invoice
            </Button>
          </div>
        </div>

        {showTemplates && (
          <Card>
            <CardHeader>
              <CardTitle>Invoice Template</CardTitle>
              <CardDescription>
                Choose the template that represents your brand best
              </CardDescription>
            </CardHeader>
            <CardContent>
              <InvoiceTemplates 
                onSelectTemplate={(templateId) => {
                  setSelectedTemplate(templateId);
                  setShowTemplates(false);
                }}
                selectedTemplate={selectedTemplate}
              />
            </CardContent>
          </Card>
        )}

        {!showTemplates && (
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">Template: {selectedTemplate}</Badge>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowTemplates(true)}
              >
                Change Template
              </Button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Editor */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Invoice Details</CardTitle>
                <CardDescription>Basic invoice information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="title">Invoice Title</Label>
                    <Input
                      id="title"
                      value={invoiceData.title}
                      onChange={(e) => setInvoiceData({...invoiceData, title: e.target.value})}
                      placeholder="Enter invoice title"
                    />
                  </div>
                  <div>
                    <Label htmlFor="client">Client Name</Label>
                    <Input
                      id="client"
                      value={invoiceData.client}
                      onChange={(e) => setInvoiceData({...invoiceData, client: e.target.value})}
                      placeholder="Enter client name"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={invoiceData.description}
                    onChange={(e) => setInvoiceData({...invoiceData, description: e.target.value})}
                    placeholder="Describe the purpose of this invoice"
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Invoice Items</CardTitle>
                  <Button onClick={addItem} size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Item
                  </Button>
                </div>
                <CardDescription>List of services or products included in this invoice</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="p-4 border rounded-lg space-y-3">
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <Label>Item Name</Label>
                        <Input
                          value={item.name}
                          onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                          placeholder="Item description"
                        />
                      </div>
                      <div>
                        <Label>Quantity</Label>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value))}
                          placeholder="Quantity"
                        />
                      </div>
                      <div>
                        <Label>Price</Label>
                        <Input
                          type="number"
                          value={item.price}
                          onChange={(e) => updateItem(item.id, 'price', parseFloat(e.target.value))}
                          placeholder="Price"
                        />
                      </div>
                    </div>
                    <Button onClick={() => deleteItem(item.id)} variant="destructive" size="sm">
                      <Minus className="mr-2 h-4 w-4" />
                      Delete Item
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* AI Assistant Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  AI Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {aiInsights.map((insight, index) => (
                  <div key={index} className="p-3 rounded-lg border">
                    <div className="flex items-start gap-2">
                      {insight.severity === 'high' && <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />}
                      {insight.severity === 'medium' && <MessageSquare className="h-4 w-4 text-yellow-500 mt-0.5" />}
                      {insight.severity === 'low' && <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />}
                      <div>
                        <p className="text-sm font-medium capitalize">{insight.type}</p>
                        <p className="text-sm text-muted-foreground">{insight.message}</p>
                      </div>
                    </div>
                  </div>
                ))}
                <Button onClick={handleAIAnalysis} className="w-full">
                  <Lightbulb className="mr-2 h-4 w-4" />
                  Run AI Analysis
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Invoice Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Download className="mr-2 h-4 w-4" />
                  Export as PDF
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Share className="mr-2 h-4 w-4" />
                  Share Invoice
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Send Reminder
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="mr-2 h-4 w-4" />
                  History
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default InvoiceGenerator;
