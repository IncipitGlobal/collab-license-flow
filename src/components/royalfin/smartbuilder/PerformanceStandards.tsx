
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
import { Target, TrendingUp, Shield, Award, AlertTriangle, Plus, Trash2 } from 'lucide-react';

interface PerformanceStandardsProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

interface PerformanceMetric {
  id: string;
  name: string;
  target: number;
  unit: string;
  period: string;
  mandatory: boolean;
}

const PerformanceStandards = ({ data, updateData, onComplete }: PerformanceStandardsProps) => {
  const [performance, setPerformance] = useState(
    data.performanceStandards || {
      minimumRequirements: {
        salesTargets: [],
        marketingSpend: 0,
        territoryExpansion: false,
        launchDeadline: '',
        qualityStandards: []
      },
      qualityBrand: {
        brandGuidelines: '',
        qualityControl: true,
        approvalProcess: 'pre-approval',
        brandProtection: [],
        marketingApproval: true
      },
      territoryObligations: {
        exclusiveMarkets: [],
        penetrationTargets: [],
        distributionRequirements: '',
        localPartnership: false,
        regulatoryCompliance: true
      },
      remedies: {
        warningPeriod: 30,
        cureTime: 60,
        terminationRights: true,
        penaltyStructure: 'progressive',
        alternativeRemedies: []
      },
      additionalTerms: ''
    }
  );

  const [newMetric, setNewMetric] = useState<Partial<PerformanceMetric>>({
    name: '',
    target: 0,
    unit: 'units',
    period: 'annually',
    mandatory: true
  });

  const qualityStandardOptions = [
    'ISO 9001 Quality Management',
    'Industry-specific Standards',
    'Brand Style Guidelines',
    'Product Safety Standards',
    'Environmental Standards',
    'Packaging Requirements',
    'Customer Service Standards',
    'Technical Support Standards'
  ];

  const brandProtectionOptions = [
    'Trademark Usage Guidelines',
    'Logo and Design Standards',
    'Marketing Message Approval',
    'Co-branding Restrictions',
    'Domain Name Requirements',
    'Social Media Guidelines',
    'Advertising Standards',
    'Competitor Restrictions'
  ];

  const alternativeRemedyOptions = [
    'Enhanced Royalty Rates',
    'Additional Marketing Investment',
    'Exclusivity Reduction',
    'Territory Restrictions',
    'Performance Bonds',
    'Third-party Management',
    'Mandatory Training Programs',
    'Regular Performance Reviews'
  ];

  const handlePerformanceChange = (section: string, field: string, value: any) => {
    const updated = {
      ...performance,
      [section]: {
        ...performance[section],
        [field]: value
      }
    };
    setPerformance(updated);
    updateData({ performanceStandards: updated });
  };

  const addSalesTarget = () => {
    if (newMetric.name && newMetric.target) {
      const metric: PerformanceMetric = {
        id: Date.now().toString(),
        name: newMetric.name || '',
        target: newMetric.target || 0,
        unit: newMetric.unit || 'units',
        period: newMetric.period || 'annually',
        mandatory: newMetric.mandatory || true
      };

      const updated = [...(performance.minimumRequirements.salesTargets || []), metric];
      handlePerformanceChange('minimumRequirements', 'salesTargets', updated);
      setNewMetric({ name: '', target: 0, unit: 'units', period: 'annually', mandatory: true });
    }
  };

  const removeSalesTarget = (id: string) => {
    const updated = performance.minimumRequirements.salesTargets?.filter(t => t.id !== id) || [];
    handlePerformanceChange('minimumRequirements', 'salesTargets', updated);
  };

  const toggleQualityStandard = (standard: string) => {
    const current = performance.minimumRequirements.qualityStandards || [];
    const updated = current.includes(standard)
      ? current.filter(s => s !== standard)
      : [...current, standard];
    handlePerformanceChange('minimumRequirements', 'qualityStandards', updated);
  };

  const toggleBrandProtection = (protection: string) => {
    const current = performance.qualityBrand.brandProtection || [];
    const updated = current.includes(protection)
      ? current.filter(p => p !== protection)
      : [...current, protection];
    handlePerformanceChange('qualityBrand', 'brandProtection', updated);
  };

  const toggleRemedyOption = (remedy: string) => {
    const current = performance.remedies.alternativeRemedies || [];
    const updated = current.includes(remedy)
      ? current.filter(r => r !== remedy)
      : [...current, remedy];
    handlePerformanceChange('remedies', 'alternativeRemedies', updated);
  };

  const handleCompleteStep = () => {
    if (!performance.minimumRequirements.salesTargets || performance.minimumRequirements.salesTargets.length === 0) {
      toast.error("Please add at least one performance target");
      return;
    }

    if (!performance.remedies.warningPeriod || !performance.remedies.cureTime) {
      toast.error("Please specify warning and cure periods");
      return;
    }

    updateData({ performanceStandards: performance });
    onComplete();
    toast.success("Performance standards defined successfully");
  };

  return (
    <div className="space-y-6">
      {/* Minimum Performance Requirements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target size={20} className="text-blue-600" />
            Minimum Performance Requirements
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Sales and Performance Targets</Label>
            <div className="grid grid-cols-4 gap-2 mt-2">
              <Input
                placeholder="Target name"
                value={newMetric.name}
                onChange={(e) => setNewMetric({ ...newMetric, name: e.target.value })}
              />
              <Input
                type="number"
                placeholder="Target value"
                value={newMetric.target}
                onChange={(e) => setNewMetric({ ...newMetric, target: parseFloat(e.target.value) || 0 })}
              />
              <Select 
                value={newMetric.unit} 
                onValueChange={(value) => setNewMetric({ ...newMetric, unit: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="units">Units</SelectItem>
                  <SelectItem value="revenue">Revenue ($)</SelectItem>
                  <SelectItem value="percentage">Percentage (%)</SelectItem>
                  <SelectItem value="customers">Customers</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={addSalesTarget} size="sm">
                <Plus size={16} />
              </Button>
            </div>

            <div className="mt-3 space-y-2">
              {performance.minimumRequirements.salesTargets?.map((target) => (
                <div key={target.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <Badge variant={target.mandatory ? "default" : "secondary"}>
                      {target.mandatory ? "Mandatory" : "Optional"}
                    </Badge>
                    <span className="font-medium">{target.name}</span>
                    <span className="text-gray-600">
                      {target.target} {target.unit} {target.period}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeSalesTarget(target.id)}
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="marketing-spend">Minimum Marketing Spend</Label>
              <Input
                id="marketing-spend"
                type="number"
                value={performance.minimumRequirements.marketingSpend}
                onChange={(e) => handlePerformanceChange('minimumRequirements', 'marketingSpend', parseFloat(e.target.value) || 0)}
                placeholder="Annual marketing spend requirement"
              />
            </div>
            <div>
              <Label htmlFor="launch-deadline">Product Launch Deadline</Label>
              <Input
                id="launch-deadline"
                type="date"
                value={performance.minimumRequirements.launchDeadline}
                onChange={(e) => handlePerformanceChange('minimumRequirements', 'launchDeadline', e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="territory-expansion">Territory Expansion Required</Label>
            <Switch
              id="territory-expansion"
              checked={performance.minimumRequirements.territoryExpansion}
              onCheckedChange={(value) => handlePerformanceChange('minimumRequirements', 'territoryExpansion', value)}
            />
          </div>

          <div>
            <Label>Quality Standards Required</Label>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {qualityStandardOptions.map((standard) => (
                <div key={standard} className="flex items-center space-x-2">
                  <Checkbox
                    id={standard}
                    checked={performance.minimumRequirements.qualityStandards?.includes(standard)}
                    onCheckedChange={() => toggleQualityStandard(standard)}
                  />
                  <Label htmlFor={standard} className="text-sm">{standard}</Label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quality and Brand Standards */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award size={20} className="text-green-600" />
            Quality and Brand Standards
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="brand-guidelines">Brand Guidelines and Requirements</Label>
            <Textarea
              id="brand-guidelines"
              value={performance.qualityBrand.brandGuidelines}
              onChange={(e) => handlePerformanceChange('qualityBrand', 'brandGuidelines', e.target.value)}
              placeholder="Describe brand usage guidelines, visual identity requirements, and messaging standards..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="quality-control">Quality Control Process</Label>
              <Switch
                id="quality-control"
                checked={performance.qualityBrand.qualityControl}
                onCheckedChange={(value) => handlePerformanceChange('qualityBrand', 'qualityControl', value)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="marketing-approval">Marketing Material Approval</Label>
              <Switch
                id="marketing-approval"
                checked={performance.qualityBrand.marketingApproval}
                onCheckedChange={(value) => handlePerformanceChange('qualityBrand', 'marketingApproval', value)}
              />
            </div>
          </div>

          <div>
            <Label>Approval Process</Label>
            <RadioGroup 
              value={performance.qualityBrand.approvalProcess} 
              onValueChange={(value) => handlePerformanceChange('qualityBrand', 'approvalProcess', value)}
              className="mt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="pre-approval" id="pre-approval" />
                <Label htmlFor="pre-approval">Pre-approval Required</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="post-review" id="post-review" />
                <Label htmlFor="post-review">Post-launch Review</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="guidelines-only" id="guidelines-only" />
                <Label htmlFor="guidelines-only">Guidelines Compliance Only</Label>
              </div>
            </RadioGroup>
          </div>

          <div>
            <Label>Brand Protection Requirements</Label>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {brandProtectionOptions.map((protection) => (
                <div key={protection} className="flex items-center space-x-2">
                  <Checkbox
                    id={protection}
                    checked={performance.qualityBrand.brandProtection?.includes(protection)}
                    onCheckedChange={() => toggleBrandProtection(protection)}
                  />
                  <Label htmlFor={protection} className="text-sm">{protection}</Label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Territory-specific Obligations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp size={20} className="text-purple-600" />
            Territory-specific Obligations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="distribution-requirements">Distribution Requirements</Label>
            <Textarea
              id="distribution-requirements"
              value={performance.territoryObligations.distributionRequirements}
              onChange={(e) => handlePerformanceChange('territoryObligations', 'distributionRequirements', e.target.value)}
              placeholder="Describe distribution channel requirements, coverage obligations, and market penetration standards..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="local-partnership">Local Partnership Required</Label>
              <Switch
                id="local-partnership"
                checked={performance.territoryObligations.localPartnership}
                onCheckedChange={(value) => handlePerformanceChange('territoryObligations', 'localPartnership', value)}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="regulatory-compliance">Regulatory Compliance</Label>
              <Switch
                id="regulatory-compliance"
                checked={performance.territoryObligations.regulatoryCompliance}
                onCheckedChange={(value) => handlePerformanceChange('territoryObligations', 'regulatoryCompliance', value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Remedies and Enforcement */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle size={20} className="text-red-600" />
            Remedies and Enforcement
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="warning-period">Warning Period (Days)</Label>
              <Input
                id="warning-period"
                type="number"
                min="1"
                value={performance.remedies.warningPeriod}
                onChange={(e) => handlePerformanceChange('remedies', 'warningPeriod', parseInt(e.target.value) || 30)}
                placeholder="Days"
              />
            </div>
            <div>
              <Label htmlFor="cure-time">Cure Period (Days)</Label>
              <Input
                id="cure-time"
                type="number"
                min="1"
                value={performance.remedies.cureTime}
                onChange={(e) => handlePerformanceChange('remedies', 'cureTime', parseInt(e.target.value) || 60)}
                placeholder="Days"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Penalty Structure</Label>
              <Select 
                value={performance.remedies.penaltyStructure} 
                onValueChange={(value) => handlePerformanceChange('remedies', 'penaltyStructure', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fixed">Fixed Penalties</SelectItem>
                  <SelectItem value="progressive">Progressive Penalties</SelectItem>
                  <SelectItem value="percentage">Percentage-based</SelectItem>
                  <SelectItem value="none">No Monetary Penalties</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="termination-rights">Termination Rights</Label>
              <Switch
                id="termination-rights"
                checked={performance.remedies.terminationRights}
                onCheckedChange={(value) => handlePerformanceChange('remedies', 'terminationRights', value)}
              />
            </div>
          </div>

          <div>
            <Label>Alternative Remedies</Label>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {alternativeRemedyOptions.map((remedy) => (
                <div key={remedy} className="flex items-center space-x-2">
                  <Checkbox
                    id={remedy}
                    checked={performance.remedies.alternativeRemedies?.includes(remedy)}
                    onCheckedChange={() => toggleRemedyOption(remedy)}
                  />
                  <Label htmlFor={remedy} className="text-sm">{remedy}</Label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Terms */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Performance Terms</CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            <Label htmlFor="additional-terms">Additional Terms and Conditions</Label>
            <Textarea
              id="additional-terms"
              value={performance.additionalTerms}
              onChange={(e) => setPerformance({ ...performance, additionalTerms: e.target.value })}
              placeholder="Add any additional performance standards, obligations, or enforcement mechanisms..."
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleCompleteStep} className="px-8">
          Complete Performance Standards
        </Button>
      </div>
    </div>
  );
};

export default PerformanceStandards;
