
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { 
  CreditCard, Building2, Landmark, Plus, X, CheckCircle,
  AlertTriangle, DollarSign, Clock, Shield
} from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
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

  const paymentMethodOptions = [
    'Bank Transfer', 'ACH Payment', 'Wire Transfer', 'Credit Card', 
    'PayPal', 'Stripe', 'Check', 'Cryptocurrency', 'SEPA Transfer'
  ];

  const addPaymentMethod = () => {
    if (!newPaymentMethod) return;
    const currentMethods = data.paymentMethods || [];
    if (currentMethods.includes(newPaymentMethod)) {
      toast.error('Payment method already added');
      return;
    }
    updateData({ paymentMethods: [...currentMethods, newPaymentMethod] });
    setNewPaymentMethod('');
    toast.success('Payment method added');
  };

  const removePaymentMethod = (method: string) => {
    const currentMethods = data.paymentMethods || [];
    const updatedMethods = currentMethods.filter(m => m !== method);
    updateData({ paymentMethods: updatedMethods });
  };

  return (
    <div className="space-y-6">
      {/* Payment Frequency & Terms */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" />
            Payment Schedule & Terms
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure payment frequency and basic terms
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="payment-frequency">Payment Frequency</Label>
              <Select 
                value={data.paymentFrequency || ''} 
                onValueChange={(value: any) => updateData({ paymentFrequency: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="semi-annual">Semi-Annual</SelectItem>
                  <SelectItem value="annual">Annual</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="advance-payment">Advance Payment</Label>
              <Input
                id="advance-payment"
                type="number"
                placeholder="Enter amount"
                value={data.advancePayment || ''}
                onChange={(e) => updateData({ advancePayment: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="recoupment-method">Recoupment Method</Label>
              <Select 
                value={data.recoupmentMethod || ''} 
                onValueChange={(value) => updateData({ recoupmentMethod: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cross-collateral">Cross-Collateral</SelectItem>
                  <SelectItem value="rolling-breakage">Rolling Breakage</SelectItem>
                  <SelectItem value="album-by-album">Album by Album</SelectItem>
                  <SelectItem value="first-in-first-out">First In, First Out</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="late-penalties">Late Payment Penalty (%)</Label>
              <Input
                id="late-penalties"
                type="number"
                max="100"
                placeholder="e.g., 1.5"
                value={data.latePenalties || ''}
                onChange={(e) => updateData({ latePenalties: Number(e.target.value) })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-green-600" />
            Payment Methods
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Select value={newPaymentMethod} onValueChange={setNewPaymentMethod}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Select payment method" />
              </SelectTrigger>
              <SelectContent>
                {paymentMethodOptions.map(method => (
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {data.paymentMethods.map((method, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="font-medium">{method}</span>
                  <Button variant="ghost" size="sm" onClick={() => removePaymentMethod(method)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* ACH Payment & Banking Rails */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-purple-600" />
            ACH Payment & Banking Rails
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure ACH payments and bank account details
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="ach-enabled"
              checked={Boolean(data.achPaymentEnabled)}
              onCheckedChange={(checked) => updateData({ achPaymentEnabled: Boolean(checked) })}
            />
            <Label htmlFor="ach-enabled" className="text-sm">
              Enable ACH Payment Processing
            </Label>
          </div>

          {data.achPaymentEnabled && (
            <>
              <Separator />
              
              <div className="space-y-4">
                <h4 className="font-medium flex items-center gap-2">
                  <Landmark className="w-4 h-4" />
                  Bank Account Details
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bank-name">Bank Name</Label>
                    <Input
                      id="bank-name"
                      placeholder="Enter bank name"
                      value={data.bankAccountDetails?.bankName || ''}
                      onChange={(e) => updateData({ 
                        bankAccountDetails: { 
                          ...data.bankAccountDetails, 
                          bankName: e.target.value 
                        } 
                      })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="account-holder">Account Holder Name</Label>
                    <Input
                      id="account-holder"
                      placeholder="Enter account holder name"
                      value={data.bankAccountDetails?.accountHolderName || ''}
                      onChange={(e) => updateData({ 
                        bankAccountDetails: { 
                          ...data.bankAccountDetails, 
                          accountHolderName: e.target.value 
                        } 
                      })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="routing-number">Routing Number</Label>
                    <Input
                      id="routing-number"
                      placeholder="9-digit routing number"
                      maxLength={9}
                      value={data.bankAccountDetails?.routingNumber || ''}
                      onChange={(e) => updateData({ 
                        bankAccountDetails: { 
                          ...data.bankAccountDetails, 
                          routingNumber: e.target.value 
                        } 
                      })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="account-number">Account Number</Label>
                    <Input
                      id="account-number"
                      placeholder="Enter account number"
                      value={data.bankAccountDetails?.accountNumber || ''}
                      onChange={(e) => updateData({ 
                        bankAccountDetails: { 
                          ...data.bankAccountDetails, 
                          accountNumber: e.target.value 
                        } 
                      })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="account-type">Account Type</Label>
                  <Select 
                    value={data.bankAccountDetails?.accountType || ''} 
                    onValueChange={(value: 'checking' | 'savings') => updateData({ 
                      bankAccountDetails: { 
                        ...data.bankAccountDetails, 
                        accountType: value 
                      } 
                    })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select account type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="checking">Checking</SelectItem>
                      <SelectItem value="savings">Savings</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-2 text-blue-800 mb-1">
                    <Shield className="w-4 h-4" />
                    <span className="font-medium">Security Notice</span>
                  </div>
                  <p className="text-sm text-blue-700">
                    Bank account details are encrypted and stored securely. ACH processing will be handled through our verified payment partners.
                  </p>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Summary */}
      {(data.paymentFrequency || data.paymentMethods?.length) && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">Payment Terms Summary</span>
            </div>
            <div className="text-sm text-blue-700 space-y-1">
              <p>• Payment frequency: {data.paymentFrequency || 'Not set'}</p>
              <p>• Payment methods: {data.paymentMethods?.length || 0}</p>
              <p>• ACH enabled: {data.achPaymentEnabled ? 'Yes' : 'No'}</p>
              <p>• Advance payment: {data.advancePayment ? `$${data.advancePayment}` : 'None'}</p>
              <p>• Late penalty: {data.latePenalties || 0}%</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
