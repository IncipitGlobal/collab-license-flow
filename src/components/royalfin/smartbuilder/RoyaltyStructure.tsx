
import React, { useState } from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RoyaltyRateConfig, RoyaltyConfig } from '@/components/royalfin/RoyaltyRateConfig';
import { toast } from 'sonner';
import { DollarSign, Percent, Calculator, TrendingUp } from 'lucide-react';

interface RoyaltyStructureProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const RoyaltyStructure = ({ data, updateData, onComplete }: RoyaltyStructureProps) => {
  const [royaltyConfig, setRoyaltyConfig] = useState<RoyaltyConfig>(
    data.royaltyStructure?.config || {
      type: 'fixed',
      fixedRate: 5,
      rateType: 'percentage',
      currency: 'USD',
      revenueBase: 'gross'
    }
  );

  const [minimumGuarantee, setMinimumGuarantee] = useState(
    data.royaltyStructure?.minimumGuarantee || {
      enabled: false,
      amount: 0,
      period: 'annually',
      currency: 'USD'
    }
  );

  const [revenueDefinition, setRevenueDefinition] = useState(
    data.royaltyStructure?.revenueDefinition || {
      inclusionCriteria: '',
      exclusionCriteria: '',
      deductionsAllowed: false,
      deductionTypes: []
    }
  );

  const handleRoyaltyConfigChange = (config: RoyaltyConfig) => {
    setRoyaltyConfig(config);
    updateData({
      royaltyStructure: {
        ...data.royaltyStructure,
        config
      }
    });
  };

  const handleMinimumGuaranteeChange = (field: string, value: any) => {
    const updated = { ...minimumGuarantee, [field]: value };
    setMinimumGuarantee(updated);
    updateData({
      royaltyStructure: {
        ...data.royaltyStructure,
        minimumGuarantee: updated
      }
    });
  };

  const handleRevenueDefinitionChange = (field: string, value: any) => {
    const updated = { ...revenueDefinition, [field]: value };
    setRevenueDefinition(updated);
    updateData({
      royaltyStructure: {
        ...data.royaltyStructure,
        revenueDefinition: updated
      }
    });
  };

  const handleCompleteStep = () => {
    // Validate that required fields are filled
    if (!royaltyConfig.type) {
      toast.error("Please select a royalty structure type");
      return;
    }

    updateData({
      royaltyStructure: {
        config: royaltyConfig,
        minimumGuarantee,
        revenueDefinition
      }
    });

    onComplete();
    toast.success("Base royalty structure defined successfully");
  };

  return (
    <div className="space-y-6">
      {/* Main Royalty Configuration */}
      <RoyaltyRateConfig 
        config={royaltyConfig}
        onChange={handleRoyaltyConfigChange}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Minimum Guarantee */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign size={20} className="text-green-600" />
              Minimum Guarantee
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="mg-enabled">Enable Minimum Guarantee</Label>
              <Switch
                id="mg-enabled"
                checked={minimumGuarantee.enabled}
                onCheckedChange={(value) => handleMinimumGuaranteeChange('enabled', value)}
              />
            </div>

            {minimumGuarantee.enabled && (
              <>
                <div>
                  <Label htmlFor="mg-amount">Guaranteed Amount</Label>
                  <Input
                    id="mg-amount"
                    type="number"
                    value={minimumGuarantee.amount}
                    onChange={(e) => handleMinimumGuaranteeChange('amount', parseFloat(e.target.value) || 0)}
                    placeholder="Enter amount"
                  />
                </div>

                <div>
                  <Label>Payment Period</Label>
                  <Select 
                    value={minimumGuarantee.period} 
                    onValueChange={(value) => handleMinimumGuaranteeChange('period', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annually">Annually</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Currency</Label>
                  <Select 
                    value={minimumGuarantee.currency} 
                    onValueChange={(value) => handleMinimumGuaranteeChange('currency', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD</SelectItem>
                      <SelectItem value="EUR">EUR</SelectItem>
                      <SelectItem value="GBP">GBP</SelectItem>
                      <SelectItem value="CAD">CAD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Revenue Definition */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator size={20} className="text-blue-600" />
              Revenue Definition
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="inclusion-criteria">Inclusion Criteria</Label>
              <Textarea
                id="inclusion-criteria"
                value={revenueDefinition.inclusionCriteria}
                onChange={(e) => handleRevenueDefinitionChange('inclusionCriteria', e.target.value)}
                placeholder="Define what revenue streams are included in royalty calculations..."
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="exclusion-criteria">Exclusion Criteria</Label>
              <Textarea
                id="exclusion-criteria"
                value={revenueDefinition.exclusionCriteria}
                onChange={(e) => handleRevenueDefinitionChange('exclusionCriteria', e.target.value)}
                placeholder="Define what revenue streams are excluded from royalty calculations..."
                rows={3}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="deductions-allowed">Allow Revenue Deductions</Label>
              <Switch
                id="deductions-allowed"
                checked={revenueDefinition.deductionsAllowed}
                onCheckedChange={(value) => handleRevenueDefinitionChange('deductionsAllowed', value)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Summary Card */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-700">
            <TrendingUp size={20} />
            Royalty Structure Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-medium">Base Rate:</span>{' '}
              {royaltyConfig.type === 'fixed' 
                ? `${royaltyConfig.fixedRate || 0}${royaltyConfig.rateType === 'percentage' ? '%' : ` ${royaltyConfig.currency}`}`
                : `Variable (${royaltyConfig.baseRate || 0}${royaltyConfig.rateType === 'percentage' ? '%' : ` ${royaltyConfig.currency}`} base)`
              }
            </div>
            <div>
              <span className="font-medium">Revenue Base:</span>{' '}
              {royaltyConfig.revenueBase === 'gross' ? 'Gross Revenue' : 'Net Revenue'}
            </div>
            <div>
              <span className="font-medium">Minimum Guarantee:</span>{' '}
              {minimumGuarantee.enabled 
                ? `${minimumGuarantee.amount} ${minimumGuarantee.currency} ${minimumGuarantee.period}`
                : 'None'
              }
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleCompleteStep} className="px-8">
          Complete Base Royalty Structure
        </Button>
      </div>
    </div>
  );
};

export default RoyaltyStructure;
