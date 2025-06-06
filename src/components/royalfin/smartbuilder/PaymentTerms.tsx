
import React, { useState } from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Clock, CreditCard, AlertTriangle, DollarSign, Calendar } from 'lucide-react';

interface PaymentTermsProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const PaymentTerms = ({ data, updateData, onComplete }: PaymentTermsProps) => {
  const [paymentTerms, setPaymentTerms] = useState(
    data.paymentTerms || {
      paymentSchedule: 'quarterly',
      paymentDelay: 30,
      paymentMethods: [],
      currency: 'USD',
      bankingDetails: '',
      latePenalties: true,
      latePenaltyRate: 1.5,
      latePenaltyType: 'monthly',
      minimumThreshold: 100,
      escrowRequired: false,
      escrowTerms: '',
      auditRights: true,
      auditFrequency: 'annually',
      auditNotice: 30,
      recordKeeping: 'digital-and-physical',
      recordRetention: 7,
      additionalTerms: ''
    }
  );

  const availablePaymentMethods = [
    'Bank Transfer/Wire',
    'ACH/Direct Deposit',
    'Check',
    'Digital Wallet',
    'Cryptocurrency',
    'PayPal',
    'International Wire',
    'Letter of Credit'
  ];

  const handlePaymentTermsChange = (field: string, value: any) => {
    const updated = { ...paymentTerms, [field]: value };
    setPaymentTerms(updated);
    updateData({ paymentTerms: updated });
  };

  const togglePaymentMethod = (method: string) => {
    const currentMethods = paymentTerms.paymentMethods || [];
    const updated = currentMethods.includes(method)
      ? currentMethods.filter(m => m !== method)
      : [...currentMethods, method];
    handlePaymentTermsChange('paymentMethods', updated);
  };

  const getPaymentScheduleDescription = (schedule: string) => {
    switch (schedule) {
      case 'monthly': return 'Payments due monthly, typically by the 15th of the following month';
      case 'quarterly': return 'Payments due quarterly, within 30-45 days after quarter end';
      case 'semi-annually': return 'Payments due twice yearly, within 60 days after period end';
      case 'annually': return 'Payments due annually, within 90 days after year end';
      default: return '';
    }
  };

  const handleCompleteStep = () => {
    if (!paymentTerms.paymentMethods || paymentTerms.paymentMethods.length === 0) {
      toast.error("Please select at least one payment method");
      return;
    }

    if (paymentTerms.latePenalties && !paymentTerms.latePenaltyRate) {
      toast.error("Please specify the late penalty rate");
      return;
    }

    if (paymentTerms.escrowRequired && !paymentTerms.escrowTerms) {
      toast.error("Please provide escrow terms and conditions");
      return;
    }

    updateData({ paymentTerms });
    onComplete();
    toast.success("Payment terms defined successfully");
  };

