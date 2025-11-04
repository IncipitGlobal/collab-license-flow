import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Shield, Scale, AlertTriangle, CheckCircle } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';

interface LegalSafeguardsProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

export const LegalSafeguards: React.FC<LegalSafeguardsProps> = ({ data, updateData }) => {
  const isComplete = data.indemnificationScope && 
    data.liabilityLimit && 
    data.disputeResolution && 
    data.governingLaw;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            Indemnification & Liability
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>
              Indemnification Scope <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
            </Label>
            <Textarea
              value={data.indemnificationScope || ''}
              onChange={(e) => updateData({ indemnificationScope: e.target.value })}
              placeholder="Define what each party agrees to indemnify the other party against (e.g., third-party IP claims, product liability, breach of representations...)"
              rows={5}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Specify circumstances under which parties will defend and hold each other harmless
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
            <div>
              <Label>
                Liability Limit (USD) <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Input
                type="number"
                placeholder="500000"
                value={data.liabilityLimit || ''}
                onChange={(e) => updateData({ liabilityLimit: parseFloat(e.target.value) })}
                className="mt-2"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Maximum liability cap per party
              </p>
            </div>

            <div>
              <Label>Insurance Coverage (USD)</Label>
              <Input
                type="number"
                placeholder="1000000"
                value={data.insuranceAmount || ''}
                onChange={(e) => updateData({ insuranceAmount: parseFloat(e.target.value) })}
                className="mt-2"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Minimum insurance requirement
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <Label className="text-sm font-medium">Require Insurance Coverage</Label>
              <p className="text-xs text-muted-foreground mt-1">
                Parties must maintain specified insurance
              </p>
            </div>
            <Switch
              checked={data.insuranceRequired || false}
              onCheckedChange={(checked) => updateData({ insuranceRequired: checked })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-purple-600" />
            Dispute Resolution
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>
              Dispute Resolution Method <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
            </Label>
            <Select
              value={data.disputeResolution || ''}
              onValueChange={(value: any) => updateData({ disputeResolution: value })}
            >
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select resolution method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="arbitration">
                  <div className="flex flex-col">
                    <span className="font-medium">Binding Arbitration</span>
                    <span className="text-xs text-muted-foreground">Private, faster, final decision</span>
                  </div>
                </SelectItem>
                <SelectItem value="mediation">
                  <div className="flex flex-col">
                    <span className="font-medium">Mediation</span>
                    <span className="text-xs text-muted-foreground">Facilitated negotiation, non-binding</span>
                  </div>
                </SelectItem>
                <SelectItem value="litigation">
                  <div className="flex flex-col">
                    <span className="font-medium">Court Litigation</span>
                    <span className="text-xs text-muted-foreground">Traditional court proceedings</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>
              Governing Law / Jurisdiction <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
            </Label>
            <Input
              placeholder="e.g., State of New York, United States"
              value={data.governingLaw || ''}
              onChange={(e) => updateData({ governingLaw: e.target.value })}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Which laws govern this agreement and where disputes will be heard
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-amber-50 border-amber-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-amber-800">
            <AlertTriangle className="w-5 h-5" />
            Legal Review Recommended
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-amber-700">
          <p>
            These legal safeguards are critical to protecting all parties. We strongly recommend 
            having these terms reviewed by legal counsel familiar with IP licensing and the 
            relevant jurisdictions before finalizing the agreement.
          </p>
        </CardContent>
      </Card>

      {isComplete && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Legal safeguards configured</span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
