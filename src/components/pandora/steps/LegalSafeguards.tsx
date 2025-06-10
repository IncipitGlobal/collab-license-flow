
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { 
  Shield, Scale, AlertTriangle, FileText, Plus, X, 
  CheckCircle, Gavel, Users, Globe
} from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';
import { toast } from 'sonner';

interface LegalSafeguardsProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const LegalSafeguards: React.FC<LegalSafeguardsProps> = ({
  data,
  updateData
}) => {
  const [newInsuranceType, setNewInsuranceType] = useState('');
  const [newLiabilityClause, setNewLiabilityClause] = useState('');

  const insuranceTypes = [
    'Professional Indemnity', 'Product Liability', 'General Liability', 
    'Cyber Liability', 'Errors & Omissions', 'Directors & Officers',
    'Intellectual Property Insurance', 'Media Liability'
  ];

  const liabilityOptions = [
    'Mutual Indemnification', 'Limited Liability Cap', 'Consequential Damages Exclusion',
    'Intellectual Property Indemnity', 'Third Party Claims Protection', 'Force Majeure'
  ];

  const disputeResolutionMethods = [
    { value: 'arbitration', label: 'Binding Arbitration' },
    { value: 'mediation', label: 'Mediation' },
    { value: 'litigation', label: 'Court Litigation' },
    { value: 'expert-determination', label: 'Expert Determination' },
    { value: 'tiered', label: 'Tiered Dispute Resolution' }
  ];

  const addInsuranceRequirement = () => {
    if (!newInsuranceType) return;
    const currentInsurance = data.insuranceRequirements || [];
    updateData({ insuranceRequirements: [...currentInsurance, newInsuranceType] });
    setNewInsuranceType('');
    toast.success('Insurance requirement added');
  };

  const removeInsuranceRequirement = (index: number) => {
    const currentInsurance = data.insuranceRequirements || [];
    const updatedInsurance = currentInsurance.filter((_, i) => i !== index);
    updateData({ insuranceRequirements: updatedInsurance });
  };

  const addLiabilityClause = () => {
    if (!newLiabilityClause) return;
    const currentClauses = data.liabilityClauses || [];
    updateData({ liabilityClauses: [...currentClauses, newLiabilityClause] });
    setNewLiabilityClause('');
    toast.success('Liability clause added');
  };

  const removeLiabilityClause = (index: number) => {
    const currentClauses = data.liabilityClauses || [];
    const updatedClauses = currentClauses.filter((_, i) => i !== index);
    updateData({ liabilityClauses: updatedClauses });
  };

  return (
    <div className="space-y-6">
      {/* Liability Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            Liability Management & Risk Allocation
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Define liability caps, indemnification terms, and risk allocation
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="liability-cap">Liability Cap Amount</Label>
              <Input
                id="liability-cap"
                type="number"
                placeholder="Enter amount"
                value={data.liabilityCap || ''}
                onChange={(e) => updateData({ liabilityCap: Number(e.target.value) })}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="liability-currency">Currency</Label>
              <Select 
                value={data.liabilityCurrency || ''} 
                onValueChange={(value) => updateData({ liabilityCurrency: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="GBP">GBP</SelectItem>
                  <SelectItem value="JPY">JPY</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Liability & Indemnification Clauses</Label>
            <div className="flex gap-2">
              <Select value={newLiabilityClause} onValueChange={setNewLiabilityClause}>
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Select liability clause" />
                </SelectTrigger>
                <SelectContent>
                  {liabilityOptions.map(option => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button onClick={addLiabilityClause} disabled={!newLiabilityClause}>
                <Plus className="w-4 h-4 mr-2" />
                Add
              </Button>
            </div>

            {data.liabilityClauses && data.liabilityClauses.length > 0 && (
              <div className="space-y-2 mt-3">
                {data.liabilityClauses.map((clause, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="font-medium">{clause}</span>
                    <Button variant="ghost" size="sm" onClick={() => removeLiabilityClause(index)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Insurance Requirements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            Insurance Requirements
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="min-coverage">Minimum Coverage Amount</Label>
              <Input
                id="min-coverage"
                type="number"
                placeholder="Enter minimum coverage"
                value={data.minimumInsuranceCoverage || ''}
                onChange={(e) => updateData({ minimumInsuranceCoverage: Number(e.target.value) })}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="coverage-currency">Coverage Currency</Label>
              <Select 
                value={data.coverageCurrency || ''} 
                onValueChange={(value) => updateData({ coverageCurrency: value })}
              >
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

          <div className="flex gap-2">
            <Select value={newInsuranceType} onValueChange={setNewInsuranceType}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Select insurance type" />
              </SelectTrigger>
              <SelectContent>
                {insuranceTypes.map(type => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={addInsuranceRequirement} disabled={!newInsuranceType}>
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>

          {data.insuranceRequirements && data.insuranceRequirements.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {data.insuranceRequirements.map((insurance, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="font-medium">{insurance}</span>
                  <Button variant="ghost" size="sm" onClick={() => removeInsuranceRequirement(index)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dispute Resolution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-purple-600" />
            Dispute Resolution
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dispute-method">Primary Resolution Method</Label>
              <Select 
                value={data.disputeResolutionMethod || ''} 
                onValueChange={(value) => updateData({ disputeResolutionMethod: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  {disputeResolutionMethods.map(method => (
                    <SelectItem key={method.value} value={method.value}>
                      {method.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="governing-law">Governing Law</Label>
              <Input
                id="governing-law"
                placeholder="e.g., New York, USA"
                value={data.governingLaw || ''}
                onChange={(e) => updateData({ governingLaw: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="jurisdiction">Jurisdiction for Legal Proceedings</Label>
            <Input
              id="jurisdiction"
              placeholder="e.g., Courts of New York"
              value={data.jurisdiction || ''}
              onChange={(e) => updateData({ jurisdiction: e.target.value })}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="confidential-proceedings"
              checked={Boolean(data.confidentialProceedings)}
              onCheckedChange={(checked) => updateData({ confidentialProceedings: Boolean(checked) })}
            />
            <Label htmlFor="confidential-proceedings" className="text-sm">
              Require confidential dispute proceedings
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Force Majeure */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-green-600" />
            Force Majeure & Extraordinary Events
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="force-majeure-events">Force Majeure Events (comma separated)</Label>
            <Textarea
              id="force-majeure-events"
              placeholder="e.g., natural disasters, war, government actions, pandemics, cyber attacks..."
              value={data.forceMajeureEvents || ''}
              onChange={(e) => updateData({ forceMajeureEvents: e.target.value })}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="notice-period">Notice Period (days)</Label>
              <Input
                id="notice-period"
                type="number"
                placeholder="e.g., 30"
                value={data.forceMajeureNoticePeriod || ''}
                onChange={(e) => updateData({ forceMajeureNoticePeriod: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="suspension-period">Maximum Suspension Period (days)</Label>
              <Input
                id="suspension-period"
                type="number"
                placeholder="e.g., 180"
                value={data.maxSuspensionPeriod || ''}
                onChange={(e) => updateData({ maxSuspensionPeriod: Number(e.target.value) })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      {(data.liabilityCap || data.disputeResolutionMethod) && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">Legal Safeguards Summary</span>
            </div>
            <div className="text-sm text-blue-700 space-y-1">
              <p>• Liability cap: {data.liabilityCap ? `${data.liabilityCap} ${data.liabilityCurrency}` : 'Not set'}</p>
              <p>• Insurance requirements: {data.insuranceRequirements?.length || 0} types specified</p>
              <p>• Dispute resolution: {data.disputeResolutionMethod || 'Not selected'}</p>
              <p>• Governing law: {data.governingLaw || 'Not specified'}</p>
              <p>• Liability clauses: {data.liabilityClauses?.length || 0} configured</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
