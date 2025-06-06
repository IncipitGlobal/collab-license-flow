
import React, { useState } from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { FileBox, MapPin, Globe, Shield, Plus, Trash2 } from 'lucide-react';

interface ScopeDefinitionProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const ScopeDefinition = ({ data, updateData, onComplete }: ScopeDefinitionProps) => {
  const [scope, setScope] = useState(
    data.scope || {
      productDescription: '',
      serviceDescription: '',
      intellectualProperty: '',
      territories: [],
      excludedTerritories: [],
      rights: [],
      limitations: ''
    }
  );

  const [newTerritory, setNewTerritory] = useState('');
  const [newExcludedTerritory, setNewExcludedTerritory] = useState('');

  const availableRights = [
    'Manufacturing Rights',
    'Distribution Rights',
    'Marketing Rights',
    'Sublicensing Rights',
    'Modification Rights',
    'Digital Rights',
    'Export Rights',
    'Exclusive Use Rights',
    'Non-Exclusive Use Rights',
    'Reproduction Rights'
  ];

  const commonTerritories = [
    'United States', 'Canada', 'United Kingdom', 'European Union',
    'Germany', 'France', 'Japan', 'Australia', 'China', 'India',
    'Brazil', 'Mexico', 'South Korea', 'Worldwide'
  ];

  const handleScopeChange = (field: string, value: any) => {
    const updated = { ...scope, [field]: value };
    setScope(updated);
    updateData({ scope: updated });
  };

  const addTerritory = () => {
    if (newTerritory && !scope.territories?.includes(newTerritory)) {
      const updated = [...(scope.territories || []), newTerritory];
      handleScopeChange('territories', updated);
      setNewTerritory('');
    }
  };

  const removeTerritory = (territory: string) => {
    const updated = scope.territories?.filter(t => t !== territory) || [];
    handleScopeChange('territories', updated);
  };

  const addExcludedTerritory = () => {
    if (newExcludedTerritory && !scope.excludedTerritories?.includes(newExcludedTerritory)) {
      const updated = [...(scope.excludedTerritories || []), newExcludedTerritory];
      handleScopeChange('excludedTerritories', updated);
      setNewExcludedTerritory('');
    }
  };

  const removeExcludedTerritory = (territory: string) => {
    const updated = scope.excludedTerritories?.filter(t => t !== territory) || [];
    handleScopeChange('excludedTerritories', updated);
  };

  const toggleRight = (right: string) => {
    const currentRights = scope.rights || [];
    const updated = currentRights.includes(right)
      ? currentRights.filter(r => r !== right)
      : [...currentRights, right];
    handleScopeChange('rights', updated);
  };

  const handleCompleteStep = () => {
    if (!scope.productDescription && !scope.serviceDescription && !scope.intellectualProperty) {
      toast.error("Please provide at least one description of what is being licensed");
      return;
    }

    if (!scope.territories || scope.territories.length === 0) {
      toast.error("Please specify at least one territory");
      return;
    }

    if (!scope.rights || scope.rights.length === 0) {
      toast.error("Please select at least one right being granted");
      return;
    }

    updateData({ scope });
    onComplete();
    toast.success("Scope and subject matter defined successfully");
  };

  return (
    <div className="space-y-6">
      {/* Subject Matter Definition */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileBox size={20} className="text-blue-600" />
            Subject Matter Definition
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="product-description">Product Description</Label>
            <Textarea
              id="product-description"
              value={scope.productDescription}
              onChange={(e) => handleScopeChange('productDescription', e.target.value)}
              placeholder="Describe the product(s) being licensed (e.g., software application, physical product, brand name)..."
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="service-description">Service Description</Label>
            <Textarea
              id="service-description"
              value={scope.serviceDescription}
              onChange={(e) => handleScopeChange('serviceDescription', e.target.value)}
              placeholder="Describe any services being licensed (e.g., consulting services, technical support, training)..."
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="ip-description">Intellectual Property</Label>
            <Textarea
              id="ip-description"
              value={scope.intellectualProperty}
              onChange={(e) => handleScopeChange('intellectualProperty', e.target.value)}
              placeholder="Describe the intellectual property being licensed (e.g., patents, trademarks, copyrights, trade secrets)..."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Geographic Territories */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin size={20} className="text-green-600" />
            Geographic Territories
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Included Territories</Label>
            <div className="flex gap-2 mb-2">
              <Select value={newTerritory} onValueChange={setNewTerritory}>
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Select a territory" />
                </SelectTrigger>
                <SelectContent>
                  {commonTerritories.map((territory) => (
                    <SelectItem key={territory} value={territory}>
                      {territory}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button onClick={addTerritory} size="sm">
                <Plus size={16} />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {scope.territories?.map((territory) => (
                <Badge key={territory} variant="secondary" className="flex items-center gap-1">
                  {territory}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-4 w-4 p-0"
                    onClick={() => removeTerritory(territory)}
                  >
                    <Trash2 size={12} />
                  </Button>
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <Label>Excluded Territories (Optional)</Label>
            <div className="flex gap-2 mb-2">
              <Input
                value={newExcludedTerritory}
                onChange={(e) => setNewExcludedTerritory(e.target.value)}
                placeholder="Enter territory to exclude"
                className="flex-1"
              />
              <Button onClick={addExcludedTerritory} size="sm">
                <Plus size={16} />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {scope.excludedTerritories?.map((territory) => (
                <Badge key={territory} variant="destructive" className="flex items-center gap-1">
                  {territory}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-4 w-4 p-0"
                    onClick={() => removeExcludedTerritory(territory)}
                  >
                    <Trash2 size={12} />
                  </Button>
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Rights and Usage Scope */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield size={20} className="text-purple-600" />
            Rights and Usage Scope
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Rights Being Granted</Label>
            <div className="grid grid-cols-2 gap-3 mt-2">
              {availableRights.map((right) => (
                <div key={right} className="flex items-center space-x-2">
                  <Checkbox
                    id={right}
                    checked={scope.rights?.includes(right)}
                    onCheckedChange={() => toggleRight(right)}
                  />
                  <Label htmlFor={right} className="text-sm">{right}</Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="limitations">Usage Limitations and Restrictions</Label>
            <Textarea
              id="limitations"
              value={scope.limitations}
              onChange={(e) => handleScopeChange('limitations', e.target.value)}
              placeholder="Describe any limitations, restrictions, or conditions on the usage of the licensed subject matter..."
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-700">
            <Globe size={20} />
            Scope Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium">Territories:</span>{' '}
              {scope.territories?.length || 0} included
              {scope.excludedTerritories?.length ? `, ${scope.excludedTerritories.length} excluded` : ''}
            </div>
            <div>
              <span className="font-medium">Rights Granted:</span>{' '}
              {scope.rights?.length || 0} rights selected
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleCompleteStep} className="px-8">
          Complete Scope Definition
        </Button>
      </div>
    </div>
  );
};

export default ScopeDefinition;
