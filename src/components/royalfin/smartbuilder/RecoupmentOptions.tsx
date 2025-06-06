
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
import { toast } from 'sonner';
import { BadgeDollarSign, Calculator, TrendingUp, AlertCircle } from 'lucide-react';

interface RecoupmentOptionsProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const RecoupmentOptions = ({ data, updateData, onComplete }: RecoupmentOptionsProps) => {
  const [recoupment, setRecoupment] = useState(
    data.recoupment || {
      hasAdvance: false,
      advanceAmount: 0,
      advanceCurrency: 'USD',
      recoupmentMethod: 'royalty-deduction',
      recoupmentRate: 100,
      crossCollateralization: false,
      crossCollateralizationScope: '',
      interestOnAdvance: false,
      interestRate: 0,
      recoupmentPeriod: 'unlimited',
      periodMonths: 12,
      recoupmentPriority: 'first-priority',
      additionalTerms: ''
    }
  );

  const handleRecoupmentChange = (field: string, value: any) => {
    const updated = { ...recoupment, [field]: value };
    setRecoupment(updated);
    updateData({ recoupment: updated });
  };

  const calculateRecoupmentTime = () => {
    if (!recoupment.hasAdvance || !recoupment.advanceAmount) return null;
    
    // This is a simplified calculation for demonstration
    const monthlyRoyalty = 5000; // Assumed average monthly royalty
    const effectiveRate = recoupment.recoupmentRate / 100;
    const monthlyRecoupment = monthlyRoyalty * effectiveRate;
    
    if (monthlyRecoupment <= 0) return null;
    
    const months = Math.ceil(recoupment.advanceAmount / monthlyRecoupment);
    return months;
  };

  const handleCompleteStep = () => {
    if (recoupment.hasAdvance && !recoupment.advanceAmount) {
      toast.error("Please specify the advance amount");
      return;
    }

    if (recoupment.hasAdvance && recoupment.interestOnAdvance && !recoupment.interestRate) {
      toast.error("Please specify the interest rate for the advance");
      return;
    }

    updateData({ recoupment });
    onComplete();
    toast.success("Recoupment options defined successfully");
  };

  const estimatedRecoupmentTime = calculateRecoupmentTime();

