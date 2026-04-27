import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { 
  Card, 
  CardContent, 
  CardFooter, 
  CardHeader, 
  CardTitle, 
  CardDescription
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { 
  FileEdit, 
  Save, 
  Clock, 
  Users, 
  MessageSquare,
  Check,
  Plus
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Types for collaborative editor
interface User {
  id: string;
  name: string;
  avatar?: string;
  email: string;
  initials: string;
}

interface Comment {
  id: string;
  text: string;
  user: User;
  timestamp: string;
  resolved: boolean;
}

interface EditorProps {
  initialContent?: string;
  documentId?: string;
  documentName?: string;
  onContentChange?: (content: string) => void;
}

export const CollaborativeEditor: React.FC<EditorProps> = ({
  initialContent = '',
  documentId = 'tmp-001',
  documentName = 'Untitled Agreement',
  onContentChange
}) => {
  const [content, setContent] = useState(initialContent);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const { toast } = useToast();

  // Mock active users
  const activeUsers: User[] = [
    { id: '1', name: 'John Doe', initials: 'JD', email: 'john@example.com', avatar: 'https://source.unsplash.com/random/200x200?sig=1' },
    { id: '2', name: 'Jane Smith', initials: 'JS', email: 'jane@example.com', avatar: 'https://source.unsplash.com/random/200x200?sig=2' }
  ];

  // Mock comments
  useEffect(() => {
    const sampleComments: Comment[] = [
      {
        id: '1',
        text: 'Should we include a specific clause for digital distribution?',
        user: activeUsers[0],
        timestamp: '2 hours ago',
        resolved: false
      },
      {
        id: '2',
        text: 'Let\'s add more details about royalty calculation in this section.',
        user: activeUsers[1],
        timestamp: '1 day ago',
        resolved: true
      }
    ];
    
    setComments(sampleComments);
  }, []);
  
  // Sync when initialContent changes
  useEffect(() => {
    if (initialContent !== undefined && initialContent !== content) {
      setContent(initialContent);
    }
  }, [initialContent]);
  
  // Update content and notify parent
  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    setContent(newContent);
    if (onContentChange) {
      onContentChange(newContent);
    }
  };

  const handleSave = () => {
    toast({
      title: "Agreement saved",
      description: "All changes have been saved successfully.",
    });
    
    if (onContentChange) {
      onContentChange(content);
    }
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    
    const comment: Comment = {
      id: Date.now().toString(),
      text: newComment,
      user: activeUsers[0], // Current user
      timestamp: 'Just now',
      resolved: false
    };
    
    setComments([comment, ...comments]);
    setNewComment('');
  };

  const toggleResolveComment = (id: string) => {
    setComments(comments.map(comment => 
      comment.id === id ? { ...comment, resolved: !comment.resolved } : comment
    ));
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-4 gap-4">
      <div className="lg:col-span-3">
        <Card className="mb-4 lg:mb-0">
          <CardHeader className="pb-3">
            <div className="flex justify-between items-center flex-wrap gap-2">
              <div>
                <CardTitle className="text-xl">{documentName}</CardTitle>
                <CardDescription>
                  Document ID: {documentId}
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {activeUsers.map(user => (
                    <Avatar key={user.id} className="border-2 border-white">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{user.initials}</AvatarFallback>
                    </Avatar>
                  ))}
                  <Button variant="outline" size="icon" className="h-8 w-8 rounded-full">
                    <Plus size={14} />
                  </Button>
                </div>
                <Badge variant="outline" className="gap-1">
                  <Users size={12} />
                  {activeUsers.length} Active
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Textarea 
              value={content} 
              onChange={handleContentChange} 
              className="min-h-[500px] font-mono w-full"
              placeholder="Start writing your agreement here..."
              style={{ 
                lineHeight: '1.6',
                letterSpacing: '0.01em',
                padding: '1rem',
                border: '1px solid #e2e8f0',
                borderRadius: '0.375rem'
              }}
            />
          </CardContent>
          <CardFooter className="justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2 text-sm text-foreground">
              <Clock size={14} />
              Last edited 5 minutes ago
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                Preview
              </Button>
              <Button onClick={handleSave} className="bg-brand-purple hover:bg-brand-dark-purple">
                <Save size={16} className="mr-2" />
                Save Changes
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>

      <div className="lg:col-span-1">
        <Card className="sticky top-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Collaboration</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs defaultValue="comments">
              <TabsList className="grid grid-cols-2 w-full">
                <TabsTrigger value="comments">Comments</TabsTrigger>
                <TabsTrigger value="history">History</TabsTrigger>
              </TabsList>
              <TabsContent value="comments" className="p-4">
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <Textarea 
                      placeholder="Add a comment..." 
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="resize-none text-sm"
                      rows={2}
                    />
                    <Button 
                      onClick={handleAddComment} 
                      className="self-end bg-brand-purple hover:bg-brand-dark-purple"
                    >
                      <MessageSquare size={16} />
                    </Button>
                  </div>
                  
                  <ScrollArea className="h-[400px]">
                    <div className="space-y-4 pr-4">
                      {comments.map(comment => (
                        <div 
                          key={comment.id} 
                          className={`border rounded-md p-3 ${comment.resolved ? 'bg-muted/40 opacity-70' : 'bg-white'}`}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6">
                                <AvatarImage src={comment.user.avatar} alt={comment.user.name} />
                                <AvatarFallback className="text-xs">{comment.user.initials}</AvatarFallback>
                              </Avatar>
                              <span className="text-sm font-medium">{comment.user.name}</span>
                            </div>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-6 w-6 p-0"
                              onClick={() => toggleResolveComment(comment.id)}
                            >
                              <Check className={`h-4 w-4 ${comment.resolved ? 'text-success' : 'text-muted-foreground'}`} />
                            </Button>
                          </div>
                          <p className="text-sm">{comment.text}</p>
                          <div className="flex justify-between items-center mt-2">
                            <span className="text-xs text-foreground">{comment.timestamp}</span>
                            {comment.resolved && <Badge variant="outline" className="text-xs">Resolved</Badge>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              </TabsContent>
              <TabsContent value="history" className="p-4">
                <ScrollArea className="h-[450px]">
                  <div className="space-y-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="flex gap-3 pb-4 border-b border-border">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={`https://source.unsplash.com/random/200x200?sig=${i}`} />
                          <AvatarFallback>{i % 2 === 0 ? 'JS' : 'JD'}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">
                            {i % 2 === 0 ? 'Jane Smith' : 'John Doe'}
                            {' '}
                            <span className="font-normal text-foreground">
                              {i === 1 
                                ? 'edited section 3.2' 
                                : i === 2 
                                  ? 'added new clause on territory expansion' 
                                  : i === 3 
                                    ? 'changed royalty percentage to 7%' 
                                    : 'created the document'}
                            </span>
                          </p>
                          <p className="text-xs text-foreground">
                            {i === 1 
                              ? '10 minutes ago' 
                              : i === 2 
                                ? '1 hour ago' 
                                : i === 3 
                                  ? 'Yesterday at 3:45 PM' 
                                  : 'June 12, 2025 at 10:30 AM'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
