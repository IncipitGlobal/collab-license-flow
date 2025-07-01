
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  User, 
  Clock, 
  CheckCircle, 
  Download, 
  History,
  Users,
  AlertTriangle,
  Target,
  DollarSign,
  Calendar
} from 'lucide-react';

interface AmendmentHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  amendment: any;
}

export const AmendmentHistoryModal: React.FC<AmendmentHistoryModalProps> = ({ 
  isOpen, 
  onClose, 
  amendment 
}) => {
  if (!amendment) return null;

  const mockTimeline = [
    {
      id: '1',
      timestamp: '2024-06-15 09:15:00',
      actor: 'System Trigger',
      action: 'Amendment Initiated',
      details: 'Revenue threshold trigger activated (Monthly revenue: $52,000 > $50,000)',
      type: 'system'
    },
    {
      id: '2',
      timestamp: '2024-06-15 09:16:30',
      actor: 'AI Engine',
      action: 'Template Selected',
      details: 'Selected "Royalty Rate Adjustment" template based on trigger conditions',
      type: 'ai'
    },
    {
      id: '3',
      timestamp: '2024-06-15 09:18:00',
      actor: 'Sarah Chen',
      action: 'Review Started',
      details: 'Legal review initiated for proposed royalty rate change',
      type: 'user'
    },
    {
      id: '4',
      timestamp: '2024-06-15 14:22:00',
      actor: 'John Smith',
      action: 'Approved',
      details: 'Financial terms approved with minor modifications to effective date',
      type: 'user'
    },
    {
      id: '5',
      timestamp: '2024-06-15 16:45:00',
      actor: 'Sarah Chen',
      action: 'Legal Approval',
      details: 'Legal compliance verified and approved',
      type: 'user'
    },
    {
      id: '6',
      timestamp: '2024-06-15 17:00:00',
      actor: 'System',
      action: 'Amendment Executed',
      details: 'Amendment automatically applied to agreement',
      type: 'system'
    }
  ];

  const mockImpactAnalysis = {
    financial: {
      previousRevenue: '$48,000/month',
      projectedRevenue: '$60,000/month',
      revenueIncrease: '+25%',
      roi: '312%'
    },
    operational: {
      processingTime: '7 hours 45 minutes',
      stakeholdersInvolved: 3,
      documentsUpdated: 5,
      complianceStatus: 'Maintained'
    },
    performance: {
      agreementScore: '+15 points',
      partnerSatisfaction: '4.8/5',
      riskLevel: 'Low',
      futureProjections: 'Positive'
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <History className="w-5 h-5 text-blue-600" />
            Amendment Details: {amendment.amendmentType}
          </DialogTitle>
          <div className="flex gap-2 mt-2">
            <Badge variant="outline">{amendment.version}</Badge>
            <Badge variant={amendment.status === 'approved' ? 'default' : 'secondary'}>
              {amendment.status}
            </Badge>
            <Badge variant="outline">{amendment.date}</Badge>
          </div>
        </DialogHeader>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="timeline">Process Timeline</TabsTrigger>
            <TabsTrigger value="impact">Impact Analysis</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <FileText className="w-5 h-5" />
                    Amendment Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground">Changes Made</h4>
                    <p className="text-sm mt-1">{amendment.changes}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground">Business Impact</h4>
                    <p className="text-sm mt-1 text-green-600 font-medium">{amendment.impact}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground">Initiated By</h4>
                    <p className="text-sm mt-1">{amendment.initiatedBy}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Users className="w-5 h-5" />
                    Stakeholder Involvement
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground">Approvers</h4>
                    <div className="space-y-2 mt-2">
                      {amendment.approvers.map((approver: string, index: number) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-sm">{approver}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 border-t">
                    <div className="text-xs text-muted-foreground">
                      Approval Rate: 100% • Processing Time: 7h 45m
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <Target className="w-6 h-6 text-blue-600 mt-1" />
                  <div>
                    <h4 className="font-medium text-blue-900">Performance Outcome</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      This amendment has resulted in a {amendment.impact.includes('increase') ? 'positive' : 'neutral'} impact 
                      on agreement performance. Revenue projections have improved by 25% following implementation.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="timeline" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Amendment Process Timeline
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Complete chronological record of all activities related to this amendment
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {mockTimeline.map((event, index) => (
                    <div key={event.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          event.type === 'system' ? 'bg-blue-100 text-blue-600' :
                          event.type === 'ai' ? 'bg-purple-100 text-purple-600' :
                          'bg-green-100 text-green-600'
                        }`}>
                          {event.type === 'system' ? <AlertTriangle className="w-5 h-5" /> :
                           event.type === 'ai' ? <Target className="w-5 h-5" /> :
                           <User className="w-5 h-5" />}
                        </div>
                        {index < mockTimeline.length - 1 && (
                          <div className="w-px h-12 bg-gray-200 mt-2" />
                        )}
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium">{event.action}</h4>
                          <Badge variant={
                            event.type === 'system' ? 'secondary' :
                            event.type === 'ai' ? 'outline' : 'default'
                          }>
                            {event.actor}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{event.details}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {event.timestamp}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="impact" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    Financial Impact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Previous Revenue</span>
                    <span className="text-sm font-medium">{mockImpactAnalysis.financial.previousRevenue}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Projected Revenue</span>
                    <span className="text-sm font-medium text-green-600">{mockImpactAnalysis.financial.projectedRevenue}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Revenue Increase</span>
                    <Badge className="text-xs bg-green-100 text-green-800">{mockImpactAnalysis.financial.revenueIncrease}</Badge>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-sm text-muted-foreground">ROI</span>
                    <span className="text-sm font-bold text-green-600">{mockImpactAnalysis.financial.roi}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Target className="w-5 h-5 text-blue-600" />
                    Operational Impact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Processing Time</span>
                    <span className="text-sm font-medium">{mockImpactAnalysis.operational.processingTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Stakeholders</span>
                    <span className="text-sm font-medium">{mockImpactAnalysis.operational.stakeholdersInvolved}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Documents Updated</span>
                    <span className="text-sm font-medium">{mockImpactAnalysis.operational.documentsUpdated}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-sm text-muted-foreground">Compliance</span>
                    <Badge className="text-xs bg-blue-100 text-blue-800">{mockImpactAnalysis.operational.complianceStatus}</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <CheckCircle className="w-5 h-5 text-purple-600" />
                    Performance Impact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Agreement Score</span>
                    <span className="text-sm font-medium text-green-600">{mockImpactAnalysis.performance.agreementScore}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Partner Satisfaction</span>
                    <span className="text-sm font-medium">{mockImpactAnalysis.performance.partnerSatisfaction}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Risk Level</span>
                    <Badge className="text-xs bg-green-100 text-green-800">{mockImpactAnalysis.performance.riskLevel}</Badge>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-sm text-muted-foreground">Future Outlook</span>
                    <Badge className="text-xs bg-purple-100 text-purple-800">{mockImpactAnalysis.performance.futureProjections}</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="documents" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Related Documents
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: 'Original Amendment Proposal', type: 'PDF', size: '2.4 MB', date: '2024-06-15' },
                    { name: 'Legal Review Notes', type: 'PDF', size: '856 KB', date: '2024-06-15' },
                    { name: 'Financial Impact Analysis', type: 'Excel', size: '1.2 MB', date: '2024-06-15' },
                    { name: 'Signed Amendment Document', type: 'PDF', size: '3.1 MB', date: '2024-06-15' },
                    { name: 'Implementation Checklist', type: 'PDF', size: '245 KB', date: '2024-06-15' }
                  ].map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-blue-600" />
                        <div>
                          <h4 className="font-medium text-sm">{doc.name}</h4>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span>{doc.type}</span>
                            <span>•</span>
                            <span>{doc.size}</span>
                            <span>•</span>
                            <span>{doc.date}</span>
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="w-3 h-3 mr-1" />
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-between pt-6 border-t">
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
          <Button onClick={onClose}>Close</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
