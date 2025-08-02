import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
  CardDescription,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  Save, 
  Download, 
  Users, 
  History, 
  CheckSquare, 
  Settings,
  FileSearch,
  Copy,
  Sparkles,
  Wand,
  FileSymlink,
  ArrowLeft,
  Eye,
  Plus,
  UserPlus,
  PenTool,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { ClauseLibrary } from '@/components/agreements/ClauseLibrary';
import { CollaborativeEditor } from '@/components/agreements/CollaborativeEditor';
import { useToast } from '@/hooks/use-toast';
import { AIAssistant } from '@/components/agreements/AIAssistant';
import { getTemplateById } from '@/components/agreements/AgreementTemplates';
import { VersionHistory } from '@/components/agreements/VersionHistory';
import { ReviewPanel } from '@/components/agreements/ReviewPanel';
import { DocumentPreview } from '@/components/agreements/DocumentPreview';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DigitalSignature } from '@/components/shared/DigitalSignature';

// Add Users Dialog Component
const AddUsersDialog = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [email, setEmail] = useState('');
  const [permission, setPermission] = useState('edit');
  const { toast } = useToast();
  
  const [collaborators, setCollaborators] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', avatar: '', initials: 'JD', permission: 'edit', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', avatar: '', initials: 'JS', permission: 'view', status: 'active' },
  ]);

  const handleAddUser = () => {
    if (email) {
      const newUser = {
        id: Date.now(),
        name: email.split('@')[0],
        email,
        avatar: '',
        initials: email.substring(0, 2).toUpperCase(),
        permission,
        status: 'pending'
      };
      setCollaborators([...collaborators, newUser]);
      setEmail('');
      toast({
        title: "User invited",
        description: `Invitation sent to ${email}`,
      });
    }
  };

  const removeUser = (userId: number) => {
    setCollaborators(collaborators.filter(user => user.id !== userId));
    toast({
      title: "User removed",
      description: "User has been removed from the document",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Manage Document Access</DialogTitle>
          <DialogDescription>
            Add collaborators to work together on this document
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Add new user */}
          <div className="space-y-3">
            <div className="flex gap-2">
              <Input
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
              />
              <select 
                value={permission}
                onChange={(e) => setPermission(e.target.value)}
                className="px-3 py-2 border rounded-md text-sm"
              >
                <option value="edit">Can edit</option>
                <option value="view">Can view</option>
                <option value="comment">Can comment</option>
              </select>
            </div>
            <Button 
              onClick={handleAddUser}
              className="w-full bg-brand-purple hover:bg-brand-dark-purple"
              disabled={!email}
            >
              <UserPlus size={16} className="mr-2" />
              Send Invitation
            </Button>
          </div>

          {/* Current collaborators */}
          <div className="space-y-2">
            <h4 className="font-medium text-sm">Current Collaborators</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {collaborators.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-2 border rounded-md">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback className="text-xs">{user.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={user.status === 'active' ? 'default' : 'secondary'} className="text-xs">
                      {user.permission}
                    </Badge>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => removeUser(user.id)}
                      className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                    >
                      ×
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const AgreementEditor = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const queryParams = new URLSearchParams(location.search);
  const documentId = id || queryParams.get('id');
  const documentType = queryParams.get('type') || 'agreement';
  const templateId = queryParams.get('template');
  const [documentName, setDocumentName] = useState(documentType === 'contract' ? 'New Contract' : 'New Agreement');
  const [activeTab, setActiveTab] = useState('editor');
  const [showAI, setShowAI] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showAddUsers, setShowAddUsers] = useState(false);
  const { toast } = useToast();
  const [documentContent, setDocumentContent] = useState('');
  const [showDigitalSignature, setShowDigitalSignature] = useState(false);

  // Get content from template, navigation state, or use default
  const getInitialContent = () => {
    // Check if template content was passed via navigation state
    if (location.state?.templateContent) {
      return location.state.templateContent;
    }
    
    if (templateId) {
      const template = getTemplateById(templateId);
      if (template) {
        return template.content;
      }
    }
    
    if (documentId) {
      return `${documentType.toUpperCase()} DOCUMENT

THIS ${documentType.toUpperCase()} is made and entered into as of June 15, 2025, by and between ABC Corp. ("First Party"), and XYZ Inc. ("Second Party").

WHEREAS, First Party is the owner of certain intellectual property described as: Brand assets and related materials;

WHEREAS, Second Party desires to use such intellectual property for the purpose of: commercial distribution;

NOW, THEREFORE, in consideration of the mutual covenants and agreements set forth herein, the parties agree as follows:

1. GRANT OF RIGHTS

1.1 Grant. Subject to the terms and conditions of this Agreement, First Party hereby grants to Second Party a non-exclusive license to use the Licensed Content for the purpose set forth above.

1.2 Territory. The territory for this license shall be worldwide.

1.3 Term. The term of this Agreement shall be for 2 years and 0 months, commencing on July 1, 2025.

2. PAYMENTS

2.1 Fee Structure. Second Party shall pay First Party according to the following schedule: $50,000, payable as follows: $25,000 upon execution and $25,000 within 90 days.

2.2 "Net Receipts" shall mean all amounts actually received by Second Party from the exploitation of the Licensed Content, less any applicable taxes, distribution fees, and third-party payment processing fees.`;
    }
    
    return '';
  };

  // Set document name based on template, navigation state, or ID
  useEffect(() => {
    // Check if template name was passed via navigation state
    if (location.state?.templateName) {
      setDocumentName(location.state.templateName);
      setDocumentContent(location.state.templateContent || '');
      
      toast({
        title: "Template Applied",
        description: `${location.state.templateName} has been loaded in the editor`,
      });
      return;
    }
    
    if (templateId) {
      const template = getTemplateById(templateId);
      if (template) {
        setDocumentName(template.name);
        setDocumentContent(template.content);
        
        // Show toast for template selection
        toast({
          title: "Template Applied",
          description: `${template.name} has been loaded in the editor`,
        });
        return;
      }
    }
    
    if (documentId) {
      // In a real app, you would fetch the document details here
      setDocumentName(documentId === 'agr-001' 
        ? 'Sports Brand Licensing' 
        : documentId === 'agr-002'
          ? 'Character Licensing for Toys'
          : documentId === 'agr-003'
            ? 'Music Distribution Rights'
            : documentId === 'cont-001'
              ? 'Service Agreement'
              : documentId === 'cont-002'
                ? 'Supply Chain Contract'
                : documentId === 'cont-003'
                  ? 'Non-Disclosure Agreement'
                  : documentId === 'cont-004'
                    ? 'Employment Contract'
                    : `Untitled ${documentType === 'contract' ? 'Contract' : 'Agreement'}`);
    }
    
    // Initialize document content if not set by template
    if (documentContent === '') {
      setDocumentContent(getInitialContent());
    }
  }, [documentId, documentType, templateId, location.state]);

  const handleInsertClause = (clause: string) => {
    toast({
      title: "Clause inserted",
      description: "The selected clause has been inserted into the document.",
    });
  };

  const handleSave = () => {
    toast({
      title: `${documentType === 'contract' ? 'Contract' : 'Agreement'} saved`,
      description: "All changes have been saved successfully.",
    });
    
    // For new documents, redirect to the repository after saving
    if (!documentId) {
      setTimeout(() => {
        navigate(documentType === 'contract' ? '/contracts/repository' : '/agreements/repository');
      }, 1500);
    }
  };

  const toggleAIAssistant = () => {
    setShowAI(!showAI);
    if (!showAI) {
      toast({
        title: "AI Assistant activated",
        description: "The assistant is analyzing your document...",
      });
    }
  };
  
  const handleBrowseTemplates = () => {
    navigate('/agreements/templates');
  };
  
  const handleBackToRepository = () => {
    navigate(documentType === 'contract' ? '/contracts/repository' : '/agreements/repository');
  };
  
  const handleContentChange = (newContent: string) => {
    setDocumentContent(newContent);
  };

  // New handler functions for the enhanced buttons
  const handleExport = () => {
    // Create a simple text export of the document
    const exportContent = `${documentName}\n\nLast edited: ${new Date().toLocaleString()}\n\n${documentContent}`;
    const blob = new Blob([exportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${documentName.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Document exported",
      description: "Your document has been exported successfully.",
    });
  };

  const handleDuplicate = () => {
    // Navigate to a new document with the same content
    const newDocumentId = `agr-${Math.random().toString(36).substr(2, 9)}`;
    navigate(`/agreements/editor?id=${newDocumentId}&template=duplicate`, {
      state: { 
        duplicatedContent: documentContent,
        originalName: documentName 
      }
    });
    
    toast({
      title: "Document duplicated",
      description: `A copy of "${documentName}" has been created.`,
    });
  };

  const handleShare = () => {
    // Create a shareable link (mock implementation)
    const shareableLink = `${window.location.origin}/agreements/editor?id=${documentId}&view=readonly`;
    
    // Copy to clipboard
    navigator.clipboard.writeText(shareableLink).then(() => {
      toast({
        title: "Shareable link copied",
        description: "The document link has been copied to your clipboard.",
      });
    }).catch(() => {
      toast({
        title: "Share link ready",
        description: `Share this link: ${shareableLink}`,
      });
    });
  };

  const handlePreview = () => {
    setShowPreview(!showPreview);
    
    toast({
      title: showPreview ? "Preview closed" : "Preview opened",
      description: showPreview ? "Returning to editor mode" : "Document preview is now active",
    });
  };

  return (
    <Layout>
      <div className="w-full transition-all duration-300">
        <div className="flex flex-col gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="gap-2 text-gray-500"
              onClick={handleBackToRepository}
            >
              <ArrowLeft size={16} />
              <span>Back to {documentType === 'contract' ? 'Contracts' : 'Agreements'}</span>
            </Button>
          </div>
          
          <div className="flex justify-between items-center flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-brand-purple/10 rounded-md">
                <FileText size={24} className="text-brand-purple" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">{documentName}</h1>
                <p className="text-sm text-gray-500">Last edited 10 minutes ago</p>
              </div>
              {/* Collaborators avatars */}
              <div className="flex items-center gap-1 ml-4">
                <Avatar className="h-8 w-8 border-2 border-white">
                  <AvatarFallback className="text-xs bg-blue-500 text-white">JD</AvatarFallback>
                </Avatar>
                <Avatar className="h-8 w-8 border-2 border-white -ml-2">
                  <AvatarFallback className="text-xs bg-green-500 text-white">JS</AvatarFallback>
                </Avatar>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-8 w-8 p-0 rounded-full border-2 border-dashed"
                  onClick={() => setShowAddUsers(true)}
                >
                  <Plus size={14} />
                </Button>
                <Badge variant="secondary" className="ml-2 text-xs">2 Active</Badge>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant="outline"
                size="sm"
                className="gap-1"
                onClick={handleBrowseTemplates}
              >
                <FileSymlink size={16} className="mr-1" />
                <span className="hidden sm:inline">Templates</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="gap-1"
                onClick={toggleAIAssistant}
              >
                <Sparkles size={16} className={showAI ? "text-brand-purple" : ""} />
                AI Assistant
                {showAI && <Badge variant="secondary" className="h-5 ml-1">Active</Badge>}
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleExport}
              >
                <Download size={16} className="mr-2" />
                Export
              </Button>
              <Button 
                size="sm"
                className="bg-brand-purple hover:bg-brand-dark-purple" 
                onClick={handleSave}
              >
                <Save size={16} className="mr-2" />
                Save
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 w-full">
          <Card className="shadow-sm w-full">
            <Tabs 
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <div className="flex justify-between items-center px-4 pt-2 flex-wrap gap-2">
                <TabsList className="grid grid-cols-2 sm:grid-cols-4">
                  <TabsTrigger value="editor" className="gap-2">
                    <FileText size={14} />
                    <span className="hidden sm:inline">Editor</span>
                  </TabsTrigger>
                  <TabsTrigger value="review" className="gap-2">
                    <CheckSquare size={14} />
                    <span className="hidden sm:inline">Review</span>
                  </TabsTrigger>
                  <TabsTrigger value="history" className="gap-2">
                    <History size={14} />
                    <span className="hidden sm:inline">Version History</span>
                  </TabsTrigger>
                  <TabsTrigger value="settings" className="gap-2">
                    <Settings size={14} />
                    <span className="hidden sm:inline">Settings</span>
                  </TabsTrigger>
                </TabsList>

                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="gap-1 h-8"
                    onClick={handleDuplicate}
                  >
                    <Copy size={14} />
                    <span className="hidden sm:inline">Duplicate</span>
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="gap-1 h-8"
                    onClick={handleShare}
                  >
                    <Users size={14} />
                    <span className="hidden sm:inline">Share</span>
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className={`gap-1 h-8 ${showPreview ? 'bg-brand-purple/10 text-brand-purple' : ''}`}
                    onClick={handlePreview}
                  >
                    <Eye size={14} />
                    <span className="hidden sm:inline">Preview</span>
                  </Button>
                </div>
              </div>

              {/* Show preview overlay when preview mode is active */}
              {showPreview && (
                <div className="absolute inset-0 z-10 bg-white border-2 border-brand-purple rounded-lg m-4 overflow-hidden">
                  <div className="flex justify-between items-center p-4 border-b bg-gray-50">
                    <h3 className="text-lg font-semibold">Document Preview</h3>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={handlePreview}
                    >
                      <ArrowLeft size={16} className="mr-2" />
                      Back to Editor
                    </Button>
                  </div>
                  <ScrollArea className="h-[600px] p-6">
                    <div className="prose max-w-none">
                      <h1 className="text-2xl font-bold mb-4">{documentName}</h1>
                      <div className="text-sm text-gray-500 mb-6">
                        Generated on {new Date().toLocaleDateString()}
                      </div>
                      <div className="bg-white border rounded-lg p-6 shadow-sm">
                        <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-800">
                          {documentContent}
                        </pre>
                      </div>
                      
                      {/* Digital Signature Section in Preview */}
                      <div className="mt-8 p-4 border-t">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="text-lg font-semibold">Digital Signatures</h3>
                          <Button
                            onClick={() => setShowDigitalSignature(true)}
                            className="bg-brand-purple hover:bg-brand-dark-purple"
                          >
                            <PenTool size={16} className="mr-2" />
                            Sign Document
                          </Button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-3 border rounded-lg">
                            <p className="font-medium">John Doe</p>
                            <p className="text-sm text-green-600">✓ Signed on {new Date().toLocaleDateString()}</p>
                          </div>
                          <div className="p-3 border rounded-lg">
                            <p className="font-medium">Jane Smith</p>
                            <p className="text-sm text-orange-600">⏳ Pending signature</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollArea>
                </div>
              )}

              <TabsContent value="editor" className="mt-0 px-0 pt-0 pb-0">
                <div className="grid grid-cols-1 gap-0 lg:gap-4">
                  <div className="w-full">
                    <CollaborativeEditor 
                      initialContent={documentContent}
                      documentId={documentId || undefined}
                      documentName={documentName}
                      onContentChange={handleContentChange}
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="review">
                <Card className="border-0 shadow-none">
                  <CardHeader>
                    <CardTitle>Document Review</CardTitle>
                    <CardDescription>Review and annotate the document with comments and suggestions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ReviewPanel documentContent={documentContent} documentId={documentId} />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="history">
                <Card className="border-0 shadow-none">
                  <CardHeader>
                    <CardTitle>Version History</CardTitle>
                    <CardDescription>View and compare previous versions of this document</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <VersionHistory />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="settings">
                <Card className="border-0 shadow-none">
                  <CardHeader>
                    <CardTitle>Document Settings</CardTitle>
                    <CardDescription>Manage document properties and configuration</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Document Name</label>
                      <Input 
                        value={documentName}
                        onChange={(e) => setDocumentName(e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium">Document Type</label>
                      <div className="flex mt-1 space-x-2">
                        <Button 
                          variant={documentType === 'agreement' ? "default" : "outline"} 
                          size="sm"
                          className={documentType === 'agreement' ? "bg-brand-purple hover:bg-brand-dark-purple" : ""}
                          onClick={() => navigate('/agreements/editor')}
                        >
                          Agreement
                        </Button>
                        <Button 
                          variant={documentType === 'contract' ? "default" : "outline"}
                          size="sm"
                          className={documentType === 'contract' ? "bg-brand-purple hover:bg-brand-dark-purple" : ""}
                          onClick={() => navigate('/contracts/editor?type=contract')}
                        >
                          Contract
                        </Button>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium">Privacy Settings</label>
                      <div className="flex items-center mt-1 space-x-2">
                        <input type="radio" id="private" name="privacy" defaultChecked />
                        <label htmlFor="private" className="text-sm">Private</label>
                        <input type="radio" id="shared" name="privacy" className="ml-4" />
                        <label htmlFor="shared" className="text-sm">Shared with team</label>
                      </div>
                    </div>
                    
                    <Button className="mt-2 bg-brand-purple hover:bg-brand-dark-purple">
                      Save Settings
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
            
            {activeTab === "editor" && !showPreview && (
              <CardFooter className="justify-between py-3 border-t">
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowDigitalSignature(true)}
                  >
                    <PenTool size={16} className="mr-2" />
                    Digital Signature
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Sheet>
                    <SheetTrigger asChild>
                      <Button variant="outline">
                        <Eye size={16} className="mr-2" />
                        Quick Preview
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-full sm:w-3/4 sm:max-w-md overflow-y-auto">
                      <DocumentPreview content={documentContent} documentName={documentName} />
                    </SheetContent>
                  </Sheet>
                  <Button onClick={handleSave} className="bg-brand-purple hover:bg-brand-dark-purple">
                    <Save size={16} className="mr-2" />
                    Save Changes
                  </Button>
                </div>
              </CardFooter>
            )}
          </Card>
        </div>

        {/* Display AI Assistant if active */}
        {showAI && (
          <div className="mt-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles size={18} className="text-brand-purple" />
                  AI Assistant
                </CardTitle>
                <CardDescription>
                  Get recommendations and improvements for your document
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AIAssistant documentType={documentType} />
              </CardContent>
            </Card>
          </div>
        )}

        {/* Add Users Dialog */}
        <AddUsersDialog 
          isOpen={showAddUsers} 
          onClose={() => setShowAddUsers(false)} 
        />

        {/* Digital Signature Dialog */}
        <DigitalSignature
          documentId={documentId || 'new-document'}
          documentName={documentName}
          isOpen={showDigitalSignature}
          onClose={() => setShowDigitalSignature(false)}
          onSignatureComplete={(signature) => {
            console.log('Signature completed:', signature);
            // Handle signature completion
          }}
        />
      </div>
    </Layout>
  );
};

export default AgreementEditor;
