
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Calculator, CheckCircle } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';

interface FinancialTermsProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const FinancialTerms: React.FC<FinancialTermsProps> = ({ data, updateData }) => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-blue-600" />
            Financial Terms
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="royalty-rate">Royalty Rate (%)</Label>
              <Input
                id="royalty-rate"
                type="number"
                placeholder="e.g., 12"
                value={data.royaltyRate || ''}
                onChange={(e) => updateData({ royaltyRate: Number(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="minimum-guarantee">Minimum Guarantee</Label>
              <Input
                id="minimum-guarantee"
                type="number"
                placeholder="e.g., 50000"
                value={data.minimumGuarantee || ''}
                onChange={(e) => updateData({ minimumGuarantee: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="maximum-cap">Maximum Cap</Label>
              <Input
                id="maximum-cap"
                type="number"
                placeholder="e.g., 1000000"
                value={data.maximumCap || ''}
                onChange={(e) => updateData({ maximumCap: Number(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Select value={data.currency || ''} onValueChange={(value) => updateData({ currency: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="GBP">GBP</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="cpi-escalator"
              checked={Boolean(data.cpiEscalator)}
              onCheckedChange={(checked) => updateData({ cpiEscalator: Boolean(checked) })}
            />
            <Label htmlFor="cpi-escalator">Enable CPI Escalator</Label>
          </div>
        </CardContent>
      </Card>

      {data.royaltyRate && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">
                Financial terms configured: {data.royaltyRate}% royalty rate
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
