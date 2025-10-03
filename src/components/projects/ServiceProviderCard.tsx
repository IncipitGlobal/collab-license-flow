import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import {
  Plus,
  MessageSquare,
  Mail,
  Eye,
  Calendar,
  Share2,
  Trash2,
  Building2,
  Send,
  Search
} from 'lucide-react';
import { TeamMemberActions } from './TeamMemberActions';

interface ServiceProvider {
  id: number;
  name: string;
  company: string;
  service: string;
  email: string;
  status: string;
  avatar: string;
}

const mockProviders: ServiceProvider[] = [
  {
    id: 1,
    name: 'Legal Corp',
    company: 'Legal Services Inc.',
    service: 'Legal Advisory',
    email: 'contact@legalcorp.com',
    status: 'Active',
    avatar: 'LC'
  },
  {
    id: 2,
    name: 'DesignPro',
    company: 'Design Studios',
    service: 'Brand Design',
    email: 'hello@designpro.com',
    status: 'Active',
    avatar: 'DP'
  }
];

export const ServiceProviderCard = () => {
  const { toast } = useToast();
  const [providers, setProviders] = useState<ServiceProvider[]>(mockProviders);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showMeetingModal, setShowMeetingModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [showBrowseModal, setShowBrowseModal] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<ServiceProvider | null>(null);

  // Form states
  const [newProvider, setNewProvider] = useState({
    name: '',
    company: '',
    service: '',
    email: ''
  });
  const [message, setMessage] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [meetingTitle, setMeetingTitle] = useState('');
  const [meetingDate, setMeetingDate] = useState('');
  const [shareDocuments, setShareDocuments] = useState('');

  const handleAddProvider = () => {
    if (!newProvider.name || !newProvider.email) {
      toast({
        title: "Error",
        description: "Please fill in required fields",
        variant: "destructive"
      });
      return;
    }

    const provider: ServiceProvider = {
      id: providers.length + 1,
      ...newProvider,
      status: 'Active',
      avatar: newProvider.name.slice(0, 2).toUpperCase()
    };

    setProviders([...providers, provider]);
    toast({
      title: "Provider Added",
      description: `${newProvider.name} has been added as a service provider`
    });
    setShowAddModal(false);
    setNewProvider({ name: '', company: '', service: '', email: '' });
  };

  const handleSendMessage = () => {
    if (!message.trim()) {
      toast({
        title: "Error",
        description: "Please enter a message",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Message Sent",
      description: `Message sent to ${selectedProvider?.name}`
    });
    setShowMessageModal(false);
    setMessage('');
  };

  const handleSendEmail = () => {
    toast({
      title: "Email Sent",
      description: `Email sent to ${selectedProvider?.email}`
    });
    setShowEmailModal(false);
    setEmailSubject('');
    setEmailBody('');
  };

  const handleScheduleMeeting = () => {
    toast({
      title: "Meeting Scheduled",
      description: `Meeting with ${selectedProvider?.name} scheduled`
    });
    setShowMeetingModal(false);
    setMeetingTitle('');
    setMeetingDate('');
  };

  const handleShareDocuments = () => {
    toast({
      title: "Documents Shared",
      description: `Documents shared with ${selectedProvider?.name}`
    });
    setShowShareModal(false);
    setShareDocuments('');
  };

  const handleRemoveProvider = () => {
    setProviders(providers.filter(p => p.id !== selectedProvider?.id));
    toast({
      title: "Provider Removed",
      description: `${selectedProvider?.name} has been removed`,
      variant: "destructive"
    });
    setShowRemoveModal(false);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Service Providers</CardTitle>
              <CardDescription>External partners and vendors</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setShowBrowseModal(true)}>
                <Search className="mr-1 h-4 w-4" />
                Browse Directory
              </Button>
              <Button size="sm" className="bg-brand-purple hover:bg-brand-dark-purple" onClick={() => setShowAddModal(true)}>
                <Plus className="mr-1 h-4 w-4" />
                Add Provider
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {providers.map((provider) => (
              <div key={provider.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-blue-100 text-blue-700">
                      <Building2 className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{provider.name}</p>
                    <p className="text-sm text-gray-500">{provider.service}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedProvider(provider);
                      setShowMessageModal(true);
                    }}
                  >
                    <MessageSquare className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedProvider(provider);
                      setShowEmailModal(true);
                    }}
                  >
                    <Mail className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedProvider(provider);
                      setShowDetailsModal(true);
                    }}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedProvider(provider);
                      setShowMeetingModal(true);
                    }}
                  >
                    <Calendar className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedProvider(provider);
                      setShowShareModal(true);
                    }}
                  >
                    <Share2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedProvider(provider);
                      setShowRemoveModal(true);
                    }}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add Provider Modal */}
      <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Service Provider</DialogTitle>
            <DialogDescription>Add a new external service provider to the project</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Provider Name *</Label>
              <Input
                placeholder="Company or individual name"
                value={newProvider.name}
                onChange={(e) => setNewProvider({ ...newProvider, name: e.target.value })}
              />
            </div>
            <div>
              <Label>Company</Label>
              <Input
                placeholder="Company name"
                value={newProvider.company}
                onChange={(e) => setNewProvider({ ...newProvider, company: e.target.value })}
              />
            </div>
            <div>
              <Label>Service Type</Label>
              <Select value={newProvider.service} onValueChange={(value) => setNewProvider({ ...newProvider, service: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select service type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Legal Advisory">Legal Advisory</SelectItem>
                  <SelectItem value="Design">Design Services</SelectItem>
                  <SelectItem value="Marketing">Marketing</SelectItem>
                  <SelectItem value="Development">Development</SelectItem>
                  <SelectItem value="Consulting">Consulting</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Email *</Label>
              <Input
                type="email"
                placeholder="provider@example.com"
                value={newProvider.email}
                onChange={(e) => setNewProvider({ ...newProvider, email: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
            <Button onClick={handleAddProvider} className="bg-brand-purple hover:bg-brand-dark-purple">
              Add Provider
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Other modals - Message, Email, Meeting, Share, Remove, Browse Directory */}
      <Dialog open={showMessageModal} onOpenChange={setShowMessageModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Message</DialogTitle>
            <DialogDescription>Send a message to {selectedProvider?.name}</DialogDescription>
          </DialogHeader>
          <Textarea
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowMessageModal(false)}>Cancel</Button>
            <Button onClick={handleSendMessage} className="bg-brand-purple hover:bg-brand-dark-purple">
              <Send className="mr-2 h-4 w-4" />
              Send
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showEmailModal} onOpenChange={setShowEmailModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Email</DialogTitle>
            <DialogDescription>Send an email to {selectedProvider?.email}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Subject</Label>
              <Input value={emailSubject} onChange={(e) => setEmailSubject(e.target.value)} />
            </div>
            <div>
              <Label>Message</Label>
              <Textarea value={emailBody} onChange={(e) => setEmailBody(e.target.value)} rows={5} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEmailModal(false)}>Cancel</Button>
            <Button onClick={handleSendEmail} className="bg-brand-purple hover:bg-brand-dark-purple">
              <Mail className="mr-2 h-4 w-4" />
              Send Email
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Provider Details</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div><strong>Name:</strong> {selectedProvider?.name}</div>
            <div><strong>Company:</strong> {selectedProvider?.company}</div>
            <div><strong>Service:</strong> {selectedProvider?.service}</div>
            <div><strong>Email:</strong> {selectedProvider?.email}</div>
            <div><strong>Status:</strong> <Badge>{selectedProvider?.status}</Badge></div>
          </div>
          <DialogFooter>
            <Button onClick={() => setShowDetailsModal(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showMeetingModal} onOpenChange={setShowMeetingModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule Meeting</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Meeting Title</Label>
              <Input value={meetingTitle} onChange={(e) => setMeetingTitle(e.target.value)} />
            </div>
            <div>
              <Label>Date & Time</Label>
              <Input type="datetime-local" value={meetingDate} onChange={(e) => setMeetingDate(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowMeetingModal(false)}>Cancel</Button>
            <Button onClick={handleScheduleMeeting} className="bg-brand-purple hover:bg-brand-dark-purple">
              <Calendar className="mr-2 h-4 w-4" />
              Schedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showShareModal} onOpenChange={setShowShareModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Share Documents</DialogTitle>
          </DialogHeader>
          <Textarea
            placeholder="List documents to share..."
            value={shareDocuments}
            onChange={(e) => setShareDocuments(e.target.value)}
            rows={4}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowShareModal(false)}>Cancel</Button>
            <Button onClick={handleShareDocuments} className="bg-brand-purple hover:bg-brand-dark-purple">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showRemoveModal} onOpenChange={setShowRemoveModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remove Provider</DialogTitle>
            <DialogDescription>
              Are you sure you want to remove {selectedProvider?.name}?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRemoveModal(false)}>Cancel</Button>
            <Button onClick={handleRemoveProvider} variant="destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Remove
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showBrowseModal} onOpenChange={setShowBrowseModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Browse Provider Directory</DialogTitle>
            <DialogDescription>Find and add service providers from our directory</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <Input placeholder="Search providers..." />
            <div className="max-h-[400px] overflow-y-auto space-y-2">
              {['Legal Services Pro', 'Creative Design Hub', 'Tech Solutions Inc.'].map((name, i) => (
                <div key={i} className="p-3 border rounded-lg flex justify-between items-center">
                  <div>
                    <p className="font-medium">{name}</p>
                    <p className="text-sm text-gray-500">Professional Services</p>
                  </div>
                  <Button size="sm" variant="outline">Add</Button>
                </div>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => setShowBrowseModal(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
