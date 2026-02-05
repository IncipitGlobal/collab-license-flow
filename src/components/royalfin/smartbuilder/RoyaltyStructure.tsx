
import React, { useState } from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RoyaltyRateConfig, RoyaltyConfig } from '@/components/royalfin/RoyaltyRateConfig';
import { toast } from 'sonner';
 import { DollarSign, Percent, Calculator, TrendingUp, Link, Database, Sparkles, FileText } from 'lucide-react';
 import { useRoyaltyStructures } from '@/hooks/useRoyaltyStructures';
 import { Badge } from '@/components/ui/badge';
 import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
 import { Separator } from '@/components/ui/separator';

interface RoyaltyStructureProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const RoyaltyStructure = ({ data, updateData, onComplete }: RoyaltyStructureProps) => {
   const { structures, isLoading: structuresLoading } = useRoyaltyStructures();
   const [activeTab, setActiveTab] = useState<string>('create');
   const [linkedStructureId, setLinkedStructureId] = useState<string | null>(null);
 
  const [royaltyConfig, setRoyaltyConfig] = useState<RoyaltyConfig>(
    data.royaltyStructure?.config || {
      type: 'fixed',
      fixedRate: 5,
      rateType: 'percentage',
      currency: 'USD',
      revenueBase: 'gross'
    }
  );

  const [minimumGuarantee, setMinimumGuarantee] = useState(
    data.royaltyStructure?.minimumGuarantee || {
      enabled: false,
      amount: 0,
      period: 'annually',
      currency: 'USD'
    }
  );

  const [revenueDefinition, setRevenueDefinition] = useState(
    data.royaltyStructure?.revenueDefinition || {
      inclusionCriteria: '',
      exclusionCriteria: '',
      deductionsAllowed: false,
      deductionTypes: []
    }
  );

   // Predefined templates for quick setup
   const templates = [
     {
       id: 'standard-tiered',
       name: 'Standard Tiered Rate',
       description: 'Multi-tier structure with escalating rates based on sales volume',
       type: 'tiered',
       baseRate: 10,
       tiers: [
         { min: 0, max: 100000, rate: 10 },
         { min: 100001, max: 500000, rate: 15 },
         { min: 500001, max: null, rate: 20 }
       ],
       minimumGuarantee: { enabled: true, amount: 25000, period: 'annually' }
     },
     {
       id: 'flat-premium',
       name: 'Flat Rate Premium',
       description: 'Single flat rate for high-value partnerships',
       type: 'fixed',
       baseRate: 20,
       tiers: [],
       minimumGuarantee: { enabled: false, amount: 0, period: 'annually' }
     },
     {
       id: 'performance-based',
       name: 'Performance-Based',
       description: 'Dynamic rates tied to performance metrics and milestones',
       type: 'tiered',
       baseRate: 10,
       tiers: [
         { min: 0, max: 50000, rate: 10 },
         { min: 50001, max: 150000, rate: 12 },
         { min: 150001, max: 500000, rate: 18 },
         { min: 500001, max: null, rate: 25 }
       ],
       minimumGuarantee: { enabled: true, amount: 10000, period: 'quarterly' }
     },
     {
       id: 'territory-specific',
       name: 'Territory-Specific',
       description: 'Different rates for different geographic territories',
       type: 'tiered',
       baseRate: 12,
       tiers: [
         { min: 0, max: 100000, rate: 12 },
         { min: 100001, max: null, rate: 18 }
       ],
       minimumGuarantee: { enabled: true, amount: 15000, period: 'semi-annually' }
     },
     {
       id: 'minimum-guarantee',
       name: 'Minimum Guarantee + Percentage',
       description: 'Combines percentage royalty with guaranteed minimum payments',
       type: 'fixed',
       baseRate: 15,
       tiers: [],
       minimumGuarantee: { enabled: true, amount: 50000, period: 'annually' }
     }
   ];
 
   const handleApplyTemplate = (template: typeof templates[0]) => {
     const newConfig: RoyaltyConfig = {
       type: template.type === 'tiered' ? 'variable' : 'fixed',
       fixedRate: template.baseRate,
       baseRate: template.baseRate,
       rateType: 'percentage',
       currency: 'USD',
       revenueBase: 'gross'
     };
     
     setRoyaltyConfig(newConfig);
     setMinimumGuarantee({
       ...template.minimumGuarantee,
       currency: 'USD'
     });
     
     updateData({
       royaltyStructure: {
         config: newConfig,
         minimumGuarantee: { ...template.minimumGuarantee, currency: 'USD' },
         revenueDefinition
       }
     });
     
     toast.success(`Applied template: ${template.name}`);
   };
 
