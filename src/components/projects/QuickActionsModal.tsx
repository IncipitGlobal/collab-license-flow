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
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  FileText, 
  MessageSquare, 
  Mail, 
  Upload, 
  BellRing,
  Calendar,
  Send,
  Paperclip,
  Users,
  Clock,
  AlertCircle
} from 'lucide-react';

interface QuickActionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  action: 'agreement' | 'message' | 'email' | 'upload' | 'reminder' | null;
  projectTitle: string;
}

export const QuickActionsModal: React.FC<QuickActionsModalProps> = ({
  isOpen,
  onClose,
  action,
  projectTitle,
}) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    recipient: '',
    subject: '',
    priority: 'medium',
    dueDate: '',
    reminderType: 'task',
    agreementType: 'licensing'
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      let successMessage = '';
      
      switch (action) {
        case 'agreement':
          successMessage = `Agreement "${formData.title}" created successfully`;
          window.location.href = '/agreements/editor';
          break;
        case 'message':
          successMessage = `Message sent to team members`;
          break;
        case 'email':
          successMessage = `Email sent to ${formData.recipient}`;
          break;
        case 'upload':
          successMessage = `Document uploaded successfully`;
          break;
        case 'reminder':
          successMessage = `Reminder set for ${formData.dueDate}`;
          break;
      }
      
      toast({
        title: "Success!",
        description: successMessage,
      });
      
      setIsLoading(false);
      onClose();
      resetForm();
    }, 1500);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      recipient: '',
      subject: '',
      priority: 'medium',
      dueDate: '',
      reminderType: 'task',
      agreementType: 'licensing'
    });
  };

  const getModalConfig = () => {
    switch (action) {
      case 'agreement':
        return {
          title: 'Create Agreement',
          icon: FileText,
          description: 'Start a new agreement document'
        };
      case 'message':
        return {
          title: 'Send Message',
          icon: MessageSquare,
          description: 'Send a message to project team'
        };
      case 'email':
        return {
          title: 'Send Email',
          icon: Mail,
          description: 'Compose and send email'
        };
      case 'upload':
        return {
          title: 'Upload Document',
          icon: Upload,
          description: 'Add files to project'
        };
      case 'reminder':
        return {
          title: 'Set Reminder',
          icon: BellRing,
          description: 'Create a project reminder'
        };
      default:
        return { title: '', icon: FileText, description: '' };
    }
  };

  const config = getModalConfig();

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <config.icon size={20} className="text-brand-purple" />
            {config.title}
          </DialogTitle>
          <p className="text-sm text-foreground">{config.description}</p>
        </DialogHeader>

        <div className="space-y-4">
          {/* Project Context */}
          <div className="bg-muted/40 p-3 rounded-lg">
            <p className="text-sm text-foreground">Project:</p>
            <p className="font-medium text-foreground">{projectTitle}</p>
          </div>

          {action === 'agreement' && (
            <>
              <div>
                <Label htmlFor="agreementTitle">Agreement Title *</Label>
                <Input
                  id="agreementTitle"
                  placeholder="Enter agreement title"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div>
                <Label>Agreement Type</Label>
                <Select 
                  value={formData.agreementType} 
                  onValueChange={(value) => setFormData({...formData, agreementType: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="licensing">Licensing Agreement</SelectItem>
                    <SelectItem value="service">Service Agreement</SelectItem>
                    <SelectItem value="nda">Non-Disclosure Agreement</SelectItem>
                    <SelectItem value="partnership">Partnership Agreement</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of the agreement"
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  rows={3}
                />
              </div>
            </>
          )}

          {action === 'message' && (
            <>
              <div>
                <Label htmlFor="messageSubject">Subject *</Label>
                <Input
                  id="messageSubject"
                  placeholder="Message subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="messageContent">Message *</Label>
                <Textarea
                  id="messageContent"
                  placeholder="Type your message here..."
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  rows={4}
                />
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground">
                <Users size={16} />
                <span>Will be sent to all project team members</span>
              </div>
            </>
          )}

          {action === 'email' && (
            <>
              <div>
                <Label htmlFor="emailRecipient">To *</Label>
                <Input
                  id="emailRecipient"
                  type="email"
                  placeholder="recipient@example.com"
                  value={formData.recipient}
                  onChange={(e) => setFormData({...formData, recipient: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="emailSubject">Subject *</Label>
                <Input
                  id="emailSubject"
                  placeholder="Email subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="emailContent">Message *</Label>
                <Textarea
                  id="emailContent"
                  placeholder="Compose your email..."
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  rows={4}
                />
              </div>
            </>
          )}

          {action === 'upload' && (
            <>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <Upload size={32} className="mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-foreground mb-2">Drop files here or click to browse</p>
                <Button variant="outline" size="sm">
                  <Paperclip size={16} className="mr-2" />
                  Choose Files
                </Button>
              </div>
              <div>
                <Label htmlFor="uploadDescription">Description (Optional)</Label>
                <Textarea
                  id="uploadDescription"
                  placeholder="Describe the uploaded files..."
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  rows={2}
                />
              </div>
            </>
          )}

          {action === 'reminder' && (
            <>
              <div>
                <Label htmlFor="reminderTitle">Reminder Title *</Label>
                <Input
                  id="reminderTitle"
                  placeholder="What do you want to be reminded of?"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div>
                <Label>Reminder Type</Label>
                <Select 
                  value={formData.reminderType} 
                  onValueChange={(value) => setFormData({...formData, reminderType: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="task">Task Deadline</SelectItem>
                    <SelectItem value="meeting">Meeting</SelectItem>
                    <SelectItem value="review">Document Review</SelectItem>
                    <SelectItem value="followup">Follow-up</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="dueDate">Date & Time *</Label>
                <Input
                  id="dueDate"
                  type="datetime-local"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                />
              </div>
              <div>
                <Label>Priority</Label>
                <Select 
                  value={formData.priority} 
                  onValueChange={(value) => setFormData({...formData, priority: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-success rounded-full"></div>
                        Low Priority
                      </div>
                    </SelectItem>
                    <SelectItem value="medium">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-warning rounded-full"></div>
                        Medium Priority
                      </div>
                    </SelectItem>
                    <SelectItem value="high">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-destructive rounded-full"></div>
                        High Priority
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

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
              onClick={handleSubmit}
              className="flex-1 bg-brand-purple hover:bg-brand-dark-purple"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Processing...
                </div>
              ) : (
                <>
                  {action === 'email' || action === 'message' ? (
                    <Send size={16} className="mr-2" />
                  ) : action === 'upload' ? (
                    <Upload size={16} className="mr-2" />
                  ) : action === 'reminder' ? (
                    <Calendar size={16} className="mr-2" />
                  ) : (
                    <FileText size={16} className="mr-2" />
                  )}
                  {action === 'agreement' ? 'Create Agreement' :
                   action === 'message' ? 'Send Message' :
                   action === 'email' ? 'Send Email' :
                   action === 'upload' ? 'Upload Files' :
                   action === 'reminder' ? 'Set Reminder' : 'Submit'}
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};