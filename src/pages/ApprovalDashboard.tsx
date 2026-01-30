import React, { useState, useEffect, useCallback } from 'react';
import MainLayout from '@/components/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  CheckCircle, 
  Clock, 
  XCircle, 
  FileText, 
  Eye,
  MessageSquare,
  Users,
  AlertCircle,
  RefreshCw,
  Wifi,
  WifiOff,
  ExternalLink
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { useRealtimeApprovals } from '@/hooks/useRealtimeApprovals';
import { useAuth } from '@/contexts/AuthContext';
import { format } from 'date-fns';

interface PendingApproval {
  id: string;
  draft_id: string;
  participant_id: string;
  status: string;
  created_at: string;
  draft_title: string;
  draft_status: string;
  owner_email: string;
  total_approvers: number;
  approved_count: number;
}

export default function ApprovalDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [pendingApprovals, setPendingApprovals] = useState<PendingApproval[]>([]);
  const [myDraftsApprovals, setMyDraftsApprovals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isConnected, setIsConnected] = useState(true);
  const [actionDialog, setActionDialog] = useState<{
    open: boolean;
    action: 'approve' | 'reject' | null;
    approval: PendingApproval | null;
  }>({ open: false, action: null, approval: null });
  const [rejectionReason, setRejectionReason] = useState('');
  const [processing, setProcessing] = useState(false);

  const fetchApprovals = async () => {
    if (!user) return;
    setLoading(true);

    try {
      // Fetch approvals where current user is a participant
      const { data: participantData } = await supabase
        .from('sla_draft_participants')
        .select('id, draft_id, email')
        .or(`user_id.eq.${user.id},email.eq.${user.email}`);

      if (participantData && participantData.length > 0) {
        const participantIds = participantData.map(p => p.id);
        
        const { data: approvalsData } = await supabase
          .from('draft_approvals')
          .select('*')
          .in('participant_id', participantIds);

        if (approvalsData) {
          // Enrich with draft info
          const enrichedApprovals = await Promise.all(
            approvalsData.map(async (approval) => {
              const { data: draft } = await supabase
                .from('sla_drafts')
                .select('title, status, user_id')
                .eq('id', approval.draft_id)
                .single();

              const { data: allApprovals } = await supabase
                .from('draft_approvals')
                .select('status')
                .eq('draft_id', approval.draft_id);

              return {
                ...approval,
                draft_title: draft?.title || 'Untitled',
                draft_status: draft?.status || 'draft',
                owner_email: 'Owner',
                total_approvers: allApprovals?.length || 0,
                approved_count: allApprovals?.filter(a => a.status === 'approved').length || 0
              };
            })
          );

          setPendingApprovals(enrichedApprovals.filter(a => a.status === 'pending'));
        }
      }

      // Fetch approvals for drafts owned by current user
      const { data: myDrafts } = await supabase
        .from('sla_drafts')
        .select('id, title, status, approval_required')
        .eq('user_id', user.id)
        .eq('approval_required', true);

      if (myDrafts && myDrafts.length > 0) {
        const draftsWithApprovals = await Promise.all(
          myDrafts.map(async (draft) => {
            const { data: approvals } = await supabase
              .from('draft_approvals')
              .select(`
                id,
                status,
                approved_at,
                rejection_reason,
                participant_id
              `)
              .eq('draft_id', draft.id);

            const { data: participants } = await supabase
              .from('sla_draft_participants')
              .select('id, email, role')
              .eq('draft_id', draft.id);

            const enrichedApprovals = approvals?.map(approval => {
              const participant = participants?.find(p => p.id === approval.participant_id);
              return {
                ...approval,
                email: participant?.email || 'Unknown',
                role: participant?.role || 'viewer'
              };
            });

            return {
              ...draft,
              approvals: enrichedApprovals || [],
              total: approvals?.length || 0,
              approved: approvals?.filter(a => a.status === 'approved').length || 0,
              pending: approvals?.filter(a => a.status === 'pending').length || 0,
              rejected: approvals?.filter(a => a.status === 'rejected').length || 0
            };
          })
        );

        setMyDraftsApprovals(draftsWithApprovals);
      }
    } catch (error) {
      console.error('Error fetching approvals:', error);
      toast({ title: "Error", description: "Failed to load approvals", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApprovals();
  }, [user]);

  // Real-time updates for all approvals the user is involved in
  const handleRealtimeUpdate = useCallback((updatedApproval: any) => {
    // Refresh all approvals when there's an update
    fetchApprovals();
    
    if (updatedApproval.status === 'approved') {
      toast({ title: "Approval Updated", description: "The approval list has been refreshed." });
    } else if (updatedApproval.status === 'rejected') {
      toast({ title: "Approval Declined", description: "The approval list has been refreshed." });
    }
  }, []);

  // Subscribe to real-time updates for pending approvals
  useEffect(() => {
    if (!user) return;

    const channel = supabase
      .channel('approval-dashboard-updates')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'draft_approvals'
        },
        (payload) => {
          console.log('Real-time approval update:', payload);
          handleRealtimeUpdate(payload.new);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, handleRealtimeUpdate]);

  const handleApprovalAction = async () => {
    if (!actionDialog.approval || !actionDialog.action) return;
    setProcessing(true);

    try {
      const status = actionDialog.action === 'approve' ? 'approved' : 'rejected';
      
      const { error } = await supabase
        .from('draft_approvals')
        .update({
          status,
          approved_at: actionDialog.action === 'approve' ? new Date().toISOString() : null,
          rejection_reason: actionDialog.action === 'reject' ? rejectionReason : null
        })
        .eq('id', actionDialog.approval.id);

      if (error) throw error;

      // Send notification
      try {
        await supabase.functions.invoke('send-approval-notification', {
          body: {
            draftId: actionDialog.approval.draft_id,
            draftTitle: actionDialog.approval.draft_title,
            recipientEmail: actionDialog.approval.owner_email,
            recipientName: 'Owner',
            action: actionDialog.action === 'approve' ? 'approved' : 'rejected',
            actorEmail: user?.email,
            rejectionReason: actionDialog.action === 'reject' ? rejectionReason : undefined
          }
        });
      } catch (e) {
        console.log('Notification send failed, continuing anyway');
      }

      toast({ title: "Success", description: `Draft ${status} successfully` });
      setActionDialog({ open: false, action: null, approval: null });
      setRejectionReason('');
      fetchApprovals();
    } catch (error) {
      console.error('Error updating approval:', error);
      toast({ title: "Error", description: "Failed to update approval", variant: "destructive" });
    } finally {
      setProcessing(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30"><CheckCircle className="h-3 w-3 mr-1" />Approved</Badge>;
      case 'rejected':
        return <Badge className="bg-red-500/20 text-red-400 border-red-500/30"><XCircle className="h-3 w-3 mr-1" />Rejected</Badge>;
      case 'changes_requested':
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30"><MessageSquare className="h-3 w-3 mr-1" />Changes Requested</Badge>;
      default:
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30"><Clock className="h-3 w-3 mr-1" />Pending</Badge>;
    }
  };

  const getInitials = (email: string) => {
    return email.slice(0, 2).toUpperCase();
  };

  if (!user) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-[60vh]">
          <Card className="p-8 text-center">
            <AlertCircle className="h-12 w-12 mx-auto text-yellow-500 mb-4" />
            <h2 className="text-xl font-semibold mb-2">Authentication Required</h2>
            <p className="text-muted-foreground mb-4">Please sign in to view your approval dashboard.</p>
            <Button onClick={() => navigate('/auth')}>Sign In</Button>
          </Card>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container mx-auto py-8 px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Approval Dashboard</h1>
            <p className="text-muted-foreground mt-1">Manage approval requests for agreements</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant={isConnected ? "default" : "secondary"} className={isConnected ? "bg-green-500/20 text-green-600 border-green-500/30" : ""}>
              {isConnected ? <Wifi className="h-3 w-3 mr-1" /> : <WifiOff className="h-3 w-3 mr-1" />}
              {isConnected ? "Live" : "Offline"}
            </Badge>
            <Button variant="outline" onClick={fetchApprovals} disabled={loading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>

        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="pending" className="relative">
              Pending My Approval
              {pendingApprovals.length > 0 && (
                <Badge className="ml-2 bg-red-500 text-white">{pendingApprovals.length}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="my-drafts">My Drafts Status</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4">
            {loading ? (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map(i => (
                  <Card key={i} className="animate-pulse">
                    <CardHeader className="space-y-2">
                      <div className="h-5 bg-muted rounded w-3/4"></div>
                      <div className="h-4 bg-muted rounded w-1/2"></div>
                    </CardHeader>
                    <CardContent>
                      <div className="h-10 bg-muted rounded"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : pendingApprovals.length === 0 ? (
              <Card className="p-12 text-center">
                <CheckCircle className="h-16 w-16 mx-auto text-green-500/50 mb-4" />
                <h3 className="text-xl font-semibold mb-2">All Caught Up!</h3>
                <p className="text-muted-foreground">You have no pending approval requests.</p>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {pendingApprovals.map((approval) => (
                  <Card key={approval.id} className="hover:border-primary/50 transition-colors">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <CardTitle className="text-lg flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            {approval.draft_title}
                          </CardTitle>
                          <CardDescription>
                            Requested {format(new Date(approval.created_at), 'MMM d, yyyy')}
                          </CardDescription>
                        </div>
                        {getStatusBadge(approval.status)}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Approval Progress</span>
                        <span className="font-medium">{approval.approved_count}/{approval.total_approvers}</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full transition-all"
                          style={{ width: `${(approval.approved_count / approval.total_approvers) * 100}%` }}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="flex-1 bg-green-600 hover:bg-green-700"
                          onClick={() => setActionDialog({ open: true, action: 'approve', approval })}
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button 
                          size="sm" 
                          variant="destructive" 
                          className="flex-1"
                          onClick={() => setActionDialog({ open: true, action: 'reject', approval })}
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Decline
                        </Button>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="w-full"
                        onClick={() => navigate(`/smart-licensing-agreement?draft=${approval.draft_id}`)}
                      >
                        <ExternalLink className="h-4 w-4 mr-1" />
                        View Full Agreement
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="my-drafts" className="space-y-4">
            {loading ? (
              <div className="space-y-4">
                {[1, 2].map(i => (
                  <Card key={i} className="animate-pulse">
                    <CardHeader>
                      <div className="h-6 bg-muted rounded w-1/3"></div>
                    </CardHeader>
                    <CardContent>
                      <div className="h-20 bg-muted rounded"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : myDraftsApprovals.length === 0 ? (
              <Card className="p-12 text-center">
                <FileText className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Approval Workflows</h3>
                <p className="text-muted-foreground">You haven't initiated any approval workflows yet.</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {myDraftsApprovals.map((draft) => (
                  <Card key={draft.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5" />
                            {draft.title}
                          </CardTitle>
                          <CardDescription className="mt-1">
                            {draft.approved}/{draft.total} approvals received
                          </CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          {draft.approved === draft.total && draft.total > 0 ? (
                            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Fully Approved
                            </Badge>
                          ) : draft.rejected > 0 ? (
                            <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                              <XCircle className="h-3 w-3 mr-1" />
                              Has Rejections
                            </Badge>
                          ) : (
                            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                              <Clock className="h-3 w-3 mr-1" />
                              Awaiting Approvals
                            </Badge>
                          )}
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => navigate(`/smart-licensing-agreement?draft=${draft.id}`)}
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="w-full bg-muted rounded-full h-2 mb-4">
                        <div 
                          className="bg-green-500 h-2 rounded-full transition-all"
                          style={{ width: `${draft.total > 0 ? (draft.approved / draft.total) * 100 : 0}%` }}
                        />
                      </div>
                      <ScrollArea className="max-h-48">
                        <div className="space-y-2">
                          {draft.approvals.map((approval: any) => (
                            <div 
                              key={approval.id}
                              className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                            >
                              <div className="flex items-center gap-3">
                                <Avatar className="h-8 w-8">
                                  <AvatarFallback className="text-xs">
                                    {getInitials(approval.email)}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="text-sm font-medium">{approval.email}</p>
                                  <p className="text-xs text-muted-foreground capitalize">{approval.role}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                {getStatusBadge(approval.status)}
                                {approval.rejection_reason && (
                                  <span className="text-xs text-red-400 max-w-[150px] truncate" title={approval.rejection_reason}>
                                    "{approval.rejection_reason}"
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Action Dialog */}
        <Dialog open={actionDialog.open} onOpenChange={(open) => !processing && setActionDialog({ open, action: null, approval: null })}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {actionDialog.action === 'approve' ? 'Approve Agreement' : 'Decline Agreement'}
              </DialogTitle>
              <DialogDescription>
                {actionDialog.action === 'approve' 
                  ? 'Are you sure you want to approve this agreement?' 
                  : 'Please provide a reason for declining this agreement.'}
              </DialogDescription>
            </DialogHeader>
            
            {actionDialog.action === 'reject' && (
              <Textarea
                placeholder="Reason for declining (optional but recommended)"
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                rows={4}
              />
            )}

            <DialogFooter>
              <Button 
                variant="outline" 
                onClick={() => setActionDialog({ open: false, action: null, approval: null })}
                disabled={processing}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleApprovalAction}
                disabled={processing}
                className={actionDialog.action === 'approve' ? 'bg-green-600 hover:bg-green-700' : ''}
                variant={actionDialog.action === 'reject' ? 'destructive' : 'default'}
              >
                {processing ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    {actionDialog.action === 'approve' ? (
                      <><CheckCircle className="h-4 w-4 mr-2" />Confirm Approval</>
                    ) : (
                      <><XCircle className="h-4 w-4 mr-2" />Confirm Decline</>
                    )}
                  </>
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  );
}
