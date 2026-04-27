
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { 
  Plus, 
  Mail, 
  UserCheck, 
  Eye, 
  Edit, 
  MessageCircle, 
  Crown,
  X,
  Search
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  permission: 'owner' | 'edit' | 'comment' | 'view';
  status: 'active' | 'pending' | 'offline';
  lastActive?: string;
}

interface UserManagementDialogProps {
  isOpen: boolean;
  onClose: () => void;
  documentName: string;
}

export const UserManagementDialog: React.FC<UserManagementDialogProps> = ({
  isOpen,
  onClose,
  documentName
}) => {
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'John Smith',
      email: 'john.smith@company.com',
      avatar: '/placeholder.svg',
      permission: 'owner',
      status: 'active',
      lastActive: 'now'
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah.j@company.com',
      permission: 'edit',
      status: 'active',
      lastActive: '5 min ago'
    },
    {
      id: '3',
      name: 'Mike Davis',
      email: 'mike.davis@partner.com',
      permission: 'comment',
      status: 'pending',
      lastActive: 'pending'
    }
  ]);
  
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPermission, setNewUserPermission] = useState<'edit' | 'comment' | 'view'>('view');
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const getPermissionIcon = (permission: string) => {
    switch (permission) {
      case 'owner': return <Crown size={14} className="text-warning" />;
      case 'edit': return <Edit size={14} className="text-success" />;
      case 'comment': return <MessageCircle size={14} className="text-info" />;
      case 'view': return <Eye size={14} className="text-foreground" />;
      default: return <Eye size={14} className="text-foreground" />;
    }
  };

  const getPermissionColor = (permission: string) => {
    switch (permission) {
      case 'owner': return 'bg-warning/10 text-warning border-warning/20';
      case 'edit': return 'bg-success/10 text-success border-success/20';
      case 'comment': return 'bg-info/10 text-info border-info/20';
      case 'view': return 'bg-muted/40 text-foreground border-border';
      default: return 'bg-muted/40 text-foreground border-border';
    }
  };

  const getStatusIndicator = (status: string) => {
    switch (status) {
      case 'active': return 'bg-success';
      case 'pending': return 'bg-warning';
      case 'offline': return 'bg-muted';
      default: return 'bg-muted';
    }
  };

  const handleAddUser = () => {
    if (!newUserEmail.trim()) {
      toast({
        title: "Email required",
        description: "Please enter a valid email address",
        variant: "destructive"
      });
      return;
    }

    const newUser: User = {
      id: Date.now().toString(),
      name: newUserEmail.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email: newUserEmail,
      permission: newUserPermission,
      status: 'pending',
      lastActive: 'pending'
    };

    setUsers([...users, newUser]);
    setNewUserEmail('');
    setNewUserPermission('view');

    toast({
      title: "Invitation sent",
      description: `An invitation has been sent to ${newUserEmail}`,
    });
  };

  const handlePermissionChange = (userId: string, newPermission: 'edit' | 'comment' | 'view') => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, permission: newPermission } : user
    ));

    toast({
      title: "Permission updated",
      description: "User permissions have been updated successfully",
    });
  };

  const handleRemoveUser = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (user?.permission === 'owner') {
      toast({
        title: "Cannot remove owner",
        description: "The document owner cannot be removed",
        variant: "destructive"
      });
      return;
    }

    setUsers(users.filter(user => user.id !== userId));
    toast({
      title: "User removed",
      description: "User has been removed from the document",
    });
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="text-xl">Manage Collaborators</DialogTitle>
          <p className="text-sm text-foreground">{documentName}</p>
        </DialogHeader>

        <div className="space-y-4">
          {/* Add new user */}
          <div className="border rounded-lg p-4 bg-muted/40">
            <h3 className="font-medium text-foreground mb-3">Invite Collaborator</h3>
            <div className="flex gap-2">
              <div className="flex-1">
                <Input
                  placeholder="Enter email address"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  type="email"
                />
              </div>
              <Select value={newUserPermission} onValueChange={(value: 'edit' | 'comment' | 'view') => setNewUserPermission(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="edit">
                    <div className="flex items-center gap-2">
                      <Edit size={14} />
                      Edit
                    </div>
                  </SelectItem>
                  <SelectItem value="comment">
                    <div className="flex items-center gap-2">
                      <MessageCircle size={14} />
                      Comment
                    </div>
                  </SelectItem>
                  <SelectItem value="view">
                    <div className="flex items-center gap-2">
                      <Eye size={14} />
                      View
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={handleAddUser}>
                <Plus size={16} className="mr-2" />
                Invite
              </Button>
            </div>
          </div>

          {/* Search users */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search collaborators..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* User list */}
          <ScrollArea className="h-[300px]">
            <div className="space-y-2">
              {filteredUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/40">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback className="text-sm">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusIndicator(user.status)}`} />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{user.name}</p>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-foreground">{user.email}</p>
                        {user.status === 'pending' && (
                          <Badge variant="outline" className="text-xs bg-warning/10 text-warning">
                            Pending
                          </Badge>
                        )}
                      </div>
                      {user.lastActive && user.lastActive !== 'pending' && (
                        <p className="text-xs text-muted-foreground">Last active: {user.lastActive}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {user.permission === 'owner' ? (
                      <Badge className={`gap-1 ${getPermissionColor(user.permission)}`}>
                        {getPermissionIcon(user.permission)}
                        Owner
                      </Badge>
                    ) : (
                      <Select 
                        value={user.permission} 
                        onValueChange={(value: 'edit' | 'comment' | 'view') => handlePermissionChange(user.id, value)}
                      >
                        <SelectTrigger className="w-32">
                          <div className="flex items-center gap-2">
                            {getPermissionIcon(user.permission)}
                            <SelectValue />
                          </div>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="edit">
                            <div className="flex items-center gap-2">
                              <Edit size={14} />
                              Edit
                            </div>
                          </SelectItem>
                          <SelectItem value="comment">
                            <div className="flex items-center gap-2">
                              <MessageCircle size={14} />
                              Comment
                            </div>
                          </SelectItem>
                          <SelectItem value="view">
                            <div className="flex items-center gap-2">
                              <Eye size={14} />
                              View
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                    
                    {user.permission !== 'owner' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveUser(user.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <X size={16} />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Permission descriptions */}
          <div className="text-xs text-foreground space-y-1 border-t pt-4">
            <div className="flex items-center gap-2">
              <Edit size={12} className="text-success" />
              <span><strong>Edit:</strong> Can edit, comment, and view the document</span>
            </div>
            <div className="flex items-center gap-2">
              <MessageCircle size={12} className="text-info" />
              <span><strong>Comment:</strong> Can add comments and view the document</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye size={12} className="text-foreground" />
              <span><strong>View:</strong> Can only view the document</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
