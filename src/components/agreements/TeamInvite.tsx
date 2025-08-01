
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Mail, 
  UserPlus, 
  X, 
  Send, 
  Users, 
  Shield, 
  Eye, 
  Edit3 
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface TeamMember {
  id: string;
  email: string;
  role: 'editor' | 'reviewer' | 'viewer';
  status: 'pending' | 'accepted';
}

interface TeamInviteProps {
  isOpen: boolean;
  onClose: () => void;
  documentName: string;
}

export const TeamInvite: React.FC<TeamInviteProps> = ({
  isOpen,
  onClose,
  documentName
}) => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'editor' | 'reviewer' | 'viewer'>('reviewer');
  const [message, setMessage] = useState('');
  const [invitedMembers, setInvitedMembers] = useState<TeamMember[]>([]);
  const { toast } = useToast();

  const handleInvite = () => {
    if (!email) return;

    const newMember: TeamMember = {
      id: Date.now().toString(),
      email,
      role,
      status: 'pending'
    };

    setInvitedMembers([...invitedMembers, newMember]);
    setEmail('');
    
    toast({
      title: "Invitation sent",
      description: `${email} has been invited to collaborate on ${documentName}`,
    });
  };

  const removeInvite = (id: string) => {
    setInvitedMembers(invitedMembers.filter(member => member.id !== id));
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'editor':
        return <Edit3 className="h-3 w-3" />;
      case 'reviewer':
        return <Shield className="h-3 w-3" />;
      case 'viewer':
        return <Eye className="h-3 w-3" />;
      default:
        return <Users className="h-3 w-3" />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'editor':
        return 'bg-green-100 text-green-700';
      case 'reviewer':
        return 'bg-blue-100 text-blue-700';
      case 'viewer':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5" />
            Invite Team Members
          </DialogTitle>
          <DialogDescription>
            Collaborate on "{documentName}" by inviting team members with specific permissions
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Invitation Form */}
          <div className="space-y-3">
            <div>
              <Label htmlFor="email">Email Address</Label>
              <div className="flex gap-2">
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="role">Permission Level</Label>
              <Select value={role} onValueChange={(value: any) => setRole(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="editor">
                    <div className="flex items-center gap-2">
                      <Edit3 className="h-4 w-4" />
                      <div>
                        <div className="font-medium">Editor</div>
                        <div className="text-xs text-muted-foreground">Can edit and comment</div>
                      </div>
                    </div>
                  </SelectItem>
                  <SelectItem value="reviewer">
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      <div>
                        <div className="font-medium">Reviewer</div>
                        <div className="text-xs text-muted-foreground">Can comment and suggest</div>
                      </div>
                    </div>
                  </SelectItem>
                  <SelectItem value="viewer">
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4" />
                      <div>
                        <div className="font-medium">Viewer</div>
                        <div className="text-xs text-muted-foreground">Can only view document</div>
                      </div>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="message">Optional Message</Label>
              <Textarea
                id="message"
                placeholder="Add a personal message to your invitation..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={2}
              />
            </div>

            <Button onClick={handleInvite} className="w-full" disabled={!email}>
              <Send className="h-4 w-4 mr-2" />
              Send Invitation
            </Button>
          </div>

          {/* Invited Members */}
          {invitedMembers.length > 0 && (
            <div className="space-y-3">
              <div className="border-t pt-3">
                <Label className="text-sm font-medium">Pending Invitations</Label>
              </div>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {invitedMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-md">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-xs">
                          {member.email.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="text-sm font-medium">{member.email}</div>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getRoleColor(member.role)}`}
                        >
                          {getRoleIcon(member.role)}
                          <span className="ml-1 capitalize">{member.role}</span>
                        </Badge>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeInvite(member.id)}
                      className="h-6 w-6 p-0"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
