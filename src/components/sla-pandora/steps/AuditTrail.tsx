
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Search, Clock, User, FileText, Download, 
  CheckCircle, AlertCircle, Edit, Trash2
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora/index';

interface AuditTrailProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const AuditTrail: React.FC<AuditTrailProps> = ({ data, updateData }) => {
  const isActive = data.moduleStates?.auditTrail;

  // Mock audit trail data
  const auditEvents = [
    {
      id: '1',
      timestamp: '2024-06-10 14:30:22',
      user: 'John Doe',
      action: 'Agreement Created',
      details: 'Initial agreement setup completed',
      type: 'create',
      hash: '0x1a2b3c4d5e6f7890'
    },
    {
      id: '2',
      timestamp: '2024-06-10 15:45:10',
      user: 'Jane Smith',
      action: 'Financial Terms Updated',
      details: 'Royalty rate changed from 15% to 18%',
      type: 'update',
      hash: '0x2b3c4d5e6f789012'
    },
    {
      id: '3',
      timestamp: '2024-06-10 16:20:05',
      user: 'System',
      action: 'Agreement Tokenized',
      details: 'Agreement successfully tokenized and verified',
      type: 'tokenize',
      hash: '0x3c4d5e6f78901234'
    },
    {
      id: '4',
      timestamp: '2024-06-10 17:10:33',
      user: 'Alice Johnson',
      action: 'Territory Added',
      details: 'Added new territory: Latin America',
      type: 'update',
      hash: '0x4d5e6f7890123456'
    }
  ];

  const getActionIcon = (type: string) => {
    switch (type) {
      case 'create':
        return <FileText className="w-4 h-4 text-green-600" />;
      case 'update':
        return <Edit className="w-4 h-4 text-blue-600" />;
      case 'tokenize':
        return <CheckCircle className="w-4 h-4 text-purple-600" />;
      case 'delete':
        return <Trash2 className="w-4 h-4 text-red-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-orange-600" />;
    }
  };

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case 'create':
        return 'default';
      case 'update':
        return 'secondary';
      case 'tokenize':
        return 'default';
      default:
        return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="w-5 h-5 text-blue-600" />
            Audit Trail Module
            <Badge variant={isActive ? "default" : "secondary"}>
              {isActive ? "Active" : "Inactive"}
            </Badge>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Immutable audit trail and change tracking for licensing agreements
          </p>
        </CardHeader>
        <CardContent>
          {isActive ? (
            <div className="space-y-6">
              {/* Controls */}
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export Audit Log
                  </Button>
                  <Button variant="outline" size="sm">
                    <Search className="w-4 h-4 mr-2" />
                    Filter Events
                  </Button>
                </div>
                <Badge variant="outline">
                  {auditEvents.length} events recorded
                </Badge>
              </div>

              {/* Audit Trail Timeline */}
              <div className="space-y-4">
                {auditEvents.map((event, index) => (
                  <Card key={event.id} className="border-l-4 border-l-blue-500">
                    <CardContent className="pt-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          {getActionIcon(event.type)}
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium">{event.action}</h4>
                              <Badge variant={getBadgeVariant(event.type)}>
                                {event.type}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {event.details}
                            </p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {event.timestamp}
                              </div>
                              <div className="flex items-center gap-1">
                                <User className="w-3 h-3" />
                                {event.user}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-mono text-muted-foreground">
                            Hash: {event.hash}
                          </p>
                          <Button variant="ghost" size="sm" className="mt-1">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Verification Summary */}
              <Card className="bg-green-50 border-green-200">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-medium text-green-800">Audit Trail Verified</p>
                      <p className="text-sm text-green-600">
                        All events cryptographically signed and immutable
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Search className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Audit Trail will be activated after agreement tokenization (Step 16)</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
