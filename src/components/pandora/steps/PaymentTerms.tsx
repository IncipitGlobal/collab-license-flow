
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { 
  CreditCard, Plus, X, CheckCircle, AlertTriangle, 
  Building2, Globe, DollarSign, Calendar
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';
import { toast } from 'sonner';

interface PaymentTermsProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const PaymentTerms: React.FC<PaymentTermsProps> = ({ data, updateData }) => {
  const [newPaymentMethod, setNewPaymentMethod] = useState({
    type: 'bank-transfer',
    bankName: '',
    swiftCode: '',
    accountNumber: '',
    currency: 'USD',
    routingNumber: '',
    iban: ''
  });

  const currencies = [
    'USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CHF', 'CNY', 'SEK', 'NOK', 'DKK', 'PLN', 'CZK', 'HUF', 'RUB', 'BRL', 'MXN', 'INR', 'KRW', 'SGD', 'HKD', 'NZD', 'ZAR', 'TRY', 'ILS'
  ];

  const paymentFrequencyOptions = [
    { value: 'monthly', label: 'Monthly', description: 'Payments processed every month' },
    { value: 'quarterly', label: 'Quarterly', description: 'Payments processed every 3 months' },
    { value: 'semi-annual', label: 'Semi-Annual', description: 'Payments processed every 6 months' },
    { value: 'annual', label: 'Annual', description: 'Payments processed yearly' },
    { value: 'on-demand', label: 'On-Demand', description: 'Payments processed as needed' }
  ];

  const addPaymentMethod = () => {
    if (!newPaymentMethod.bankName || !newPaymentMethod.swiftCode) {
      toast.error('Bank name and SWIFT code are required');
      return;
    }

    const currentMethods = data.paymentMethods || [];
    const methodString = `${newPaymentMethod.type}:${newPaymentMethod.bankName}:${newPaymentMethod.swiftCode}:${newPaymentMethod.currency}`;
    
    updateData({
      paymentMethods: [...currentMethods, methodString]
    });

    setNewPaymentMethod({
      type: 'bank-transfer',
      bankName: '',
      swiftCode: '',
      accountNumber: '',
      currency: 'USD',
      routingNumber: '',
      iban: ''
    });

    toast.success('Banking payment method added');
  };

  const removePaymentMethod = (index: number) => {
    const updatedMethods = (data.paymentMethods || []).filter((_, i) => i !== index);
    updateData({ paymentMethods: updatedMethods });
    toast.info('Payment method removed');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-blue-600" />
            Payment Terms & Banking Details
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure payment schedules and banking information for royalty distributions
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Payment Schedule */}
          <div className="space-y-4">
            <h3 className="font-medium">Payment Schedule</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="payment-frequency">
                  Payment Frequency <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
                </Label>
                <Select 
                  value={data.paymentFrequency || ''} 
                  onValueChange={(value: any) => updateData({ paymentFrequency: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    {paymentFrequencyOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        <div>
                          <div className="font-medium">{option.label}</div>
                          <div className="text-sm text-muted-foreground">{option.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="currency">
                  Base Currency <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
                </Label>
                <Select 
                  value={data.currency || 'USD'} 
                  onValueChange={(value) => updateData({ currency: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map(currency => (
                      <SelectItem key={currency} value={currency}>
                        {currency}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="advance-payment">Advance Payment Amount</Label>
                <Input
                  id="advance-payment"
                  type="number"
                  value={data.advancePayment || ''}
                  onChange={(e) => updateData({ advancePayment: Number(e.target.value) })}
                  placeholder="0.00"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="late-penalties">Late Payment Penalty (%)</Label>
                <Input
                  id="late-penalties"
                  type="number"
                  value={data.latePenalties || ''}
                  onChange={(e) => updateData({ latePenalties: Number(e.target.value) })}
                  placeholder="2.5"
                />
              </div>
            </div>
          </div>

          {/* Banking Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Building2 className="w-5 h-5 text-green-600" />
                Banking Payment Methods
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border rounded-lg space-y-4">
                <h3 className="font-medium">Add Banking Information</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bank-name">
                      Bank Name <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
                    </Label>
                    <Input
                      id="bank-name"
                      value={newPaymentMethod.bankName}
                      onChange={(e) => setNewPaymentMethod({ ...newPaymentMethod, bankName: e.target.value })}
                      placeholder="e.g., JPMorgan Chase Bank"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="swift-code">
                      SWIFT Code <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
                    </Label>
                    <Input
                      id="swift-code"
                      value={newPaymentMethod.swiftCode}
                      onChange={(e) => setNewPaymentMethod({ ...newPaymentMethod, swiftCode: e.target.value.toUpperCase() })}
                      placeholder="e.g., CHASUS33"
                      maxLength={11}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="account-number">Account Number</Label>
                    <Input
                      id="account-number"
                      value={newPaymentMethod.accountNumber}
                      onChange={(e) => setNewPaymentMethod({ ...newPaymentMethod, accountNumber: e.target.value })}
                      placeholder="Enter account number"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="routing-number">Routing Number (US Only)</Label>
                    <Input
                      id="routing-number"
                      value={newPaymentMethod.routingNumber}
                      onChange={(e) => setNewPaymentMethod({ ...newPaymentMethod, routingNumber: e.target.value })}
                      placeholder="e.g., 021000021"
                      maxLength={9}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="iban">IBAN (European Banks)</Label>
                    <Input
                      id="iban"
                      value={newPaymentMethod.iban}
                      onChange={(e) => setNewPaymentMethod({ ...newPaymentMethod, iban: e.target.value.toUpperCase() })}
                      placeholder="e.g., GB29 NWBK 6016 1331 9268 19"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="method-currency">Currency</Label>
                    <Select 
                      value={newPaymentMethod.currency} 
                      onValueChange={(value) => setNewPaymentMethod({ ...newPaymentMethod, currency: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {currencies.map(currency => (
                          <SelectItem key={currency} value={currency}>
                            {currency}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button onClick={addPaymentMethod}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Banking Method
                </Button>
              </div>

              {data.paymentMethods && data.paymentMethods.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-medium">Configured Payment Methods</h3>
                  {data.paymentMethods.map((method, index) => {
                    const [type, bankName, swiftCode, currency] = method.split(':');
                    return (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <Building2 className="w-4 h-4 text-blue-600" />
                              <span className="font-medium">{bankName}</span>
                              <Badge variant="outline">{currency}</Badge>
                            </div>
                            <div className="text-sm text-gray-600">
                              SWIFT: {swiftCode} • Type: {type.replace('-', ' ')}
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removePaymentMethod(index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Additional Payment Terms */}
          <div className="space-y-4">
            <h3 className="font-medium">Additional Payment Terms</h3>
            
            <div className="space-y-2">
              <Label htmlFor="recoupment-method">Recoupment Method</Label>
              <Textarea
                id="recoupment-method"
                value={data.recoupmentMethod || ''}
                onChange={(e) => updateData({ recoupmentMethod: e.target.value })}
                placeholder="Describe how advances will be recouped from royalties..."
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="cpi-escalator"
                checked={data.cpiEscalator || false}
                onCheckedChange={(checked) => updateData({ cpiEscalator: Boolean(checked) })}
              />
              <Label htmlFor="cpi-escalator" className="text-sm">
                Include Consumer Price Index (CPI) escalator clause
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Card */}
      {data.paymentFrequency && data.currency && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">Payment Terms Summary</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium">Frequency:</span>
                <p className="text-blue-700 capitalize">{data.paymentFrequency}</p>
              </div>
              <div>
                <span className="font-medium">Currency:</span>
                <p className="text-blue-700">{data.currency}</p>
              </div>
              <div>
                <span className="font-medium">Payment Methods:</span>
                <p className="text-blue-700">{data.paymentMethods?.length || 0} configured</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
