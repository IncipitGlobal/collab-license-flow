
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PANDORAData } from '@/types/pandora';

interface PerformanceSettingsProps {
  data: PANDORAData;
}

export const PerformanceSettings: React.FC<PerformanceSettingsProps> = ({ data }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Dashboard Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div>
            <Label>Refresh Frequency</Label>
            <Select defaultValue="5">
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Every minute</SelectItem>
                <SelectItem value="5">Every 5 minutes</SelectItem>
                <SelectItem value="15">Every 15 minutes</SelectItem>
                <SelectItem value="60">Every hour</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Default View</Label>
            <Select defaultValue="overview">
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="overview">Overview</SelectItem>
                <SelectItem value="revenue">Revenue Focus</SelectItem>
                <SelectItem value="compliance">Compliance Focus</SelectItem>
                <SelectItem value="territories">Territory Focus</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label>Stakeholder Access</Label>
            {data.parties?.map((party) => (
              <div key={party.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <span className="font-medium">{party.legalName}</span>
                  <p className="text-sm text-muted-foreground">{party.role}</p>
                </div>
                <Select defaultValue="view">
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="view">View Only</SelectItem>
                    <SelectItem value="edit">Edit Access</SelectItem>
                    <SelectItem value="admin">Admin Access</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )) || (
              <p className="text-sm text-muted-foreground">No parties configured yet</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
