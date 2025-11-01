
import React, { useState } from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Copyright, Lock, ShieldCheck } from 'lucide-react';

interface IntellectualPropertyProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const IntellectualProperty = ({ data, updateData, onComplete }: IntellectualPropertyProps) => {
  const [ipData, setIpData] = useState({
    ownership: {
      ipOwner: data.intellectualProperty?.ownership?.ipOwner || 'licensor',
      derivativeWorks: data.intellectualProperty?.ownership?.derivativeWorks || 'licensor',
      improvements: data.intellectualProperty?.ownership?.improvements || 'shared',
      licenseeRights: data.intellectualProperty?.ownership?.licenseeRights || [],
      restrictions: data.intellectualProperty?.ownership?.restrictions || '',
    },
    protection: {
      trademarkUsage: data.intellectualProperty?.protection?.trademarkUsage ?? true,
      qualityControl: data.intellectualProperty?.protection?.qualityControl ?? true,
      approvalRequired: data.intellectualProperty?.protection?.approvalRequired ?? true,
      infringementNotice: data.intellectualProperty?.protection?.infringementNotice || 15,
      enforcementCosts: data.intellectualProperty?.protection?.enforcementCosts || 'licensor',
      registrationObligations: data.intellectualProperty?.protection?.registrationObligations || '',
    },
    confidentiality: {
      nda: data.intellectualProperty?.confidentiality?.nda ?? true,
      confidentialityPeriod: data.intellectualProperty?.confidentiality?.confidentialityPeriod || 5,
      tradeSecrets: data.intellectualProperty?.confidentiality?.tradeSecrets ?? true,
      returnOfMaterials: data.intellectualProperty?.confidentiality?.returnOfMaterials ?? true,
      exceptions: data.intellectualProperty?.confidentiality?.exceptions || [],
    }
  });

  const handleSave = () => {
    updateData({
      intellectualProperty: ipData
    });
    onComplete();
    toast.success("Intellectual property protections configured successfully");
  };

