import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { MessageSquare, Send, Check, X, Loader2, AtSign } from 'lucide-react';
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

interface Participant {
  id: string;
  email: string;
  role: string;
}

interface StepCommentsProps {
  draftId: string;
  stepNumber: number;
  stepName: string;
  draftTitle?: string;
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
  draftTitle = 'SLA Agreement',
}) => {
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [showMentionPopover, setShowMentionPopover] = useState(false);
  const [mentionFilter, setMentionFilter] = useState('');
  const [cursorPosition, setCursorPosition] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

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

  // Fetch participants for @mentions
  const fetchParticipants = useCallback(async () => {
    if (!draftId) return;

    try {
      const { data, error } = await supabase
        .from('sla_draft_participants')
        .select('id, email, role')
        .eq('draft_id', draftId)
        .eq('invitation_status', 'accepted');

      if (error) throw error;
      setParticipants(data || []);
    } catch (error) {
      console.error('Error fetching participants:', error);
    }
  }, [draftId]);

  useEffect(() => {
    if (isOpen) {
      fetchComments();
      fetchParticipants();
    }
  }, [draftId, stepNumber, isOpen, fetchParticipants]);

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

  // Parse @mentions from comment text
  const parseMentions = (text: string): string[] => {
    const mentionRegex = /@(\S+@\S+\.\S+)/g;
    const mentions: string[] = [];
    let match;
    while ((match = mentionRegex.exec(text)) !== null) {
      mentions.push(match[1]);
    }
    return mentions;
  };

  // Send mention notifications
  const sendMentionNotifications = async (commentText: string) => {
    const mentions = parseMentions(commentText);
    if (mentions.length === 0 || !user) return;

    const validMentions = mentions.filter((email) =>
      participants.some((p) => p.email === email)
    );

    for (const email of validMentions) {
      try {
        await supabase.functions.invoke('send-mention-notification', {
          body: {
            mentionedEmail: email,
            mentionerName: user.email,
            draftTitle: draftTitle,
            stepName: stepName,
            commentContent: commentText,
            draftUrl: window.location.href,
          },
        });
      } catch (error) {
        console.error('Error sending mention notification:', error);
      }
    }
  };

  // Handle @mention input
  const handleCommentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    const position = e.target.selectionStart;
    setNewComment(value);
    setCursorPosition(position);

    // Check if user is typing a mention
    const textBeforeCursor = value.slice(0, position);
    const lastAtIndex = textBeforeCursor.lastIndexOf('@');

    if (lastAtIndex !== -1) {
      const textAfterAt = textBeforeCursor.slice(lastAtIndex + 1);
      // Show popover if no space after @
      if (!textAfterAt.includes(' ')) {
        setMentionFilter(textAfterAt.toLowerCase());
        setShowMentionPopover(true);
        return;
      }
    }
    setShowMentionPopover(false);
  };

  // Insert mention
  const insertMention = (email: string) => {
    const textBeforeCursor = newComment.slice(0, cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf('@');
    const textAfterCursor = newComment.slice(cursorPosition);

    const newText = 
      newComment.slice(0, lastAtIndex) + 
      `@${email} ` + 
      textAfterCursor;

    setNewComment(newText);
    setShowMentionPopover(false);

    // Focus back on textarea
    setTimeout(() => {
      textareaRef.current?.focus();
    }, 0);
  };

  // Filter participants for mention suggestions
  const filteredParticipants = participants.filter(
    (p) =>
      p.email.toLowerCase().includes(mentionFilter) &&
      p.email !== user?.email
  );

  // Render comment content with highlighted mentions
  const renderCommentContent = (content: string, isResolved: boolean) => {
    const mentionRegex = /@(\S+@\S+\.\S+)/g;
    const parts = content.split(mentionRegex);

    return (
      <p className={`text-sm mt-1 ${isResolved ? 'text-muted-foreground line-through' : ''}`}>
        {parts.map((part, index) => {
          if (index % 2 === 1) {
            // This is a mentioned email
            return (
              <span
                key={index}
                className="bg-primary/10 text-primary px-1 rounded font-medium"
              >
                @{part}
              </span>
            );
          }
          return part;
        })}
      </p>
    );
  };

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

      // Send mention notifications
      await sendMentionNotifications(newComment.trim());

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
                        {renderCommentContent(comment.content, comment.resolved)}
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
            <div className="relative">
              <Popover open={showMentionPopover && filteredParticipants.length > 0}>
                <PopoverTrigger asChild>
                  <div className="w-full">
                    <Textarea
                      ref={textareaRef}
                      placeholder="Add a comment... Use @ to mention collaborators"
                      value={newComment}
                      onChange={handleCommentChange}
                      className="min-h-[80px] resize-none"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && e.metaKey) {
                          e.preventDefault();
                          handleSubmitComment();
                        }
                        if (e.key === 'Escape') {
                          setShowMentionPopover(false);
                        }
                      }}
                    />
                  </div>
                </PopoverTrigger>
                <PopoverContent 
                  className="w-[250px] p-0" 
                  align="start"
                  onOpenAutoFocus={(e) => e.preventDefault()}
                >
                  <div className="p-2">
                    <div className="flex items-center gap-2 px-2 py-1.5 text-xs text-muted-foreground border-b mb-1">
                      <AtSign className="h-3 w-3" />
                      <span>Mention a collaborator</span>
                    </div>
                    {filteredParticipants.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => insertMention(p.email)}
                        className="w-full flex items-center gap-2 p-2 text-sm hover:bg-accent rounded-md transition-colors text-left"
                      >
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                            {getInitials(p.email)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="truncate font-medium">{p.email}</p>
                          <p className="text-xs text-muted-foreground capitalize">{p.role}</p>
                        </div>
                      </button>
                    ))}
                    {filteredParticipants.length === 0 && mentionFilter && (
                      <p className="text-sm text-muted-foreground p-2">
                        No collaborators found
                      </p>
                    )}
                  </div>
                </PopoverContent>
              </Popover>
            </div>
            <div className="flex justify-between items-center mt-2">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>⌘+Enter to send</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <AtSign className="h-3 w-3" />
                  to mention
                </span>
              </div>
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
