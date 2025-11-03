import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { CreditCard, Calendar, AlertCircle, CheckCircle, Percent } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';

interface PaymentTermsProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

const PAYMENT_METHODS = ['Wire Transfer', 'ACH', 'Credit Card', 'PayPal', 'Cryptocurrency', 'Check', 'Direct Debit'];

export const PaymentTerms: React.FC<PaymentTermsProps> = ({ data, updateData }) => {
  const togglePaymentMethod = (method: string) => {
    const currentMethods = data.paymentMethods || [];
    const updatedMethods = currentMethods.includes(method)
      ? currentMethods.filter(m => m !== method)
      : [...currentMethods, method];
    updateData({ paymentMethods: updatedMethods });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            Payment Schedule
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="payment-frequency">
                Payment Frequency <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Select value={data.paymentFrequency || ''} onValueChange={(value: any) => updateData({ paymentFrequency: value })}>
                <SelectTrigger><SelectValue placeholder="Select frequency" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="semi-annual">Semi-Annual</SelectItem>
                  <SelectItem value="annual">Annual</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="advance-payment">Advance Payment ({data.currency || 'USD'})</Label>
              <Input id="advance-payment" type="number" min="0" step="1000" value={data.advancePayment || ''} onChange={(e) => updateData({ advancePayment: parseFloat(e.target.value) || 0 })} placeholder="e.g., 10000" />
            </div>
          </div>
          <div>
            <Label htmlFor="recoupment-method">Recoupment Method</Label>
            <Textarea id="recoupment-method" value={data.recoupmentMethod || ''} onChange={(e) => updateData({ recoupmentMethod: e.target.value })} placeholder="Describe how advance payments will be recouped..." rows={3} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-green-600" />
            Accepted Payment Methods
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {PAYMENT_METHODS.map((method) => (
              <div key={method} className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-accent">
                <Checkbox id={`payment-${method}`} checked={data.paymentMethods?.includes(method) || false} onCheckedChange={() => togglePaymentMethod(method)} />
                <Label htmlFor={`payment-${method}`} className="text-sm font-normal flex-1 cursor-pointer">{method}</Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-600" />
            Late Payment Penalties
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            <Label htmlFor="late-penalties">Late Payment Fee (% per month) <Badge variant="destructive" className="ml-1 text-xs">*</Badge></Label>
            <div className="flex gap-2 items-center">
              <Input id="late-penalties" type="number" min="0" max="25" step="0.1" value={data.latePenalties || ''} onChange={(e) => updateData({ latePenalties: parseFloat(e.target.value) || 0 })} placeholder="e.g., 1.5" className="flex-1" />
              <Percent className="w-5 h-5 text-muted-foreground" />
            </div>
          </div>
        </CardContent>
      </Card>

      {data.paymentFrequency && data.paymentMethods && data.paymentMethods.length > 0 && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Payment Terms Complete</span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};