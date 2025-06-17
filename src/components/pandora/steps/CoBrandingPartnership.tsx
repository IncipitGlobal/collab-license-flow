
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, Upload, Plus, X, Calendar, CheckCircle, 
  AlertTriangle, FileText, Target, Megaphone
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';
import { toast } from 'sonner';

interface CoBrandingPartnershipProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const CoBrandingPartnership: React.FC<CoBrandingPartnershipProps> = ({ data, updateData }) => {
  const [newCommitment, setNewCommitment] = useState({
    commitment: '',
    deadline: '',
    party: ''
  });

  const [newPromoTerm, setNewPromoTerm] = useState('');

  const handleBrandGuidelinesUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      updateData({ brandGuidelinesFile: file });
      toast.success('Brand guidelines uploaded successfully');
    }
  };

  const addMarketingCommitment = () => {
    if (!newCommitment.commitment || !newCommitment.deadline || !newCommitment.party) {
      toast.error('Please fill in all commitment fields');
      return;
    }

    const commitment = {
      id: `commitment-${Date.now()}`,
      ...newCommitment
    };

    const currentCommitments = data.marketingCommitments || [];
    updateData({
      marketingCommitments: [...currentCommitments, commitment]
    });

    setNewCommitment({ commitment: '', deadline: '', party: '' });
    toast.success('Marketing commitment added');
  };

  const removeCommitment = (id: string) => {
    const updatedCommitments = (data.marketingCommitments || []).filter(c => c.id !== id);
    updateData({ marketingCommitments: updatedCommitments });
    toast.info('Commitment removed');
  };

  const addPromoTerm = () => {
    if (!newPromoTerm.trim()) return;
    
    const currentTerms = data.crossPromotionalTerms || [];
    updateData({
      crossPromotionalTerms: [...currentTerms, newPromoTerm.trim()]
    });
    
    setNewPromoTerm('');
    toast.success('Promotional term added');
  };

  const removePromoTerm = (index: number) => {
    const updatedTerms = (data.crossPromotionalTerms || []).filter((_, i) => i !== index);
    updateData({ crossPromotionalTerms: updatedTerms });
  };

  const brandingRestrictionOptions = [
    'No competitor brand placement',
    'Approval required for co-marketing',
    'Exclusive branding in category',
    'Limited territorial co-branding',
    'Quality control standards',
    'Brand color guidelines mandatory'
  ];

  const partyOptions = data.parties?.map(party => party.legalName) || [];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-600" />
            Co-branding & Partnership Management
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Define brand usage guidelines, marketing commitments, and cross-promotional terms
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="branding" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="branding">Brand Guidelines</TabsTrigger>
              <TabsTrigger value="commitments">Marketing Commitments</TabsTrigger>
              <TabsTrigger value="promotion">Cross-Promotion</TabsTrigger>
              <TabsTrigger value="restrictions">Brand Restrictions</TabsTrigger>
            </TabsList>

            <TabsContent value="branding" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Brand Guidelines & Standards</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-blue-600" />
                        <span className="font-medium">Enable Co-branding</span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Allow joint branding and co-marketing activities
                      </p>
                    </div>
                    <Switch
                      checked={data.allowCobranding || false}
                      onCheckedChange={(value) => updateData({ allowCobranding: value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="brand-guidelines">Upload Brand Guidelines Document</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="brand-guidelines"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleBrandGuidelinesUpload}
                      />
                      <Button variant="outline" size="sm">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload
                      </Button>
                    </div>
                    {data.brandGuidelinesFile && (
                      <p className="text-sm text-green-600">
                        ✓ {data.brandGuidelinesFile.name} uploaded
                      </p>
                    )}
                  </div>

                  {data.allowCobranding && (
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-purple-600" />
                        <span className="font-medium text-purple-900">Co-branding Enabled</span>
                      </div>
                      <p className="text-sm text-purple-700">
                        Partners can now use joint branding subject to the uploaded guidelines and restrictions
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="commitments" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Marketing Commitments & Deadlines</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border rounded-lg space-y-4">
                    <h3 className="font-medium">Add New Marketing Commitment</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Commitment Description</Label>
                        <Textarea
                          value={newCommitment.commitment}
                          onChange={(e) => setNewCommitment({ ...newCommitment, commitment: e.target.value })}
                          placeholder="Describe the marketing commitment..."
                          rows={3}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Deadline</Label>
                        <Input
                          type="date"
                          value={newCommitment.deadline}
                          onChange={(e) => setNewCommitment({ ...newCommitment, deadline: e.target.value })}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Responsible Party</Label>
                        <Select
                          value={newCommitment.party}
                          onValueChange={(value) => setNewCommitment({ ...newCommitment, party: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select party" />
                          </SelectTrigger>
                          <SelectContent>
                            {partyOptions.map(party => (
                              <SelectItem key={party} value={party}>
                                {party}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <Button onClick={addMarketingCommitment}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Commitment
                    </Button>
                  </div>

                  {data.marketingCommitments && data.marketingCommitments.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="font-medium">Active Marketing Commitments</h3>
                      {data.marketingCommitments.map((commitment) => (
                        <div key={commitment.id} className="p-4 border rounded-lg">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-blue-600" />
                                <span className="font-medium">{commitment.party}</span>
                                <Badge variant="outline">{commitment.deadline}</Badge>
                              </div>
                              <p className="text-sm text-gray-600">{commitment.commitment}</p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeCommitment(commitment.id)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="promotion" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Cross-Promotional Terms</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border rounded-lg space-y-4">
                    <h3 className="font-medium">Add Promotional Term</h3>
                    <div className="flex gap-2">
                      <Input
                        value={newPromoTerm}
                        onChange={(e) => setNewPromoTerm(e.target.value)}
                        placeholder="Enter cross-promotional term..."
                      />
                      <Button onClick={addPromoTerm}>
                        <Plus className="w-4 h-4 mr-2" />
                        Add
                      </Button>
                    </div>
                  </div>

                  {data.crossPromotionalTerms && data.crossPromotionalTerms.length > 0 && (
                    <div className="space-y-2">
                      <h3 className="font-medium">Active Promotional Terms</h3>
                      <div className="space-y-2">
                        {data.crossPromotionalTerms.map((term, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-2">
                              <Megaphone className="w-4 h-4 text-green-600" />
                              <span className="text-sm">{term}</span>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removePromoTerm(index)}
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

            <TabsContent value="restrictions" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Branding Restrictions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {brandingRestrictionOptions.map((restriction) => {
                      const isSelected = data.brandingRestrictions?.includes(restriction);
                      return (
                        <div
                          key={restriction}
                          className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                            isSelected ? 'bg-blue-50 border-blue-200' : 'hover:bg-gray-50'
                          }`}
                          onClick={() => {
                            const current = data.brandingRestrictions || [];
                            const updated = isSelected
                              ? current.filter(r => r !== restriction)
                              : [...current, restriction];
                            updateData({ brandingRestrictions: updated });
                          }}
                        >
                          <div className="flex items-center gap-2">
                            {isSelected ? (
                              <CheckCircle className="w-4 h-4 text-blue-600" />
                            ) : (
                              <div className="w-4 h-4 border rounded-full" />
                            )}
                            <span className="text-sm font-medium">{restriction}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Summary Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-blue-900">Co-branding Configuration Summary</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-medium">Co-branding Status:</span>
              <p className={data.allowCobranding ? 'text-green-600' : 'text-gray-600'}>
                {data.allowCobranding ? 'Enabled' : 'Disabled'}
              </p>
            </div>
            <div>
              <span className="font-medium">Marketing Commitments:</span>
              <p className="text-blue-700">{data.marketingCommitments?.length || 0} active</p>
            </div>
            <div>
              <span className="font-medium">Brand Restrictions:</span>
              <p className="text-blue-700">{data.brandingRestrictions?.length || 0} applied</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
