
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { 
  Save, 
  Download, 
  FileText, 
  Share, 
  Users, 
  Clock,
  Eye,
  Settings,
  History,
  Share2
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { getTemplateById } from '@/components/agreements/AgreementTemplates';

const AgreementEditor = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [documentTitle, setDocumentTitle] = useState('Untitled Agreement');
  const [documentContent, setDocumentContent] = useState('');
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [shareMethod, setShareMethod] = useState<'link' | 'email' | 'download' | null>(null);

  // Extract template parameters from URL
  const urlParams = new URLSearchParams(location.search);
  const templateId = urlParams.get('templateId');
  const templateName = urlParams.get('templateName');

  useEffect(() => {
    if (templateId) {
      const template = getTemplateById(templateId);
      if (template) {
        setDocumentTitle(decodeURIComponent(templateName || template.name));
        setDocumentContent(template.content);
        
        // Clean URL after loading content
        const newUrl = new URL(window.location.href);
        newUrl.searchParams.delete('templateId');
        newUrl.searchParams.delete('templateName');
        window.history.replaceState({}, '', newUrl.toString());
        
        toast({
          title: "Template Loaded",
          description: `${template.name} has been loaded successfully`,
        });
      }
    }
  }, [templateId, templateName, toast]);

  const handleSaveDocument = () => {
    // Simulate save functionality
    toast({
      title: "Document Saved",
      description: "Your agreement has been saved successfully",
    });
  };

  const handleDownloadDocument = () => {
    const blob = new Blob([documentContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${documentTitle.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Document Downloaded",
      description: "Your agreement has been downloaded successfully",
    });
  };

  const handleShareDocument = () => {
    setIsShareModalOpen(true);
  };

  const executeShare = async (method: 'link' | 'email' | 'download') => {
    setShareMethod(method);
    
    switch (method) {
      case 'link':
        if (navigator.share) {
          try {
            await navigator.share({
              title: documentTitle,
              text: 'Check out this agreement document',
              url: window.location.href,
            });
            toast({
              title: "Shared Successfully",
              description: "Document link has been shared",
            });
          } catch (error) {
            // Fallback to clipboard
            await navigator.clipboard.writeText(window.location.href);
            toast({
              title: "Link Copied",
              description: "Document link has been copied to clipboard",
            });
          }
        } else {
          await navigator.clipboard.writeText(window.location.href);
          toast({
            title: "Link Copied",
            description: "Document link has been copied to clipboard",
          });
        }
        break;
        
      case 'email':
        const emailSubject = encodeURIComponent(`Agreement Document: ${documentTitle}`);
        const emailBody = encodeURIComponent(`Please review the following agreement document:\n\n${documentContent.substring(0, 500)}...`);
        window.open(`mailto:?subject=${emailSubject}&body=${emailBody}`);
        toast({
          title: "Email Client Opened",
          description: "Your email client has been opened with the document content",
        });
        break;
        
      case 'download':
        handleDownloadDocument();
        break;
    }
    
    setIsShareModalOpen(false);
    setShareMethod(null);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Agreement Editor</h1>
            <p className="text-gray-600 mt-1">Create and edit your legal agreements</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <History className="w-4 h-4 mr-2" />
              Version History
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button variant="outline" size="sm">
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Editor */}
          <div className="lg:col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Document Editor
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      <Clock className="w-3 h-3 mr-1" />
                      Auto-saved 2 min ago
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Document Title
                  </label>
                  <Input
                    value={documentTitle}
                    onChange={(e) => setDocumentTitle(e.target.value)}
                    placeholder="Enter document title..."
                    className="text-lg font-semibold"
                  />
                </div>
                
                <Separator />
                
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Document Content
                  </label>
                  <Textarea
                    value={documentContent}
                    onChange={(e) => setDocumentContent(e.target.value)}
                    placeholder="Start typing your agreement content or use a template..."
                    className="min-h-[500px] font-mono text-sm leading-relaxed"
                  />
                </div>
                
                <div className="flex items-center justify-between pt-4">
                  <div className="flex items-center gap-2">
                    <Button onClick={handleSaveDocument}>
                      <Save className="w-4 h-4 mr-2" />
                      Save Document
                    </Button>
                    <Button variant="outline" onClick={handleDownloadDocument}>
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                  
                  <Button variant="outline" onClick={handleShareDocument}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Document Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Document Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Status:</span>
                  <Badge variant="outline" className="bg-green-50 text-green-700">Draft</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Words:</span>
                  <span className="font-medium">{documentContent.split(' ').filter(word => word.length > 0).length}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Characters:</span>
                  <span className="font-medium">{documentContent.length}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Created:</span>
                  <span className="font-medium">Today</span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Users className="w-4 h-4 mr-2" />
                  Add Collaborator
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <FileText className="w-4 h-4 mr-2" />
                  Insert Clause
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm" onClick={() => navigate('/agreements/templates')}>
                  <FileText className="w-4 h-4 mr-2" />
                  Browse Templates
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Share Modal */}
        <Dialog open={isShareModalOpen} onOpenChange={setIsShareModalOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Share2 className="w-5 h-5" />
                Share Document
              </DialogTitle>
              <DialogDescription>
                Choose how you'd like to share "{documentTitle}"
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 pt-4">
              <Button 
                variant="outline" 
                className="w-full justify-start gap-3 h-12"
                onClick={() => executeShare('link')}
              >
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Share className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-left">
                  <div className="font-medium">Copy Link</div>
                  <div className="text-sm text-gray-500">Share via URL</div>
                </div>
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full justify-start gap-3 h-12"
                onClick={() => executeShare('email')}
              >
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="w-4 h-4 text-green-600" />
                </div>
                <div className="text-left">
                  <div className="font-medium">Send via Email</div>
                  <div className="text-sm text-gray-500">Open email client</div>
                </div>
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full justify-start gap-3 h-12"
                onClick={() => executeShare('download')}
              >
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Download className="w-4 h-4 text-purple-600" />
                </div>
                <div className="text-left">
                  <div className="font-medium">Download & Share</div>
                  <div className="text-sm text-gray-500">Download as file</div>
                </div>
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
};

export default AgreementEditor;
