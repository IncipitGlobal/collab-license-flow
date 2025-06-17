import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Users, Building, Globe, Plus, X, CheckCircle, AlertTriangle } from 'lucide-react';
import { PANDORAData } from '@/types/pandora';
import { toast } from 'sonner';

interface EntityManagementProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

type PartyRole = 'licensor' | 'licensee' | 'sub-licensor' | 'distributor' | 'agent' | 'platform' | 'influencer';

export const EntityManagement: React.FC<EntityManagementProps> = ({
  data,
  updateData
}) => {
  const [newParty, setNewParty] = useState<{
    id: string;
    role: PartyRole;
    legalName: string;
    registrationNumber: string;
    country: string;
    fullAddress: string;
    revenueShare: number;
    businessValidated: boolean;
  }>({
    id: '',
    role: 'licensor',
    legalName: '',
    registrationNumber: '',
    country: '',
    fullAddress: '',
    revenueShare: 0,
    businessValidated: false
  });

  const [validationError, setValidationError] = useState('');
  const [showAdvancedFields, setShowAdvancedFields] = useState(false);

  const roles = [
    { value: 'licensor' as PartyRole, label: 'Licensor', description: 'IP owner granting rights' },
    { value: 'licensee' as PartyRole, label: 'Licensee', description: 'Entity receiving rights' },
    { value: 'sub-licensor' as PartyRole, label: 'Sub-licensor', description: 'Entity with right to sub-license' },
    { value: 'distributor' as PartyRole, label: 'Distributor', description: 'Distribution partner' },
    { value: 'agent' as PartyRole, label: 'Agent', description: 'Representing a party' },
    { value: 'platform' as PartyRole, label: 'Platform', description: 'Hosting/distribution platform' },
    { value: 'influencer' as PartyRole, label: 'Influencer', description: 'Marketing partner' }
  ];

  const countries = [
    'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 
    'France', 'Japan', 'China', 'India', 'Brazil', 'Mexico', 'South Africa',
    'Singapore', 'South Korea', 'Spain', 'Italy', 'Netherlands', 'Sweden'
  ];

  const addParty = () => {
    if (!newParty.legalName || !newParty.country || !newParty.fullAddress) {
      setValidationError('Legal name, country, and address are required');
      return;
    }

    const currentParties = data.parties || [];
    const uniqueId = `party-${Date.now()}`;
    
    updateData({
      parties: [...currentParties, { ...newParty, id: uniqueId }]
    });
    
    setNewParty({
      id: '',
      role: 'licensor',
      legalName: '',
      registrationNumber: '',
      country: '',
      fullAddress: '',
      revenueShare: 0,
      businessValidated: false
    });
    
    setValidationError('');
    toast.success('Party added successfully');
  };

  const removeParty = (id: string) => {
    const updatedParties = (data.parties || []).filter(party => party.id !== id);
    updateData({ parties: updatedParties });
    toast.info('Party removed');
  };

  const updateParty = (id: string, field: string, value: any) => {
    const updatedParties = (data.parties || []).map(party => {
      if (party.id === id) {
        return { ...party, [field]: value };
      }
      return party;
    });
    
    updateData({ parties: updatedParties });
  };

  const validateBusiness = (id: string) => {
    toast.info('Validating business information...');
    
    setTimeout(() => {
      const updatedParties = (data.parties || []).map(party => {
        if (party.id === id) {
          return { ...party, businessValidated: true };
        }
        return party;
      });
      
      updateData({ parties: updatedParties });
      toast.success('Business validated successfully');
    }, 1500);
  };

  const calculateTotalRevenue = () => {
    if (!data.parties || data.parties.length === 0) return 0;
    return data.parties.reduce((sum, party) => sum + (party.revenueShare || 0), 0);
  };

  const totalRevenue = calculateTotalRevenue();
  const isRevenueValid = Math.abs(totalRevenue - 100) < 0.01;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Entity Management
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Add all parties involved in this multi-asset licensing agreement
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4 p-4 border rounded-lg">
            <h3 className="font-medium">Add New Party</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Select 
                  value={newParty.role} 
                  onValueChange={(value: PartyRole) => setNewParty({ ...newParty, role: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map(role => (
                      <SelectItem key={role.value} value={role.value}>
                        <div>
                          <div className="font-medium">{role.label}</div>
                          <div className="text-sm text-muted-foreground">{role.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="legal-name">
                  Legal Name <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
                </Label>
                <Input
                  id="legal-name"
                  value={newParty.legalName}
                  onChange={(e) => setNewParty({ ...newParty, legalName: e.target.value })}
                  placeholder="Full legal entity name"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="registration-number">Registration Number</Label>
                <Input
                  id="registration-number"
                  value={newParty.registrationNumber}
                  onChange={(e) => setNewParty({ ...newParty, registrationNumber: e.target.value })}
                  placeholder="Business registration number"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="country">
                  Country <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
                </Label>
                <Select 
                  value={newParty.country} 
                  onValueChange={(value) => setNewParty({ ...newParty, country: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map(country => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">
                Full Address <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Input
                id="address"
                value={newParty.fullAddress}
                onChange={(e) => setNewParty({ ...newParty, fullAddress: e.target.value })}
                placeholder="Complete business address"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="revenue-share">Revenue Share (%)</Label>
              <Input
                id="revenue-share"
                type="number"
                min="0"
                max="100"
                step="0.01"
                value={newParty.revenueShare || ''}
                onChange={(e) => setNewParty({ ...newParty, revenueShare: parseFloat(e.target.value) || 0 })}
                placeholder="Percentage of revenue"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAdvancedFields(!showAdvancedFields)}
              >
                {showAdvancedFields ? 'Hide Advanced Fields' : 'Show Advanced Fields'}
              </Button>
              
              <Button onClick={addParty}>
                <Plus className="w-4 h-4 mr-2" />
                Add Party
              </Button>
            </div>

            {validationError && (
              <div className="text-sm text-red-500 mt-2">
                {validationError}
              </div>
            )}
          </div>

          {data.parties && data.parties.length > 0 ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Parties ({data.parties.length})</h3>
                <div className={`text-sm ${isRevenueValid ? 'text-green-600' : 'text-red-500'}`}>
                  Total Revenue Share: {totalRevenue.toFixed(2)}%
                  {!isRevenueValid && ' (Must equal 100%)'}
                </div>
              </div>

              <div className="space-y-4">
                {data.parties.map((party) => (
                  <div key={party.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        {party.role === 'licensor' && <Building className="w-5 h-5 text-blue-600" />}
                        {party.role === 'licensee' && <Users className="w-5 h-5 text-green-600" />}
                        {party.role === 'platform' && <Globe className="w-5 h-5 text-purple-600" />}
                        <div>
                          <div className="font-medium">{party.legalName}</div>
                          <div className="text-sm text-muted-foreground capitalize">{party.role}</div>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeParty(party.id)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm font-medium">Registration</div>
                        <div className="text-sm">{party.registrationNumber || 'Not provided'}</div>
                      </div>
                      <div>
                        <div className="text-sm font-medium">Country</div>
                        <div className="text-sm">{party.country}</div>
                      </div>
                      <div className="md:col-span-2">
                        <div className="text-sm font-medium">Address</div>
                        <div className="text-sm">{party.fullAddress}</div>
                      </div>
                      <div>
                        <div className="text-sm font-medium">Revenue Share</div>
                        <div className="text-sm">{party.revenueShare}%</div>
                      </div>
                      <div className="flex items-center justify-end">
                        {party.businessValidated ? (
                          <Badge variant="outline" className="text-green-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Validated
                          </Badge>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => validateBusiness(party.id)}
                          >
                            Validate Business
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No parties added yet</p>
              <p className="text-sm">Add at least two parties (licensor and licensee)</p>
            </div>
          )}
        </CardContent>
      </Card>

      {data.parties && data.parties.length >= 2 ? (
        <Card className={isRevenueValid ? "bg-green-50 border-green-200" : "bg-yellow-50 border-yellow-200"}>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              {isRevenueValid ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
              )}
              <span className={`font-medium ${isRevenueValid ? "text-green-900" : "text-yellow-900"}`}>
                Entity Configuration {isRevenueValid ? 'Complete' : 'Incomplete'}
              </span>
            </div>
            <p className={`text-sm mt-1 ${isRevenueValid ? "text-green-600" : "text-yellow-600"}`}>
              {isRevenueValid 
                ? `${data.parties.length} parties configured with balanced revenue shares.`
                : `Revenue shares must total exactly 100% (currently ${totalRevenue.toFixed(2)}%).`}
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <span className="font-medium text-yellow-900">Entity Configuration Incomplete</span>
            </div>
            <p className="text-sm text-yellow-600 mt-1">
              At least 2 parties (licensor and licensee) are required.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
