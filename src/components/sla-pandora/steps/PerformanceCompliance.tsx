
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Target, Plus, X, CheckCircle } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface PerformanceComplianceProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const PerformanceCompliance: React.FC<PerformanceComplianceProps> = ({ data, updateData }) => {
  const [newKPI, setNewKPI] = useState('');

  const addKPI = () => {
    if (!newKPI) {
      toast.error('Please enter KPI name');
      return;
    }

    const currentKPIs = data.kpiList || [];
    if (currentKPIs.includes(newKPI)) {
      toast.error('KPI already added');
      return;
    }

    updateData({ kpiList: [...currentKPIs, newKPI] });
    setNewKPI('');
    toast.success('KPI added successfully');
  };

  const removeKPI = (kpi: string) => {
    const currentKPIs = data.kpiList || [];
    const updatedKPIs = currentKPIs.filter(k => k !== kpi);
    updateData({ kpiList: updatedKPIs });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-600" />
            Performance Compliance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Enter KPI name"
              value={newKPI}
              onChange={(e) => setNewKPI(e.target.value)}
              className="flex-1"
            />
            <Button onClick={addKPI}>
              <Plus className="w-4 h-4 mr-2" />
              Add KPI
            </Button>
          </div>

          {data.kpiList && data.kpiList.length > 0 && (
            <div className="space-y-2">
              <Label>Current KPIs</Label>
              <div className="flex flex-wrap gap-2">
                {data.kpiList.map((kpi, index) => (
                  <Badge key={index} variant="outline" className="flex items-center gap-1">
                    {kpi}
                    <X 
                      className="w-3 h-3 cursor-pointer" 
                      onClick={() => removeKPI(kpi)}
                    />
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {data.kpiList && data.kpiList.length > 0 && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">
                {data.kpiList.length} KPIs configured
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
