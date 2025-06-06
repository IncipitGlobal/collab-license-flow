import React, { useState } from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { toast } from 'sonner';
import { BarChart3, FileText, Search, Shield, Calendar, Database } from 'lucide-react';

interface ReportingAuditProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const ReportingAudit = ({ data, updateData, onComplete }: ReportingAuditProps) => {
  const [reporting, setReporting] = useState(
    data.reportingAudit || {
      salesReporting: {
        frequency: 'quarterly',
        deadline: 30,
        requiredMetrics: [],
        format: 'digital',
        detailLevel: 'summary'
      },
      auditRights: {
        enabled: true,
        frequency: 'annually',
        scope: 'financial-records',
        notice: 30,
        costResponsibility: 'licensee',
        thirdPartyAuditor: true
      },
      recordKeeping: {
        retention: 7,
        format: 'digital-and-physical',
        location: '',
        access: 'on-request',
        backup: true
      },
      compliance: {
        standardsRequired: [],
        certifications: [],
        monitoring: 'periodic',
        penalties: true
      },
      additionalTerms: ''
    }
  );

  const availableMetrics = [
    'Gross Revenue',
    'Net Revenue',
    'Units Sold',
    'Territory Breakdown',
    'Customer Demographics',
    'Distribution Channels',
    'Returns and Refunds',
    'Marketing Expenses',
    'Cost of Goods Sold',
    'Third-party Fees'
  ];

  const complianceStandards = [
    'GAAP (Generally Accepted Accounting Principles)',
    'IFRS (International Financial Reporting Standards)',
    'SOX (Sarbanes-Oxley Act)',
    'Industry-specific Standards',
    'ISO Quality Standards',
    'Environmental Standards',
    'Data Privacy Regulations',
    'Export Control Compliance'
  ];

  const certificationTypes = [
    'CPA Audit',
    'ISO Certification',
    'Industry Compliance Certificate',
    'Quality Assurance Certificate',
    'Environmental Compliance',
    'Data Security Certification'
  ];

  const handleReportingChange = (section: string, field: string, value: any) => {
    const updated = {
      ...reporting,
      [section]: {
        ...reporting[section],
        [field]: value
      }
    };
    setReporting(updated);
    updateData({ reportingAudit: updated });
  };

  const toggleMetric = (metric: string) => {
    const currentMetrics = reporting.salesReporting.requiredMetrics || [];
    const updated = currentMetrics.includes(metric)
      ? currentMetrics.filter(m => m !== metric)
      : [...currentMetrics, metric];
    handleReportingChange('salesReporting', 'requiredMetrics', updated);
  };

  const toggleStandard = (standard: string) => {
    const currentStandards = reporting.compliance.standardsRequired || [];
    const updated = currentStandards.includes(standard)
      ? currentStandards.filter(s => s !== standard)
      : [...currentStandards, standard];
    handleReportingChange('compliance', 'standardsRequired', updated);
  };

  const toggleCertification = (cert: string) => {
    const currentCerts = reporting.compliance.certifications || [];
    const updated = currentCerts.includes(cert)
      ? currentCerts.filter(c => c !== cert)
      : [...currentCerts, cert];
    handleReportingChange('compliance', 'certifications', updated);
  };

  const handleCompleteStep = () => {
    if (!reporting.salesReporting.requiredMetrics || reporting.salesReporting.requiredMetrics.length === 0) {
      toast.error("Please select at least one required reporting metric");
      return;
    }

    if (reporting.auditRights.enabled && !reporting.auditRights.notice) {
      toast.error("Please specify the audit notice period");
      return;
    }

    if (!reporting.recordKeeping.retention) {
      toast.error("Please specify the record retention period");
      return;
    }

    updateData({ reportingAudit: reporting });
    onComplete();
    toast.success("Reporting and audit provisions defined successfully");
  };

