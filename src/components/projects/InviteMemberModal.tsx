import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { 
  UserPlus, 
  Mail, 
  X,
  Users,
  Shield,
  Eye,
  Edit
} from 'lucide-react';

interface InviteMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectTitle: string;
}

export const InviteMemberModal: React.FC<InviteMemberModalProps> = ({
  isOpen,
  onClose,
  projectTitle,
}) => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('viewer');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  // Mock suggested members
  const suggestedMembers = [
    { name: 'Sarah Wilson', email: 'sarah.wilson@company.com', avatar: 'SW', department: 'Legal' },
    { name: 'Tom Chen', email: 'tom.chen@company.com', avatar: 'TC', department: 'Marketing' },
    { name: 'Lisa Rodriguez', email: 'lisa.r@company.com', avatar: 'LR', department: 'Finance' }
  ];

  const roleOptions = [
    { value: 'admin', label: 'Admin', description: 'Full project access and management', icon: Shield },
    { value: 'editor', label: 'Editor', description: 'Can edit documents and manage tasks', icon: Edit },
    { value: 'viewer', label: 'Viewer', description: 'Can view documents and comments', icon: Eye }
  ];

  const handleInvite = async () => {
    if (!email) {
      toast({
        title: "Email Required",
        description: "Please enter an email address to send the invitation.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Invitation Sent!",
        description: `Invitation sent to ${email} for the ${projectTitle} project.`,
      });
      
      // Reset form
      setEmail('');
      setRole('viewer');
      setMessage('');
      setIsLoading(false);
      onClose();
    }, 1500);
  };

  const handleSuggestedMemberClick = (member: any) => {
    setEmail(member.email);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus size={20} className="text-brand-purple" />
            Invite Team Member
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Project Info */}
          <div className="bg-muted/40 p-3 rounded-lg">
            <p className="text-sm text-foreground">Inviting to project:</p>
            <p className="font-medium text-foreground">{projectTitle}</p>
          </div>

          {/* Suggested Members */}
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">
              Suggested Team Members
            </Label>
            <div className="space-y-2">
              {suggestedMembers.map((member) => (
                <div
                  key={member.email}
                  className="flex items-center justify-between p-2 border rounded-lg hover:bg-muted/40 cursor-pointer"
                  onClick={() => handleSuggestedMemberClick(member)}
                >
                  <div className="flex items-center gap-2">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="text-xs bg-brand-light-purple text-brand-dark-purple">
                        {member.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{member.name}</p>
                      <p className="text-xs text-foreground">{member.department}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    Add
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Email Input */}
          <div>
            <Label htmlFor="email" className="text-sm font-medium text-foreground">
              Email Address *
            </Label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Role Selection */}
          <div>
            <Label className="text-sm font-medium text-foreground mb-2 block">
              Role & Permissions
            </Label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {roleOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex items-center gap-2">
                      <option.icon size={14} />
                      <div>
                        <div className="font-medium">{option.label}</div>
                        <div className="text-xs text-foreground">{option.description}</div>
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Optional Message */}
          <div>
            <Label htmlFor="message" className="text-sm font-medium text-foreground">
              Personal Message (Optional)
            </Label>
            <textarea
              id="message"
              placeholder="Add a personal message to the invitation..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-purple focus:border-transparent"
              rows={3}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleInvite}
              className="flex-1 bg-brand-purple hover:bg-brand-dark-purple"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Sending...
                </div>
              ) : (
                <>
                  <Mail size={16} className="mr-2" />
                  Send Invitation
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};