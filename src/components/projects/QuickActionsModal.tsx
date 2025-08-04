
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  MessageSquare, 
  Mail, 
  Upload, 
  Bell,
  Calendar,
  Send
} from 'lucide-react';

interface QuickActionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  actionType: 'agreement' | 'message' | 'email' | 'document' | 'reminder' | null;
  onActionComplete: (type: string, data: any) => void;
}

export const QuickActionsModal: React.FC<QuickActionsModalProps> = ({
  isOpen,
  onClose,
  actionType,
  onActionComplete,
}) => {
  const [formData, setFormData] = useState<any>({});
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = () => {
    switch (actionType) {
      case 'agreement':
        navigate('/agreements/editor');
        toast({
          title: "Agreement Created",
          description: "Opening agreement editor...",
        });
        break;
        
      case 'message':
        onActionComplete('message', {
          recipient: formData.recipient,
          message: formData.message,
          timestamp: new Date().toISOString(),
        });
        toast({
          title: "Message Sent",
          description: `Message sent to ${formData.recipient}`,
        });
        break;
        
      case 'email':
        const emailSubject = encodeURIComponent(formData.subject || 'Project Update');
        const emailBody = encodeURIComponent(formData.message || '');
        window.open(`mailto:${formData.recipient}?subject=${emailSubject}&body=${emailBody}`);
        toast({
          title: "Email Client Opened",
          description: "Your email client has been opened",
        });
        break;
        
      case 'document':
        // Simulate file upload
        onActionComplete('document', {
          name: formData.fileName,
          type: formData.fileType,
          uploadedAt: new Date().toISOString(),
        });
        toast({
          title: "Document Uploaded",
          description: `${formData.fileName} has been uploaded`,
        });
        break;
        
      case 'reminder':
        onActionComplete('reminder', {
          title: formData.title,
          date: formData.date,
          time: formData.time,
          createdAt: new Date().toISOString(),
        });
        toast({
          title: "Reminder Set",
          description: `Reminder set for ${formData.date} at ${formData.time}`,
        });
        break;
    }
    
    setFormData({});
    onClose();
  };

  const renderContent = () => {
    switch (actionType) {
      case 'agreement':
        return (
          <div className="space-y-4">
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-medium mb-2">Create New Agreement</h3>
              <p className="text-gray-600 mb-6">
                Start creating a new legal agreement for this project
              </p>
              <Button onClick={handleSubmit} className="px-8">
                Open Agreement Editor
              </Button>
            </div>
          </div>
        );
        
      case 'message':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Recipient</Label>
              <Input
                placeholder="Select team member..."
                value={formData.recipient || ''}
                onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Message</Label>
              <Textarea
                placeholder="Type your message..."
                value={formData.message || ''}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
              />
            </div>
            <Button onClick={handleSubmit} className="w-full gap-2">
              <Send className="w-4 h-4" />
              Send Message
            </Button>
          </div>
        );
        
      case 'email':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>To</Label>
              <Input
                type="email"
                placeholder="recipient@company.com"
                value={formData.recipient || ''}
                onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Subject</Label>
              <Input
                placeholder="Email subject..."
                value={formData.subject || ''}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Message</Label>
              <Textarea
                placeholder="Email content..."
                value={formData.message || ''}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
              />
            </div>
            <Button onClick={handleSubmit} className="w-full gap-2">
              <Mail className="w-4 h-4" />
              Send Email
            </Button>
          </div>
        );
        
      case 'document':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Document Name</Label>
              <Input
                placeholder="Document name..."
                value={formData.fileName || ''}
                onChange={(e) => setFormData({ ...formData, fileName: e.target.value })}
              />
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
              <p className="text-sm text-gray-500">PDF, DOC, DOCX up to 10MB</p>
            </div>
            <Button onClick={handleSubmit} className="w-full gap-2">
              <Upload className="w-4 h-4" />
              Upload Document
            </Button>
          </div>
        );
        
      case 'reminder':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Reminder Title</Label>
              <Input
                placeholder="What would you like to be reminded about?"
                value={formData.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date</Label>
                <Input
                  type="date"
                  value={formData.date || ''}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Time</Label>
                <Input
                  type="time"
                  value={formData.time || ''}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
            </div>
            <Button onClick={handleSubmit} className="w-full gap-2">
              <Bell className="w-4 h-4" />
              Set Reminder
            </Button>
          </div>
        );
        
      default:
        return null;
    }
  };

  const getTitle = () => {
    switch (actionType) {
      case 'agreement': return 'Create Agreement';
      case 'message': return 'Send Message';
      case 'email': return 'Send Email';
      case 'document': return 'Upload Document';
      case 'reminder': return 'Set Reminder';
      default: return 'Quick Action';
    }
  };

  const getDescription = () => {
    switch (actionType) {
      case 'agreement': return 'Create a new legal agreement for your project';
      case 'message': return 'Send a message to team members';
      case 'email': return 'Send an email to external contacts';
      case 'document': return 'Upload a document to the project';
      case 'reminder': return 'Set a reminder for important tasks';
      default: return 'Perform a quick action';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{getTitle()}</DialogTitle>
          <DialogDescription>{getDescription()}</DialogDescription>
        </DialogHeader>
        
        <div className="pt-4">
          {renderContent()}
        </div>
      </DialogContent>
    </Dialog>
  );
};
