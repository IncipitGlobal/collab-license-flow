
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Shield, AlertTriangle, Gavel, FileText, 
  CheckCircle, X, Plus, DollarSign
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';
import { toast } from 'sonner';

interface LegalSafeguardsProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const LegalSafeguards: React.FC<LegalSafeguardsProps> = ({ data, updateData }) => {
  const addIndemnificationTerm = (term: string) => {
    if (!term.trim()) return;
    
    const currentTerms = data.indemnificationTerms || [];
    updateData({
      indemnificationTerms: [...currentTerms, term.trim()]
    });
    toast.success('Indemnification term added');
  };

  const removeIndemnificationTerm = (index: number) => {
    const updatedTerms = (data.indemnificationTerms || []).filter((_, i) => i !== index);
    updateData({ indemnificationTerms: updatedTerms });
  };

  const addTerminationEvent = (event: string) => {
    if (!event.trim()) return;
    
    const currentEvents = data.terminationEvents || [];
    updateData({
      terminationEvents: [...currentEvents, event.trim()]
    });
    toast.success('Termination event added');
  };

  const removeTerminationEvent = (index: number) => {
    const updatedEvents = (data.terminationEvents || []).filter((_, i) => i !== index);
    updateData({ terminationEvents: updatedEvents });
  };

  const standardIndemnificationTerms = [
    'IP infringement claims',
    'Third-party liability',
    'Breach of confidentiality',
    'Regulatory violations',
    'Product liability claims',
    'Data breach incidents'
  ];

