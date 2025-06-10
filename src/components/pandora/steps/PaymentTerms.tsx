
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DollarSign, Calendar, CreditCard, Banknote, Plus, X, CheckCircle, Settings } from 'lucide-react';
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
  const [newEscrowCondition, setNewEscrowCondition] = useState('');
  const [newTaxConsideration, setNewTaxConsideration] = useState('');

  const paymentMethods = [
    'Bank Wire Transfer', 'ACH/Direct Deposit', 'Check', 'PayPal', 'Stripe',
    'Cryptocurrency', 'Letter of Credit', 'Escrow Account'
  ];

  const addPaymentMethod = () => {
    if (!newPaymentMethod) return;
    const currentMethods = data.paymentMethods || [];
    updateData({ paymentMethods: [...currentMethods, newPaymentMethod] });
    setNewPaymentMethod('');
    toast.success('Payment method added');
  };

  const removePaymentMethod = (index: number) => {
    const currentMethods = data.paymentMethods || [];
    const updatedMethods = currentMethods.filter((_, i) => i !== index);
    updateData({ paymentMethods: updatedMethods });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-green-600" />
            Payment Terms & Methods
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure payment schedules, methods, and financial terms
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="payment-frequency">Payment Frequency</Label>
              <Select 
                value={data.paymentFrequency || ''} 
                onValueChange={(value) => updateData({ paymentFrequency: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="semi-annual">Semi-Annual</SelectItem>
                  <SelectItem value="annual">Annual</SelectItem>
                  <SelectItem value="milestone">Milestone-Based</SelectItem>
                  <SelectItem value="real-time">Real-Time</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="payment-due">Payment Due (Days)</Label>
              <Input
                id="payment-due"
                type="number"
                placeholder="e.g., 30"
                value={data.paymentDueDays || ''}
                onChange={(e) => updateData({ paymentDueDays: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="late-fee">Late Payment Fee (%)</Label>
              <Input
                id="late-fee"
                type="number"
                step="0.1"
                placeholder="e.g., 1.5"
                value={data.lateFeeRate || ''}
                onChange={(e) => updateData({ lateFeeRate: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="grace-period">Grace Period (Days)</Label>
              <Input
                id="grace-period"
                type="number"
                placeholder="e.g., 7"
                value={data.gracePeriodDays || ''}
                onChange={(e) => updateData({ gracePeriodDays: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="auto-payment"
              checked={Boolean(data.autoPaymentEnabled)}
              onCheckedChange={(checked) => updateData({ autoPaymentEnabled: Boolean(checked) })}
            />
            <Label htmlFor="auto-payment">Enable automatic payment processing</Label>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="payment-escrow"
              checked={Boolean(data.escrowRequired)}
              onCheckedChange={(checked) => updateData({ escrowRequired: Boolean(checked) })}
            />
            <Label htmlFor="payment-escrow">Require escrow for large payments</Label>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            Payment Schedule & Milestones
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="milestone-description">Milestone-Based Payments</Label>
            <Textarea
              id="milestone-description"
              placeholder="Define payment milestones, deliverables, and performance triggers..."
              value={data.paymentMilestones || ''}
              onChange={(e) => updateData({ paymentMilestones: e.target.value })}
              rows={4}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="advance-payment">Advance Payment (%)</Label>
              <Input
                id="advance-payment"
                type="number"
                min="0"
                max="100"
                step="1"
                placeholder="e.g., 25"
                value={data.advancePaymentPercent || ''}
                onChange={(e) => updateData({ advancePaymentPercent: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="retention-amount">Retention Amount (%)</Label>
              <Input
                id="retention-amount"
                type="number"
                min="0"
                max="50"
                step="0.5"
                placeholder="e.g., 10"
                value={data.retentionPercent || ''}
                onChange={(e) => updateData({ retentionPercent: Number(e.target.value) })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-purple-600" />
            Payment Methods & Banking
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="methods" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="methods">Payment Methods</TabsTrigger>
              <TabsTrigger value="banking">Banking Details</TabsTrigger>
              <TabsTrigger value="tax">Tax & Compliance</TabsTrigger>
            </TabsList>
            
            <TabsContent value="methods" className="space-y-4">
              <div className="flex gap-2">
                <Select value={newPaymentMethod} onValueChange={setNewPaymentMethod}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    {paymentMethods.map(method => (
                      <SelectItem key={method} value={method}>
                        {method}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button onClick={addPaymentMethod} disabled={!newPaymentMethod}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              {data.paymentMethods && data.paymentMethods.length > 0 && (
                <div className="space-y-2">
                  {data.paymentMethods.map((method, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-2">
                        <Banknote className="w-4 h-4 text-green-600" />
                        <span className="font-medium">{method}</span>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => removePaymentMethod(index)}>
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="banking" className="space-y-4">
              <p className="text-sm text-muted-foreground mb-4">
                Banking integration and account details will be configured during implementation.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="preferred-bank">Preferred Banking Partner</Label>
                  <Select 
                    value={data.preferredBank || ''} 
                    onValueChange={(value) => updateData({ preferredBank: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select bank" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="chase">JPMorgan Chase</SelectItem>
                      <SelectItem value="wells-fargo">Wells Fargo</SelectItem>
                      <SelectItem value="bofa">Bank of America</SelectItem>
                      <SelectItem value="citi">Citibank</SelectItem>
                      <SelectItem value="hsbc">HSBC</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2 pt-6">
                  <Checkbox
                    id="multi-currency"
                    checked={Boolean(data.multiCurrencySupport)}
                    onCheckedChange={(checked) => updateData({ multiCurrencySupport: Boolean(checked) })}
                  />
                  <Label htmlFor="multi-currency">Multi-currency support</Label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fx-hedging">FX Hedging Strategy</Label>
                <Textarea
                  id="fx-hedging"
                  placeholder="Define foreign exchange risk management and hedging requirements..."
                  value={data.fxHedgingStrategy || ''}
                  onChange={(e) => updateData({ fxHedgingStrategy: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                <Settings className="w-5 h-5 text-blue-600" />
                <span className="text-sm text-blue-800">
                  Banking APIs and real-time payment processing will be activated during deployment
                </span>
              </div>
            </TabsContent>

            <TabsContent value="tax" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tax-jurisdiction">Tax Jurisdiction</Label>
                  <Select 
                    value={data.taxJurisdiction || ''} 
                    onValueChange={(value) => updateData({ taxJurisdiction: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select jurisdiction" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="us">United States</SelectItem>
                      <SelectItem value="uk">United Kingdom</SelectItem>
                      <SelectItem value="eu">European Union</SelectItem>
                      <SelectItem value="canada">Canada</SelectItem>
                      <SelectItem value="australia">Australia</SelectItem>
                      <SelectItem value="multiple">Multiple Jurisdictions</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center space-x-2 pt-6">
                  <Checkbox
                    id="withholding-tax"
                    checked={Boolean(data.withholdingTaxApplicable)}
                    onCheckedChange={(checked) => updateData({ withholdingTaxApplicable: Boolean(checked) })}
                  />
                  <Label htmlFor="withholding-tax">Withholding tax applicable</Label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tax-considerations">Tax Considerations & Requirements</Label>
                <Textarea
                  id="tax-considerations"
                  placeholder="Define tax obligations, reporting requirements, and compliance considerations..."
                  value={data.taxConsiderations || ''}
                  onChange={(e) => updateData({ taxConsiderations: e.target.value })}
                  rows={4}
                />
              </div>

              <div className="flex items-center gap-2 p-3 bg-orange-50 rounded-lg">
                <Settings className="w-5 h-5 text-orange-600" />
                <span className="text-sm text-orange-800">
                  Consult with tax professionals for jurisdiction-specific requirements
                </span>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {(data.paymentFrequency && data.paymentDueDays) && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-900">
                Payment terms configured: {data.paymentFrequency} payments, {data.paymentDueDays} days due
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
