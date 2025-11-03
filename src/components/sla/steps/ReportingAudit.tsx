import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { BarChart3, FileText, Shield, CheckCircle } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';

interface ReportingAuditProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

const REPORT_TYPES = [
  { id: 'sales', name: 'Sales Reports' },
  { id: 'usage', name: 'Usage Reports' },
  { id: 'financial', name: 'Financial Statements' },
  { id: 'compliance', name: 'Compliance Reports' }
];

export const ReportingAudit: React.FC<ReportingAuditProps> = ({ data, updateData }) => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Reporting Requirements
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Reporting Frequency <Badge variant="destructive" className="ml-1 text-xs">*</Badge></Label>
              <Select value={data.reportingFrequency || ''} onValueChange={(value: any) => updateData({ reportingFrequency: value })}>
                <SelectTrigger><SelectValue placeholder="Select frequency" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="annual">Annual</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Report Deadline (days)</Label>
              <Input type="number" value={data.reportDeadlineDays || 30} onChange={(e) => updateData({ reportDeadlineDays: parseInt(e.target.value) })} />
            </div>
          </div>
          <div className="space-y-2">
            {REPORT_TYPES.map(type => (
              <div key={type.id} className="flex items-center space-x-2 p-2 border rounded">
                <Checkbox id={type.id} /><Label htmlFor={type.id} className="text-sm">{type.name}</Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-600" />
            Audit Rights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-3 border rounded-lg">
            <div><Label className="text-sm">Enable Audit Rights</Label></div>
            <Switch checked={data.auditRightsEnabled || false} onCheckedChange={(checked) => updateData({ auditRightsEnabled: checked })} />
          </div>
        </CardContent>
      </Card>

      {data.reportingFrequency && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Reporting Complete</span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};