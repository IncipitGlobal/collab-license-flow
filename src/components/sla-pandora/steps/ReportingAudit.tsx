
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { BarChart3, CheckCircle } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';

interface ReportingAuditProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const ReportingAudit: React.FC<ReportingAuditProps> = ({ data, updateData }) => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Reporting & Audit
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="audit-frequency">Audit Frequency</Label>
              <Select 
                value={data.auditFrequency || ''} 
                onValueChange={(value) => updateData({ auditFrequency: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="annually">Annually</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="next-audit-date">Next Audit Date</Label>
              <Input
                id="next-audit-date"
                type="date"
                value={data.nextAuditDate || ''}
                onChange={(e) => updateData({ nextAuditDate: e.target.value })}
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="automated-reminders"
              checked={Boolean(data.automatedReminders)}
              onCheckedChange={(checked) => updateData({ automatedReminders: Boolean(checked) })}
            />
            <Label htmlFor="automated-reminders">Enable automated reminders</Label>
          </div>
        </CardContent>
      </Card>

      {data.auditFrequency && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">
                {data.auditFrequency} audit schedule configured
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
