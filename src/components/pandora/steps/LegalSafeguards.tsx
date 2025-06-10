
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Scale, Plus, X, CheckCircle, AlertCircle, Shield } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface LegalSafeguardsProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const LegalSafeguards: React.FC<LegalSafeguardsProps> = ({
  data,
  updateData
}) => {
  const [newTerminationTrigger, setNewTerminationTrigger] = useState('');
  const [newRiskMitigation, setNewRiskMitigation] = useState('');

  const addTerminationTrigger = () => {
    if (!newTerminationTrigger) return;
    const currentTriggers = data.terminationTriggers || [];
    updateData({ terminationTriggers: [...currentTriggers, newTerminationTrigger] });
    setNewTerminationTrigger('');
    toast.success('Termination trigger added');
  };

  const removeTerminationTrigger = (index: number) => {
    const currentTriggers = data.terminationTriggers || [];
    const updatedTriggers = currentTriggers.filter((_, i) => i !== index);
    updateData({ terminationTriggers: updatedTriggers });
  };

  const addRiskMitigation = () => {
    if (!newRiskMitigation) return;
    const currentMitigations = data.riskMitigations || [];
    updateData({ riskMitigations: [...currentMitigations, newRiskMitigation] });
    setNewRiskMitigation('');
    toast.success('Risk mitigation added');
  };

  const removeRiskMitigation = (index: number) => {
    const currentMitigations = data.riskMitigations || [];
    const updatedMitigations = currentMitigations.filter((_, i) => i !== index);
    updateData({ riskMitigations: updatedMitigations });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-red-600" />
            Legal Safeguards & Risk Management
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure termination provisions, liability terms, and risk mitigation
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="governing-law">Governing Law</Label>
              <Select 
                value={data.governingLaw || ''} 
                onValueChange={(value) => updateData({ governingLaw: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select jurisdiction" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="england-wales">England & Wales</SelectItem>
                  <SelectItem value="new-york">New York State</SelectItem>
                  <SelectItem value="california">California</SelectItem>
                  <SelectItem value="delaware">Delaware</SelectItem>
                  <SelectItem value="singapore">Singapore</SelectItem>
                  <SelectItem value="switzerland">Switzerland</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dispute-resolution">Dispute Resolution</Label>
              <Select 
                value={data.disputeResolution || ''} 
                onValueChange={(value) => updateData({ disputeResolution: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="arbitration">Binding Arbitration</SelectItem>
                  <SelectItem value="mediation">Mediation First</SelectItem>
                  <SelectItem value="litigation">Court Litigation</SelectItem>
                  <SelectItem value="hybrid">Mediation then Arbitration</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="liability-cap">Liability Cap (Optional)</Label>
            <Input
              id="liability-cap"
              type="number"
              placeholder="Maximum liability amount"
              value={data.liabilityCap || ''}
              onChange={(e) => updateData({ liabilityCap: Number(e.target.value) })}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="force-majeure"
              checked={Boolean(data.forceMajeureClause)}
              onCheckedChange={(checked) => updateData({ forceMajeureClause: Boolean(checked) })}
            />
            <Label htmlFor="force-majeure">Include Force Majeure clause</Label>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="indemnification"
              checked={Boolean(data.indemnificationClause)}
              onCheckedChange={(checked) => updateData({ indemnificationClause: Boolean(checked) })}
            />
            <Label htmlFor="indemnification">Include mutual indemnification</Label>
          </div>
        </CardContent>
      </Card>

      {/* Termination Triggers */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            Termination Triggers
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Add termination trigger..."
              value={newTerminationTrigger}
              onChange={(e) => setNewTerminationTrigger(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTerminationTrigger()}
            />
            <Button onClick={addTerminationTrigger} disabled={!newTerminationTrigger}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {data.terminationTriggers && data.terminationTriggers.length > 0 && (
            <div className="space-y-2">
              {data.terminationTriggers.map((trigger, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="font-medium">{trigger}</span>
                  <Button variant="ghost" size="sm" onClick={() => removeTerminationTrigger(index)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Risk Mitigation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-purple-600" />
            Risk Mitigation Strategies
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Add risk mitigation strategy..."
              value={newRiskMitigation}
              onChange={(e) => setNewRiskMitigation(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addRiskMitigation()}
            />
            <Button onClick={addRiskMitigation} disabled={!newRiskMitigation}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {data.riskMitigations && data.riskMitigations.length > 0 && (
            <div className="space-y-2">
              {data.riskMitigations.map((mitigation, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="font-medium">{mitigation}</span>
                  <Button variant="ghost" size="sm" onClick={() => removeRiskMitigation(index)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Insurance & Warranties */}
      <Card>
        <CardHeader>
          <CardTitle>Insurance & Warranties</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="insurance-requirements">Insurance Requirements</Label>
            <Textarea
              id="insurance-requirements"
              placeholder="Define required insurance coverage, minimum amounts, and beneficiaries..."
              value={data.insuranceRequirements || ''}
              onChange={(e) => updateData({ insuranceRequirements: e.target.value })}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="warranties">Representations & Warranties</Label>
            <Textarea
              id="warranties"
              placeholder="Define mutual warranties, intellectual property representations, and compliance certifications..."
              value={data.warranties || ''}
              onChange={(e) => updateData({ warranties: e.target.value })}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {(data.governingLaw && data.disputeResolution) && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-900">
                Legal safeguards configured: {data.governingLaw} law, {data.disputeResolution}
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
