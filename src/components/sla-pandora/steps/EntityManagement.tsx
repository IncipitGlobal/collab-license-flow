
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Users, Plus, X, CheckCircle } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface EntityManagementProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const EntityManagement: React.FC<EntityManagementProps> = ({ data, updateData }) => {
  const [newPartyName, setNewPartyName] = useState('');
  const [newPartyRole, setNewPartyRole] = useState<string>('');

  const addParty = () => {
    if (!newPartyName || !newPartyRole) {
      toast.error('Please enter party name and role');
      return;
    }

    const newParty = {
      id: Date.now().toString(),
      role: newPartyRole as any,
      legalName: newPartyName,
      registrationNumber: '',
      country: '',
      fullAddress: '',
      revenueShare: 0
    };

    const currentParties = data.parties || [];
    updateData({ parties: [...currentParties, newParty] });
    setNewPartyName('');
    setNewPartyRole('');
    toast.success('Party added successfully');
  };

  const removeParty = (index: number) => {
    const currentParties = data.parties || [];
    const updatedParties = currentParties.filter((_, i) => i !== index);
    updateData({ parties: updatedParties });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Entity Management
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="party-name">Party Name</Label>
              <Input
                id="party-name"
                placeholder="Enter legal name"
                value={newPartyName}
                onChange={(e) => setNewPartyName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="party-role">Role</Label>
              <Select value={newPartyRole} onValueChange={setNewPartyRole}>
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="licensor">Licensor</SelectItem>
                  <SelectItem value="licensee">Licensee</SelectItem>
                  <SelectItem value="distributor">Distributor</SelectItem>
                  <SelectItem value="influencer">Influencer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <Button onClick={addParty} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Party
          </Button>

          {data.parties && data.parties.length > 0 && (
            <div className="space-y-2">
              <Label>Current Parties</Label>
              {data.parties.map((party, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <span className="font-medium">{party.legalName}</span>
                    <Badge variant="outline" className="ml-2">{party.role}</Badge>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeParty(index)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {data.parties && data.parties.length > 0 && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">
                {data.parties.length} parties configured
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
