
import React, { useState } from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Shield, AlertTriangle, Scale } from 'lucide-react';

interface LegalSafeguardsProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const LegalSafeguards = ({ data, updateData, onComplete }: LegalSafeguardsProps) => {
  const [legalData, setLegalData] = useState({
    termination: {
      noticePeriod: data.legalSafeguards?.termination?.noticePeriod || 90,
      terminationForCause: data.legalSafeguards?.termination?.terminationForCause ?? true,
      terminationWithoutCause: data.legalSafeguards?.termination?.terminationWithoutCause ?? false,
      postTerminationRights: data.legalSafeguards?.termination?.postTerminationRights || '',
      windDownPeriod: data.legalSafeguards?.termination?.windDownPeriod || 30,
    },
    breach: {
      materialBreachDefinition: data.legalSafeguards?.breach?.materialBreachDefinition || '',
      curePeriod: data.legalSafeguards?.breach?.curePeriod || 30,
      remedyOptions: data.legalSafeguards?.breach?.remedyOptions || [],
      liquidatedDamages: data.legalSafeguards?.breach?.liquidatedDamages ?? false,
      damagesAmount: data.legalSafeguards?.breach?.damagesAmount || 0,
    },
    liability: {
      limitationOfLiability: data.legalSafeguards?.liability?.limitationOfLiability ?? true,
      liabilityCapType: data.legalSafeguards?.liability?.liabilityCapType || 'multiple',
      liabilityCapAmount: data.legalSafeguards?.liability?.liabilityCapAmount || 3,
      indemnificationScope: data.legalSafeguards?.liability?.indemnificationScope || '',
      insuranceRequired: data.legalSafeguards?.liability?.insuranceRequired ?? false,
      insuranceAmount: data.legalSafeguards?.liability?.insuranceAmount || 1000000,
    }
  });

  const handleSave = () => {
    updateData({
      legalSafeguards: legalData
    });
    onComplete();
    toast.success("Legal safeguards configured successfully");
  };

