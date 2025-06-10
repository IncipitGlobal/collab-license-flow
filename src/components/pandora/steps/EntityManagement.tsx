
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Users, Plus, X, CheckCircle, AlertCircle, ExternalLink, Trash2, Link } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface EntityManagementProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const EntityManagement: React.FC<EntityManagementProps> = ({
  data,
  updateData
}) => {
  const [newParty, setNewParty] = useState({
    role: 'licensee' as const,
    legalName: '',
    registrationNumber: '',
    country: '',
    fullAddress: '',
    revenueShare: 0
  });

  const [newSignatory, setNewSignatory] = useState({
    name: '',
    title: '',
    email: '',
    partyId: ''
  });

  const addParty = () => {
    if (!newParty.legalName || !newParty.registrationNumber) {
      toast.error('Please fill required fields');
      return;
    }

    const party = {
      id: Date.now().toString(),
      role: newParty.role,
      legalName: newParty.legalName,
      registrationNumber: newParty.registrationNumber,
      country: newParty.country,
      fullAddress: newParty.fullAddress,
      revenueShare: newParty.revenueShare,
      businessValidated: false,
      kycCompleted: false,
      digitalSignature: false
    };

    const currentParties = data.parties || [];
    updateData({ parties: [...currentParties, party] });
    setNewParty({
      role: 'licensee',
      legalName: '',
      registrationNumber: '',
      country: '',
      fullAddress: '',
      revenueShare: 0
    });
    toast.success('Party added successfully');
  };

  const removeParty = (index: number) => {
    const currentParties = data.parties || [];
    const updatedParties = currentParties.filter((_, i) => i !== index);
    updateData({ parties: updatedParties });
  };

  const validateBusiness = (partyId: string) => {
    const currentParties = data.parties || [];
    const updatedParties = currentParties.map(party => 
      party.id === partyId 
        ? { ...party, businessValidated: true }
        : party
    );
    updateData({ parties: updatedParties });
    toast.success('Business validation completed');
  };

  const addSignatory = () => {
    if (!newSignatory.name || !newSignatory.email || !newSignatory.partyId) {
      toast.error('Please fill all signatory fields');
      return;
    }

    const signatory = {
      id: Date.now().toString(),
      name: newSignatory.name,
      title: newSignatory.title,
      email: newSignatory.email,
      partyId: newSignatory.partyId,
      signatureDate: null,
      ipAddress: '',
      verified: false
    };

    const currentSignatories = data.signatories || [];
    updateData({ signatories: [...currentSignatories, signatory] });
    setNewSignatory({ name: '', title: '', email: '', partyId: '' });
    toast.success('Signatory added');
  };

  const removeSignatory = (index: number) => {
    const currentSignatories = data.signatories || [];
    const updatedSignatories = currentSignatories.filter((_, i) => i !== index);
    updateData({ signatories: updatedSignatories });
  };

  const totalRevenueShare = (data.parties || []).reduce((sum, party) => sum + party.revenueShare, 0);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Agreement Parties & Entities
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Manage legal entities, revenue sharing, and compliance verification
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {data.parties && data.parties.length > 0 && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <Label>Current Parties ({data.parties.length})</Label>
                <div className={`text-sm px-2 py-1 rounded ${
                  Math.abs(totalRevenueShare - 100) < 0.01 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  Revenue Share: {totalRevenueShare.toFixed(1)}%
                </div>
              </div>
              
              {data.parties.map((party, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{party.role}</Badge>
                      {party.businessValidated && (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      )}
                      {!party.businessValidated && (
                        <AlertCircle className="w-4 h-4 text-orange-600" />
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeParty(index)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                    <div>
                      <Label className="text-sm">Legal Name</Label>
                      <p className="font-medium">{party.legalName}</p>
                    </div>
                    <div>
                      <Label className="text-sm">Registration Number</Label>
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{party.registrationNumber}</p>
                        {!party.businessValidated && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => validateBusiness(party.id)}
                          >
                            <ExternalLink className="w-3 h-3 mr-1" />
                            Validate
                          </Button>
                        )}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm">Revenue Share (%)</Label>
                      <p className="font-medium">{party.revenueShare}%</p>
                    </div>
                  </div>
                  
                  {party.fullAddress && (
                    <div className="mt-2">
                      <Label className="text-sm">Address</Label>
                      <p className="text-sm text-gray-600">{party.fullAddress}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="border-t pt-4">
            <Label className="text-base font-medium">Add New Party</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <div className="space-y-2">
                <Label htmlFor="party-role">Role</Label>
                <Select 
                  value={newParty.role} 
                  onValueChange={(value: any) => setNewParty({ ...newParty, role: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="licensor">Licensor</SelectItem>
                    <SelectItem value="licensee">Licensee</SelectItem>
                    <SelectItem value="distributor">Distributor</SelectItem>
                    <SelectItem value="influencer">Influencer</SelectItem>
                    <SelectItem value="platform">Platform</SelectItem>
                    <SelectItem value="agent">Agent</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="legal-name">Legal Name</Label>
                <Input
                  id="legal-name"
                  value={newParty.legalName}
                  onChange={(e) => setNewParty({ ...newParty, legalName: e.target.value })}
                  placeholder="Enter legal entity name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="registration-number">Registration Number</Label>
                <Input
                  id="registration-number"
                  value={newParty.registrationNumber}
                  onChange={(e) => setNewParty({ ...newParty, registrationNumber: e.target.value })}
                  placeholder="Company registration number"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  value={newParty.country}
                  onChange={(e) => setNewParty({ ...newParty, country: e.target.value })}
                  placeholder="Country of incorporation"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="revenue-share">Revenue Share (%)</Label>
                <Input
                  id="revenue-share"
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={newParty.revenueShare}
                  onChange={(e) => setNewParty({ ...newParty, revenueShare: Number(e.target.value) })}
                  placeholder="Revenue percentage"
                />
              </div>
            </div>

            <div className="mt-3">
              <Label htmlFor="full-address">Full Address (Optional)</Label>
              <Textarea
                id="full-address"
                value={newParty.fullAddress}
                onChange={(e) => setNewParty({ ...newParty, fullAddress: e.target.value })}
                placeholder="Complete business address..."
                rows={2}
              />
            </div>

            <Button onClick={addParty} className="mt-3 w-full">
              <Plus className="w-4 h-4 mr-2" />
              Add Party
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Digital Signature Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Link className="w-5 h-5 text-purple-600" />
            Digital Signature Management
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {data.signatories && data.signatories.length > 0 && (
            <div className="space-y-2">
              <Label>Authorized Signatories ({data.signatories.length})</Label>
              {data.signatories.map((signatory, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <span className="font-medium">{signatory.name}</span>
                    <div className="text-sm text-gray-500">
                      {signatory.title} • {signatory.email}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeSignatory(index)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          <div className="border-t pt-4">
            <Label className="text-base font-medium">Add Signatory</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
              <Input
                placeholder="Full Name"
                value={newSignatory.name}
                onChange={(e) => setNewSignatory({ ...newSignatory, name: e.target.value })}
              />
              <Input
                placeholder="Title/Position"
                value={newSignatory.title}
                onChange={(e) => setNewSignatory({ ...newSignatory, title: e.target.value })}
              />
              <Input
                type="email"
                placeholder="Email Address"
                value={newSignatory.email}
                onChange={(e) => setNewSignatory({ ...newSignatory, email: e.target.value })}
              />
              <Select 
                value={newSignatory.partyId} 
                onValueChange={(value) => setNewSignatory({ ...newSignatory, partyId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select party" />
                </SelectTrigger>
                <SelectContent>
                  {data.parties?.map(party => (
                    <SelectItem key={party.id} value={party.id}>
                      {party.legalName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button onClick={addSignatory} className="mt-2 w-full" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Signatory
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
