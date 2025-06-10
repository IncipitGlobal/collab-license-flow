
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { FileText, CheckCircle } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';

interface AgreementInitialisationProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const AgreementInitialisation: React.FC<AgreementInitialisationProps> = ({ data, updateData }) => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Agreement Initialisation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="agreement-type">Agreement Type</Label>
              <Select 
                value={data.agreementType || ''} 
                onValueChange={(value) => updateData({ agreementType: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select agreement type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="licensing">Licensing Agreement</SelectItem>
                  <SelectItem value="distribution">Distribution Agreement</SelectItem>
                  <SelectItem value="co-branding">Co-branding Partnership</SelectItem>
                  <SelectItem value="franchise">Franchise Agreement</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="agreement-title">Agreement Title</Label>
              <Input
                id="agreement-title"
                placeholder="Enter agreement title"
                value={data.agreementTitle || ''}
                onChange={(e) => updateData({ agreementTitle: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="effective-date">Effective Date</Label>
              <Input
                id="effective-date"
                type="date"
                value={data.effectiveDate || ''}
                onChange={(e) => updateData({ effectiveDate: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="expiration-date">Expiration Date</Label>
              <Input
                id="expiration-date"
                type="date"
                value={data.expirationDate || ''}
                onChange={(e) => updateData({ expirationDate: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="licensing-description">Licensing Description</Label>
            <Textarea
              id="licensing-description"
              placeholder="Describe the scope and nature of this licensing agreement..."
              value={data.licensingDescription || ''}
              onChange={(e) => updateData({ licensingDescription: e.target.value })}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {data.agreementType && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">
                {data.agreementType} agreement initialized
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
