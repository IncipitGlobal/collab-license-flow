import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { MessageSquare, Send, Check, X, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { formatDistanceToNow } from 'date-fns';

interface Comment {
  id: string;
  content: string;
  user_id: string;
  user_email?: string;
  step_number: number;
  field_path?: string;
  resolved: boolean;
  resolved_by?: string;
  resolved_at?: string;
  created_at: string;
}

interface StepCommentsProps {
  draftId: string;
  stepNumber: number;
  stepName: string;
}

const getInitials = (email: string): string => {
  const parts = email.split('@')[0].split(/[._-]/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return email.slice(0, 2).toUpperCase();
};

export const StepComments: React.FC<StepCommentsProps> = ({
  draftId,
  stepNumber,
  stepName,
}) => {
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const fetchComments = async () => {
    if (!draftId) return;
    
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('sla_draft_comments')
        .select('*')
        .eq('draft_id', draftId)
        .eq('step_number', stepNumber)
        .order('created_at', { ascending: true });

      if (error) throw error;
      
      // Map comments with user emails (simplified - in production you'd join with profiles)
      const commentsWithEmails = (data || []).map(comment => ({
        ...comment,
        user_email: user?.id === comment.user_id ? user.email : 'Collaborator',
      }));
      
      setComments(commentsWithEmails);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchComments();
    }
  }, [draftId, stepNumber, isOpen]);

  // Real-time subscription for comments
  useEffect(() => {
    if (!draftId || !isOpen) return;

    const channel = supabase
      .channel(`comments:${draftId}:${stepNumber}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'sla_draft_comments',
          filter: `draft_id=eq.${draftId}`,
        },
        () => {
          fetchComments();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [draftId, stepNumber, isOpen]);

  const handleSubmitComment = async () => {
    if (!newComment.trim() || !user || !draftId) return;

    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from('sla_draft_comments')
        .insert({
          draft_id: draftId,
          step_number: stepNumber,
          user_id: user.id,
          content: newComment.trim(),
        });

      if (error) throw error;

      setNewComment('');
      toast.success('Comment added');
      fetchComments();
    } catch (error: any) {
      console.error('Error adding comment:', error);
      toast.error('Failed to add comment');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResolveComment = async (commentId: string, resolve: boolean) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('sla_draft_comments')
        .update({
          resolved: resolve,
          resolved_by: resolve ? user.id : null,
          resolved_at: resolve ? new Date().toISOString() : null,
        })
        .eq('id', commentId);

      if (error) throw error;

      toast.success(resolve ? 'Comment resolved' : 'Comment reopened');
      fetchComments();
    } catch (error) {
      console.error('Error updating comment:', error);
      toast.error('Failed to update comment');
    }
  };

  const unresolvedCount = comments.filter(c => !c.resolved).length;

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2 relative">
          <MessageSquare className="h-4 w-4" />
          <span className="hidden sm:inline">Comments</span>
          {unresolvedCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
            >
              {unresolvedCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:w-[540px] flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Comments for {stepName}
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 flex flex-col gap-4 mt-4">
          {/* Comment list */}
          <ScrollArea className="flex-1 pr-4">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : comments.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <MessageSquare className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No comments yet</p>
                <p className="text-sm">Be the first to add a comment</p>
              </div>
            ) : (
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div
                    key={comment.id}
                    className={`p-3 rounded-lg border ${
                      comment.resolved 
                        ? 'bg-muted/50 border-muted' 
                        : 'bg-card border-border'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                          {getInitials(comment.user_email || 'UN')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium truncate">
                            {comment.user_email}
                          </span>
                          <span className="text-xs text-muted-foreground whitespace-nowrap">
                            {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
                          </span>
                        </div>
                        <p className={`text-sm mt-1 ${comment.resolved ? 'text-muted-foreground line-through' : ''}`}>
                          {comment.content}
                        </p>
                        {comment.resolved && (
                          <Badge variant="secondary" className="mt-2 text-xs">
                            <Check className="h-3 w-3 mr-1" />
                            Resolved
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex justify-end mt-2 gap-2">
                      {comment.resolved ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleResolveComment(comment.id, false)}
                          className="text-xs h-7"
                        >
                          <X className="h-3 w-3 mr-1" />
                          Reopen
                        </Button>
                      ) : (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleResolveComment(comment.id, true)}
                          className="text-xs h-7 text-green-600 hover:text-green-700"
                        >
                          <Check className="h-3 w-3 mr-1" />
                          Resolve
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>

          {/* New comment input */}
          <div className="border-t pt-4">
            <div className="flex gap-2">
              <Textarea
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[80px] resize-none"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.metaKey) {
                    handleSubmitComment();
                  }
                }}
              />
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-xs text-muted-foreground">
                Press ⌘+Enter to send
              </span>
              <Button 
                onClick={handleSubmitComment} 
                disabled={!newComment.trim() || isSubmitting}
                size="sm"
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Send
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
