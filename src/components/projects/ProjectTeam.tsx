
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Users, UserPlus, Mail, MoreHorizontal, CalendarClock, MessageSquare, Phone } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  avatar: string;
}

interface ProjectTeamProps {
  team: TeamMember[];
  onInvite: () => void;
}

const ProjectTeam: React.FC<ProjectTeamProps> = ({ team, onInvite }) => {
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);

  // Mock service providers
  const serviceProviders = [
    { id: 101, name: "David Smith", role: "Legal Consultant", avatar: "DS", company: "Smith & Associates" },
    { id: 102, name: "Emma Wilson", role: "Marketing Agency", avatar: "EW", company: "Creative Marketing Co." }
  ];

  const handleSendMessage = (memberId: number, memberName: string) => {
    toast({
      title: "Message Started",
      description: `Started a new conversation with ${memberName}.`
    });
  };

  const handleSendEmail = (memberId: number, memberName: string) => {
    toast({
      title: "Opening Email",
      description: `Opening email to ${memberName}...`
    });
  };

  const handleViewProfile = (memberId: number, memberName: string) => {
    toast({
      title: "View Profile",
      description: `Opening profile for ${memberName}...`
    });
  };

  const handleScheduleMeeting = (memberId: number, memberName: string) => {
    toast({
      title: "Schedule Meeting",
      description: `Opening meeting scheduler for ${memberName}...`
    });
  };

  const handleAssignTask = (memberId: number, memberName: string) => {
    toast({
      title: "Assign Task",
      description: `Opening task assignment dialog for ${memberName}...`
    });
  };

  const handleRemoveMember = (memberId: number, memberName: string) => {
    toast({
      title: "Remove Member",
      description: `Removing ${memberName} from the project...`,
      variant: "destructive"
    });
  };

  const handleSendInvite = () => {
    setInviteDialogOpen(false);
    onInvite();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Team Members</CardTitle>
            <CardDescription>Internal team working on this project</CardDescription>
          </div>
          <Dialog open={inviteDialogOpen} onOpenChange={setInviteDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-brand-purple hover:bg-brand-dark-purple">
                <UserPlus size={16} className="mr-2" />
                Invite
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite Team Member</DialogTitle>
                <DialogDescription>
                  Add a new member to collaborate on this project.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" placeholder="colleague@example.com" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="role">Role</Label>
                  <Input id="role" placeholder="Project Manager, Designer, etc." />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="message">Optional Message</Label>
                  <Input id="message" placeholder="I'd like to invite you to collaborate..." />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setInviteDialogOpen(false)}>Cancel</Button>
                <Button className="bg-brand-purple hover:bg-brand-dark-purple" onClick={handleSendInvite}>
                  Send Invitation
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {team.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-3 rounded-md hover:bg-muted/40">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-brand-light-purple text-brand-dark-purple">
                      {member.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{member.name}</p>
                    <p className="text-sm text-foreground">{member.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="icon" variant="ghost" onClick={() => handleSendMessage(member.id, member.name)}>
                    <MessageSquare size={16} />
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => handleSendEmail(member.id, member.name)}>
                    <Mail size={16} />
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button size="icon" variant="ghost">
                        <MoreHorizontal size={16} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleViewProfile(member.id, member.name)}>
                        View Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleScheduleMeeting(member.id, member.name)}>
                        Schedule Meeting
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleAssignTask(member.id, member.name)}>
                        Assign Task
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        className="text-destructive" 
                        onClick={() => handleRemoveMember(member.id, member.name)}
                      >
                        Remove
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Service Providers</CardTitle>
            <CardDescription>External partners and consultants</CardDescription>
          </div>
          <Button size="sm" variant="outline">
            <UserPlus size={16} className="mr-2" />
            Add Provider
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {serviceProviders.map((provider) => (
              <div key={provider.id} className="flex items-center justify-between p-3 rounded-md hover:bg-muted/40">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-muted text-foreground">
                      {provider.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{provider.name}</p>
                    <div className="flex items-center gap-1">
                      <p className="text-sm text-foreground">{provider.role}</p>
                      <span className="text-muted-foreground">•</span>
                      <Badge variant="outline" className="text-xs font-normal">{provider.company}</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    size="icon" 
                    variant="ghost"
                    onClick={() => {
                      toast({
                        title: "Message Started",
                        description: `Started a conversation with ${provider.name}.`
                      });
                    }}
                  >
                    <MessageSquare size={16} />
                  </Button>
                  <Button 
                    size="icon" 
                    variant="ghost"
                    onClick={() => {
                      toast({
                        title: "Calling",
                        description: `Initiating call with ${provider.name}...`
                      });
                    }}
                  >
                    <Phone size={16} />
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button size="icon" variant="ghost">
                        <MoreHorizontal size={16} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => {
                        toast({
                          title: "View Details",
                          description: `Opening details for ${provider.name}...`
                        });
                      }}>
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => {
                        toast({
                          title: "Schedule Meeting",
                          description: `Opening meeting scheduler for ${provider.name}...`
                        });
                      }}>
                        Schedule Meeting
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => {
                        toast({
                          title: "Share Documents",
                          description: `Opening document sharing with ${provider.name}...`
                        });
                      }}>
                        Share Documents
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        className="text-destructive"
                        onClick={() => {
                          toast({
                            title: "Remove Provider",
                            description: `Removing ${provider.name} from the project...`,
                            variant: "destructive"
                          });
                        }}
                      >
                        Remove
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
            
            <div className="bg-muted/40 border border-dashed border-border rounded-md p-4 text-center">
              <UserPlus className="mx-auto text-muted-foreground mb-2" size={24} />
              <p className="font-medium text-foreground">Add Service Provider</p>
              <p className="text-xs text-foreground mb-2">Connect with external partners</p>
              <Button variant="outline" size="sm">
                Browse Directory
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Team Activity</CardTitle>
          <CardDescription>Recent team actions and timeline</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { avatar: "JD", name: "Jane Doe", action: "added a new agreement document", time: "Today at 10:30 AM" },
              { avatar: "AR", name: "Alex Rivera", action: "commented on 'Master Licensing Agreement'", time: "Yesterday at 4:15 PM" },
              { avatar: "MK", name: "Mike Kim", action: "scheduled a team review meeting", time: "May 17, 2025 at 2:00 PM" },
              { avatar: "DS", name: "David Smith", action: "shared legal feedback on contract terms", time: "May 16, 2025 at 11:20 AM" },
            ].map((activity, i) => (
              <div key={i} className="flex items-start gap-3 pb-4 border-b border-border last:border-0">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="text-xs bg-brand-light-purple text-brand-dark-purple">
                    {activity.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-grow">
                  <p className="text-sm"><span className="font-medium">{activity.name}</span> {activity.action}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <CalendarClock size={12} className="text-muted-foreground" />
                    <p className="text-xs text-foreground">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectTeam;
