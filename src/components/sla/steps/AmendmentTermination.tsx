import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, FileEdit, XCircle, Plus, Trash2, CheckCircle, Activity, Shield, RefreshCw } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';
import { useLiveConditionTracking } from '@/hooks/useLiveConditionTracking';
import { supabase } from '@/integrations/supabase/client';

interface AmendmentTerminationProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

const DEFAULT_TERMINATION_CONDITIONS = [
  'Material breach of agreement terms',
  'Failure to pay royalties for 90 days',
  'Bankruptcy or insolvency of either party',
  'Loss of IP rights or validity',
  'Failure to meet minimum performance standards',
  'Violation of territory restrictions'
];

export const AmendmentTermination: React.FC<AmendmentTerminationProps> = ({ data, updateData }) => {
  const [newCondition, setNewCondition] = useState('');
  const [agreementId, setAgreementId] = useState<string | null>(null);
  const conditions = data.terminationConditions || [];

  const { conditionStatuses, agreementStatus, checkConditionManually, clearCondition } = 
    useLiveConditionTracking(agreementId, conditions);

  // Get agreement ID if it exists
  useEffect(() => {
    if (data.agreementHash) {
      fetchAgreementId();
    }
  }, [data.agreementHash]);

  const fetchAgreementId = async () => {
    const { data: agreement } = await supabase
      .from('sla_agreements')
      .select('id')
      .eq('agreement_hash', data.agreementHash)
      .single();

    if (agreement) {
      setAgreementId(agreement.id);
    }
  };

  const toggleCondition = (condition: string) => {
    const updated = conditions.includes(condition)
      ? conditions.filter(c => c !== condition)
      : [...conditions, condition];
    updateData({ terminationConditions: updated });
  };

  const addCustomCondition = () => {
    if (newCondition.trim()) {
      updateData({ terminationConditions: [...conditions, newCondition.trim()] });
      setNewCondition('');
    }
  };

  const removeCondition = (condition: string) => {
    updateData({ terminationConditions: conditions.filter(c => c !== condition) });
  };

  const customConditions = conditions.filter(c => !DEFAULT_TERMINATION_CONDITIONS.includes(c));

  const isComplete = data.amendmentProcedure && 
    data.noticePeriodDays && 
    conditions.length > 0 && 
    data.postTerminationObligations;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'default';
      case 'triggered': return 'destructive';
      case 'cleared': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      {/* Live Agreement Status */}
      {agreementId && (
        <Card className={
          agreementStatus === 'terminated' ? 'border-destructive bg-destructive/5' :
          agreementStatus === 'breached' ? 'border-orange-500 bg-orange-50' :
          'border-green-500 bg-green-50'
        }>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${
                  agreementStatus === 'active' ? 'bg-green-500 animate-pulse' :
                  agreementStatus === 'breached' ? 'bg-orange-500' :
                  'bg-red-500'
                }`} />
                <div>
                  <Label className="text-sm font-medium">Agreement Status</Label>
                  <p className="text-xs text-muted-foreground mt-1">
                    Live monitoring of termination conditions
                  </p>
                </div>
              </div>
              <Badge variant={
                agreementStatus === 'active' ? 'default' :
                agreementStatus === 'breached' ? 'secondary' : 'destructive'
              } className="text-base px-4 py-1">
                {agreementStatus.toUpperCase()}
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileEdit className="w-5 h-5 text-blue-600" />
            Amendment Procedures
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>
              Amendment Process <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
            </Label>
            <Textarea
              value={data.amendmentProcedure || ''}
              onChange={(e) => updateData({ amendmentProcedure: e.target.value })}
              placeholder="Describe how the agreement can be amended (e.g., written consent of all parties, specific approval thresholds, amendment templates...)"
              rows={5}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Define the formal process for modifying agreement terms after execution
            </p>
          </div>

          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="pt-4 text-sm text-blue-700">
              <p className="font-medium mb-2">Best Practice:</p>
              <ul className="space-y-1 text-xs list-disc list-inside">
                <li>Require written consent from all parties</li>
                <li>Specify amendment notification timeline (e.g., 30 days notice)</li>
                <li>Include version control for tracking changes</li>
                <li>Define materiality thresholds for different amendment types</li>
              </ul>
            </CardContent>
          </Card>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-600" />
              Termination Conditions
            </CardTitle>
            {agreementId && (
              <Badge variant="outline" className="gap-1">
                <Activity className="w-3 h-3" />
                Live Tracking
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Select circumstances under which the agreement can be terminated before its natural expiration.
          </p>

          <div className="space-y-2">
            {DEFAULT_TERMINATION_CONDITIONS.map(condition => {
              const liveStatus = conditionStatuses.find(s => s.condition === condition);
              
              return (
                <Card key={condition} className={`transition-all ${
                  liveStatus?.status === 'triggered' ? 'border-destructive bg-destructive/5' : ''
                }`}>
                  <CardContent className="pt-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start space-x-3 flex-1">
                        <Checkbox
                          id={condition}
                          checked={conditions.includes(condition)}
                          onCheckedChange={() => toggleCondition(condition)}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <Label htmlFor={condition} className="text-sm cursor-pointer font-medium">
                            {condition}
                          </Label>
                          {liveStatus && (
                            <div className="mt-2 space-y-1">
                              <div className="flex items-center gap-2">
                                <Badge variant={getStatusColor(liveStatus.status)} className="text-xs">
                                  {liveStatus.status}
                                </Badge>
                                <span className="text-xs text-muted-foreground">
                                  Last checked: {new Date(liveStatus.lastChecked).toLocaleString()}
                                </span>
                              </div>
                              {liveStatus.details && (
                                <p className="text-xs text-muted-foreground">{liveStatus.details}</p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {liveStatus && conditions.includes(condition) && (
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => checkConditionManually(condition)}
                          >
                            <RefreshCw className="w-3 h-3 mr-1" />
                            Check
                          </Button>
                          {liveStatus.status === 'triggered' && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => clearCondition(condition)}
                            >
                              Clear
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="pt-4 border-t">
            <Label className="text-sm font-medium mb-2 block">Add Custom Termination Condition</Label>
            <div className="flex gap-2">
              <Input
                placeholder="e.g., Change of control of licensee"
                value={newCondition}
                onChange={(e) => setNewCondition(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addCustomCondition()}
              />
              <Button onClick={addCustomCondition} size="sm">
                <Plus className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>
          </div>

          {customConditions.length > 0 && (
            <div className="space-y-2">
              <Label className="text-sm font-medium">Custom Conditions:</Label>
              {customConditions.map(condition => (
                <div key={condition} className="flex items-center justify-between p-2 bg-accent/30 rounded">
                  <span className="text-sm">{condition}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeCondition(condition)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notice Requirements</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>
              Termination Notice Period (Days) <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
            </Label>
            <Input
              type="number"
              min="0"
              placeholder="90"
              value={data.noticePeriodDays || ''}
              onChange={(e) => updateData({ noticePeriodDays: parseInt(e.target.value) })}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Number of days notice required before termination takes effect
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Post-Termination Obligations</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>
              Obligations After Termination <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
            </Label>
            <Textarea
              value={data.postTerminationObligations || ''}
              onChange={(e) => updateData({ postTerminationObligations: e.target.value })}
              placeholder="Define obligations that survive termination (e.g., final royalty payments, return of confidential information, continued use of existing inventory, indemnification survival...)"
              rows={5}
              className="mt-2"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Specify duties and restrictions that continue after agreement ends
            </p>
          </div>

          <Card className="bg-amber-50 border-amber-200">
            <CardContent className="pt-4">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-amber-700">
                  <p className="font-medium mb-1">Important Considerations:</p>
                  <ul className="space-y-1 text-xs list-disc list-inside">
                    <li>Wind-down period for existing product inventory</li>
                    <li>Final royalty statement and payment deadlines</li>
                    <li>Destruction or return of IP materials</li>
                    <li>Confidentiality obligations (typically survive indefinitely)</li>
                    <li>Audit rights for final period</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>

      {isComplete && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">
                Amendment and termination procedures complete
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
