
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { AlertTriangle, Plus, X, CheckCircle } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface UsageRestrictionsProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const UsageRestrictions: React.FC<UsageRestrictionsProps> = ({ data, updateData }) => {
  const [newRestriction, setNewRestriction] = useState('');

  const addRestriction = () => {
    if (!newRestriction) {
      toast.error('Please enter restriction');
      return;
    }

    const currentRestrictions = data.usageRestrictions || [];
    updateData({ usageRestrictions: [...currentRestrictions, newRestriction] });
    setNewRestriction('');
    toast.success('Restriction added successfully');
  };

  const removeRestriction = (restriction: string) => {
    const currentRestrictions = data.usageRestrictions || [];
    const updatedRestrictions = currentRestrictions.filter(r => r !== restriction);
    updateData({ usageRestrictions: updatedRestrictions });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            Usage Restrictions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="exclusive-usage"
                checked={Boolean(data.exclusiveUsage)}
                onCheckedChange={(checked) => updateData({ exclusiveUsage: Boolean(checked) })}
              />
              <Label htmlFor="exclusive-usage">Exclusive usage rights</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="sublicensing-allowed"
                checked={Boolean(data.sublicensingAllowed)}
                onCheckedChange={(checked) => updateData({ sublicensingAllowed: Boolean(checked) })}
              />
              <Label htmlFor="sublicensing-allowed">Allow sublicensing</Label>
            </div>
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="Enter usage restriction"
              value={newRestriction}
              onChange={(e) => setNewRestriction(e.target.value)}
              className="flex-1"
            />
            <Button onClick={addRestriction}>
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>

          {data.usageRestrictions && data.usageRestrictions.length > 0 && (
            <div className="space-y-2">
              <Label>Current Restrictions</Label>
              <div className="space-y-1">
                {data.usageRestrictions.map((restriction, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded">
                    <span className="text-sm">{restriction}</span>
                    <X 
                      className="w-4 h-4 cursor-pointer text-red-500" 
                      onClick={() => removeRestriction(restriction)}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