  return (
    <div className="space-y-6">
      {/* Advance Payment Structure */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BadgeDollarSign size={20} className="text-green-600" />
            Advance Payment Structure
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="has-advance">Include Advance Payment</Label>
            <Switch
              id="has-advance"
              checked={recoupment.hasAdvance}
              onCheckedChange={(value) => handleRecoupmentChange('hasAdvance', value)}
            />
          </div>

          {recoupment.hasAdvance && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="advance-amount">Advance Amount</Label>
                  <Input
                    id="advance-amount"
                    type="number"
                    value={recoupment.advanceAmount}
                    onChange={(e) => handleRecoupmentChange('advanceAmount', parseFloat(e.target.value) || 0)}
                    placeholder="Enter advance amount"
                  />
                </div>
                <div>
                  <Label>Currency</Label>
                  <Select 
                    value={recoupment.advanceCurrency} 
                    onValueChange={(value) => handleRecoupmentChange('advanceCurrency', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD</SelectItem>
                      <SelectItem value="EUR">EUR</SelectItem>
                      <SelectItem value="GBP">GBP</SelectItem>
                      <SelectItem value="CAD">CAD</SelectItem>
                      <SelectItem value="JPY">JPY</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="interest-advance">Charge Interest on Advance</Label>
                <Switch
                  id="interest-advance"
                  checked={recoupment.interestOnAdvance}
                  onCheckedChange={(value) => handleRecoupmentChange('interestOnAdvance', value)}
                />
              </div>

              {recoupment.interestOnAdvance && (
                <div>
                  <Label htmlFor="interest-rate">Annual Interest Rate (%)</Label>
                  <Input
                    id="interest-rate"
                    type="number"
                    step="0.1"
                    value={recoupment.interestRate}
                    onChange={(e) => handleRecoupmentChange('interestRate', parseFloat(e.target.value) || 0)}
                    placeholder="Enter annual interest rate"
                  />
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Recoupment Methods */}
      {recoupment.hasAdvance && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator size={20} className="text-blue-600" />
              Recoupment Methods
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Recoupment Method</Label>
              <RadioGroup 
                value={recoupment.recoupmentMethod} 
                onValueChange={(value) => handleRecoupmentChange('recoupmentMethod', value)}
                className="mt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="royalty-deduction" id="royalty-deduction" />
                  <Label htmlFor="royalty-deduction">Royalty Deduction</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="revenue-share" id="revenue-share" />
                  <Label htmlFor="revenue-share">Revenue Share</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="fixed-schedule" id="fixed-schedule" />
                  <Label htmlFor="fixed-schedule">Fixed Payment Schedule</Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label htmlFor="recoupment-rate">Recoupment Rate (%)</Label>
              <Input
                id="recoupment-rate"
                type="number"
                min="1"
                max="100"
                value={recoupment.recoupmentRate}
                onChange={(e) => handleRecoupmentChange('recoupmentRate', parseFloat(e.target.value) || 100)}
                placeholder="Percentage of royalties used for recoupment"
              />
              <p className="text-xs text-gray-500 mt-1">
                Percentage of earned royalties that will be used to recoup the advance
              </p>
            </div>

            <div>
              <Label>Recoupment Period</Label>
              <Select 
                value={recoupment.recoupmentPeriod} 
                onValueChange={(value) => handleRecoupmentChange('recoupmentPeriod', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="unlimited">Unlimited (until fully recouped)</SelectItem>
                  <SelectItem value="limited">Limited Period</SelectItem>
                  <SelectItem value="contract-term">Contract Term Only</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {recoupment.recoupmentPeriod === 'limited' && (
              <div>
                <Label htmlFor="period-months">Recoupment Period (Months)</Label>
                <Input
                  id="period-months"
                  type="number"
                  min="1"
                  value={recoupment.periodMonths}
                  onChange={(e) => handleRecoupmentChange('periodMonths', parseInt(e.target.value) || 12)}
                  placeholder="Number of months"
                />
              </div>
            )}

            <div>
              <Label>Recoupment Priority</Label>
              <Select 
                value={recoupment.recoupmentPriority} 
                onValueChange={(value) => handleRecoupmentChange('recoupmentPriority', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="first-priority">First Priority (before other deductions)</SelectItem>
                  <SelectItem value="after-costs">After Direct Costs</SelectItem>
                  <SelectItem value="pro-rata">Pro-rata with Other Obligations</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Cross-Collateralization */}
      {recoupment.hasAdvance && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp size={20} className="text-purple-600" />
              Cross-Collateralization Options
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="cross-collateral">Enable Cross-Collateralization</Label>
              <Switch
                id="cross-collateral"
                checked={recoupment.crossCollateralization}
                onCheckedChange={(value) => handleRecoupmentChange('crossCollateralization', value)}
              />
            </div>

            {recoupment.crossCollateralization && (
              <div>
                <Label htmlFor="cross-scope">Cross-Collateralization Scope</Label>
                <Textarea
                  id="cross-scope"
                  value={recoupment.crossCollateralizationScope}
                  onChange={(e) => handleRecoupmentChange('crossCollateralizationScope', e.target.value)}
                  placeholder="Define which products, territories, or revenue streams can be used to recoup this advance..."
                  rows={3}
                />
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Recoupment Estimation */}
      {recoupment.hasAdvance && estimatedRecoupmentTime && (
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-700">
              <AlertCircle size={20} />
              Recoupment Estimation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm space-y-2">
              <div>
                <span className="font-medium">Advance Amount:</span>{' '}
                {recoupment.advanceAmount} {recoupment.advanceCurrency}
              </div>
              <div>
                <span className="font-medium">Recoupment Rate:</span>{' '}
                {recoupment.recoupmentRate}% of royalties
              </div>
              <div>
                <span className="font-medium">Estimated Recoupment Time:</span>{' '}
                {estimatedRecoupmentTime} months (based on projected royalties)
              </div>
              <p className="text-xs text-gray-600 mt-2">
                *This is an estimate based on projected average monthly royalties of $5,000
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Additional Terms */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Recoupment Terms</CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            <Label htmlFor="additional-terms">Additional Terms and Conditions</Label>
            <Textarea
              id="additional-terms"
              value={recoupment.additionalTerms}
              onChange={(e) => handleRecoupmentChange('additionalTerms', e.target.value)}
              placeholder="Add any additional terms, conditions, or special provisions related to advance recoupment..."
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleCompleteStep} className="px-8">
          Complete Recoupment Options
        </Button>
      </div>
    </div>
  );
};

export default RecoupmentOptions;