  return (
    <div className="space-y-6">
      {/* Payment Schedule */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar size={20} className="text-blue-600" />
            Payment Schedule
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Payment Frequency</Label>
            <RadioGroup 
              value={paymentTerms.paymentSchedule} 
              onValueChange={(value) => handlePaymentTermsChange('paymentSchedule', value)}
              className="mt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="monthly" id="monthly" />
                <Label htmlFor="monthly">Monthly</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="quarterly" id="quarterly" />
                <Label htmlFor="quarterly">Quarterly</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="semi-annually" id="semi-annually" />
                <Label htmlFor="semi-annually">Semi-Annually</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="annually" id="annually" />
                <Label htmlFor="annually">Annually</Label>
              </div>
            </RadioGroup>
            <p className="text-sm text-gray-500 mt-2">
              {getPaymentScheduleDescription(paymentTerms.paymentSchedule)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="payment-delay">Payment Delay (Days)</Label>
              <Input
                id="payment-delay"
                type="number"
                min="0"
                max="90"
                value={paymentTerms.paymentDelay}
                onChange={(e) => handlePaymentTermsChange('paymentDelay', parseInt(e.target.value) || 30)}
                placeholder="Days after period end"
              />
            </div>
            <div>
              <Label htmlFor="minimum-threshold">Minimum Payment Threshold</Label>
              <Input
                id="minimum-threshold"
                type="number"
                min="0"
                value={paymentTerms.minimumThreshold}
                onChange={(e) => handlePaymentTermsChange('minimumThreshold', parseFloat(e.target.value) || 0)}
                placeholder="Minimum amount to trigger payment"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard size={20} className="text-green-600" />
            Payment Methods and Processing
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Accepted Payment Methods</Label>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {availablePaymentMethods.map((method) => (
                <div key={method} className="flex items-center space-x-2">
                  <Checkbox
                    id={method}
                    checked={paymentTerms.paymentMethods?.includes(method)}
                    onCheckedChange={() => togglePaymentMethod(method)}
                  />
                  <Label htmlFor={method} className="text-sm">{method}</Label>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {paymentTerms.paymentMethods?.map((method) => (
                <Badge key={method} variant="secondary">
                  {method}
                </Badge>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Payment Currency</Label>
              <Select 
                value={paymentTerms.currency} 
                onValueChange={(value) => handlePaymentTermsChange('currency', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD - US Dollar</SelectItem>
                  <SelectItem value="EUR">EUR - Euro</SelectItem>
                  <SelectItem value="GBP">GBP - British Pound</SelectItem>
                  <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                  <SelectItem value="JPY">JPY - Japanese Yen</SelectItem>
                  <SelectItem value="AUD">AUD - Australian Dollar</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="banking-details">Banking and Payment Details</Label>
            <Textarea
              id="banking-details"
              value={paymentTerms.bankingDetails}
              onChange={(e) => handlePaymentTermsChange('bankingDetails', e.target.value)}
              placeholder="Provide banking details, payment instructions, or reference information..."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Late Payment Penalties */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle size={20} className="text-red-600" />
            Late Payment Penalties
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="late-penalties">Enable Late Payment Penalties</Label>
            <Switch
              id="late-penalties"
              checked={paymentTerms.latePenalties}
              onCheckedChange={(value) => handlePaymentTermsChange('latePenalties', value)}
            />
          </div>

          {paymentTerms.latePenalties && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="penalty-rate">Penalty Rate (%)</Label>
                  <Input
                    id="penalty-rate"
                    type="number"
                    step="0.1"
                    min="0"
                    value={paymentTerms.latePenaltyRate}
                    onChange={(e) => handlePaymentTermsChange('latePenaltyRate', parseFloat(e.target.value) || 0)}
                    placeholder="Penalty percentage"
                  />
                </div>
                <div>
                  <Label>Penalty Period</Label>
                  <Select 
                    value={paymentTerms.latePenaltyType} 
                    onValueChange={(value) => handlePaymentTermsChange('latePenaltyType', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Per Day</SelectItem>
                      <SelectItem value="monthly">Per Month</SelectItem>
                      <SelectItem value="one-time">One-time Fee</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Escrow Requirements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign size={20} className="text-purple-600" />
            Escrow and Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="escrow-required">Require Escrow Account</Label>
            <Switch
              id="escrow-required"
              checked={paymentTerms.escrowRequired}
              onCheckedChange={(value) => handlePaymentTermsChange('escrowRequired', value)}
            />
          </div>

          {paymentTerms.escrowRequired && (
            <div>
              <Label htmlFor="escrow-terms">Escrow Terms and Conditions</Label>
              <Textarea
                id="escrow-terms"
                value={paymentTerms.escrowTerms}
                onChange={(e) => handlePaymentTermsChange('escrowTerms', e.target.value)}
                placeholder="Define escrow requirements, release conditions, and management terms..."
                rows={4}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Audit and Verification */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock size={20} className="text-indigo-600" />
            Audit and Verification Rights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="audit-rights">Grant Audit Rights</Label>
            <Switch
              id="audit-rights"
              checked={paymentTerms.auditRights}
              onCheckedChange={(value) => handlePaymentTermsChange('auditRights', value)}
            />
          </div>

          {paymentTerms.auditRights && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Audit Frequency</Label>
                  <Select 
                    value={paymentTerms.auditFrequency} 
                    onValueChange={(value) => handlePaymentTermsChange('auditFrequency', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="annually">Annually</SelectItem>
                      <SelectItem value="bi-annually">Bi-annually</SelectItem>
                      <SelectItem value="as-needed">As Needed</SelectItem>
                      <SelectItem value="upon-request">Upon Request</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="audit-notice">Audit Notice Period (Days)</Label>
                  <Input
                    id="audit-notice"
                    type="number"
                    min="1"
                    max="90"
                    value={paymentTerms.auditNotice}
                    onChange={(e) => handlePaymentTermsChange('auditNotice', parseInt(e.target.value) || 30)}
                    placeholder="Notice period"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Record Keeping Format</Label>
                  <Select 
                    value={paymentTerms.recordKeeping} 
                    onValueChange={(value) => handlePaymentTermsChange('recordKeeping', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="digital-only">Digital Only</SelectItem>
                      <SelectItem value="physical-only">Physical Only</SelectItem>
                      <SelectItem value="digital-and-physical">Digital and Physical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="record-retention">Record Retention (Years)</Label>
                  <Input
                    id="record-retention"
                    type="number"
                    min="1"
                    max="20"
                    value={paymentTerms.recordRetention}
                    onChange={(e) => handlePaymentTermsChange('recordRetention', parseInt(e.target.value) || 7)}
                    placeholder="Years to retain"
                  />
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Additional Terms */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Payment Terms</CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            <Label htmlFor="additional-terms">Additional Terms and Conditions</Label>
            <Textarea
              id="additional-terms"
              value={paymentTerms.additionalTerms}
              onChange={(e) => handlePaymentTermsChange('additionalTerms', e.target.value)}
              placeholder="Add any additional payment terms, special conditions, or processing requirements..."
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleCompleteStep} className="px-8">
          Complete Payment Terms
        </Button>
      </div>
    </div>
  );
};

export default PaymentTerms;
