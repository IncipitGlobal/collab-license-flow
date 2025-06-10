
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Gavel, CheckCircle } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';

interface LegalSafeguardsProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const LegalSafeguards: React.FC<LegalSafeguardsProps> = ({ data, updateData }) => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gavel className="w-5 h-5 text-blue-600" />
            Legal Safeguards
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="liability-cap">Liability Cap</Label>
              <Input
                id="liability-cap"
                type="number"
                placeholder="e.g., 1000000"
                value={data.liabilityCap || ''}
                onChange={(e) => updateData({ liabilityCap: Number(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="governing-law">Governing Law</Label>
              <Select 
                value={data.governingLaw || ''} 
                onValueChange={(value) => updateData({ governingLaw: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select governing law" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="us">United States</SelectItem>
                  <SelectItem value="uk">United Kingdom</SelectItem>
                  <SelectItem value="eu">European Union</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dispute-resolution">Dispute Resolution Method</Label>
            <Select 
              value={data.disputeResolutionMethod || ''} 
              onValueChange={(value) => updateData({ disputeResolutionMethod: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="arbitration">Arbitration</SelectItem>
                <SelectItem value="mediation">Mediation</SelectItem>
                <SelectItem value="litigation">Litigation</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {data.liabilityCap && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">
                Legal safeguards configured with ${data.liabilityCap} liability cap
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