  return (
    <div className="space-y-6">
      {/* Termination Provisions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            Termination Provisions
          </CardTitle>
          <CardDescription>Define conditions and procedures for agreement termination</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="noticePeriod">Notice Period (days)</Label>
              <Input
                id="noticePeriod"
                type="number"
                value={legalData.termination.noticePeriod}
                onChange={(e) => setLegalData({
                  ...legalData,
                  termination: { ...legalData.termination, noticePeriod: parseInt(e.target.value) }
                })}
              />
            </div>
            <div>
              <Label htmlFor="windDownPeriod">Wind-Down Period (days)</Label>
              <Input
                id="windDownPeriod"
                type="number"
                value={legalData.termination.windDownPeriod}
                onChange={(e) => setLegalData({
                  ...legalData,
                  termination: { ...legalData.termination, windDownPeriod: parseInt(e.target.value) }
                })}
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="terminationForCause"
                checked={legalData.termination.terminationForCause}
                onCheckedChange={(checked) => setLegalData({
                  ...legalData,
                  termination: { ...legalData.termination, terminationForCause: !!checked }
                })}
              />
              <Label htmlFor="terminationForCause">Allow termination for cause</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="terminationWithoutCause"
                checked={legalData.termination.terminationWithoutCause}
                onCheckedChange={(checked) => setLegalData({
                  ...legalData,
                  termination: { ...legalData.termination, terminationWithoutCause: !!checked }
                })}
              />
              <Label htmlFor="terminationWithoutCause">Allow termination without cause</Label>
            </div>
          </div>

          <div>
            <Label htmlFor="postTermination">Post-Termination Rights and Obligations</Label>
            <Textarea
              id="postTermination"
              placeholder="Define rights to sell remaining inventory, use of materials, return of property, etc."
              value={legalData.termination.postTerminationRights}
              onChange={(e) => setLegalData({
                ...legalData,
                termination: { ...legalData.termination, postTerminationRights: e.target.value }
              })}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Breach and Remedies */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-warning" />
            Breach and Remedy Procedures
          </CardTitle>
          <CardDescription>Define breach conditions and available remedies</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="materialBreach">Material Breach Definition</Label>
            <Textarea
              id="materialBreach"
              placeholder="Define what constitutes a material breach of this agreement..."
              value={legalData.breach.materialBreachDefinition}
              onChange={(e) => setLegalData({
                ...legalData,
                breach: { ...legalData.breach, materialBreachDefinition: e.target.value }
              })}
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="curePeriod">Cure Period (days)</Label>
            <Input
              id="curePeriod"
              type="number"
              value={legalData.breach.curePeriod}
              onChange={(e) => setLegalData({
                ...legalData,
                breach: { ...legalData.breach, curePeriod: parseInt(e.target.value) }
              })}
            />
            <p className="text-sm text-muted-foreground mt-1">
              Time period to remedy a breach after notice
            </p>
          </div>

          <div className="space-y-3">
            <Label>Available Remedies</Label>
            <div className="space-y-2">
              {['Specific Performance', 'Monetary Damages', 'Termination Rights', 'Injunctive Relief'].map((remedy) => (
                <div key={remedy} className="flex items-center space-x-2">
                  <Checkbox
                    id={remedy}
                    checked={legalData.breach.remedyOptions?.includes(remedy)}
                    onCheckedChange={(checked) => {
                      const updatedRemedies = checked
                        ? [...(legalData.breach.remedyOptions || []), remedy]
                        : (legalData.breach.remedyOptions || []).filter(r => r !== remedy);
                      setLegalData({
                        ...legalData,
                        breach: { ...legalData.breach, remedyOptions: updatedRemedies }
                      });
                    }}
                  />
                  <Label htmlFor={remedy}>{remedy}</Label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="liquidatedDamages"
              checked={legalData.breach.liquidatedDamages}
              onCheckedChange={(checked) => setLegalData({
                ...legalData,
                breach: { ...legalData.breach, liquidatedDamages: checked as boolean }
              })}
            />
            <Label htmlFor="liquidatedDamages">Include liquidated damages clause</Label>
          </div>

          {legalData.breach.liquidatedDamages && (
            <div>
              <Label htmlFor="damagesAmount">Liquidated Damages Amount ($)</Label>
              <Input
                id="damagesAmount"
                type="number"
                value={legalData.breach.damagesAmount}
                onChange={(e) => setLegalData({
                  ...legalData,
                  breach: { ...legalData.breach, damagesAmount: parseFloat(e.target.value) }
                })}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Risk Management and Liability */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-primary" />
            Risk Management and Liability
          </CardTitle>
          <CardDescription>Define liability limits and insurance requirements</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="limitationOfLiability"
              checked={legalData.liability.limitationOfLiability}
              onCheckedChange={(checked) => setLegalData({
                ...legalData,
                liability: { ...legalData.liability, limitationOfLiability: !!checked }
              })}
            />
            <Label htmlFor="limitationOfLiability">Include limitation of liability clause</Label>
          </div>

          {legalData.liability.limitationOfLiability && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="liabilityCapType">Liability Cap Basis</Label>
                <Select
                  value={legalData.liability.liabilityCapType}
                  onValueChange={(value) => setLegalData({
                    ...legalData,
                    liability: { ...legalData.liability, liabilityCapType: value }
                  })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="multiple">Multiple of royalties paid</SelectItem>
                    <SelectItem value="fixed">Fixed amount</SelectItem>
                    <SelectItem value="advance">Amount of advance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="liabilityCapAmount">
                  {legalData.liability.liabilityCapType === 'multiple' ? 'Multiple' : 'Amount ($)'}
                </Label>
                <Input
                  id="liabilityCapAmount"
                  type="number"
                  value={legalData.liability.liabilityCapAmount}
                  onChange={(e) => setLegalData({
                    ...legalData,
                    liability: { ...legalData.liability, liabilityCapAmount: parseFloat(e.target.value) }
                  })}
                />
              </div>
            </div>
          )}

          <div>
            <Label htmlFor="indemnificationScope">Indemnification Scope</Label>
            <Textarea
              id="indemnificationScope"
              placeholder="Define what each party indemnifies the other against (IP infringement, third-party claims, etc.)..."
              value={legalData.liability.indemnificationScope}
              onChange={(e) => setLegalData({
                ...legalData,
                liability: { ...legalData.liability, indemnificationScope: e.target.value }
              })}
              rows={3}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="insuranceRequired"
              checked={legalData.liability.insuranceRequired}
              onCheckedChange={(checked) => setLegalData({
                ...legalData,
                liability: { ...legalData.liability, insuranceRequired: checked as boolean }
              })}
            />
            <Label htmlFor="insuranceRequired">Require liability insurance</Label>
          </div>

          {legalData.liability.insuranceRequired && (
            <div>
              <Label htmlFor="insuranceAmount">Minimum Insurance Coverage ($)</Label>
              <Input
                id="insuranceAmount"
                type="number"
                value={legalData.liability.insuranceAmount}
                onChange={(e) => setLegalData({
                  ...legalData,
                  liability: { ...legalData.liability, insuranceAmount: parseFloat(e.target.value) }
                })}
              />
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} size="lg">
          Save Legal Safeguards
        </Button>
      </div>
    </div>
  );
};

export default LegalSafeguards;
