import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { 
  BarChart3, FileText, Calendar, Upload, Plus, X, 
  CheckCircle, AlertTriangle, Settings
} from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface ReportingAuditProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const ReportingAudit: React.FC<ReportingAuditProps> = ({
  data,
  updateData
}) => {
  const [newKPI, setNewKPI] = useState('');
  const [newEvidenceType, setNewEvidenceType] = useState('');

  const kpiTypes = [
    'Revenue Growth', 'Market Penetration', 'Brand Awareness', 'Customer Acquisition',
    'Conversion Rate', 'Engagement Rate', 'Distribution Reach', 'Compliance Score',
    'Quality Metrics', 'Performance Benchmarks'
  ];

  const evidenceTypes = [
    'Sales Reports', 'Marketing Analytics', 'Financial Statements', 'Usage Logs',
    'Customer Feedback', 'Compliance Certificates', 'Performance Data', 'Audit Trails',
    'Distribution Reports', 'Brand Monitoring'
  ];

  const auditFrequencies = [
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' },
    { value: 'semi-annual', label: 'Semi-Annual' },
    { value: 'annual', label: 'Annual' },
    { value: 'on-demand', label: 'On-Demand' }
  ];

  const addKPI = () => {
    if (!newKPI) return;
    const currentKPIs = data.kpiList || [];
    updateData({ kpiList: [...currentKPIs, newKPI] });
    setNewKPI('');
    toast.success('KPI added successfully');
  };

  const removeKPI = (index: number) => {
    const currentKPIs = data.kpiList || [];
    const updatedKPIs = currentKPIs.filter((_, i) => i !== index);
    updateData({ kpiList: updatedKPIs });
  };

  const addEvidenceType = () => {
    if (!newEvidenceType) return;
    const currentTypes = data.evidenceTypes || [];
    updateData({ evidenceTypes: [...currentTypes, newEvidenceType] });
    setNewEvidenceType('');
    toast.success('Evidence type added successfully');
  };

  const removeEvidenceType = (index: number) => {
    const currentTypes = data.evidenceTypes || [];
    const updatedTypes = currentTypes.filter((_, i) => i !== index);
    updateData({ evidenceTypes: updatedTypes });
  };

  return (
    <div className="space-y-6">
      {/* KPI Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            Key Performance Indicators (KPIs)
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Define metrics to track agreement performance and compliance
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Select value={newKPI} onValueChange={setNewKPI}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Select KPI type" />
              </SelectTrigger>
              <SelectContent>
                {kpiTypes.map(kpi => (
                  <SelectItem key={kpi} value={kpi}>
                    {kpi}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={addKPI} disabled={!newKPI}>
              <Plus className="w-4 h-4 mr-2" />
              Add KPI
            </Button>
          </div>

          {data.kpiList && data.kpiList.length > 0 && (
            <div className="space-y-2">
              <Label>Selected KPIs ({data.kpiList.length})</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {data.kpiList.map((kpi, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="font-medium">{kpi}</span>
                    <Button variant="ghost" size="sm" onClick={() => removeKPI(index)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Audit Frequency */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-green-600" />
            Audit Frequency & Schedule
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
                  {auditFrequencies.map(freq => (
                    <SelectItem key={freq.value} value={freq.value}>
                      {freq.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="next-audit">Next Audit Date</Label>
              <Input
                id="next-audit"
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
            <Label htmlFor="automated-reminders" className="text-sm">
              Enable automated audit reminders
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Evidence Types */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-600" />
            Evidence Types & Documentation
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Specify required documentation and evidence for audits
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Select value={newEvidenceType} onValueChange={setNewEvidenceType}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Select evidence type" />
              </SelectTrigger>
              <SelectContent>
                {evidenceTypes.map(type => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={addEvidenceType} disabled={!newEvidenceType}>
              <Plus className="w-4 h-4 mr-2" />
              Add Type
            </Button>
          </div>

          {data.evidenceTypes && data.evidenceTypes.length > 0 && (
            <div className="space-y-2">
              <Label>Required Evidence Types ({data.evidenceTypes.length})</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {data.evidenceTypes.map((type, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="font-medium">{type}</span>
                    <Button variant="ghost" size="sm" onClick={() => removeEvidenceType(index)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Summary */}
      {((data.kpiList && data.kpiList.length > 0) || data.auditFrequency) && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-900">Reporting & Audit Configuration</span>
            </div>
            <div className="text-sm text-green-700 space-y-1">
              <p>• {data.kpiList?.length || 0} KPIs configured for tracking</p>
              <p>• Audit frequency: {data.auditFrequency || 'Not set'}</p>
              <p>• {data.evidenceTypes?.length || 0} evidence types required</p>
              <p>• Automated reminders: {data.automatedReminders ? 'Enabled' : 'Disabled'}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
