import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Link, Plus, Check, Calculator, DollarSign, 
  Globe, Layers, Trash2, Edit, Copy, Loader2 
} from 'lucide-react';
import { useRoyaltyStructures, RoyaltyStructure, CreateRoyaltyStructureInput } from '@/hooks/useRoyaltyStructures';
import { toast } from 'sonner';

interface RoyaltyStructureSelectorProps {
  selectedStructureId?: string;
  onSelectStructure: (structureId: string | null) => void;
  onApplyToAgreement?: (structure: RoyaltyStructure) => void;
}

export const RoyaltyStructureSelector: React.FC<RoyaltyStructureSelectorProps> = ({
  selectedStructureId,
  onSelectStructure,
  onApplyToAgreement
}) => {
  const { structures, isLoading, createStructure, deleteStructure } = useRoyaltyStructures();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('select');
  const [newStructure, setNewStructure] = useState<CreateRoyaltyStructureInput>({
    name: '',
    description: '',
    structure_type: 'standard',
    base_rate: 10,
    minimum_guarantee: 0,
    payment_frequency: 'quarterly',
    territories: [],
    tiers: [],
    conditions: {}
  });

  const handleCreateStructure = async () => {
    if (!newStructure.name) {
      toast.error('Please provide a name for the structure');
      return;
    }

    try {
      const created = await createStructure.mutateAsync(newStructure);
      onSelectStructure(created.id);
      setIsCreateOpen(false);
      setNewStructure({
        name: '',
        description: '',
        structure_type: 'standard',
        base_rate: 10,
        minimum_guarantee: 0,
        payment_frequency: 'quarterly',
        territories: [],
        tiers: [],
        conditions: {}
      });
    } catch (error) {
      console.error('Failed to create structure:', error);
    }
  };

  const handleApplyStructure = (structure: RoyaltyStructure) => {
    onSelectStructure(structure.id);
    if (onApplyToAgreement) {
      onApplyToAgreement(structure);
    }
    toast.success(`Applied "${structure.name}" to agreement`);
  };

  const selectedStructure = structures.find(s => s.id === selectedStructureId);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Link className="w-5 h-5 text-primary" />
          Link Royalty Structure
        </CardTitle>
        <CardDescription>
          Connect a reusable royalty structure to this agreement for consistent rate management
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Currently Selected Structure */}
        {selectedStructure && (
          <div className="p-4 border rounded-lg bg-primary/5 border-primary/20">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary" />
                  <span className="font-medium">{selectedStructure.name}</span>
                  <Badge variant="outline" className="text-xs">
                    {selectedStructure.structure_type}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {selectedStructure.description || 'No description'}
                </p>
                <div className="flex items-center gap-4 mt-2 text-sm">
                  <span className="flex items-center gap-1">
                    <DollarSign className="w-3 h-3" />
                    {selectedStructure.base_rate}% base rate
                  </span>
                  {selectedStructure.minimum_guarantee > 0 && (
                    <span className="flex items-center gap-1">
                      <Calculator className="w-3 h-3" />
                      ${selectedStructure.minimum_guarantee.toLocaleString()} min
                    </span>
                  )}
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => onSelectStructure(null)}
              >
                Unlink
              </Button>
            </div>
          </div>
        )}

        {/* Structure Selection Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="select">Select Existing</TabsTrigger>
            <TabsTrigger value="create">Create New</TabsTrigger>
          </TabsList>

          <TabsContent value="select" className="mt-4">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
              </div>
            ) : structures.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Layers className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No royalty structures yet</p>
                <p className="text-sm mt-1">Create your first reusable structure</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => setActiveTab('create')}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create Structure
                </Button>
              </div>
            ) : (
              <ScrollArea className="h-[300px] pr-4">
                <div className="space-y-3">
                  {structures.map((structure) => (
                    <div 
                      key={structure.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-all hover:border-primary/50 ${
                        selectedStructureId === structure.id 
                          ? 'border-primary bg-primary/5' 
                          : 'border-border'
                      }`}
                      onClick={() => handleApplyStructure(structure)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{structure.name}</span>
                            <Badge variant="secondary" className="text-xs">
                              {structure.structure_type}
                            </Badge>
                            {structure.is_template && (
                              <Badge variant="outline" className="text-xs">Template</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                            {structure.description || 'No description'}
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span>{structure.base_rate}% rate</span>
                            <span>{structure.payment_frequency}</span>
                            {(structure.territories as any[])?.length > 0 && (
                              <span className="flex items-center gap-1">
                                <Globe className="w-3 h-3" />
                                {(structure.territories as any[]).length} territories
                              </span>
                            )}
                            {(structure.tiers as any[])?.length > 0 && (
                              <span className="flex items-center gap-1">
                                <Layers className="w-3 h-3" />
                                {(structure.tiers as any[]).length} tiers
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          {selectedStructureId === structure.id && (
                            <Check className="w-5 h-5 text-primary" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}
          </TabsContent>

          <TabsContent value="create" className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label htmlFor="structure-name">Structure Name *</Label>
                <Input
                  id="structure-name"
                  value={newStructure.name}
                  onChange={(e) => setNewStructure(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Standard Merchandise License"
                />
              </div>

              <div className="col-span-2">
                <Label htmlFor="structure-description">Description</Label>
                <Textarea
                  id="structure-description"
                  value={newStructure.description || ''}
                  onChange={(e) => setNewStructure(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe this royalty structure..."
                  rows={2}
                />
              </div>

              <div>
                <Label htmlFor="structure-type">Type</Label>
                <Select
                  value={newStructure.structure_type}
                  onValueChange={(value) => setNewStructure(prev => ({ ...prev, structure_type: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="tiered">Tiered</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                    <SelectItem value="performance">Performance-Based</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="base-rate">Base Rate (%)</Label>
                <Input
                  id="base-rate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.5"
                  value={newStructure.base_rate}
                  onChange={(e) => setNewStructure(prev => ({ 
                    ...prev, 
                    base_rate: parseFloat(e.target.value) || 0 
                  }))}
                />
              </div>

              <div>
                <Label htmlFor="min-guarantee">Minimum Guarantee ($)</Label>
                <Input
                  id="min-guarantee"
                  type="number"
                  min="0"
                  step="1000"
                  value={newStructure.minimum_guarantee || 0}
                  onChange={(e) => setNewStructure(prev => ({ 
                    ...prev, 
                    minimum_guarantee: parseFloat(e.target.value) || 0 
                  }))}
                />
              </div>

              <div>
                <Label htmlFor="payment-frequency">Payment Frequency</Label>
                <Select
                  value={newStructure.payment_frequency}
                  onValueChange={(value) => setNewStructure(prev => ({ ...prev, payment_frequency: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="semi-annual">Semi-Annual</SelectItem>
                    <SelectItem value="annual">Annual</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button 
              onClick={handleCreateStructure}
              disabled={createStructure.isPending || !newStructure.name}
              className="w-full"
            >
              {createStructure.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" />
                  Create & Apply Structure
                </>
              )}
            </Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
