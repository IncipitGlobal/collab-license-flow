
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Plus, X, CheckCircle } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface TerritoryMarketProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const TerritoryMarket: React.FC<TerritoryMarketProps> = ({ data, updateData }) => {
  const [newTerritory, setNewTerritory] = useState('');

  const addTerritory = () => {
    if (!newTerritory) {
      toast.error('Please enter territory name');
      return;
    }

    const currentTerritories = data.territories || [];
    if (currentTerritories.includes(newTerritory)) {
      toast.error('Territory already added');
      return;
    }

    updateData({ territories: [...currentTerritories, newTerritory] });
    setNewTerritory('');
    toast.success('Territory added successfully');
  };

  const removeTerritory = (territory: string) => {
    const currentTerritories = data.territories || [];
    const updatedTerritories = currentTerritories.filter(t => t !== territory);
    updateData({ territories: updatedTerritories });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-600" />
            Territory & Market
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Enter territory name"
              value={newTerritory}
              onChange={(e) => setNewTerritory(e.target.value)}
              className="flex-1"
            />
            <Button onClick={addTerritory}>
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>

          {data.territories && data.territories.length > 0 && (
            <div className="space-y-2">
              <Label>Current Territories</Label>
              <div className="flex flex-wrap gap-2">
                {data.territories.map((territory, index) => (
                  <Badge key={index} variant="outline" className="flex items-center gap-1">
                    {territory}
                    <X 
                      className="w-3 h-3 cursor-pointer" 
                      onClick={() => removeTerritory(territory)}
                    />
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {data.territories && data.territories.length > 0 && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">
                {data.territories.length} territories configured
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