  return (
    <div className="space-y-6">
      {/* IP Ownership and Rights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Copyright className="h-5 w-5 text-primary" />
            IP Ownership and Usage Rights
          </CardTitle>
          <CardDescription>Define intellectual property ownership and licensing rights</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>IP Ownership Structure</Label>
            <RadioGroup
              value={ipData.ownership.ipOwner}
              onValueChange={(value) => setIpData({
                ...ipData,
                ownership: { ...ipData.ownership, ipOwner: value }
              })}
              className="space-y-2 mt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="licensor" id="licensor" />
                <Label htmlFor="licensor">Licensor retains all IP ownership</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="licensee" id="licensee" />
                <Label htmlFor="licensee">IP transfers to licensee</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="joint" id="joint" />
                <Label htmlFor="joint">Joint ownership</Label>
              </div>
            </RadioGroup>
          </div>

          <div>
            <Label>Derivative Works Ownership</Label>
            <Select
              value={ipData.ownership.derivativeWorks}
              onValueChange={(value) => setIpData({
                ...ipData,
                ownership: { ...ipData.ownership, derivativeWorks: value }
              })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="licensor">Owned by licensor</SelectItem>
                <SelectItem value="licensee">Owned by licensee</SelectItem>
                <SelectItem value="shared">Jointly owned</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Improvements and Modifications</Label>
            <Select
              value={ipData.ownership.improvements}
              onValueChange={(value) => setIpData({
                ...ipData,
                ownership: { ...ipData.ownership, improvements: value }
              })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="licensor">Owned by licensor</SelectItem>
                <SelectItem value="licensee">Owned by licensee</SelectItem>
                <SelectItem value="shared">Jointly owned</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Licensee Rights</Label>
            <div className="space-y-2 mt-2">
              {['Use', 'Modify', 'Sublicense', 'Transfer', 'Reproduce', 'Distribute'].map((right) => (
                <div key={right} className="flex items-center space-x-2">
                  <Checkbox
                    id={right}
                    checked={ipData.ownership.licenseeRights?.includes(right)}
                    onCheckedChange={(checked) => {
                      const updatedRights = checked
                        ? [...(ipData.ownership.licenseeRights || []), right]
                        : (ipData.ownership.licenseeRights || []).filter(r => r !== right);
                      setIpData({
                        ...ipData,
                        ownership: { ...ipData.ownership, licenseeRights: updatedRights }
                      });
                    }}
                  />
                  <Label htmlFor={right}>{right}</Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="restrictions">Usage Restrictions</Label>
            <Textarea
              id="restrictions"
              placeholder="Define any restrictions on IP usage, prohibited applications, competitive restrictions, etc."
              value={ipData.ownership.restrictions}
              onChange={(e) => setIpData({
                ...ipData,
                ownership: { ...ipData.ownership, restrictions: e.target.value }
              })}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* IP Protection and Enforcement */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-warning" />
            IP Protection and Enforcement
          </CardTitle>
          <CardDescription>Define protection measures and enforcement procedures</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="trademarkUsage"
                checked={ipData.protection.trademarkUsage}
                onCheckedChange={(checked) => setIpData({
                  ...ipData,
                  protection: { ...ipData.protection, trademarkUsage: !!checked }
                })}
              />
              <Label htmlFor="trademarkUsage">Include trademark usage guidelines</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="qualityControl"
                checked={ipData.protection.qualityControl}
                onCheckedChange={(checked) => setIpData({
                  ...ipData,
                  protection: { ...ipData.protection, qualityControl: !!checked }
                })}
              />
              <Label htmlFor="qualityControl">Require quality control standards</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="approvalRequired"
                checked={ipData.protection.approvalRequired}
                onCheckedChange={(checked) => setIpData({
                  ...ipData,
                  protection: { ...ipData.protection, approvalRequired: !!checked }
                })}
              />
              <Label htmlFor="approvalRequired">Require approval for marketing materials</Label>
            </div>
          </div>

          <div>
            <Label htmlFor="infringementNotice">Infringement Notification Period (days)</Label>
            <Input
              id="infringementNotice"
              type="number"
              value={ipData.protection.infringementNotice}
              onChange={(e) => setIpData({
                ...ipData,
                protection: { ...ipData.protection, infringementNotice: parseInt(e.target.value) }
              })}
            />
            <p className="text-sm text-muted-foreground mt-1">
              Time period to notify other party of potential IP infringement
            </p>
          </div>

          <div>
            <Label htmlFor="enforcementCosts">Enforcement Cost Responsibility</Label>
            <Select
              value={ipData.protection.enforcementCosts}
              onValueChange={(value) => setIpData({
                ...ipData,
                protection: { ...ipData.protection, enforcementCosts: value }
              })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="licensor">Licensor bears all costs</SelectItem>
                <SelectItem value="licensee">Licensee bears all costs</SelectItem>
                <SelectItem value="shared">Costs shared equally</SelectItem>
                <SelectItem value="initiator">Party initiating action bears costs</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="registrationObligations">Registration and Maintenance Obligations</Label>
            <Textarea
              id="registrationObligations"
              placeholder="Define obligations for patent filing, trademark registration, copyright notices, etc."
              value={ipData.protection.registrationObligations}
              onChange={(e) => setIpData({
                ...ipData,
                protection: { ...ipData.protection, registrationObligations: e.target.value }
              })}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Confidentiality and Trade Secrets */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-destructive" />
            Confidentiality and Trade Secrets
          </CardTitle>
          <CardDescription>Protect confidential information and trade secrets</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="nda"
              checked={ipData.confidentiality.nda}
              onCheckedChange={(checked) => setIpData({
                ...ipData,
                confidentiality: { ...ipData.confidentiality, nda: !!checked }
              })}
            />
            <Label htmlFor="nda">Include non-disclosure agreement provisions</Label>
          </div>

          {ipData.confidentiality.nda && (
            <div>
              <Label htmlFor="confidentialityPeriod">Confidentiality Period (years post-termination)</Label>
              <Input
                id="confidentialityPeriod"
                type="number"
                value={ipData.confidentiality.confidentialityPeriod}
                onChange={(e) => setIpData({
                  ...ipData,
                  confidentiality: { ...ipData.confidentiality, confidentialityPeriod: parseInt(e.target.value) }
                })}
              />
            </div>
          )}

          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="tradeSecrets"
                checked={ipData.confidentiality.tradeSecrets}
                onCheckedChange={(checked) => setIpData({
                  ...ipData,
                  confidentiality: { ...ipData.confidentiality, tradeSecrets: !!checked }
                })}
              />
              <Label htmlFor="tradeSecrets">Protect trade secrets and know-how</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="returnOfMaterials"
                checked={ipData.confidentiality.returnOfMaterials}
                onCheckedChange={(checked) => setIpData({
                  ...ipData,
                  confidentiality: { ...ipData.confidentiality, returnOfMaterials: !!checked }
                })}
              />
              <Label htmlFor="returnOfMaterials">Require return of confidential materials upon termination</Label>
            </div>
          </div>

          <div>
            <Label>Confidentiality Exceptions</Label>
            <div className="space-y-2 mt-2">
              {[
                'Publicly available information',
                'Independently developed',
                'Rightfully received from third party',
                'Required by law',
                'With prior written consent'
              ].map((exception) => (
                <div key={exception} className="flex items-center space-x-2">
                  <Checkbox
                    id={exception}
                    checked={ipData.confidentiality.exceptions?.includes(exception)}
                    onCheckedChange={(checked) => {
                      const updatedExceptions = checked
                        ? [...(ipData.confidentiality.exceptions || []), exception]
                        : (ipData.confidentiality.exceptions || []).filter(e => e !== exception);
                      setIpData({
                        ...ipData,
                        confidentiality: { ...ipData.confidentiality, exceptions: updatedExceptions }
                      });
                    }}
                  />
                  <Label htmlFor={exception}>{exception}</Label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} size="lg">
          Save IP Protections
        </Button>
      </div>
    </div>
  );
};

export default IntellectualProperty;
