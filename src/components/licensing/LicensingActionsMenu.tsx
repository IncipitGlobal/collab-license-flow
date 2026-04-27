import React, { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import {
  MoreHorizontal,
  Eye,
  Edit,
  Copy,
  Share2,
  Archive,
  Trash2,
  FileText,
  Download,
  Send,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react';

interface LicensingActionsMenuProps {
  item: any;
  type: 'agreement' | 'contract';
}

export const LicensingActionsMenu = ({ item, type }: LicensingActionsMenuProps) => {
  const { toast } = useToast();
  const [showShareModal, setShowShareModal] = useState(false);
  const [showRenameModal, setShowRenameModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [shareName, setShareName] = useState('');
  const [shareEmail, setShareEmail] = useState('');
  const [shareMessage, setShareMessage] = useState('');
  const [newName, setNewName] = useState(item.title);

  const handleView = () => {
    toast({
      title: "Opening Document",
      description: `Viewing ${item.title}...`
    });
  };

  const handleEdit = () => {
    toast({
      title: "Edit Mode",
      description: `Editing ${item.title}...`
    });
  };

  const handleDuplicate = () => {
    toast({
      title: "Document Duplicated",
      description: `Created a copy of ${item.title}`
    });
  };

  const handleDownload = () => {
    toast({
      title: "Downloading",
      description: `${item.title} is being downloaded...`
    });
  };

  const handleSendForReview = () => {
    toast({
      title: "Sent for Review",
      description: `${item.title} has been sent for review.`
    });
  };

  const handleArchive = () => {
    toast({
      title: "Archived",
      description: `${item.title} has been archived.`
    });
  };

  const handleShare = () => {
    if (!shareEmail) {
      toast({
        title: "Error",
        description: "Please enter an email address",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Shared Successfully",
      description: `${item.title} has been shared with ${shareEmail}`
    });
    setShowShareModal(false);
    setShareName('');
    setShareEmail('');
    setShareMessage('');
  };

  const handleRename = () => {
    if (!newName.trim()) {
      toast({
        title: "Error",
        description: "Please enter a valid name",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Renamed Successfully",
      description: `Document renamed to "${newName}"`
    });
    setShowRenameModal(false);
  };

  const handleDelete = () => {
    toast({
      title: "Deleted",
      description: `${item.title} has been deleted.`,
      variant: "destructive"
    });
    setShowDeleteModal(false);
  };

  const handleApprove = () => {
    toast({
      title: "Approved",
      description: `${item.title} has been approved.`
    });
  };

  const handleReject = () => {
    toast({
      title: "Rejected",
      description: `${item.title} has been rejected.`
    });
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem onClick={handleView}>
            <Eye className="mr-2 h-4 w-4" />
            View
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleEdit}>
            <Edit className="mr-2 h-4 w-4" />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleDownload}>
            <Download className="mr-2 h-4 w-4" />
            Download
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleDuplicate}>
            <Copy className="mr-2 h-4 w-4" />
            Duplicate
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setShowShareModal(true)}>
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          {item.status === 'In Review' && (
            <>
              <DropdownMenuItem onClick={handleApprove}>
                <CheckCircle className="mr-2 h-4 w-4 text-success" />
                Approve
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleReject}>
                <XCircle className="mr-2 h-4 w-4 text-destructive" />
                Reject
              </DropdownMenuItem>
              <DropdownMenuSeparator />
            </>
          )}
          <DropdownMenuItem onClick={handleSendForReview}>
            <Send className="mr-2 h-4 w-4" />
            Send for Review
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setShowRenameModal(true)}>
            <FileText className="mr-2 h-4 w-4" />
            Rename
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleArchive}>
            <Archive className="mr-2 h-4 w-4" />
            Archive
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setShowDeleteModal(true)} className="text-destructive">
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Share Modal */}
      <Dialog open={showShareModal} onOpenChange={setShowShareModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Share {type === 'agreement' ? 'Agreement' : 'Contract'}</DialogTitle>
            <DialogDescription>
              Share {item.title} with team members or external partners
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="shareName">Recipient Name</Label>
              <Input
                id="shareName"
                placeholder="Enter recipient name"
                value={shareName}
                onChange={(e) => setShareName(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="shareEmail">Recipient Email *</Label>
              <Input
                id="shareEmail"
                type="email"
                placeholder="recipient@example.com"
                value={shareEmail}
                onChange={(e) => setShareEmail(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="shareMessage">Message (Optional)</Label>
              <Textarea
                id="shareMessage"
                placeholder="Add a message..."
                value={shareMessage}
                onChange={(e) => setShareMessage(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowShareModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleShare} className="bg-brand-purple hover:bg-brand-dark-purple">
              <Send className="mr-2 h-4 w-4" />
              Share
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Rename Modal */}
      <Dialog open={showRenameModal} onOpenChange={setShowRenameModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename {type === 'agreement' ? 'Agreement' : 'Contract'}</DialogTitle>
            <DialogDescription>
              Enter a new name for this document
            </DialogDescription>
          </DialogHeader>
          <div>
            <Label htmlFor="newName">New Name</Label>
            <Input
              id="newName"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Enter new name"
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRenameModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleRename} className="bg-brand-purple hover:bg-brand-dark-purple">
              Rename
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete {type === 'agreement' ? 'Agreement' : 'Contract'}</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{item.title}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleDelete} variant="destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
