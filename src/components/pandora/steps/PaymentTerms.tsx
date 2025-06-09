
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  CreditCard, Calendar, DollarSign, AlertTriangle, CheckCircle,
  Plus, X, Settings, Clock, Shield, Banknote
} from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';
import { toast } from 'sonner';

interface PaymentTermsProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const PaymentTerms: React.FC<PaymentTermsProps> = ({
  data,
  updateData
}) => {
  const [newPaymentMethod, setNewPaymentMethod] = useState('');
  const [stripeDetails, setStripeDetails] = useState({
    accountId: '',
    publicKey: '',
    secretKey: ''
  });
  const [paypalDetails, setPaypalDetails] = useState({
    merchantId: '',
    clientId: '',
    clientSecret: ''
  });

  const paymentFrequencies = [
    { value: 'monthly', label: 'Monthly', description: 'Payments every month' },
    { value: 'quarterly', label: 'Quarterly', description: 'Payments every 3 months' },
    { value: 'semi-annual', label: 'Semi-Annual', description: 'Payments every 6 months' },
    { value: 'annual', label: 'Annual', description: 'Payments once per year' }
  ];

  const recoupmentMethods = [
    'Cross-collateralization',
    'Album-by-album',
    'Project-specific',
    'Rolling advance',
    'No recoupment'
  ];

  const availablePaymentMethods = [
    'Stripe Connect',
    'PayPal MassPay',
    'Wire Transfer',
    'ACH Transfer',
    'Cryptocurrency',
    'Check Payment',
    'Direct Deposit'
  ];

  const addPaymentMethod = () => {
    if (!newPaymentMethod) return;
    const currentMethods = data.paymentMethods || [];
    if (!currentMethods.includes(newPaymentMethod)) {
      updateData({ paymentMethods: [...currentMethods, newPaymentMethod] });
      setNewPaymentMethod('');
      toast.success(`${newPaymentMethod} added as payment method`);
    }
  };

  const removePaymentMethod = (method: string) => {
    const updatedMethods = (data.paymentMethods || []).filter(m => m !== method);
    updateData({ paymentMethods: updatedMethods });
  };

  const calculatePaymentSchedule = () => {
    const frequency = data.paymentFrequency;
    const advance = data.advancePayment || 0;
    
    if (!frequency) return null;

    const periodsPerYear = {
      monthly: 12,
      quarterly: 4,
      'semi-annual': 2,
      annual: 1
    };

    return {
      frequency,
      periodsPerYear: periodsPerYear[frequency],
      nextPaymentDue: getNextPaymentDate(frequency),
      estimatedAnnualPayments: periodsPerYear[frequency]
    };
  };

  const getNextPaymentDate = (frequency: string) => {
    const now = new Date();
    switch (frequency) {
      case 'monthly':
        return new Date(now.getFullYear(), now.getMonth() + 1, 1);
      case 'quarterly':
        const quarterMonth = Math.floor(now.getMonth() / 3) * 3 + 3;
        return new Date(now.getFullYear(), quarterMonth, 1);
      case 'semi-annual':
        const semiMonth = now.getMonth() < 6 ? 6 : 0;
        const semiYear = semiMonth === 0 ? now.getFullYear() + 1 : now.getFullYear();
        return new Date(semiYear, semiMonth, 1);
      case 'annual':
        return new Date(now.getFullYear() + 1, 0, 1);
      default:
        return now;
    }
  };

  const paymentSchedule = calculatePaymentSchedule();

  return (
    <div className="space-y-6">
      {/* Payment Frequency & Schedule */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            Payment Frequency & Schedule
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure when and how often payments are made
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="payment-frequency">
              Payment Frequency <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
            </Label>
            <Select 
              value={data.paymentFrequency || ''} 
              onValueChange={(value: any) => updateData({ paymentFrequency: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select payment frequency" />
              </SelectTrigger>
              <SelectContent>
                {paymentFrequencies.map(freq => (
                  <SelectItem key={freq.value} value={freq.value}>
                    <div>
                      <div className="font-medium">{freq.label}</div>
                      <div className="text-sm text-muted-foreground">{freq.description}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {paymentSchedule && (
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-3">Payment Schedule Summary</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-blue-600 font-medium">Frequency:</span>
                  <div className="capitalize">{paymentSchedule.frequency}</div>
                </div>
                <div>
                  <span className="text-blue-600 font-medium">Annual Payments:</span>
                  <div>{paymentSchedule.estimatedAnnualPayments}</div>
                </div>
                <div>
                  <span className="text-blue-600 font-medium">Next Payment Due:</span>
                  <div>{paymentSchedule.nextPaymentDue.toLocaleDateString()}</div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Advance Payment & Recoupment */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-green-600" />
            Advance Payment & Recoupment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="advance-payment">
                Advance Payment Amount
              </Label>
              <Input
                id="advance-payment"
                type="number"
                value={data.advancePayment || ''}
                onChange={(e) => updateData({ advancePayment: Number(e.target.value) })}
                placeholder="0"
              />
              <p className="text-xs text-muted-foreground">
                Upfront payment to be recouped from future royalties
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="recoupment-method">
                Recoupment Method
              </Label>
              <Select 
                value={data.recoupmentMethod || ''} 
                onValueChange={(value) => updateData({ recoupmentMethod: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select recoupment method" />
                </SelectTrigger>
                <SelectContent>
                  {recoupmentMethods.map(method => (
                    <SelectItem key={method} value={method}>
                      {method}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="late-penalties">
              Late Payment Penalties (% per month)
            </Label>
            <Input
              id="late-penalties"
              type="number"
              value={data.latePenalties || ''}
              onChange={(e) => updateData({ latePenalties: Number(e.target.value) })}
              placeholder="0"
              step="0.1"
            />
            <p className="text-xs text-muted-foreground">
              Penalty rate applied to overdue payments
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods & Banking Rails */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-purple-600" />
            Payment Methods & Banking Rails
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure supported payment methods and banking integrations
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="methods" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="methods">Payment Methods</TabsTrigger>
              <TabsTrigger value="stripe">Stripe Connect</TabsTrigger>
              <TabsTrigger value="paypal">PayPal MassPay</TabsTrigger>
            </TabsList>

            <TabsContent value="methods" className="space-y-4">
              <div className="flex gap-2">
                <Select value={newPaymentMethod} onValueChange={setNewPaymentMethod}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Select payment method to add" />
                  </SelectTrigger>
                  <SelectContent>
                    {availablePaymentMethods.map(method => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button onClick={addPaymentMethod} disabled={!newPaymentMethod}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add
                </Button>
              </div>

              {data.paymentMethods && data.paymentMethods.length > 0 && (
                <div className="space-y-3">
                  <Label>Enabled Payment Methods ({data.paymentMethods.length})</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {data.paymentMethods.map(method => (
                      <div key={method} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-2">
                          <Banknote className="w-4 h-4 text-green-600" />
                          <span className="font-medium">{method}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removePaymentMethod(method)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="stripe" className="space-y-4">
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-4 h-4 text-blue-600" />
                    <span className="font-medium text-blue-900">Stripe Connect Integration</span>
                  </div>
                  <p className="text-sm text-blue-700">
                    Enable multi-party payouts and marketplace functionality
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="stripe-account">Stripe Account ID</Label>
                    <Input
                      id="stripe-account"
                      value={stripeDetails.accountId}
                      onChange={(e) => setStripeDetails(prev => ({ ...prev, accountId: e.target.value }))}
                      placeholder="acct_xxxxxxxxxxxxxxxx"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stripe-public">Publishable Key</Label>
                    <Input
                      id="stripe-public"
                      value={stripeDetails.publicKey}
                      onChange={(e) => setStripeDetails(prev => ({ ...prev, publicKey: e.target.value }))}
                      placeholder="pk_live_xxxxxxxxxxxxxxxx"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stripe-secret">Secret Key</Label>
                  <Input
                    id="stripe-secret"
                    type="password"
                    value={stripeDetails.secretKey}
                    onChange={(e) => setStripeDetails(prev => ({ ...prev, secretKey: e.target.value }))}
                    placeholder="sk_live_xxxxxxxxxxxxxxxx"
                  />
                </div>

                <Button variant="outline" className="w-full">
                  <Settings className="w-4 h-4 mr-2" />
                  Test Stripe Connection
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="paypal" className="space-y-4">
              <div className="space-y-4">
                <div className="p-4 bg-yellow-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-4 h-4 text-yellow-600" />
                    <span className="font-medium text-yellow-900">PayPal MassPay Integration</span>
                  </div>
                  <p className="text-sm text-yellow-700">
                    Enable bulk payments to multiple recipients
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="paypal-merchant">Merchant ID</Label>
                    <Input
                      id="paypal-merchant"
                      value={paypalDetails.merchantId}
                      onChange={(e) => setPaypalDetails(prev => ({ ...prev, merchantId: e.target.value }))}
                      placeholder="XXXXXXXXXXXXXXXXX"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="paypal-client">Client ID</Label>
                    <Input
                      id="paypal-client"
                      value={paypalDetails.clientId}
                      onChange={(e) => setPaypalDetails(prev => ({ ...prev, clientId: e.target.value }))}
                      placeholder="AXXXXXXXXXXXXXXXXXXXXXx"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="paypal-secret">Client Secret</Label>
                  <Input
                    id="paypal-secret"
                    type="password"
                    value={paypalDetails.clientSecret}
                    onChange={(e) => setPaypalDetails(prev => ({ ...prev, clientSecret: e.target.value }))}
                    placeholder="EXXXXXXXXXXXXXXXXXXXXXx"
                  />
                </div>

                <Button variant="outline" className="w-full">
                  <Settings className="w-4 h-4 mr-2" />
                  Test PayPal Connection
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Payment Terms Summary */}
      {data.paymentFrequency && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-900">Payment Terms Configuration Summary</span>
            </div>
            <div className="text-sm text-green-700 space-y-1">
              <p>• Payment frequency: {data.paymentFrequency}</p>
              <p>• {data.advancePayment ? `Advance payment: $${data.advancePayment.toLocaleString()}` : 'No advance payment'}</p>
              <p>• {data.recoupmentMethod ? `Recoupment method: ${data.recoupmentMethod}` : 'No recoupment method specified'}</p>
              <p>• {data.latePenalties ? `Late payment penalty: ${data.latePenalties}% per month` : 'No late payment penalties'}</p>
              <p>• {data.paymentMethods?.length || 0} payment method(s) configured</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
