
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MessageSquare, Mail, Phone, Send } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface Message {
  id: number;
  sender: {
    name: string;
    avatar: string;
  };
  content: string;
  timestamp: Date;
  isCurrentUser: boolean;
}

interface TeamMember {
  id: number;
  name: string;
  role: string;
  avatar: string;
}

interface ProjectChatProps {
  projectId: number;
  team: TeamMember[];
}

const ProjectChat: React.FC<ProjectChatProps> = ({ projectId, team }) => {
  const [activeChannel, setActiveChannel] = useState('chat');
  const [newMessage, setNewMessage] = useState('');
  
  // Mock messages data
  const [messages] = useState<Message[]>([
    {
      id: 1,
      sender: { name: 'Alex Rivera', avatar: 'AR' },
      content: 'I reviewed the licensing agreement draft, there are a few clauses we should revise.',
      timestamp: new Date(2025, 4, 16, 9, 30),
      isCurrentUser: false
    },
    {
      id: 2,
      sender: { name: 'Jane Doe', avatar: 'JD' },
      content: 'Thanks Alex, can you highlight the specific sections we need to update?',
      timestamp: new Date(2025, 4, 16, 10, 15),
      isCurrentUser: true
    },
    {
      id: 3,
      sender: { name: 'Mike Kim', avatar: 'MK' },
      content: 'I added some comments to the document with marketing feedback.',
      timestamp: new Date(2025, 4, 16, 11, 5),
      isCurrentUser: false
    },
    {
      id: 4,
      sender: { name: 'Jane Doe', avatar: 'JD' },
      content: "Great! I'll schedule a review meeting for tomorrow so we can finalize this. Is 2pm EST good for everyone?",
      timestamp: new Date(2025, 4, 16, 11, 10),
      isCurrentUser: true
    }
  ]);
  
  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    
    // In a real app, you would send this to an API
    console.log('Sending message:', newMessage);
    
    toast({
      title: "Message Sent",
      description: "Your message has been sent to the team."
    });
    
    setNewMessage('');
  };
  
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <Card className="md:col-span-3">
        <CardHeader className="pb-0">
          <Tabs value={activeChannel} onValueChange={setActiveChannel} className="w-full">
            <TabsList>
              <TabsTrigger value="chat" className="flex items-center">
                <MessageSquare size={16} className="mr-2" />
                Team Chat
              </TabsTrigger>
              <TabsTrigger value="email" className="flex items-center">
                <Mail size={16} className="mr-2" />
                Email
              </TabsTrigger>
              <TabsTrigger value="calls" className="flex items-center">
                <Phone size={16} className="mr-2" />
                Calls
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent className="p-4">
          <TabsContent value="chat" className="mt-0">
            <div className="flex flex-col h-[400px]">
              <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-muted/40 rounded-md mb-4">
                {messages.map((message) => (
                  <div 
                    key={message.id} 
                    className={`flex ${message.isCurrentUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex max-w-[80%] ${message.isCurrentUser ? 'flex-row-reverse' : 'flex-row'}`}>
                      <Avatar className={`w-8 h-8 ${message.isCurrentUser ? 'ml-2' : 'mr-2'}`}>
                        <AvatarFallback className="text-xs bg-brand-light-purple text-brand-dark-purple">
                          {message.sender.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div 
                          className={`rounded-lg px-4 py-2 mb-1 ${
                            message.isCurrentUser 
                              ? 'bg-brand-purple text-white rounded-tr-none' 
                              : 'bg-white border rounded-tl-none'
                          }`}
                        >
                          {message.content}
                        </div>
                        <div 
                          className={`text-xs text-foreground ${
                            message.isCurrentUser ? 'text-right' : 'text-left'
                          }`}
                        >
                          {message.isCurrentUser ? formatTime(message.timestamp) : `${message.sender.name}, ${formatTime(message.timestamp)}`}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 items-center">
                <Input
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-grow"
                />
                <Button onClick={handleSendMessage} className="bg-brand-purple hover:bg-brand-dark-purple">
                  <Send size={16} />
                </Button>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="email" className="mt-0">
            <div className="text-center p-6">
              <Mail size={48} className="mx-auto mb-2 text-muted-foreground" />
              <h3 className="text-lg font-medium mb-1">Email Communication</h3>
              <p className="text-foreground mb-4">Compose and view project related emails</p>
              <Button className="bg-brand-purple hover:bg-brand-dark-purple">
                Compose Email
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="calls" className="mt-0">
            <div className="text-center p-6">
              <Phone size={48} className="mx-auto mb-2 text-muted-foreground" />
              <h3 className="text-lg font-medium mb-1">Call History & Scheduling</h3>
              <p className="text-foreground mb-4">Schedule and join calls with project team</p>
              <Button className="bg-brand-purple hover:bg-brand-dark-purple">
                Schedule Call
              </Button>
            </div>
          </TabsContent>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Team Members</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {team.map((member) => (
              <div key={member.id} className="flex items-center gap-2 p-2 rounded-md hover:bg-muted/40">
                <Avatar>
                  <AvatarFallback className="bg-brand-light-purple text-brand-dark-purple">
                    {member.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-grow">
                  <p className="font-medium text-sm">{member.name}</p>
                  <p className="text-xs text-foreground">{member.role}</p>
                </div>
                <Button size="icon" variant="ghost" className="h-8 w-8">
                  <MessageSquare size={14} />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectChat;