  const standardTerminationEvents = [
    'Material breach not cured within 30 days',
    'Insolvency or bankruptcy',
    'Change of control without consent',
    'Failure to meet minimum guarantees',
    'Repeated minor breaches',
    'Force majeure events exceeding 90 days'
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-destructive" />
            Legal Safeguards & Risk Management
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure liability protection, dispute resolution, and contract safeguards
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="liability" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="liability">Liability & Caps</TabsTrigger>
              <TabsTrigger value="indemnification">Indemnification</TabsTrigger>
              <TabsTrigger value="disputes">Dispute Resolution</TabsTrigger>
              <TabsTrigger value="termination">Termination Events</TabsTrigger>
            </TabsList>

            <TabsContent value="liability" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Liability Caps & Protection</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="liability-cap">Maximum Liability Cap ($)</Label>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-foreground" />
                      <Input
                        id="liability-cap"
                        type="number"
                        min="0"
                        value={data.liabilityCap || ''}
                        onChange={(e) => updateData({ liabilityCap: parseFloat(e.target.value) || 0 })}
                        placeholder="Enter maximum liability amount"
                      />
                    </div>
                    <p className="text-sm text-foreground">
                      Maximum amount each party can be liable for damages
                    </p>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-warning" />
                        <span className="font-medium">Force Majeure Clause</span>
                      </div>
                      <p className="text-sm text-foreground">
                        Protection from unforeseeable circumstances beyond control
                      </p>
                    </div>
                    <Switch
                      checked={data.forceMajeureClause || false}
                      onCheckedChange={(value) => updateData({ forceMajeureClause: value })}
                    />
                  </div>

                  {data.liabilityCap && data.liabilityCap > 0 && (
                    <div className="p-4 bg-success/10 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-success" />
                        <span className="font-medium text-success">Liability Cap Set</span>
                      </div>
                      <p className="text-sm text-success">
                        Each party's liability is capped at ${data.liabilityCap.toLocaleString()}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="indemnification" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Indemnification Terms</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <h3 className="font-medium">Standard Indemnification Coverage</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {standardIndemnificationTerms.map((term) => {
                        const isSelected = data.indemnificationTerms?.includes(term);
                        return (
                          <div
                            key={term}
                            className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                              isSelected ? 'bg-info/10 border-info/20' : 'hover:bg-muted/40'
                            }`}
                            onClick={() => {
                              const current = data.indemnificationTerms || [];
                              const updated = isSelected
                                ? current.filter(t => t !== term)
                                : [...current, term];
                              updateData({ indemnificationTerms: updated });
                            }}
                          >
                            <div className="flex items-center gap-2">
                              <Checkbox checked={isSelected} />
                              <span className="text-sm">{term}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Add Custom Indemnification Term</Label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter custom indemnification term..."
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addIndemnificationTerm(e.currentTarget.value);
                            e.currentTarget.value = '';
                          }
                        }}
                      />
                      <Button
                        variant="outline"
                        onClick={(e) => {
                          const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                          addIndemnificationTerm(input.value);
                          input.value = '';
                        }}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {data.indemnificationTerms && data.indemnificationTerms.length > 0 && (
                    <div className="space-y-2">
                      <h3 className="font-medium">Active Indemnification Terms</h3>
                      <div className="space-y-2">
                        {data.indemnificationTerms.map((term, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <span className="text-sm">{term}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeIndemnificationTerm(index)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="disputes" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Dispute Resolution Mechanism</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Primary Dispute Resolution Method</Label>
                    <Select
                      value={data.disputeResolution || ''}
                      onValueChange={(value: 'arbitration' | 'mediation' | 'litigation') => 
                        updateData({ disputeResolution: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select dispute resolution method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mediation">
                          <div>
                            <div className="font-medium">Mediation</div>
                            <div className="text-sm text-foreground">Non-binding, facilitated negotiation</div>
                          </div>
                        </SelectItem>
                        <SelectItem value="arbitration">
                          <div>
                            <div className="font-medium">Arbitration</div>
                            <div className="text-sm text-foreground">Binding decision by neutral arbitrator</div>
                          </div>
                        </SelectItem>
                        <SelectItem value="litigation">
                          <div>
                            <div className="font-medium">Litigation</div>
                            <div className="text-sm text-foreground">Court proceedings and judgment</div>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {data.disputeResolution && (
                    <div className="p-4 bg-info/10 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Gavel className="w-4 h-4 text-info" />
                        <span className="font-medium text-info">
                          {data.disputeResolution.charAt(0).toUpperCase() + data.disputeResolution.slice(1)} Selected
                        </span>
                      </div>
                      <p className="text-sm text-info">
                        {data.disputeResolution === 'mediation' && 
                          'Disputes will be resolved through facilitated mediation before other legal proceedings.'}
                        {data.disputeResolution === 'arbitration' && 
                          'Disputes will be resolved through binding arbitration with a neutral arbitrator.'}
                        {data.disputeResolution === 'litigation' && 
                          'Disputes will be resolved through traditional court proceedings.'}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="termination" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Termination Events & Conditions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <h3 className="font-medium">Standard Termination Events</h3>
                    <div className="space-y-2">
                      {standardTerminationEvents.map((event) => {
                        const isSelected = data.terminationEvents?.includes(event);
                        return (
                          <div
                            key={event}
                            className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                              isSelected ? 'bg-destructive/10 border-destructive/20' : 'hover:bg-muted/40'
                            }`}
                            onClick={() => {
                              const current = data.terminationEvents || [];
                              const updated = isSelected
                                ? current.filter(e => e !== event)
                                : [...current, event];
                              updateData({ terminationEvents: updated });
                            }}
                          >
                            <div className="flex items-center gap-2">
                              <Checkbox checked={isSelected} />
                              <span className="text-sm">{event}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Add Custom Termination Event</Label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter custom termination event..."
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addTerminationEvent(e.currentTarget.value);
                            e.currentTarget.value = '';
                          }
                        }}
                      />
                      <Button
                        variant="outline"
                        onClick={(e) => {
                          const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                          addTerminationEvent(input.value);
                          input.value = '';
                        }}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Summary Card */}
      <Card className="bg-destructive/10 border-destructive/20">
        <CardContent className="pt-6">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-5 h-5 text-destructive" />
            <span className="font-medium text-destructive">Legal Protection Summary</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="font-medium">Liability Cap:</span>
              <p className="text-destructive">
                {data.liabilityCap ? `$${data.liabilityCap.toLocaleString()}` : 'Not set'}
              </p>
            </div>
            <div>
              <span className="font-medium">Dispute Resolution:</span>
              <p className="text-destructive">{data.disputeResolution || 'Not selected'}</p>
            </div>
            <div>
              <span className="font-medium">Indemnification Terms:</span>
              <p className="text-destructive">{data.indemnificationTerms?.length || 0} active</p>
            </div>
            <div>
              <span className="font-medium">Termination Events:</span>
              <p className="text-destructive">{data.terminationEvents?.length || 0} defined</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
