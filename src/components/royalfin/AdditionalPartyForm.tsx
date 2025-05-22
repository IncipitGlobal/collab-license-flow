
import React from 'react';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface AdditionalPartyFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddParty: (party: PartyData) => void;
}

export interface PartyData {
  id: string;
  name: string;
  role: string;
  email: string;
  taxId: string;
  address: string;
  revenueShare?: number;
}

export function AdditionalPartyForm({ open, onOpenChange, onAddParty }: AdditionalPartyFormProps) {
  const [formData, setFormData] = React.useState<Omit<PartyData, 'id'>>({
    name: '',
    role: '',
    email: '',
    taxId: '',
    address: '',
    revenueShare: 0,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'revenueShare' ? Number(value) : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.role || !formData.email) {
      toast.error('Please fill all required fields');
      return;
    }
    
    const newParty: PartyData = {
      ...formData,
      id: `party-${Date.now()}`
    };
    
    onAddParty(newParty);
    toast.success('Party added successfully');
    setFormData({
      name: '',
      role: '',
      email: '',
      taxId: '',
      address: '',
      revenueShare: 0,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle>Add Party to Agreement</DialogTitle>
          <DialogDescription>
            Add details about the additional party involved in this royalty agreement.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Party Name <Badge variant="purple" className="ml-1">Required</Badge></Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Full legal name"
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role <Badge variant="purple" className="ml-1">Required</Badge></Label>
                <Input
                  id="role"
                  name="role"
                  placeholder="e.g., Licensor, Distributor"
                  value={formData.role}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Contact Email <Badge variant="purple" className="ml-1">Required</Badge></Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="contact@company.com"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="taxId">Tax ID/Business Registration</Label>
                <Input
                  id="taxId"
                  name="taxId"
                  placeholder="Tax ID or Business Registration"
                  value={formData.taxId}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="address">Business Address</Label>
              <Input
                id="address"
                name="address"
                placeholder="Full legal address"
                value={formData.address}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="revenueShare">Revenue Share (%)</Label>
              <Input
                id="revenueShare"
                name="revenueShare"
                type="number"
                min="0"
                max="100"
                placeholder="e.g., 25"
                value={formData.revenueShare}
                onChange={handleInputChange}
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Add Party</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
