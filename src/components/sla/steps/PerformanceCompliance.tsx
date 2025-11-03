import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Target, CheckCircle } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';

interface PerformanceComplianceProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

export const PerformanceCompliance: React.FC<PerformanceComplianceProps> = ({ data, updateData }) => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-600" />
            Performance Standards & KPIs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Quality Requirements <Badge variant="destructive" className="ml-1 text-xs">*</Badge></Label>
            <Textarea value={data.qualityStandards || ''} onChange={(e) => updateData({ qualityStandards: e.target.value })} placeholder="Define quality standards..." rows={4} />
          </div>
          <div>
            <Label>Material Breach Definition <Badge variant="destructive" className="ml-1 text-xs">*</Badge></Label>
            <Textarea value={data.materialBreachDefinition || ''} onChange={(e) => updateData({ materialBreachDefinition: e.target.value })} placeholder="Define material breach..." rows={4} />
          </div>
          <div>
            <Label>Remediation Period (days)</Label>
            <Input type="number" value={data.remediationPeriodDays || 30} onChange={(e) => updateData({ remediationPeriodDays: parseInt(e.target.value) })} />
          </div>
        </CardContent>
      </Card>

      {data.qualityStandards && data.materialBreachDefinition && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Performance Standards Complete</span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};