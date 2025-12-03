import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { 
  FileCheck, Upload, CheckCircle, XCircle, Clock, AlertTriangle, 
  FileText, Send, Eye, RefreshCw
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Violation {
  id: string;
  violation_description: string;
  severity: string;
  detected_at: string;
  remediation_deadline: string | null;
  is_resolved: boolean;
}

interface Resolution {
  id: string;
  violation_id: string;
  resolution_type: string;
  status: string;
  documentation_url: string | null;
  resolution_notes: string | null;
  submitted_at: string;
  reviewed_at: string | null;
  approval_chain: any[];
}

interface ViolationResolutionProps {
  violation: Violation;
  onResolved?: () => void;
}

export const ViolationResolution: React.FC<ViolationResolutionProps> = ({ 
  violation, 
  onResolved 
}) => {
  const [resolution, setResolution] = useState<Resolution | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [formData, setFormData] = useState<{
    resolution_type: 'remediation' | 'waiver' | 'dispute' | 'escalation';
    documentation_url: string;
    resolution_notes: string;
  }>({
    resolution_type: 'remediation',
    documentation_url: '',
    resolution_notes: ''
  });

  const fetchResolution = useCallback(async () => {
    const { data, error } = await supabase
      .from('violation_resolutions')
      .select('*')
      .eq('violation_id', violation.id)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (!error && data) {
      setResolution(data as Resolution);
    }
    setIsLoading(false);
  }, [violation.id]);

  useEffect(() => {
    fetchResolution();
  }, [fetchResolution]);

  const submitResolution = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      toast.error('You must be logged in');
      return;
    }

    if (!formData.resolution_notes) {
      toast.error('Please provide resolution notes');
      return;
    }

    setIsSubmitting(true);

    const { error } = await supabase
      .from('violation_resolutions')
      .insert({
        violation_id: violation.id,
        resolution_type: formData.resolution_type,
        documentation_url: formData.documentation_url || null,
        resolution_notes: formData.resolution_notes,
        submitted_by: user.id,
        approval_chain: [
          { step: 1, role: 'reviewer', status: 'pending', required: true },
          { step: 2, role: 'approver', status: 'pending', required: formData.resolution_type === 'waiver' }
        ]
      });

    if (error) {
      toast.error('Failed to submit resolution');
      console.error(error);
    } else {
      toast.success('Resolution submitted for review');
      setShowSubmitForm(false);
      fetchResolution();
    }
    setIsSubmitting(false);
  };

  const approveResolution = async () => {
    if (!resolution) return;

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    // Update resolution status
    const { error: resError } = await supabase
      .from('violation_resolutions')
      .update({
        status: 'approved',
        reviewed_by: user.id,
        reviewed_at: new Date().toISOString()
      })
      .eq('id', resolution.id);

    if (resError) {
      toast.error('Failed to approve resolution');
      return;
    }

    // Mark violation as resolved
    const { error: violError } = await supabase
      .from('sla_violations')
      .update({
        is_resolved: true,
        resolved_at: new Date().toISOString()
      })
      .eq('id', violation.id);

    if (violError) {
      toast.error('Failed to update violation status');
    } else {
      toast.success('Resolution approved - Violation marked as resolved');
      onResolved?.();
      fetchResolution();
    }
  };

  const rejectResolution = async () => {
    if (!resolution) return;

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase
      .from('violation_resolutions')
      .update({
        status: 'rejected',
        reviewed_by: user.id,
        reviewed_at: new Date().toISOString()
      })
      .eq('id', resolution.id);

    if (error) {
      toast.error('Failed to reject resolution');
    } else {
      toast.success('Resolution rejected');
      fetchResolution();
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'rejected': return <XCircle className="w-4 h-4 text-destructive" />;
      case 'in_review': return <Eye className="w-4 h-4 text-blue-600" />;
      default: return <Clock className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
      approved: 'default',
      rejected: 'destructive',
      in_review: 'secondary',
      pending: 'outline'
    };
    return <Badge variant={variants[status] || 'outline'}>{status}</Badge>;
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-4">
          <RefreshCw className="w-5 h-5 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <FileCheck className="w-4 h-4" />
          Resolution Workflow
        </CardTitle>
        <CardDescription className="text-xs">
          Submit documentation and request approval to resolve this violation
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {resolution ? (
          <div className="space-y-4">
            <div className="p-3 border rounded-lg bg-accent/20">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {getStatusIcon(resolution.status)}
                  <span className="text-sm font-medium capitalize">
                    {resolution.resolution_type}
                  </span>
                </div>
                {getStatusBadge(resolution.status)}
              </div>
              
              {resolution.resolution_notes && (
                <p className="text-sm text-muted-foreground mb-2">
                  {resolution.resolution_notes}
                </p>
              )}
              
              {resolution.documentation_url && (
                <a 
                  href={resolution.documentation_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary flex items-center gap-1 hover:underline"
                >
                  <FileText className="w-3 h-3" />
                  View Documentation
                </a>
              )}
              
              <p className="text-xs text-muted-foreground mt-2">
                Submitted: {new Date(resolution.submitted_at).toLocaleString()}
              </p>
            </div>

            {resolution.status === 'pending' && (
              <div className="flex gap-2">
                <Button onClick={approveResolution} size="sm" className="flex-1">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Approve
                </Button>
                <Button onClick={rejectResolution} variant="outline" size="sm" className="flex-1">
                  <XCircle className="w-4 h-4 mr-2" />
                  Reject
                </Button>
              </div>
            )}

            {resolution.status === 'rejected' && (
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full"
                onClick={() => setShowSubmitForm(true)}
              >
                Submit New Resolution
              </Button>
            )}
          </div>
        ) : showSubmitForm ? (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Resolution Type</Label>
              <Select
                value={formData.resolution_type}
                onValueChange={(value) => setFormData(prev => ({ 
                  ...prev, 
                  resolution_type: value as 'remediation' | 'waiver' | 'dispute' | 'escalation' 
                }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="remediation">Remediation</SelectItem>
                  <SelectItem value="waiver">Request Waiver</SelectItem>
                  <SelectItem value="dispute">Dispute Violation</SelectItem>
                  <SelectItem value="escalation">Escalate</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Documentation URL (optional)</Label>
              <Input
                placeholder="https://docs.example.com/resolution-evidence"
                value={formData.documentation_url}
                onChange={(e) => setFormData(prev => ({ ...prev, documentation_url: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label>Resolution Notes *</Label>
              <Textarea
                placeholder="Describe the actions taken to address this violation..."
                value={formData.resolution_notes}
                onChange={(e) => setFormData(prev => ({ ...prev, resolution_notes: e.target.value }))}
                rows={3}
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={submitResolution} disabled={isSubmitting} className="flex-1">
                {isSubmitting ? (
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Send className="w-4 h-4 mr-2" />
                )}
                Submit for Review
              </Button>
              <Button variant="outline" onClick={() => setShowSubmitForm(false)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full"
            onClick={() => setShowSubmitForm(true)}
          >
            <Upload className="w-4 h-4 mr-2" />
            Submit Resolution
          </Button>
        )}

        <div className="p-2 bg-muted/50 rounded text-xs text-muted-foreground flex items-start gap-2">
          <AlertTriangle className="w-3 h-3 flex-shrink-0 mt-0.5" />
          Resolutions require approval before violations can be marked as resolved
        </div>
      </CardContent>
    </Card>
  );
};
