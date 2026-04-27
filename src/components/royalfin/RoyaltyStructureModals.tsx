 import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Plus, Minus, Percent, DollarSign, TrendingUp, Target } from 'lucide-react';
 import { useRoyaltyStructures } from '@/hooks/useRoyaltyStructures';
import { useRoyaltyVersionControl } from '@/hooks/useRoyaltyVersionControl';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

interface CreateStructureModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CreateStructureModal = ({ open, onOpenChange }: CreateStructureModalProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    type: 'tiered',
    description: '',
    baseRate: '',
    currency: 'USD'
  });

  const [tiers, setTiers] = useState([
    { min: '0', max: '100000', rate: '10' },
    { min: '100001', max: '500000', rate: '15' }
  ]);

  const handleAddTier = () => {
    setTiers([...tiers, { min: '', max: '', rate: '' }]);
  };

  const handleRemoveTier = (index: number) => {
    setTiers(tiers.filter((_, i) => i !== index));
  };

  const handleTierChange = (index: number, field: string, value: string) => {
    const newTiers = [...tiers];
    newTiers[index] = { ...newTiers[index], [field]: value };
    setTiers(newTiers);
  };

  const handleSubmit = () => {
    toast({
      title: "Structure Created",
      description: `${formData.name} has been created successfully.`
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Plus className="mr-2 h-5 w-5" />
            Create New Royalty Structure
          </DialogTitle>
          <DialogDescription>
            Define a new royalty calculation structure with rates and tiers
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Structure Name</Label>
              <Input
                id="name"
                placeholder="e.g., Premium Tiered Rate"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="type">Structure Type</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="flat">Flat Rate</SelectItem>
                    <SelectItem value="tiered">Tiered</SelectItem>
                    <SelectItem value="variable">Variable</SelectItem>
                    <SelectItem value="geographic">Geographic</SelectItem>
                    <SelectItem value="product">Product-Based</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select value={formData.currency} onValueChange={(value) => setFormData({ ...formData, currency: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD - US Dollar</SelectItem>
                    <SelectItem value="EUR">EUR - Euro</SelectItem>
                    <SelectItem value="GBP">GBP - British Pound</SelectItem>
                    <SelectItem value="JPY">JPY - Japanese Yen</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe this royalty structure..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
              />
            </div>
          </div>

          {formData.type === 'flat' ? (
            <div>
              <Label htmlFor="baseRate">Base Rate (%)</Label>
              <div className="relative">
                <Input
                  id="baseRate"
                  type="number"
                  placeholder="15"
                  value={formData.baseRate}
                  onChange={(e) => setFormData({ ...formData, baseRate: e.target.value })}
                />
                <Percent className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-3">
                <Label>Rate Tiers</Label>
                <Button variant="outline" size="sm" onClick={handleAddTier}>
                  <Plus className="mr-1 h-4 w-4" />
                  Add Tier
                </Button>
              </div>
              <div className="space-y-3">
                {tiers.map((tier, index) => (
                  <Card key={index}>
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 grid grid-cols-3 gap-2">
                          <div>
                            <Label className="text-xs">Min Amount</Label>
                            <Input
                              type="number"
                              placeholder="0"
                              value={tier.min}
                              onChange={(e) => handleTierChange(index, 'min', e.target.value)}
                            />
                          </div>
                          <div>
                            <Label className="text-xs">Max Amount</Label>
                            <Input
                              type="number"
                              placeholder="100000"
                              value={tier.max}
                              onChange={(e) => handleTierChange(index, 'max', e.target.value)}
                            />
                          </div>
                          <div>
                            <Label className="text-xs">Rate (%)</Label>
                            <Input
                              type="number"
                              placeholder="10"
                              value={tier.rate}
                              onChange={(e) => handleTierChange(index, 'rate', e.target.value)}
                            />
                          </div>
                        </div>
                        {tiers.length > 1 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveTier(index)}
                            className="mt-5"
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Create Structure
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

interface ViewDetailsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  structure: any;
}

export const ViewDetailsModal = ({ open, onOpenChange, structure }: ViewDetailsModalProps) => {
  if (!structure) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>{structure.name}</span>
            <Badge className="bg-success/15 text-success border-success/20">{structure.status}</Badge>
          </DialogTitle>
          <DialogDescription>{structure.description}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center">
                  <Percent className="mr-2 h-4 w-4" />
                  Type
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold">{structure.type}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Base Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold">{structure.baseRate}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center">
                  <Target className="mr-2 h-4 w-4" />
                  Agreements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold">{structure.agreements}</p>
              </CardContent>
            </Card>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-3">Rate Configuration</h3>
            <div className="space-y-2">
              {structure.tiers === '3 Tiers' && (
                <>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="text-sm">$0 - $100,000</span>
                    <Badge>10%</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="text-sm">$100,001 - $500,000</span>
                    <Badge>15%</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="text-sm">$500,001+</span>
                    <Badge>20%</Badge>
                  </div>
                </>
              )}
              {structure.tiers === '1 Tier' && (
                <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm">All Sales</span>
                  <Badge>{structure.baseRate}</Badge>
                </div>
              )}
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-3">Performance Metrics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-info/10 rounded-lg">
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-xl font-bold text-info">$2.4M</p>
              </div>
              <div className="p-3 bg-success/10 rounded-lg">
                <p className="text-sm text-muted-foreground">Royalties Paid</p>
                <p className="text-xl font-bold text-success">$360K</p>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Edit Structure
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

interface EditStructureModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  structure: any;
}

export const EditStructureModal = ({ open, onOpenChange, structure }: EditStructureModalProps) => {
  const { toast } = useToast();
   const { updateStructure } = useRoyaltyStructures();
   const { createVersion } = useRoyaltyVersionControl(
     structure?.id && UUID_RE.test(structure.id) ? structure.id : undefined
   );
   const [isSubmitting, setIsSubmitting] = useState(false);
   const [formData, setFormData] = useState<{
     name: string;
     type: string;
     description: string;
     baseRate: string;
     minimumGuarantee: string;
     paymentFrequency: string;
   }>({
     name: '',
     type: 'tiered',
     description: '',
     baseRate: '',
     minimumGuarantee: '',
     paymentFrequency: 'quarterly'
  });

   const [tiers, setTiers] = useState([
     { min: '0', max: '100000', rate: '10' },
     { min: '100001', max: '500000', rate: '15' }
   ]);
 
   // Update form data when structure changes
   useEffect(() => {
     if (structure) {
       setFormData({
         name: structure.name || '',
         type: structure.type?.toLowerCase() || 'tiered',
         description: structure.description || '',
         baseRate: structure.baseRate?.replace('%', '').replace('-', '') || '',
         minimumGuarantee: '',
         paymentFrequency: 'quarterly'
       });
     }
   }, [structure]);
 
   const handleAddTier = () => {
     setTiers([...tiers, { min: '', max: '', rate: '' }]);
   };
 
   const handleRemoveTier = (index: number) => {
     setTiers(tiers.filter((_, i) => i !== index));
   };
 
   const handleTierChange = (index: number, field: string, value: string) => {
     const newTiers = [...tiers];
     newTiers[index] = { ...newTiers[index], [field]: value };
     setTiers(newTiers);
   };
 
   const handleSubmit = async () => {
     if (!structure?.id) return;
     
     setIsSubmitting(true);
     try {
       const updatePayload = {
         id: structure.id,
         name: formData.name,
         description: formData.description,
         structure_type: formData.type,
         base_rate: parseFloat(formData.baseRate) || 0,
         minimum_guarantee: parseFloat(formData.minimumGuarantee) || 0,
         payment_frequency: formData.paymentFrequency,
         tiers: tiers.map(t => ({
           min: parseFloat(t.min) || 0,
           max: parseFloat(t.max) || 0,
           rate: parseFloat(t.rate) || 0
         }))
       };

       if (UUID_RE.test(structure.id)) {
         await updateStructure.mutateAsync(updatePayload);

         // Create an audit version snapshot for the edit
         try {
           const { id: _omit, ...snapshot } = updatePayload;
           await createVersion.mutateAsync({
             structureId: structure.id,
             versionData: snapshot,
             changeSummary: `Updated "${formData.name}" via Edit modal`
           });
         } catch (versionErr) {
           // Non-fatal — surface but don't block the save
           console.warn('Version snapshot failed:', versionErr);
         }
       }

       toast({
         title: "Structure Updated",
         description: `${formData.name} has been updated successfully.`
       });
       onOpenChange(false);
     } catch (error) {
       toast({
         title: "Update Failed",
         description: "Failed to update the royalty structure.",
         variant: "destructive"
       });
     } finally {
       setIsSubmitting(false);
     }
  };

  if (!structure) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit Royalty Structure</DialogTitle>
          <DialogDescription>
            Modify the settings for {structure.name}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label htmlFor="edit-name">Structure Name</Label>
            <Input
              id="edit-name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="edit-type">Structure Type</Label>
            <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="flat">Flat Rate</SelectItem>
                <SelectItem value="tiered">Tiered</SelectItem>
                <SelectItem value="variable">Variable</SelectItem>
                <SelectItem value="geographic">Geographic</SelectItem>
                <SelectItem value="product">Product-Based</SelectItem>
                <SelectItem value="hybrid">Hybrid</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="edit-description">Description</Label>
            <Textarea
              id="edit-description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
            />
          </div>

           <div className="grid grid-cols-2 gap-4">
             <div>
               <Label htmlFor="edit-baseRate">Base Rate (%)</Label>
               <div className="relative">
                 <Input
                   id="edit-baseRate"
                   type="number"
                   value={formData.baseRate}
                   onChange={(e) => setFormData({ ...formData, baseRate: e.target.value })}
                 />
                 <Percent className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
               </div>
             </div>
 
             <div>
               <Label htmlFor="edit-mg">Minimum Guarantee</Label>
               <div className="relative">
                 <Input
                   id="edit-mg"
                   type="number"
                   placeholder="0"
                   value={formData.minimumGuarantee}
                   onChange={(e) => setFormData({ ...formData, minimumGuarantee: e.target.value })}
                 />
                 <DollarSign className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
               </div>
             </div>
          </div>
 
           <div>
             <Label htmlFor="edit-frequency">Payment Frequency</Label>
             <Select value={formData.paymentFrequency} onValueChange={(value) => setFormData({ ...formData, paymentFrequency: value })}>
               <SelectTrigger>
                 <SelectValue />
               </SelectTrigger>
               <SelectContent>
                 <SelectItem value="monthly">Monthly</SelectItem>
                 <SelectItem value="quarterly">Quarterly</SelectItem>
                 <SelectItem value="semi-annually">Semi-Annually</SelectItem>
                 <SelectItem value="annually">Annually</SelectItem>
               </SelectContent>
             </Select>
           </div>
 
           {formData.type !== 'flat' && (
             <div>
               <div className="flex items-center justify-between mb-3">
                 <Label>Rate Tiers</Label>
                 <Button variant="outline" size="sm" onClick={handleAddTier}>
                   <Plus className="mr-1 h-4 w-4" />
                   Add Tier
                 </Button>
               </div>
               <div className="space-y-3">
                 {tiers.map((tier, index) => (
                   <Card key={index}>
                     <CardContent className="pt-4">
                       <div className="flex items-center gap-2">
                         <div className="flex-1 grid grid-cols-3 gap-2">
                           <div>
                             <Label className="text-xs">Min Amount</Label>
                             <Input
                               type="number"
                               placeholder="0"
                               value={tier.min}
                               onChange={(e) => handleTierChange(index, 'min', e.target.value)}
                             />
                           </div>
                           <div>
                             <Label className="text-xs">Max Amount</Label>
                             <Input
                               type="number"
                               placeholder="100000"
                               value={tier.max}
                               onChange={(e) => handleTierChange(index, 'max', e.target.value)}
                             />
                           </div>
                           <div>
                             <Label className="text-xs">Rate (%)</Label>
                             <Input
                               type="number"
                               placeholder="10"
                               value={tier.rate}
                               onChange={(e) => handleTierChange(index, 'rate', e.target.value)}
                             />
                           </div>
                         </div>
                         {tiers.length > 1 && (
                           <Button
                             variant="ghost"
                             size="sm"
                             onClick={() => handleRemoveTier(index)}
                             className="mt-5"
                           >
                             <Minus className="h-4 w-4" />
                           </Button>
                         )}
                       </div>
                     </CardContent>
                   </Card>
                 ))}
               </div>
             </div>
           )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
           <Button 
             onClick={handleSubmit} 
             className="bg-primary hover:bg-primary/90 text-primary-foreground"
             disabled={isSubmitting || !formData.name}
           >
             {isSubmitting ? "Saving..." : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
