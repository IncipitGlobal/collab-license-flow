import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trash2, Plus, Users, CheckCircle, AlertCircle } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';
import { toast } from 'sonner';

interface EntityManagementProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

export const EntityManagement: React.FC<EntityManagementProps> = ({
  data,
  updateData
}) => {
  const [newParty, setNewParty] = useState({
    role: 'licensee' as const,
    legalName: '',
    registrationNumber: '',
    revenueShare: 0,
    email: ''
  });

  const addParty = () => {
    if (!newParty.legalName || !newParty.registrationNumber || newParty.revenueShare <= 0) {
      toast.error("Please fill all required fields");
      return;
    }

    const currentTotal = (data.parties || []).reduce((sum, p) => sum + p.revenueShare, 0);
    if (currentTotal + newParty.revenueShare > 100) {
      toast.error("Revenue shares cannot exceed 100%");
      return;
    }

    const party = {
      id: Date.now().toString(),
      ...newParty
    };

    updateData({
      parties: [...(data.parties || []), party]
    });

    setNewParty({
      role: 'licensee',
      legalName: '',
      registrationNumber: '',
      revenueShare: 0,
      email: ''
    });

    toast.success("Party added successfully");
  };

  const removeParty = (partyId: string) => {
    updateData({
      parties: (data.parties || []).filter(p => p.id !== partyId)
    });
    toast.success("Party removed");
  };

  const updatePartyRevenue = (partyId: string, revenueShare: number) => {
    updateData({
      parties: (data.parties || []).map(p => 
        p.id === partyId ? { ...p, revenueShare } : p
      )
    });
  };

  const validateBusinessRegistry = async (registrationNumber: string, partyId: string) => {
    // Mock validation - in real app would call business registry APIs
    toast.info("Validating with business registry...");
    
    setTimeout(() => {
      updateData({
        parties: (data.parties || []).map(p => 
          p.id === partyId ? { ...p, businessValidated: true } : p
        )
      });
      toast.success("Business registration validated");
    }, 2000);
  };

  const totalRevenue = (data.parties || []).reduce((sum, p) => sum + p.revenueShare, 0);
  const isRevenueValid = Math.abs(totalRevenue - 100) < 0.01;

  return (
    <div className="space-y-6">
      {/* Existing Parties */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-info" />
            Agreement Parties
            <Badge variant={data.parties && data.parties.length >= 2 ? "default" : "destructive"}>
              {data.parties?.length || 0} parties
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {data.parties && data.parties.length > 0 ? (
            <div className="space-y-4">
              {data.parties.map((party) => (
                <div key={party.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{party.role}</Badge>
                      {party.businessValidated && (
                        <CheckCircle className="w-4 h-4 text-success" />
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeParty(party.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <Label className="text-sm">Legal Name</Label>
                      <p className="font-medium">{party.legalName}</p>
                    </div>
                    <div>
                      <Label className="text-sm">Email</Label>
                      <p className="font-medium text-sm">{party.email || 'Not provided'}</p>
                    </div>
                    <div>
                      <Label className="text-sm">Registration Number</Label>
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{party.registrationNumber}</p>
                        {!party.businessValidated && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => validateBusinessRegistry(party.registrationNumber, party.id)}
                          >
                            Validate
                          </Button>
                        )}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm">Revenue Share (%)</Label>
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        step="0.01"
                        value={party.revenueShare}
                        onChange={(e) => updatePartyRevenue(party.id, parseFloat(e.target.value) || 0)}
                        className="mt-1"
                      />
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Revenue Share Summary */}
              <div className={`p-3 rounded-lg ${isRevenueValid ? 'bg-success/10 border-success/20' : 'bg-destructive/10 border-destructive/20'}`}>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total Revenue Share:</span>
                  <div className="flex items-center gap-2">
                    <span className={`font-bold ${isRevenueValid ? 'text-success' : 'text-destructive'}`}>
                      {totalRevenue.toFixed(2)}%
                    </span>
                    {isRevenueValid ? (
                      <CheckCircle className="w-4 h-4 text-success" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-destructive" />
                    )}
                  </div>
                </div>
                {!isRevenueValid && (
                  <p className="text-sm text-destructive mt-1">
                    Revenue shares must total exactly 100%
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-foreground">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No parties added yet. Add at least 2 parties to continue.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add New Party */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-success" />
            Add New Party
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="party-role">
                Role <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Select
                value={newParty.role}
                onValueChange={(value: any) => setNewParty(prev => ({ ...prev, role: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="licensor">Licensor</SelectItem>
                  <SelectItem value="licensee">Licensee</SelectItem>
                  <SelectItem value="sub-licensor">Sub-licensor</SelectItem>
                  <SelectItem value="distributor">Distributor</SelectItem>
                  <SelectItem value="agent">Agent</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="legal-name">
                Legal Name <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Input
                id="legal-name"
                value={newParty.legalName}
                onChange={(e) => setNewParty(prev => ({ ...prev, legalName: e.target.value }))}
                placeholder="Enter legal entity name"
              />
            </div>

            <div>
              <Label htmlFor="party-email">
                Email Address
              </Label>
              <Input
                id="party-email"
                type="email"
                value={newParty.email}
                onChange={(e) => setNewParty(prev => ({ ...prev, email: e.target.value }))}
                placeholder="contact@company.com"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Required for SLA violation notifications
              </p>
            </div>

            <div>
              <Label htmlFor="registration-number">
                Registration Number <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Input
                id="registration-number"
                value={newParty.registrationNumber}
                onChange={(e) => setNewParty(prev => ({ ...prev, registrationNumber: e.target.value }))}
                placeholder="Company registration number"
              />
            </div>

            <div>
              <Label htmlFor="revenue-share">
                Revenue Share (%) <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Input
                id="revenue-share"
                type="number"
                min="0"
                max={100 - totalRevenue}
                step="0.01"
                value={newParty.revenueShare}
                onChange={(e) => setNewParty(prev => ({ ...prev, revenueShare: parseFloat(e.target.value) || 0 }))}
                placeholder="Percentage of revenue"
              />
              <p className="text-xs text-foreground mt-1">
                Remaining: {(100 - totalRevenue).toFixed(2)}%
              </p>
            </div>
          </div>

          <Button
            onClick={addParty}
            className="mt-4"
            disabled={totalRevenue >= 100}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Party
          </Button>
        </CardContent>
      </Card>

      {/* Multi-signature Workflow */}
      <Card>
        <CardHeader>
          <CardTitle>Multi-signature Approval Workflow</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span>Require all parties to sign amendments</span>
              <Badge variant="default">Enabled</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Sequential approval workflow</span>
              <Badge variant="outline">Optional</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Real-time notifications</span>
              <Badge variant="default">Enabled</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
