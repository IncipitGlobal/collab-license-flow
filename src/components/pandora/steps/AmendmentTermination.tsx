
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Globe, Edit, AlertTriangle, RefreshCw } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';

interface AmendmentTerminationProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const AmendmentTermination: React.FC<AmendmentTerminationProps> = ({ data, updateData }) => {
  const isActive = data.moduleStates?.amendmentEngine;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-purple-600" />
            Amendment & Termination Engine Module
            <Badge variant={isActive ? "default" : "secondary"}>
              {isActive ? "Active" : "Inactive"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isActive ? (
            <div className="space-y-4">
              <p>Amendment engine is active for controlled agreement changes and termination management.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg text-center">
                  <Edit className="w-8 h-8 mx-auto text-blue-600 mb-2" />
                  <div className="font-medium">Draft Amendments</div>
                  <div className="text-sm text-gray-600">Version control with digital signing</div>
                </div>
                
                <div className="p-4 bg-green-50 rounded-lg text-center">
                  <RefreshCw className="w-8 h-8 mx-auto text-green-600 mb-2" />
                  <div className="font-medium">Re-tokenization</div>
                  <div className="text-sm text-gray-600">Token revocation and renewal logic</div>
                </div>
                
                <div className="p-4 bg-orange-50 rounded-lg text-center">
                  <AlertTriangle className="w-8 h-8 mx-auto text-orange-600 mb-2" />
                  <div className="font-medium">Dispute Resolution</div>
                  <div className="text-sm text-gray-600">Metadata stamping and logs</div>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground">
                Enables controlled change/termination requests with automated conflict detection, 
                diffs, approvals, and full traceability hooked into the main agreement.
              </p>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Globe className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Amendment & Termination Engine will be activated after agreement tokenization (Step 16)</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