  return (
    <div className="space-y-6">
      {/* Sales Reporting Requirements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 size={20} className="text-blue-600" />
            Sales Reporting Requirements
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Reporting Frequency</Label>
              <Select 
                value={reporting.salesReporting.frequency} 
                onValueChange={(value) => handleReportingChange('salesReporting', 'frequency', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="semi-annually">Semi-Annually</SelectItem>
                  <SelectItem value="annually">Annually</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="deadline">Report Deadline (Days after period)</Label>
              <Input
                id="deadline"
                type="number"
                min="1"
                max="90"
                value={reporting.salesReporting.deadline}
                onChange={(e) => handleReportingChange('salesReporting', 'deadline', parseInt(e.target.value) || 30)}
                placeholder="Days"
              />
            </div>
          </div>

          <div>
            <Label>Required Metrics and Data Points</Label>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {availableMetrics.map((metric) => (
                <div key={metric} className="flex items-center space-x-2">
                  <Checkbox
                    id={metric}
                    checked={reporting.salesReporting.requiredMetrics?.includes(metric)}
                    onCheckedChange={() => toggleMetric(metric)}
                  />
                  <Label htmlFor={metric} className="text-sm">{metric}</Label>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {reporting.salesReporting.requiredMetrics?.map((metric) => (
                <Badge key={metric} variant="secondary">
                  {metric}
                </Badge>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Report Format</Label>
              <Select 
                value={reporting.salesReporting.format} 
                onValueChange={(value) => handleReportingChange('salesReporting', 'format', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="digital">Digital Only</SelectItem>
                  <SelectItem value="physical">Physical Only</SelectItem>
                  <SelectItem value="both">Digital and Physical</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Detail Level</Label>
              <Select 
                value={reporting.salesReporting.detailLevel} 
                onValueChange={(value) => handleReportingChange('salesReporting', 'detailLevel', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="summary">Summary Level</SelectItem>
                  <SelectItem value="detailed">Detailed</SelectItem>
                  <SelectItem value="transaction">Transaction Level</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Audit Rights and Procedures */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search size={20} className="text-green-600" />
            Audit Rights and Procedures
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="audit-enabled">Grant Audit Rights</Label>
            <Switch
              id="audit-enabled"
              checked={reporting.auditRights.enabled}
              onCheckedChange={(value) => handleReportingChange('auditRights', 'enabled', value)}
            />
          </div>

          {reporting.auditRights.enabled && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Maximum Audit Frequency</Label>
                  <Select 
                    value={reporting.auditRights.frequency} 
                    onValueChange={(value) => handleReportingChange('auditRights', 'frequency', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="semi-annually">Semi-Annually</SelectItem>
                      <SelectItem value="annually">Annually</SelectItem>
                      <SelectItem value="bi-annually">Every Two Years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="audit-notice">Audit Notice Period (Days)</Label>
                  <Input
                    id="audit-notice"
                    type="number"
                    min="1"
                    max="90"
                    value={reporting.auditRights.notice}
                    onChange={(e) => handleReportingChange('auditRights', 'notice', parseInt(e.target.value) || 30)}
                    placeholder="Days"
                  />
                </div>
              </div>

              <div>
                <Label>Audit Scope</Label>
                <RadioGroup 
                  value={reporting.auditRights.scope} 
                  onValueChange={(value) => handleReportingChange('auditRights', 'scope', value)}
                  className="mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="financial-records" id="financial-records" />
                    <Label htmlFor="financial-records">Financial Records Only</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="sales-marketing" id="sales-marketing" />
                    <Label htmlFor="sales-marketing">Sales and Marketing Records</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="comprehensive" id="comprehensive" />
                    <Label htmlFor="comprehensive">Comprehensive Business Records</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="royalty-specific" id="royalty-specific" />
                    <Label htmlFor="royalty-specific">Royalty-Related Records Only</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Audit Cost Responsibility</Label>
                  <Select 
                    value={reporting.auditRights.costResponsibility} 
                    onValueChange={(value) => handleReportingChange('auditRights', 'costResponsibility', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="licensor">Licensor Bears Cost</SelectItem>
                      <SelectItem value="licensee">Licensee Bears Cost</SelectItem>
                      <SelectItem value="shared">Shared Cost</SelectItem>
                      <SelectItem value="conditional">Conditional (based on findings)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="third-party">Allow Third-Party Auditors</Label>
                  <Switch
                    id="third-party"
                    checked={reporting.auditRights.thirdPartyAuditor}
                    onCheckedChange={(value) => handleReportingChange('auditRights', 'thirdPartyAuditor', value)}
                  />
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Record Keeping Obligations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database size={20} className="text-purple-600" />
            Record Keeping Obligations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="retention">Record Retention Period (Years)</Label>
              <Input
                id="retention"
                type="number"
                min="1"
                max="20"
                value={reporting.recordKeeping.retention}
                onChange={(e) => handleReportingChange('recordKeeping', 'retention', parseInt(e.target.value) || 7)}
                placeholder="Years"
              />
            </div>
            <div>
              <Label>Record Format Requirements</Label>
              <Select 
                value={reporting.recordKeeping.format} 
                onValueChange={(value) => handleReportingChange('recordKeeping', 'format', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="digital-only">Digital Only</SelectItem>
                  <SelectItem value="physical-only">Physical Only</SelectItem>
                  <SelectItem value="digital-and-physical">Digital and Physical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="location">Record Storage Location</Label>
            <Input
              id="location"
              value={reporting.recordKeeping.location}
              onChange={(e) => handleReportingChange('recordKeeping', 'location', e.target.value)}
              placeholder="Specify where records must be kept (country, state, specific facility)"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Record Access</Label>
              <Select 
                value={reporting.recordKeeping.access} 
                onValueChange={(value) => handleReportingChange('recordKeeping', 'access', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="immediate">Immediate Access</SelectItem>
                  <SelectItem value="on-request">Upon Request</SelectItem>
                  <SelectItem value="scheduled">Scheduled Access</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="backup">Require Record Backup</Label>
              <Switch
                id="backup"
                checked={reporting.recordKeeping.backup}
                onCheckedChange={(value) => handleReportingChange('recordKeeping', 'backup', value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Compliance and Standards */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield size={20} className="text-red-600" />
            Compliance and Standards
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Required Compliance Standards</Label>
            <div className="grid grid-cols-1 gap-3 mt-2">
              {complianceStandards.map((standard) => (
                <div key={standard} className="flex items-center space-x-2">
                  <Checkbox
                    id={standard}
                    checked={reporting.compliance.standardsRequired?.includes(standard)}
                    onCheckedChange={() => toggleStandard(standard)}
                  />
                  <Label htmlFor={standard} className="text-sm">{standard}</Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Label>Required Certifications</Label>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {certificationTypes.map((cert) => (
                <div key={cert} className="flex items-center space-x-2">
                  <Checkbox
                    id={cert}
                    checked={reporting.compliance.certifications?.includes(cert)}
                    onCheckedChange={() => toggleCertification(cert)}
                  />
                  <Label htmlFor={cert} className="text-sm">{cert}</Label>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Compliance Monitoring</Label>
              <Select 
                value={reporting.compliance.monitoring} 
                onValueChange={(value) => handleReportingChange('compliance', 'monitoring', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="continuous">Continuous</SelectItem>
                  <SelectItem value="periodic">Periodic</SelectItem>
                  <SelectItem value="annual">Annual</SelectItem>
                  <SelectItem value="on-demand">On-Demand</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="penalties">Non-Compliance Penalties</Label>
              <Switch
                id="penalties"
                checked={reporting.compliance.penalties}
                onCheckedChange={(value) => handleReportingChange('compliance', 'penalties', value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Terms */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Reporting Terms</CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            <Label htmlFor="additional-terms">Additional Terms and Conditions</Label>
            <Textarea
              id="additional-terms"
              value={reporting.additionalTerms}
              onChange={(e) => setReporting({ ...reporting, additionalTerms: e.target.value })}
              placeholder="Add any additional reporting, audit, or record keeping requirements..."
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleCompleteStep} className="px-8">
          Complete Reporting & Audit
        </Button>
      </div>
    </div>
  );
};

export default ReportingAudit;
