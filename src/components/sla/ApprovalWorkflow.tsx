import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { CheckCircle, XCircle, Clock, AlertCircle, Users, Loader2, Send, MessageSquare, Radio } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { formatDistanceToNow } from 'date-fns';
import { useRealtimeApprovals } from '@/hooks/useRealtimeApprovals';

interface Participant {
  id: string;
  email: string;
  role: string;
  user_id: string | null;
  invitation_status: string;
}

interface Approval {
  id: string;
  participant_id: string;
  status: 'pending' | 'approved' | 'rejected' | 'changes_requested';
  approved_at: string | null;
  rejection_reason: string | null;
  created_at: string;
  participant?: Participant;
}

interface ApprovalWorkflowProps {
  draftId: string | null;
  onApprovalComplete?: () => void;
}

const getInitials = (email: string): string => {
  const parts = email.split('@')[0].split(/[._-]/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return email.slice(0, 2).toUpperCase();
};

const statusConfig = {
  pending: { label: 'Pending', color: 'bg-amber-500/10 text-amber-600 border-amber-500/20', icon: Clock },
  approved: { label: 'Approved', color: 'bg-green-500/10 text-green-600 border-green-500/20', icon: CheckCircle },
  rejected: { label: 'Rejected', color: 'bg-red-500/10 text-red-600 border-red-500/20', icon: XCircle },
  changes_requested: { label: 'Changes Requested', color: 'bg-orange-500/10 text-orange-600 border-orange-500/20', icon: MessageSquare },
};

export const ApprovalWorkflow: React.FC<ApprovalWorkflowProps> = ({
  draftId,
  onApprovalComplete,
}) => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [approvals, setApprovals] = useState<Approval[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectForm, setShowRejectForm] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    if (!draftId) return;

    setLoading(true);
    try {
      // Fetch participants
      const { data: participantsData, error: participantsError } = await supabase
        .from('sla_draft_participants')
        .select('*')
        .eq('draft_id', draftId)
        .eq('invitation_status', 'accepted');

      if (participantsError) throw participantsError;
      setParticipants(participantsData || []);

      // Fetch approvals
      const { data: approvalsData, error: approvalsError } = await supabase
        .from('draft_approvals')
        .select('*')
        .eq('draft_id', draftId);

      if (approvalsError) throw approvalsError;

      // Map approvals with participants
      const mappedApprovals = (approvalsData || []).map((approval) => ({
        ...approval,
        participant: participantsData?.find((p) => p.id === approval.participant_id),
      })) as Approval[];

      setApprovals(mappedApprovals);
    } catch (error) {
      console.error('Error fetching approval data:', error);
    } finally {
      setLoading(false);
    }
  }, [draftId]);

  useEffect(() => {
    if (isOpen && draftId) {
      fetchData();
    }
  }, [isOpen, draftId, fetchData]);

  // Real-time approval updates
  useRealtimeApprovals({
    draftId,
    onInsert: (newApproval) => {
      const participant = participants.find((p) => p.id === newApproval.participant_id);
      const mappedApproval: Approval = {
        ...newApproval,
        status: newApproval.status as 'pending' | 'approved' | 'rejected' | 'changes_requested',
        participant
      };
      setApprovals((prev) => [...prev, mappedApproval]);
      toast.info('New approval request created');
    },
    onUpdate: (updatedApproval) => {
      setApprovals((prev) =>
        prev.map((a): Approval => {
          if (a.id === updatedApproval.id) {
            return { 
              ...a, 
              ...updatedApproval,
              status: updatedApproval.status as 'pending' | 'approved' | 'rejected' | 'changes_requested'
            };
          }
          return a;
        })
      );
      if (updatedApproval.status === 'approved') {
        toast.success('An approval was received!');
      } else if (updatedApproval.status === 'rejected') {
        toast.error('An approval was declined');
      }
    },
    onDelete: (approvalId) => {
      setApprovals((prev) => prev.filter((a) => a.id !== approvalId));
    }
  });

  const initiateApprovalWorkflow = async () => {
    if (!draftId) return;

    setSubmitting(true);
    try {
      // Create approval requests for all accepted participants
      const approvalInserts = participants.map((p) => ({
        draft_id: draftId,
        participant_id: p.id,
        status: 'pending',
      }));

      const { error } = await supabase
        .from('draft_approvals')
        .upsert(approvalInserts, { onConflict: 'draft_id,participant_id' });

      if (error) throw error;

      // Update draft status
      await supabase
        .from('sla_drafts')
        .update({ approval_required: true, status: 'pending_approval' })
        .eq('id', draftId);

      // Send email notifications to all participants
      for (const participant of participants) {
        try {
          await supabase.functions.invoke('send-approval-notification', {
            body: {
              draftId,
              draftTitle: 'Agreement',
              recipientEmail: participant.email,
              recipientName: participant.email.split('@')[0],
              action: 'request'
            }
          });
        } catch (e) {
          console.log('Notification failed for', participant.email);
        }
      }

      toast.success('Approval workflow initiated');
      fetchData();
    } catch (error) {
      console.error('Error initiating approval:', error);
      toast.error('Failed to initiate approval workflow');
    } finally {
      setSubmitting(false);
    }
  };

  const submitApproval = async (approvalId: string, status: 'approved' | 'rejected' | 'changes_requested') => {
    setSubmitting(true);
    try {
      const updateData: any = {
        status,
        approved_at: status === 'approved' ? new Date().toISOString() : null,
      };

      if (status === 'rejected' || status === 'changes_requested') {
        updateData.rejection_reason = rejectionReason;
      }

      const { error } = await supabase
        .from('draft_approvals')
        .update(updateData)
        .eq('id', approvalId);

      if (error) throw error;

      toast.success(`Response submitted: ${statusConfig[status].label}`);
      setShowRejectForm(null);
      setRejectionReason('');
      fetchData();

      // Check if all approvals are complete
      const updatedApprovals = approvals.map((a) =>
        a.id === approvalId ? { ...a, status } : a
      );
      const allApproved = updatedApprovals.every((a) => a.status === 'approved');
      
      if (allApproved && draftId) {
        await supabase
          .from('sla_drafts')
          .update({ status: 'approved', approved_at: new Date().toISOString() })
          .eq('id', draftId);
        
        // Notify all parties that agreement is fully approved
        for (const approval of approvals) {
          if (approval.participant?.email) {
            try {
              await supabase.functions.invoke('send-approval-notification', {
                body: {
                  draftId,
                  draftTitle: 'Agreement',
                  recipientEmail: approval.participant.email,
                  recipientName: approval.participant.email.split('@')[0],
                  action: 'all_approved'
                }
              });
            } catch (e) {
              console.log('Notification failed');
            }
          }
        }
        
        toast.success('All parties have approved! Agreement is finalized.');
        onApprovalComplete?.();
      }
    } catch (error) {
      console.error('Error submitting approval:', error);
      toast.error('Failed to submit response');
    } finally {
      setSubmitting(false);
    }
  };

  const myApproval = approvals.find((a) => a.participant?.user_id === user?.id);
  const pendingCount = approvals.filter((a) => a.status === 'pending').length;
  const approvedCount = approvals.filter((a) => a.status === 'approved').length;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2" disabled={!draftId}>
          <Users className="h-4 w-4" />
          <span className="hidden sm:inline">Approvals</span>
          {approvals.length > 0 && (
            <Badge variant="secondary" className="ml-1">
              {approvedCount}/{approvals.length}
            </Badge>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Approval Workflow
          </DialogTitle>
          <DialogDescription>
            Track and manage multi-party approvals for this agreement
          </DialogDescription>
        </DialogHeader>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : participants.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">No collaborators yet</p>
            <p className="text-sm mt-1">Invite parties to enable approval workflow</p>
          </div>
        ) : approvals.length === 0 ? (
          <div className="space-y-4">
            <div className="text-center py-8 text-muted-foreground">
              <AlertCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">Ready for approval</p>
              <p className="text-sm mt-1">
                {participants.length} participant{participants.length !== 1 ? 's' : ''} will be asked to approve
              </p>
            </div>
            <Button
              className="w-full"
              onClick={initiateApprovalWorkflow}
              disabled={submitting}
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Send className="h-4 w-4 mr-2" />
              )}
              Request Approvals
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Status Summary */}
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <span className="text-sm font-medium">Progress</span>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="gap-1">
                  <CheckCircle className="h-3 w-3 text-green-500" />
                  {approvedCount} approved
                </Badge>
                <Badge variant="outline" className="gap-1">
                  <Clock className="h-3 w-3 text-amber-500" />
                  {pendingCount} pending
                </Badge>
              </div>
            </div>

            {/* My Approval Action */}
            {myApproval && myApproval.status === 'pending' && (
              <>
                <Separator />
                <div className="p-4 border rounded-lg bg-primary/5">
                  <h4 className="font-medium mb-3">Your Approval Required</h4>
                  {showRejectForm === myApproval.id ? (
                    <div className="space-y-3">
                      <Textarea
                        placeholder="Reason for rejection or requested changes..."
                        value={rejectionReason}
                        onChange={(e) => setRejectionReason(e.target.value)}
                        rows={3}
                      />
                      <div className="flex gap-2">
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => submitApproval(myApproval.id, 'rejected')}
                          disabled={submitting || !rejectionReason}
                        >
                          Reject
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => submitApproval(myApproval.id, 'changes_requested')}
                          disabled={submitting || !rejectionReason}
                        >
                          Request Changes
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setShowRejectForm(null);
                            setRejectionReason('');
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        className="flex-1"
                        onClick={() => submitApproval(myApproval.id, 'approved')}
                        disabled={submitting}
                      >
                        {submitting ? (
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                          <CheckCircle className="h-4 w-4 mr-2" />
                        )}
                        Approve
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setShowRejectForm(myApproval.id)}
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        Decline
                      </Button>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* All Approvals List */}
            <Separator />
            <ScrollArea className="h-[200px]">
              <div className="space-y-3">
                {approvals.map((approval) => {
                  const config = statusConfig[approval.status];
                  const Icon = config.icon;

                  return (
                    <div
                      key={approval.id}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs">
                            {approval.participant?.email
                              ? getInitials(approval.participant.email)
                              : '??'}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">
                            {approval.participant?.email || 'Unknown'}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {approval.participant?.role || 'Participant'}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <Badge variant="outline" className={config.color}>
                          <Icon className="h-3 w-3 mr-1" />
                          {config.label}
                        </Badge>
                        {approval.approved_at && (
                          <span className="text-xs text-muted-foreground">
                            {formatDistanceToNow(new Date(approval.approved_at), {
                              addSuffix: true,
                            })}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};
