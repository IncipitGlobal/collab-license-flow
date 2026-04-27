import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Settings, Clock, Shield, FileText } from 'lucide-react';
import { PANDORAData } from '@/types/pandora';

interface AuditTrailProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const AuditTrail: React.FC<AuditTrailProps> = ({ data, updateData }) => {
  const isActive = data.moduleStates?.auditTrail;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-foreground" />
            Audit Trail Module
            <Badge variant={isActive ? "default" : "secondary"}>
              {isActive ? "Active" : "Inactive"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isActive ? (
            <div className="space-y-4">
              <p>Immutable audit trail is now logging all agreement changes and signatures.</p>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-success/10 rounded-lg">
                  <Clock className="w-5 h-5 text-success" />
                  <div>
                    <div className="font-medium">Agreement Tokenized</div>
                    <div className="text-sm text-foreground">2024-01-15 14:30:22 UTC</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-info/10 rounded-lg">
                  <Shield className="w-5 h-5 text-info" />
                  <div>
                    <div className="font-medium">Digital Signature Applied</div>
                    <div className="text-sm text-foreground">2024-01-15 14:29:45 UTC</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-lg">
                  <FileText className="w-5 h-5 text-foreground" />
                  <div>
                    <div className="font-medium">Final Review Completed</div>
                    <div className="text-sm text-foreground">2024-01-15 14:25:12 UTC</div>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground">
                All changes are logged with timestamped snapshots, supporting PDF diffs and event filtering.
              </p>
            </div>
          ) : (
            <div className="text-center py-8 text-foreground">
              <Settings className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Audit Trail will be activated after agreement tokenization (Step 16)</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
