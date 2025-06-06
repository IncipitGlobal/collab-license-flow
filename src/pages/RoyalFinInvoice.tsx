
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import {
  FileText,
  Download,
  Send,
  Calculator,
  TrendingUp,
  AlertCircle,
  Brain,
  Lightbulb,
  BarChart3
} from 'lucide-react';

const RoyalFinInvoice = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [invoiceData, setInvoiceData] = useState({
    clientName: '',
    amount: '',
    description: '',
    dueDate: '',
    royaltyRate: ''
  });

  // AI Analytics Mock Data - NEW ADDITION
  const aiInsights = [
    {
      type: 'optimization',
      title: 'Payment Terms Optimization',
      description: 'Based on client history, recommend 15-day payment terms for faster collection',
      confidence: 92,
      icon: <TrendingUp className="h-4 w-4 text-green-500" />
    },
    {
      type: 'risk',
      title: 'Payment Risk Assessment',
      description: 'Client has 8% higher payment delays. Consider requiring upfront payment',
      confidence: 78,
      icon: <AlertCircle className="h-4 w-4 text-amber-500" />
    },
    {
      type: 'pricing',
      title: 'Competitive Pricing Analysis',
      description: 'Your rates are 12% below market average for this client segment',
      confidence: 85,
      icon: <BarChart3 className="h-4 w-4 text-blue-500" />
    }
  ];

  const aiSuggestions = [
    {
      title: 'Auto-populate from agreement',
      description: 'Use Sports Brand Licensing agreement data',
      action: () => {
        setInvoiceData({
          clientName: 'Sports Brand Inc.',
          amount: '42,780',
          description: 'Q2 2025 Royalty Payment - Athletic Apparel License',
          dueDate: '2025-07-15',
          royaltyRate: '8%'
        });
        toast({
          title: "Data Auto-populated",
          description: "Invoice filled with agreement data"
        });
      }
    },
    {
      title: 'Smart amount calculation',
      description: 'Calculate based on reported sales data',
      action: () => {
        toast({
          title: "AI Calculation",
          description: "Analyzing sales data to suggest optimal amount..."
        });
      }
    },
    {
      title: 'Payment reminder automation',
      description: 'Set up automatic payment reminders',
      action: () => {
        toast({
          title: "Automation Setup",
          description: "Payment reminder schedule configured"
        });
      }
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setInvoiceData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleGenerateInvoice = () => {
    toast({
      title: "Invoice Generated",
      description: "Professional invoice created successfully"
    });
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Invoice Generator</h1>
          <p className="text-gray-500">Create professional invoices with AI-powered insights</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/royalfin')}>
            Back to RoyalFin
          </Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple" onClick={handleGenerateInvoice}>
            <FileText className="mr-2 h-4 w-4" />
            Generate Invoice
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Invoice Form - ORIGINAL FUNCTIONALITY PRESERVED */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Invoice Details</CardTitle>
              <CardDescription>Enter the invoice information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="clientName">Client Name</Label>
                  <Input
                    id="clientName"
                    value={invoiceData.clientName}
                    onChange={(e) => handleInputChange('clientName', e.target.value)}
                    placeholder="Enter client name"
                  />
                </div>
                <div>
                  <Label htmlFor="amount">Amount ($)</Label>
                  <Input
                    id="amount"
                    value={invoiceData.amount}
                    onChange={(e) => handleInputChange('amount', e.target.value)}
                    placeholder="0.00"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={invoiceData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Invoice description and details"
                  rows={3}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input
                    id="dueDate"
                    type="date"
                    value={invoiceData.dueDate}
                    onChange={(e) => handleInputChange('dueDate', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="royaltyRate">Royalty Rate (%)</Label>
                  <Input
                    id="royaltyRate"
                    value={invoiceData.royaltyRate}
                    onChange={(e) => handleInputChange('royaltyRate', e.target.value)}
                    placeholder="8%"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Analytics Section - NEW ADDITION */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Brain className="mr-2 h-5 w-5 text-purple-500" />
                AI Analytics & Insights
              </CardTitle>
              <CardDescription>Smart recommendations for your invoice</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {aiInsights.map((insight, index) => (
                  <div key={index} className="p-4 border rounded-lg bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start">
                        <div className="mr-3 mt-1">
                          {insight.icon}
                        </div>
                        <div>
                          <h3 className="font-medium text-sm">{insight.title}</h3>
                          <p className="text-xs mt-1 text-gray-600">{insight.description}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {insight.confidence}% confidence
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Suggestions Sidebar - NEW ADDITION */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Lightbulb className="mr-2 h-5 w-5 text-amber-500" />
                AI Suggestions
              </CardTitle>
              <CardDescription>Smart actions to improve your invoice</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {aiSuggestions.map((suggestion, index) => (
                <div key={index} className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer" onClick={suggestion.action}>
                  <h3 className="font-medium text-sm">{suggestion.title}</h3>
                  <p className="text-xs mt-1 text-gray-600">{suggestion.description}</p>
                  <Button size="sm" variant="outline" className="mt-2 w-full text-xs">
                    Apply Suggestion
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full justify-start" variant="outline">
                <Calculator className="mr-2 h-4 w-4" />
                Calculate Royalties
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Download Template
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Send className="mr-2 h-4 w-4" />
                Send Invoice
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default RoyalFinInvoice;