   const handleLinkStructure = (structureId: string) => {
     const structure = structures.find(s => s.id === structureId);
     if (!structure) return;
     
     setLinkedStructureId(structureId);
     
     const newConfig: RoyaltyConfig = {
       type: structure.structure_type === 'flat' ? 'fixed' : 'variable',
       fixedRate: structure.base_rate,
       baseRate: structure.base_rate,
       rateType: 'percentage',
       currency: 'USD',
       revenueBase: 'gross'
     };
     
     setRoyaltyConfig(newConfig);
     setMinimumGuarantee({
       enabled: (structure.minimum_guarantee || 0) > 0,
       amount: structure.minimum_guarantee || 0,
       period: structure.payment_frequency || 'quarterly',
       currency: 'USD'
     });
     
     updateData({
       royaltyStructure: {
         config: newConfig,
         minimumGuarantee: {
           enabled: (structure.minimum_guarantee || 0) > 0,
           amount: structure.minimum_guarantee || 0,
           period: structure.payment_frequency || 'quarterly',
           currency: 'USD'
         },
         revenueDefinition
       }
     });
     
     toast.success(`Linked structure: ${structure.name}`);
   };
 
  const handleRoyaltyConfigChange = (config: RoyaltyConfig) => {
    setRoyaltyConfig(config);
    updateData({
      royaltyStructure: {
        ...data.royaltyStructure,
        config
      }
    });
  };

  const handleMinimumGuaranteeChange = (field: string, value: any) => {
    const updated = { ...minimumGuarantee, [field]: value };
    setMinimumGuarantee(updated);
    updateData({
      royaltyStructure: {
        ...data.royaltyStructure,
        minimumGuarantee: updated
      }
    });
  };

  const handleRevenueDefinitionChange = (field: string, value: any) => {
    const updated = { ...revenueDefinition, [field]: value };
    setRevenueDefinition(updated);
    updateData({
      royaltyStructure: {
        ...data.royaltyStructure,
        revenueDefinition: updated
      }
    });
  };

  const handleCompleteStep = () => {
    // Validate that required fields are filled
    if (!royaltyConfig.type) {
      toast.error("Please select a royalty structure type");
      return;
    }

    updateData({
      royaltyStructure: {
        config: royaltyConfig,
        minimumGuarantee,
        revenueDefinition
      }
    });

    onComplete();
    toast.success("Base royalty structure defined successfully");
  };

