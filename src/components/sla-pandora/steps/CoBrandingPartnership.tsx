
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Handshake, Plus, X, CheckCircle } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface CoBrandingPartnershipProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const CoBrandingPartnership: React.FC<CoBrandingPartnershipProps> = ({ data, updateData }) => {
  const [newPartnership, setNewPartnership] = React.useState({
    partnerName: '',
    partnershipType: '',
    brandGuidelines: ''
  });

  const addPartnership = () => {
    if (!newPartnership.partnerName) {
      toast.error('Please enter partner name');
      return;
    }

    const currentPartnerships = data.brandPartnerships || [];
    const partnership = {
      id: Date.now().toString(),
      ...newPartnership,
      approvalProcess: 'standard',
      qualityStandards: 'high',
      marketingCommitment: 0,
      exclusivityLevel: 'non-exclusive',
      revenue: 0,
      duration: 12
    };

    updateData({ brandPartnerships: [...currentPartnerships, partnership] });
    setNewPartnership({ partnerName: '', partnershipType: '', brandGuidelines: '' });
    toast.success('Partnership added successfully');
  };

  const removePartnership = (id: string) => {
    const currentPartnerships = data.brandPartnerships || [];
    const updatedPartnerships = currentPartnerships.filter(p => p.id !== id);
    updateData({ brandPartnerships: updatedPartnerships });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Handshake className="w-5 h-5 text-blue-600" />
            Co-Branding & Partnership Terms
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="partner-name">Partner Name</Label>
              <Input
                id="partner-name"
                placeholder="Enter partner name"
                value={newPartnership.partnerName}
                onChange={(e) => setNewPartnership({ ...newPartnership, partnerName: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="partnership-type">Partnership Type</Label>
              <Input
                id="partnership-type"
                placeholder="e.g., Co-branding, Joint venture"
                value={newPartnership.partnershipType}
                onChange={(e) => setNewPartnership({ ...newPartnership, partnershipType: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="brand-guidelines">Brand Guidelines</Label>
              <Input
                id="brand-guidelines"
                placeholder="Brand guidelines summary"
                value={newPartnership.brandGuidelines}
                onChange={(e) => setNewPartnership({ ...newPartnership, brandGuidelines: e.target.value })}
              />
            </div>
          </div>

          <Button onClick={addPartnership}>
            <Plus className="w-4 h-4 mr-2" />
            Add Partnership
          </Button>

          {data.brandPartnerships && data.brandPartnerships.length > 0 && (
            <div className="space-y-2">
              <Label>Current Partnerships</Label>
              <div className="space-y-2">
                {data.brandPartnerships.map((partnership) => (
                  <div key={partnership.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{partnership.partnerName}</p>
                      <p className="text-sm text-muted-foreground">{partnership.partnershipType}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removePartnership(partnership.id)}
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

      {data.brandPartnerships && data.brandPartnerships.length > 0 && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">
                {data.brandPartnerships.length} partnerships configured
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
