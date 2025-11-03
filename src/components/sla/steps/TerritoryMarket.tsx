import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Globe, AlertTriangle, Plus, X, CheckCircle, Shield } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';
import { toast } from 'sonner';

interface TerritoryMarketProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

const REGIONS = {
  'North America': ['United States', 'Canada', 'Mexico'],
  'Europe': ['United Kingdom', 'Germany', 'France', 'Italy', 'Spain', 'Netherlands', 'Belgium', 'Switzerland', 'Austria', 'Poland'],
  'Asia Pacific': ['China', 'Japan', 'South Korea', 'Australia', 'India', 'Singapore', 'Thailand', 'Indonesia', 'Malaysia'],
  'Latin America': ['Brazil', 'Argentina', 'Chile', 'Colombia', 'Peru'],
  'Middle East & Africa': ['United Arab Emirates', 'Saudi Arabia', 'South Africa', 'Egypt', 'Israel']
};

export const TerritoryMarket: React.FC<TerritoryMarketProps> = ({ data, updateData }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [newComplianceTerritory, setNewComplianceTerritory] = useState('');
  const [newComplianceRequirement, setNewComplianceRequirement] = useState('');

  const allCountries = Object.values(REGIONS).flat();
  const filteredCountries = allCountries.filter(country => 
    country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleTerritory = (country: string) => {
    const currentTerritories = data.territories || [];
    const updatedTerritories = currentTerritories.includes(country)
      ? currentTerritories.filter(t => t !== country)
      : [...currentTerritories, country];
    updateData({ territories: updatedTerritories });
  };

  const toggleExcludedTerritory = (country: string) => {
    const currentExcluded = data.excludedTerritories || [];
    const updatedExcluded = currentExcluded.includes(country)
      ? currentExcluded.filter(t => t !== country)
      : [...currentExcluded, country];
    updateData({ excludedTerritories: updatedExcluded });
  };

  const selectRegion = (region: string) => {
    const countries = REGIONS[region as keyof typeof REGIONS];
    const currentTerritories = data.territories || [];
    const allSelected = countries.every(c => currentTerritories.includes(c));
    
    if (allSelected) {
      updateData({ 
        territories: currentTerritories.filter(t => !countries.includes(t))
      });
    } else {
      updateData({ 
        territories: [...new Set([...currentTerritories, ...countries])]
      });
    }
  };

  const addComplianceRequirement = () => {
    if (!newComplianceTerritory || !newComplianceRequirement) {
      toast.error("Please enter both territory and requirement");
      return;
    }

    const currentCompliance = data.complianceRequirements || {};
    const territoryRequirements = currentCompliance[newComplianceTerritory] || [];
    
    updateData({
      complianceRequirements: {
        ...currentCompliance,
        [newComplianceTerritory]: [...territoryRequirements, newComplianceRequirement]
      }
    });

    setNewComplianceTerritory('');
    setNewComplianceRequirement('');
    toast.success("Compliance requirement added");
  };

  const removeComplianceRequirement = (territory: string, requirement: string) => {
    const currentCompliance = data.complianceRequirements || {};
    const territoryRequirements = (currentCompliance[territory] || []).filter(r => r !== requirement);
    
    if (territoryRequirements.length === 0) {
      const updatedCompliance = { ...currentCompliance };
      delete updatedCompliance[territory];
      updateData({ complianceRequirements: updatedCompliance });
    } else {
      updateData({
        complianceRequirements: {
          ...currentCompliance,
          [territory]: territoryRequirements
        }
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Included Territories */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-600" />
            Included Territories
            <Badge variant="default">
              {data.territories?.length || 0} selected
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Search Countries</Label>
            <Input
              placeholder="Search by country name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="mt-2"
            />
          </div>

          <div className="space-y-4">
            <Label>Select by Region</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {Object.keys(REGIONS).map((region) => {
                const countries = REGIONS[region as keyof typeof REGIONS];
                const selectedCount = countries.filter(c => data.territories?.includes(c)).length;
                const allSelected = selectedCount === countries.length;

                return (
                  <Button
                    key={region}
                    variant={allSelected ? "default" : "outline"}
                    size="sm"
                    onClick={() => selectRegion(region)}
                    className="justify-between"
                  >
                    <span>{region}</span>
                    <Badge variant={allSelected ? "secondary" : "outline"} className="ml-2">
                      {selectedCount}/{countries.length}
                    </Badge>
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto border rounded-lg p-4">
            <Label>All Countries</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredCountries.map((country) => (
                <div key={country} className="flex items-center space-x-2">
                  <Checkbox
                    id={`territory-${country}`}
                    checked={data.territories?.includes(country) || false}
                    onCheckedChange={() => toggleTerritory(country)}
                  />
                  <Label htmlFor={`territory-${country}`} className="text-sm font-normal">
                    {country}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Excluded Territories */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            Excluded Territories
            <Badge variant="destructive">
              {data.excludedTerritories?.length || 0} excluded
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Specifically exclude territories where this license should NOT apply
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-64 overflow-y-auto">
            {allCountries.map((country) => (
              <div key={country} className="flex items-center space-x-2">
                <Checkbox
                  id={`excluded-${country}`}
                  checked={data.excludedTerritories?.includes(country) || false}
                  onCheckedChange={() => toggleExcludedTerritory(country)}
                />
                <Label htmlFor={`excluded-${country}`} className="text-sm font-normal">
                  {country}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Territory-Specific Compliance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-600" />
            Territory-Specific Compliance Requirements
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Existing Requirements */}
          {data.complianceRequirements && Object.keys(data.complianceRequirements).length > 0 && (
            <div className="space-y-3">
              {Object.entries(data.complianceRequirements).map(([territory, requirements]) => (
                <Card key={territory} className="border-l-4 border-l-blue-500">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">{territory}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="flex-1">{req}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeComplianceRequirement(territory, req)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Add New Requirement */}
          <div className="border-t pt-4">
            <Label className="mb-3 block">Add Compliance Requirement</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <Label className="text-sm">Territory</Label>
                <Input
                  placeholder="e.g., United Kingdom"
                  value={newComplianceTerritory}
                  onChange={(e) => setNewComplianceTerritory(e.target.value)}
                />
              </div>
              <div>
                <Label className="text-sm">Requirement</Label>
                <Input
                  placeholder="e.g., GDPR compliance required"
                  value={newComplianceRequirement}
                  onChange={(e) => setNewComplianceRequirement(e.target.value)}
                />
              </div>
            </div>
            <Button onClick={addComplianceRequirement} className="mt-3" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Requirement
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      {data.territories && data.territories.length > 0 && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-green-700 mb-2">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Territory Configuration Complete</span>
            </div>
            <div className="text-sm text-green-600 space-y-1">
              <p>✓ {data.territories.length} territories included</p>
              <p>✓ {data.excludedTerritories?.length || 0} territories explicitly excluded</p>
              <p>✓ {Object.keys(data.complianceRequirements || {}).length} territories with compliance requirements</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
