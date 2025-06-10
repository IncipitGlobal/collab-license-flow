
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Edit, AlertTriangle, CheckCircle, Clock, 
  FileText, Gavel, X, Plus
} from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface AmendmentTerminationProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const AmendmentTermination: React.FC<AmendmentTerminationProps> = ({ data, updateData }) => {
  const isActive = data.moduleStates?.amendmentEngine;
  
  const [amendmentForm, setAmendmentForm] = useState({
    type: '',
    description: '',
    reason: '',
    effectiveDate: '',
    notificationPeriod: ''
  });

  // Mock amendment/termination data
  const pendingAmendments = [
    {
      id: '1',
      type: 'Financial Terms Amendment',
      description: 'Update royalty rate from 15% to 18%',
      status: 'pending_approval',
      submittedBy: 'John Doe',
      submittedDate: '2024-06-08',
      effectiveDate: '2024-07-01'
    },
    {
      id: '2',
      type: 'Territory Expansion',
      description: 'Add Latin America to covered territories',
      status: 'approved',
      submittedBy: 'Jane Smith',
      submittedDate: '2024-06-05',
      effectiveDate: '2024-06-15'
    }
  ];

  const terminationConditions = [
    'Breach of contract terms',
    'Failure to meet minimum guarantees',
    'Material adverse change',
    'Mutual agreement',
    'Expiration of term'
  ];

  const submitAmendment = () => {
    if (!amendmentForm.type || !amendmentForm.description) {
      toast.error('Please fill in required fields');
      return;
    }

    toast.success('Amendment submitted for review');
    setAmendmentForm({
      type: '',
      description: '',
      reason: '',
      effectiveDate: '',
      notificationPeriod: ''
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending_approval':
        return <Badge variant="outline" className="text-yellow-600">Pending Approval</Badge>;
      case 'approved':
        return <Badge variant="default" className="bg-green-600">Approved</Badge>;
      case 'rejected':
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Edit className="w-5 h-5 text-blue-600" />
            Amendment & Termination Engine Module
            <Badge variant={isActive ? "default" : "secondary"}>
              {isActive ? "Active" : "Inactive"}
            </Badge>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Manage agreement amendments and termination procedures
          </p>
        </CardHeader>
        <CardContent>
          {isActive ? (
            <div className="space-y-6">
              {/* Amendment Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Submit New Amendment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="amendment-type">Amendment Type</Label>
                      <Select 
                        value={amendmentForm.type} 
                        onValueChange={(value) => setAmendmentForm({ ...amendmentForm, type: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select amendment type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="financial">Financial Terms</SelectItem>
                          <SelectItem value="territory">Territory Changes</SelectItem>
                          <SelectItem value="usage">Usage Rights</SelectItem>
                          <SelectItem value="reporting">Reporting Requirements</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="effective-date">Effective Date</Label>
                      <Input
                        id="effective-date"
                        type="date"
                        value={amendmentForm.effectiveDate}
                        onChange={(e) => setAmendmentForm({ ...amendmentForm, effectiveDate: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe the proposed amendment..."
                      value={amendmentForm.description}
                      onChange={(e) => setAmendmentForm({ ...amendmentForm, description: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reason">Reason for Amendment</Label>
                    <Textarea
                      id="reason"
                      placeholder="Explain the business reason for this amendment..."
                      value={amendmentForm.reason}
                      onChange={(e) => setAmendmentForm({ ...amendmentForm, reason: e.target.value })}
                    />
                  </div>

                  <Button onClick={submitAmendment}>
                    <Plus className="w-4 h-4 mr-2" />
                    Submit Amendment
                  </Button>
                </CardContent>
              </Card>

              {/* Pending Amendments */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Amendment History & Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingAmendments.map((amendment) => (
                      <div key={amendment.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium">{amendment.type}</h4>
                              {getStatusBadge(amendment.status)}
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {amendment.description}
                            </p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span>Submitted by: {amendment.submittedBy}</span>
                              <span>Date: {amendment.submittedDate}</span>
                              <span>Effective: {amendment.effectiveDate}</span>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            <FileText className="w-4 h-4 mr-2" />
                            View Details
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Termination Conditions */}
              <Card className="bg-red-50 border-red-200">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2 text-red-800">
                    <AlertTriangle className="w-5 h-5" />
                    Termination Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {terminationConditions.map((condition, index) => (
                      <div key={index} className="flex items-center gap-2 text-red-700">
                        <Gavel className="w-4 h-4" />
                        <span className="text-sm">{condition}</span>
                      </div>
                    ))}
                  </div>
                  <Button variant="destructive" className="mt-4">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Initiate Termination Process
                  </Button>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Edit className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>Amendment & Termination Engine will be activated after agreement tokenization (Step 16)</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
