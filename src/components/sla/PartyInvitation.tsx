import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Switch } from '@/components/ui/switch';
import { UserPlus, Mail, Trash2, Clock, CheckCircle, XCircle, Loader2, Users } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { z } from 'zod';

const emailSchema = z.string().trim().email({ message: "Invalid email address" });

interface Participant {
  id: string;
  email: string;
  role: string;
  party_id: string | null;
  invitation_status: string;
  permissions: {
    view: boolean;
    edit: boolean;
    comment: boolean;
    sign: boolean;
  };
  invited_at: string;
  accepted_at: string | null;
}

interface PartyInvitationProps {
  draftId: string | null;
  onInviteSent?: () => void;
}

export const PartyInvitation: React.FC<PartyInvitationProps> = ({ draftId, onInviteSent }) => {
  const { user } = useAuth();
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const fetchedRef = useRef(false);

  const [newInvite, setNewInvite] = useState({
    email: '',
    role: 'viewer',
    party_id: '',
    permissions: {
      view: true,
      edit: false,
      comment: true,
      sign: false
    }
  });

  const fetchParticipants = useCallback(async () => {
    if (!draftId || fetchedRef.current) return;
    fetchedRef.current = true;
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('sla_draft_participants')
        .select('*')
        .eq('draft_id', draftId)
        .order('invited_at', { ascending: false });

      if (error) throw error;
      setParticipants((data || []).map(p => ({
        ...p,
        permissions: (p.permissions as unknown as Participant['permissions']) || { view: true, edit: false, comment: true, sign: false }
      })));
    } catch (err) {
      console.error('Error fetching participants:', err);
    } finally {
      setLoading(false);
    }
  }, [draftId]);

  useEffect(() => {
    if (isOpen && draftId) {
      fetchedRef.current = false;
      fetchParticipants();
    }
  }, [isOpen, draftId, fetchParticipants]);

  const handleInvite = async () => {
    if (!user || !draftId) return;

    const emailValidation = emailSchema.safeParse(newInvite.email);
    if (!emailValidation.success) {
      toast.error(emailValidation.error.errors[0].message);
      return;
    }

    setSending(true);

    try {
      const invitationToken = crypto.randomUUID();

      // Create participant record
      const { error: dbError } = await supabase
        .from('sla_draft_participants')
        .insert({
          draft_id: draftId,
          email: newInvite.email.trim().toLowerCase(),
          role: newInvite.role,
          party_id: newInvite.party_id || null,
          invitation_token: invitationToken,
          permissions: newInvite.permissions,
          invited_by: user.id
        });

      if (dbError) throw dbError;

      // Send invitation email via edge function
      const { error: emailError } = await supabase.functions.invoke('invite-draft-participant', {
        body: {
          email: newInvite.email.trim().toLowerCase(),
          role: newInvite.role,
          invitationToken,
          draftId
        }
      });

      if (emailError) {
        console.error('Email send error:', emailError);
        // Don't throw - invitation was created, just email failed
        toast.warning('Invitation created but email could not be sent');
      } else {
        toast.success(`Invitation sent to ${newInvite.email}`);
      }

      // Reset form
      setNewInvite({
        email: '',
        role: 'viewer',
        party_id: '',
        permissions: { view: true, edit: false, comment: true, sign: false }
      });

      fetchedRef.current = false;
      fetchParticipants();
      onInviteSent?.();
    } catch (err) {
      console.error('Error sending invitation:', err);
      toast.error('Failed to send invitation');
    } finally {
      setSending(false);
    }
  };

  const handleRemove = async (participantId: string) => {
    try {
      const { error } = await supabase
        .from('sla_draft_participants')
        .delete()
        .eq('id', participantId);

      if (error) throw error;
      
      setParticipants(prev => prev.filter(p => p.id !== participantId));
      toast.success('Participant removed');
    } catch (err) {
      console.error('Error removing participant:', err);
      toast.error('Failed to remove participant');
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'declined': return <XCircle className="h-4 w-4 text-destructive" />;
      default: return <Clock className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'owner': return 'bg-primary/10 text-primary';
      case 'editor': return 'bg-blue-500/10 text-blue-600';
      case 'reviewer': return 'bg-yellow-500/10 text-yellow-600';
      case 'signer': return 'bg-green-500/10 text-green-600';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  if (!draftId) {
    return (
      <Button variant="outline" size="sm" disabled>
        <UserPlus className="h-4 w-4 mr-2" />
        Save draft first to invite
      </Button>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Users className="h-4 w-4 mr-2" />
          Invite Parties ({participants.length})
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Invite Collaborators</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Invite Form */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <UserPlus className="h-4 w-4" />
                Send Invitation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input
                    type="email"
                    placeholder="colleague@company.com"
                    value={newInvite.email}
                    onChange={(e) => setNewInvite(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Select
                    value={newInvite.role}
                    onValueChange={(value) => setNewInvite(prev => ({ ...prev, role: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="viewer">Viewer</SelectItem>
                      <SelectItem value="editor">Editor</SelectItem>
                      <SelectItem value="reviewer">Reviewer</SelectItem>
                      <SelectItem value="signer">Signer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Party Assignment (Optional)</Label>
                <Select
                  value={newInvite.party_id}
                  onValueChange={(value) => setNewInvite(prev => ({ ...prev, party_id: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Assign to party..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="licensor">Licensor</SelectItem>
                    <SelectItem value="licensee">Licensee</SelectItem>
                    <SelectItem value="distributor">Distributor</SelectItem>
                    <SelectItem value="agent">Agent</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label>Permissions</Label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { key: 'view', label: 'View Agreement' },
                    { key: 'edit', label: 'Edit Content' },
                    { key: 'comment', label: 'Add Comments' },
                    { key: 'sign', label: 'Sign Agreement' }
                  ].map(({ key, label }) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-sm">{label}</span>
                      <Switch
                        checked={newInvite.permissions[key as keyof typeof newInvite.permissions]}
                        onCheckedChange={(checked) => setNewInvite(prev => ({
                          ...prev,
                          permissions: { ...prev.permissions, [key]: checked }
                        }))}
                        disabled={key === 'view'}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <Button onClick={handleInvite} disabled={sending || !newInvite.email} className="w-full">
                {sending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4 mr-2" />
                    Send Invitation
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Participants List */}
          <div>
            <h4 className="text-sm font-medium mb-3">Current Participants</h4>
            <ScrollArea className="h-[200px]">
              {loading ? (
                <div className="flex items-center justify-center h-full">
                  <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                </div>
              ) : participants.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                  No collaborators invited yet
                </div>
              ) : (
                <div className="space-y-2">
                  {participants.map((participant) => (
                    <Card key={participant.id} className="p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {getStatusIcon(participant.invitation_status)}
                          <div>
                            <p className="font-medium text-sm">{participant.email}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge className={getRoleBadgeColor(participant.role)} variant="secondary">
                                {participant.role}
                              </Badge>
                              {participant.party_id && (
                                <Badge variant="outline" className="text-xs">
                                  {participant.party_id}
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">
                            {format(new Date(participant.invited_at), 'MMM d')}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                            onClick={() => handleRemove(participant.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
