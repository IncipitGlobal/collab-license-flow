
import React, { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageSquare, CheckCircle, AlertCircle, ThumbsUp, CheckCheck, Flag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ReviewComment {
  id: string;
  content: string;
  author: {
    name: string;
    avatar?: string;
    initials: string;
  };
  timestamp: string;
  type: 'suggestion' | 'correction' | 'approval';
  resolved: boolean;
}

interface ReviewPanelProps {
  documentContent: string;
  documentId?: string;
}

export const ReviewPanel: React.FC<ReviewPanelProps> = ({ documentContent, documentId }) => {
  const { toast } = useToast();
  const [reviewComments, setReviewComments] = useState<ReviewComment[]>([
    {
      id: '1',
      content: 'Consider elaborating on the permitted use cases for the licensed content in section 1.1.',
      author: {
        name: 'Jane Smith',
        avatar: 'https://source.unsplash.com/random/200x200?sig=1',
        initials: 'JS'
      },
      timestamp: '15 minutes ago',
      type: 'suggestion',
      resolved: false
    },
    {
      id: '2',
      content: 'The payment terms in section 2.1 need revision to include specific payment methods accepted.',
      author: {
        name: 'Michael Chen',
        avatar: 'https://source.unsplash.com/random/200x200?sig=2',
        initials: 'MC'
      },
      timestamp: '1 hour ago',
      type: 'correction',
      resolved: false
    },
    {
      id: '3',
      content: 'The territory definition in section 1.2 looks good. Worldwide scope is appropriate for this agreement.',
      author: {
        name: 'Alex Johnson',
        avatar: 'https://source.unsplash.com/random/200x200?sig=3',
        initials: 'AJ'
      },
      timestamp: '2 hours ago',
      type: 'approval',
      resolved: true
    }
  ]);
  
  const [newComment, setNewComment] = useState('');
  const [commentType, setCommentType] = useState<'suggestion' | 'correction' | 'approval'>('suggestion');
  const [reviewStatus, setReviewStatus] = useState<'in-review' | 'approved' | 'needs-changes'>('in-review');

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    
    const comment: ReviewComment = {
      id: Date.now().toString(),
      content: newComment,
      author: {
        name: 'You',
        initials: 'YO'
      },
      timestamp: 'Just now',
      type: commentType,
      resolved: false
    };
    
    setReviewComments([comment, ...reviewComments]);
    setNewComment('');
    
    toast({
      title: "Comment added",
      description: "Your review comment has been added successfully"
    });
  };

  const handleResolveComment = (id: string) => {
    setReviewComments(
      reviewComments.map(comment =>
        comment.id === id ? { ...comment, resolved: !comment.resolved } : comment
      )
    );
    
    const comment = reviewComments.find(c => c.id === id);
    if (comment) {
      toast({
        title: comment.resolved ? "Comment reopened" : "Comment resolved",
        description: comment.resolved 
          ? "The comment has been marked as unresolved" 
          : "The comment has been marked as resolved"
      });
    }
  };

  const getCommentIcon = (type: 'suggestion' | 'correction' | 'approval') => {
    switch (type) {
      case 'suggestion':
        return <MessageSquare size={16} className="text-blue-500" />;
      case 'correction':
        return <AlertCircle size={16} className="text-amber-500" />;
      case 'approval':
        return <ThumbsUp size={16} className="text-green-500" />;
    }
  };
  
  const handleReviewStatusChange = (status: 'in-review' | 'approved' | 'needs-changes') => {
    setReviewStatus(status);
    
    const messages = {
      'in-review': "Document marked as in review",
      'approved': "Document approved",
      'needs-changes': "Document requires changes"
    };
    
    toast({
      title: "Review status updated",
      description: messages[status]
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-2 items-center">
          <Badge variant="outline" className="px-2 py-1">
            {reviewStatus === 'in-review' && 'In Review'}
            {reviewStatus === 'approved' && 'Approved'}
            {reviewStatus === 'needs-changes' && 'Needs Changes'}
          </Badge>
          <span className="text-sm text-gray-500">3 reviewers assigned</span>
        </div>
        
        <div className="flex gap-2">
          <Button 
            size="sm"
            variant={reviewStatus === 'needs-changes' ? 'default' : 'outline'}
            className={reviewStatus === 'needs-changes' ? 'bg-red-500 hover:bg-red-600' : ''}
            onClick={() => handleReviewStatusChange('needs-changes')}
          >
            <Flag size={14} className="mr-1" />
            Needs Changes
          </Button>
          <Button 
            size="sm"
            variant={reviewStatus === 'approved' ? 'default' : 'outline'}
            className={reviewStatus === 'approved' ? 'bg-green-500 hover:bg-green-600' : ''}
            onClick={() => handleReviewStatusChange('approved')}
          >
            <CheckCheck size={14} className="mr-1" />
            Approve
          </Button>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-1/2 bg-gray-50 border rounded-md p-4">
          <h3 className="text-sm font-medium mb-2">Document Content</h3>
          <ScrollArea className="h-[400px]">
            <pre className="whitespace-pre-wrap text-sm p-4 bg-white border rounded-md">
              {documentContent}
            </pre>
          </ScrollArea>
        </div>
        
        <div className="w-full md:w-1/2">
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Add Review Comment</h3>
            <div className="flex gap-2">
              <Button 
                size="sm"
                variant={commentType === 'suggestion' ? "default" : "outline"}
                className={commentType === 'suggestion' ? "bg-blue-500 hover:bg-blue-600" : ""}
                onClick={() => setCommentType('suggestion')}
              >
                <MessageSquare size={14} className="mr-1" />
                Suggestion
              </Button>
              <Button 
                size="sm"
                variant={commentType === 'correction' ? "default" : "outline"}
                className={commentType === 'correction' ? "bg-amber-500 hover:bg-amber-600" : ""}
                onClick={() => setCommentType('correction')}
              >
                <AlertCircle size={14} className="mr-1" />
                Correction
              </Button>
              <Button 
                size="sm"
                variant={commentType === 'approval' ? "default" : "outline"}
                className={commentType === 'approval' ? "bg-green-500 hover:bg-green-600" : ""}
                onClick={() => setCommentType('approval')}
              >
                <ThumbsUp size={14} className="mr-1" />
                Approval
              </Button>
            </div>
            
            <Textarea 
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add your review comment here..."
              rows={3}
            />
            
            <Button 
              onClick={handleAddComment}
              className="bg-brand-purple hover:bg-brand-dark-purple"
            >
              Add Comment
            </Button>
            
            <h3 className="text-sm font-medium pt-4">Review Comments ({reviewComments.length})</h3>
            <ScrollArea className="h-[300px]">
              <div className="space-y-3">
                {reviewComments.length === 0 ? (
                  <p className="text-sm text-gray-500">No review comments yet</p>
                ) : (
                  reviewComments.map(comment => (
                    <Card key={comment.id} className={`p-3 ${comment.resolved ? 'bg-gray-50' : 'bg-white'}`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            {comment.author.avatar ? (
                              <AvatarImage src={comment.author.avatar} alt={comment.author.name} />
                            ) : null}
                            <AvatarFallback className="text-xs">{comment.author.initials}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center">
                              <span className="text-sm font-medium">{comment.author.name}</span>
                              <span className="text-xs text-gray-500 ml-2">{comment.timestamp}</span>
                            </div>
                            <div className="flex items-center mt-0.5">
                              {getCommentIcon(comment.type)}
                              <span className="text-xs ml-1 capitalize">{comment.type}</span>
                            </div>
                          </div>
                        </div>
                        
                        <Button 
                          size="sm" 
                          variant="ghost"
                          className={`h-7 px-2 ${comment.resolved ? 'text-gray-400' : 'text-green-600'}`}
                          onClick={() => handleResolveComment(comment.id)}
                        >
                          <CheckCircle size={16} />
                        </Button>
                      </div>
                      
                      <p className={`text-sm mt-2 ${comment.resolved ? 'text-gray-500 line-through' : ''}`}>
                        {comment.content}
                      </p>
                    </Card>
                  ))
                )}
              </div>
            </ScrollArea>
          </div>
        </div>
      </div>
    </div>
  );
};