  return (
    <div className="space-y-6">
       {/* Mode Selection Tabs */}
       <Tabs value={activeTab} onValueChange={setActiveTab}>
         <TabsList className="grid w-full grid-cols-3">
           <TabsTrigger value="create" className="flex items-center gap-2">
             <FileText size={16} />
             Create New
           </TabsTrigger>
           <TabsTrigger value="templates" className="flex items-center gap-2">
             <Sparkles size={16} />
             Use Template
           </TabsTrigger>
           <TabsTrigger value="link" className="flex items-center gap-2">
             <Link size={16} />
             Link Existing
           </TabsTrigger>
         </TabsList>
 
         <TabsContent value="templates" className="mt-4">
           <Card>
             <CardHeader>
               <CardTitle className="flex items-center gap-2">
                 <Sparkles className="h-5 w-5 text-primary" />
                 Royalty Structure Templates
               </CardTitle>
               <p className="text-sm text-muted-foreground">
                 Choose a pre-configured template to quickly set up your royalty structure
               </p>
             </CardHeader>
             <CardContent>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {templates.map((template) => (
                   <Card 
                     key={template.id}
                     className="cursor-pointer hover:border-primary transition-colors"
                     onClick={() => handleApplyTemplate(template)}
                   >
                     <CardContent className="pt-4">
                       <div className="flex justify-between items-start mb-2">
                         <h4 className="font-semibold">{template.name}</h4>
                         <Badge variant="outline">{template.type}</Badge>
                       </div>
                       <p className="text-sm text-muted-foreground mb-3">{template.description}</p>
                       <div className="flex items-center justify-between text-sm">
                         <span>Base Rate: <strong>{template.baseRate}%</strong></span>
                         {template.minimumGuarantee.enabled && (
                           <span className="text-muted-foreground">
                             MG: ${template.minimumGuarantee.amount.toLocaleString()}
                           </span>
                         )}
                       </div>
                     </CardContent>
                   </Card>
                 ))}
               </div>
             </CardContent>
           </Card>
         </TabsContent>
 
         <TabsContent value="link" className="mt-4">
           <Card>
             <CardHeader>
               <CardTitle className="flex items-center gap-2">
                 <Database className="h-5 w-5 text-primary" />
                 Link Existing Structure
               </CardTitle>
               <p className="text-sm text-muted-foreground">
                 Connect to a royalty structure from your RoyalFin library (/royalfin/royalty/structures)
               </p>
             </CardHeader>
             <CardContent>
               {structuresLoading ? (
                 <p className="text-muted-foreground">Loading structures...</p>
               ) : structures.length === 0 ? (
                 <div className="text-center py-8">
                   <Database className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                   <p className="text-muted-foreground mb-2">No saved structures found</p>
                   <p className="text-sm text-muted-foreground">
                     Create structures in <strong>/royalfin/royalty/structures</strong> to link them here
                   </p>
                 </div>
               ) : (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {structures.map((structure) => (
                     <Card 
                       key={structure.id}
                       className={`cursor-pointer hover:border-primary transition-colors ${
                         linkedStructureId === structure.id ? 'border-primary bg-primary/5' : ''
                       }`}
                       onClick={() => handleLinkStructure(structure.id)}
                     >
                       <CardContent className="pt-4">
                         <div className="flex justify-between items-start mb-2">
                           <h4 className="font-semibold">{structure.name}</h4>
                           <Badge variant="outline">{structure.structure_type}</Badge>
                         </div>
                         {structure.description && (
                           <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                             {structure.description}
                           </p>
                         )}
                         <div className="flex items-center justify-between text-sm">
                           <span>Base Rate: <strong>{structure.base_rate}%</strong></span>
                           {structure.minimum_guarantee && structure.minimum_guarantee > 0 && (
                             <span className="text-muted-foreground">
                               MG: ${structure.minimum_guarantee.toLocaleString()}
                             </span>
                           )}
                         </div>
                         {linkedStructureId === structure.id && (
                           <Badge className="mt-2 w-full justify-center">Linked</Badge>
                         )}
                       </CardContent>
                     </Card>
                   ))}
                 </div>
               )}
             </CardContent>
           </Card>
         </TabsContent>
 
         <TabsContent value="create" className="mt-4 space-y-6">
      {/* Main Royalty Configuration */}
      <RoyaltyRateConfig 
        config={royaltyConfig}
        onChange={handleRoyaltyConfigChange}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Minimum Guarantee */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign size={20} className="text-green-600" />
              Minimum Guarantee
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="mg-enabled">Enable Minimum Guarantee</Label>
              <Switch
                id="mg-enabled"
                checked={minimumGuarantee.enabled}
                onCheckedChange={(value) => handleMinimumGuaranteeChange('enabled', value)}
              />
            </div>

            {minimumGuarantee.enabled && (
              <>
                <div>
                  <Label htmlFor="mg-amount">Guaranteed Amount</Label>
                  <Input
                    id="mg-amount"
                    type="number"
                    value={minimumGuarantee.amount}
                    onChange={(e) => handleMinimumGuaranteeChange('amount', parseFloat(e.target.value) || 0)}
                    placeholder="Enter amount"
                  />
                </div>

                <div>
                  <Label>Payment Period</Label>
                  <Select 
                    value={minimumGuarantee.period} 
                    onValueChange={(value) => handleMinimumGuaranteeChange('period', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annually">Annually</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Currency</Label>
                  <Select 
                    value={minimumGuarantee.currency} 
                    onValueChange={(value) => handleMinimumGuaranteeChange('currency', value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD</SelectItem>
                      <SelectItem value="EUR">EUR</SelectItem>
                      <SelectItem value="GBP">GBP</SelectItem>
                      <SelectItem value="CAD">CAD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Revenue Definition */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator size={20} className="text-blue-600" />
              Revenue Definition
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="inclusion-criteria">Inclusion Criteria</Label>
              <Textarea
                id="inclusion-criteria"
                value={revenueDefinition.inclusionCriteria}
                onChange={(e) => handleRevenueDefinitionChange('inclusionCriteria', e.target.value)}
                placeholder="Define what revenue streams are included in royalty calculations..."
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="exclusion-criteria">Exclusion Criteria</Label>
              <Textarea
                id="exclusion-criteria"
                value={revenueDefinition.exclusionCriteria}
                onChange={(e) => handleRevenueDefinitionChange('exclusionCriteria', e.target.value)}
                placeholder="Define what revenue streams are excluded from royalty calculations..."
                rows={3}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="deductions-allowed">Allow Revenue Deductions</Label>
              <Switch
                id="deductions-allowed"
                checked={revenueDefinition.deductionsAllowed}
                onCheckedChange={(value) => handleRevenueDefinitionChange('deductionsAllowed', value)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Summary Card */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-700">
            <TrendingUp size={20} />
            Royalty Structure Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-medium">Base Rate:</span>{' '}
              {royaltyConfig.type === 'fixed' 
                ? `${royaltyConfig.fixedRate || 0}${royaltyConfig.rateType === 'percentage' ? '%' : ` ${royaltyConfig.currency}`}`
                : `Variable (${royaltyConfig.baseRate || 0}${royaltyConfig.rateType === 'percentage' ? '%' : ` ${royaltyConfig.currency}`} base)`
              }
            </div>
            <div>
              <span className="font-medium">Revenue Base:</span>{' '}
              {royaltyConfig.revenueBase === 'gross' ? 'Gross Revenue' : 'Net Revenue'}
            </div>
            <div>
              <span className="font-medium">Minimum Guarantee:</span>{' '}
              {minimumGuarantee.enabled 
                ? `${minimumGuarantee.amount} ${minimumGuarantee.currency} ${minimumGuarantee.period}`
                : 'None'
              }
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleCompleteStep} className="px-8">
          Complete Base Royalty Structure
        </Button>
      </div>
         </TabsContent>
       </Tabs>
    </div>
  );
};

export default RoyaltyStructure;
