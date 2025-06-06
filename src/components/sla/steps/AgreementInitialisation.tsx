
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Wand2, FileText, Calendar, AlertCircle } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';

interface AgreementInitialisationProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

export const AgreementInitialisation: React.FC<AgreementInitialisationProps> = ({
  data,
  updateData
}) => {
  const generateTitle = () => {
    const type = data.agreementType || 'standard';
    const typeLabels = {
      'standard': 'Standard Licensing',
      'exclusive': 'Exclusive Licensing', 
      'sub-license': 'Sub-licensing',
      'distribution': 'Distribution'
    };
    
    const timestamp = new Date().getFullYear();
    const suggestedTitle = `${typeLabels[type]} Agreement ${timestamp}`;
    
    updateData({ agreementTitle: suggestedTitle });
  };

  const today = new Date().toISOString().split('T')[0];
  const oneYearLater = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  return (
    <div className="space-y-6">
      {/* Agreement Type */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Agreement Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="agreement-type">
                Agreement Type <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Select 
                value={data.agreementType || ''} 
                onValueChange={(value: any) => updateData({ agreementType: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select agreement type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard Licensing</SelectItem>
                  <SelectItem value="exclusive">Exclusive Licensing</SelectItem>
                  <SelectItem value="sub-license">Sub-licensing</SelectItem>
                  <SelectItem value="distribution">Distribution Agreement</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="agreement-title">
                Agreement Title <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <div className="flex gap-2">
                <Input
                  id="agreement-title"
                  value={data.agreementTitle || ''}
                  onChange={(e) => updateData({ agreementTitle: e.target.value })}
                  placeholder="Enter agreement title"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={generateTitle}
                  disabled={!data.agreementType}
                >
                  <Wand2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dates and Terms */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-green-600" />
            Timeline & Duration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="effective-date">
                Effective Date <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Input
                id="effective-date"
                type="date"
                value={data.effectiveDate || today}
                onChange={(e) => updateData({ effectiveDate: e.target.value })}
                min={today}
              />
            </div>

            <div>
              <Label htmlFor="termination-date">
                Termination Date <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Input
                id="termination-date"
                type="date"
                value={data.terminationDate || oneYearLater}
                onChange={(e) => updateData({ terminationDate: e.target.value })}
                min={data.effectiveDate || today}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="renewal-rules">Renewal Rules</Label>
            <Textarea
              id="renewal-rules"
              value={data.renewalRules || ''}
              onChange={(e) => updateData({ renewalRules: e.target.value })}
              placeholder="Define automatic renewal terms, notice periods, and conditions..."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Licensing Description */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-purple-600" />
            Licensing Description & Conditions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            <Label htmlFor="licensing-description">
              Detailed Description <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
            </Label>
            <Textarea
              id="licensing-description"
              value={data.licensingDescription || ''}
              onChange={(e) => updateData({ licensingDescription: e.target.value })}
              placeholder="Describe the intellectual property, usage rights, restrictions, and specific conditions of this licensing agreement..."
              rows={6}
              className="mt-2"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const currentDesc = data.licensingDescription || '';
                  updateData({ 
                    licensingDescription: currentDesc + (currentDesc ? '\n\n' : '') + 
                    'USAGE RIGHTS: [Define specific usage permissions]\n' +
                    'RESTRICTIONS: [List any limitations or prohibited uses]\n' +
                    'TERRITORY: [Geographic scope of license]\n' +
                    'EXCLUSIVITY: [Exclusive or non-exclusive terms]'
                  });
                }}
              >
                <Wand2 className="w-4 h-4 mr-1" />
                Add Structure
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Validation Summary */}
      {data.agreementType && data.agreementTitle && data.effectiveDate && data.terminationDate && data.licensingDescription && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-green-700">
              <AlertCircle className="w-5 h-5" />
              <span className="font-medium">Step 1 Complete</span>
            </div>
            <p className="text-sm text-green-600 mt-1">
              All required fields are filled. You can proceed to Entity Management.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
