
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Download, 
  Share, 
  FileText, 
  Clock,
  Mail,
  Users,
  Calendar,
  CheckCircle,
  AlertCircle,
  Copy,
  Eye,
  Send
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { VersionHistory } from '@/components/agreements/VersionHistory';

interface ContractActionsProps {
  contractTitle: string;
  contractContent: string;
  onExportPDF?: () => void;
  onShareForReview?: (shareData: ShareData) => void;
  onGenerateSummary?: () => void;
  onVersionHistory?: () => void;
}

interface ShareData {
  emails: string[];
  message: string;
  deadline?: string;
  permissions: 'view' | 'comment' | 'edit';
}

export const ContractActions: React.FC<ContractActionsProps> = ({
  contractTitle,
  contractContent,
  onExportPDF,
  onShareForReview,
  onGenerateSummary,
  onVersionHistory
}) => {
  const { toast } = useToast();
  const [exportDialog, setExportDialog] = useState(false);
  const [shareDialog, setShareDialog] = useState(false);
  const [summaryDialog, setSummaryDialog] = useState(false);
  const [versionDialog, setVersionDialog] = useState(false);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  
  // Share form state
  const [shareEmails, setShareEmails] = useState<string[]>(['']);
  const [shareMessage, setShareMessage] = useState('');
  const [shareDeadline, setShareDeadline] = useState('');
  const [sharePermissions, setSharePermissions] = useState<'view' | 'comment' | 'edit'>('comment');
  
  // Generated summary state
  const [generatedSummary, setGeneratedSummary] = useState('');

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      // Simulate PDF generation process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      onExportPDF?.();
      
      toast({
        title: "PDF Export Complete",
        description: `${contractTitle} has been exported successfully.`,
      });
      
      setExportDialog(false);
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "There was an error exporting your contract. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleShareForReview = async () => {
    const validEmails = shareEmails.filter(email => email.trim() !== '');
    
    if (validEmails.length === 0) {
      toast({
        title: "No Recipients",
        description: "Please add at least one email address to share the contract.",
        variant: "destructive"
      });
      return;
    }

    setIsSharing(true);
    try {
      // Simulate sharing process
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const shareData: ShareData = {
        emails: validEmails,
        message: shareMessage,
        deadline: shareDeadline,
        permissions: sharePermissions
      };
      
      onShareForReview?.(shareData);
      
      toast({
        title: "Contract Shared Successfully",
        description: `Shared with ${validEmails.length} recipient(s) for review.`,
      });
      
      // Reset form
      setShareEmails(['']);
      setShareMessage('');
      setShareDeadline('');
      setSharePermissions('comment');
      setShareDialog(false);
    } catch (error) {
      toast({
        title: "Share Failed",
        description: "There was an error sharing your contract. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSharing(false);
    }
  };

  const handleGenerateSummary = async () => {
    setIsGeneratingSummary(true);
    try {
      // Simulate AI summary generation
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const summary = `
EXECUTIVE SUMMARY
${contractTitle}

KEY TERMS:
• Contract Type: ${contractContent.includes('license') ? 'Licensing Agreement' : 'Standard Contract'}
• Parties: Multiple parties involved as specified in the agreement
• Duration: As outlined in the contract terms
• Territory: Global unless otherwise specified

FINANCIAL TERMS:
• Compensation structure defined with clear payment terms
• Royalty arrangements where applicable
• Performance milestones and criteria established

CRITICAL CLAUSES:
• Termination provisions clearly outlined
• Intellectual property rights protected
• Liability limitations in place
• Dispute resolution mechanisms defined

RECOMMENDATIONS:
• All essential legal safeguards are present
• Contract structure supports business objectives
• Consider periodic review for optimization opportunities

Generated on: ${new Date().toLocaleDateString()}
      `;
      
      setGeneratedSummary(summary);
      onGenerateSummary?.();
      
      toast({
        title: "Summary Generated",
        description: "AI-powered contract summary has been created successfully.",
      });
    } catch (error) {
      toast({
        title: "Summary Generation Failed",
        description: "There was an error generating the contract summary. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  const addEmailField = () => {
    setShareEmails([...shareEmails, '']);
  };

  const updateEmail = (index: number, value: string) => {
    const updated = [...shareEmails];
    updated[index] = value;
    setShareEmails(updated);
  };

  const removeEmail = (index: number) => {
    if (shareEmails.length > 1) {
      setShareEmails(shareEmails.filter((_, i) => i !== index));
    }
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/contracts/shared/${Date.now()}`);
    toast({
      title: "Link Copied",
      description: "Share link has been copied to your clipboard.",
    });
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Contract Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button 
            variant="outline" 
            className="w-full justify-start"
            onClick={() => setExportDialog(true)}
          >
            <Download className="mr-2 h-4 w-4" />
            Export as PDF
          </Button>
          <Button 
            variant="outline" 
            className="w-full justify-start"
            onClick={() => setShareDialog(true)}
          >
            <Share className="mr-2 h-4 w-4" />
            Share for Review
          </Button>
          <Button 
            variant="outline" 
            className="w-full justify-start"
            onClick={() => setSummaryDialog(true)}
          >
            <FileText className="mr-2 h-4 w-4" />
            Generate Summary
          </Button>
          <Button 
            variant="outline" 
            className="w-full justify-start"
            onClick={() => setVersionDialog(true)}
          >
            <Clock className="mr-2 h-4 w-4" />
            Version History
          </Button>
        </CardContent>
      </Card>

      {/* Export PDF Dialog */}
      <Dialog open={exportDialog} onOpenChange={setExportDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Download className="h-5 w-5" />
              Export Contract as PDF
            </DialogTitle>
            <DialogDescription>
              Generate a professional PDF version of your contract
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 py-4">
              <div>
                <Label>Format</Label>
                <Select defaultValue="standard">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard PDF</SelectItem>
                    <SelectItem value="legal">Legal Format</SelectItem>
                    <SelectItem value="executive">Executive Summary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Quality</Label>
                <Select defaultValue="high">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High Quality</SelectItem>
                    <SelectItem value="medium">Medium Quality</SelectItem>
                    <SelectItem value="low">Low Quality (Smaller)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="text-sm text-muted-foreground">
                Estimated file size: ~2.5 MB
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setExportDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleExportPDF} disabled={isExporting}>
                  {isExporting ? 'Exporting...' : 'Export PDF'}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Share for Review Dialog */}
      <Dialog open={shareDialog} onOpenChange={setShareDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Share className="h-5 w-5" />
              Share Contract for Review
            </DialogTitle>
            <DialogDescription>
              Send this contract to team members or stakeholders for feedback
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Recipients</Label>
              <div className="space-y-2 mt-2">
                {shareEmails.map((email, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      type="email"
                      placeholder="Enter email address"
                      value={email}
                      onChange={(e) => updateEmail(index, e.target.value)}
                      className="flex-1"
                    />
                    {shareEmails.length > 1 && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => removeEmail(index)}
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                ))}
                <Button variant="outline" size="sm" onClick={addEmailField}>
                  <Users className="mr-2 h-4 w-4" />
                  Add Recipient
                </Button>
              </div>
            </div>
            
            <div>
              <Label htmlFor="permissions">Permissions</Label>
              <Select value={sharePermissions} onValueChange={(value: any) => setSharePermissions(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="view">View Only</SelectItem>
                  <SelectItem value="comment">View & Comment</SelectItem>
                  <SelectItem value="edit">View, Comment & Edit</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="deadline">Review Deadline (Optional)</Label>
              <Input
                type="date"
                value={shareDeadline}
                onChange={(e) => setShareDeadline(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="message">Message (Optional)</Label>
              <Textarea
                id="message"
                placeholder="Add a message for reviewers..."
                value={shareMessage}
                onChange={(e) => setShareMessage(e.target.value)}
                rows={3}
              />
            </div>

            <Separator />
            
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Label>Or share via link</Label>
                <Badge variant="secondary">Secure</Badge>
              </div>
              <div className="flex gap-2">
                <Input 
                  value={`${window.location.origin}/contracts/shared/preview`}
                  readOnly 
                  className="flex-1"
                />
                <Button variant="outline" onClick={copyShareLink}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setShareDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleShareForReview} disabled={isSharing}>
                {isSharing ? (
                  <>
                    <Send className="mr-2 h-4 w-4 animate-spin" />
                    Sharing...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Share Contract
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Generate Summary Dialog */}
      <Dialog open={summaryDialog} onOpenChange={setSummaryDialog}>
        <DialogContent className="sm:max-w-[700px] max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              AI-Generated Contract Summary
            </DialogTitle>
            <DialogDescription>
              Comprehensive analysis and summary of your contract
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {!generatedSummary ? (
              <div className="text-center py-8">
                <div className="mb-4">
                  <FileText className="h-12 w-12 mx-auto text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium mb-2">Generate Contract Summary</h3>
                <p className="text-muted-foreground mb-4">
                  Our AI will analyze your contract and create a comprehensive summary including key terms, risks, and recommendations.
                </p>
                <Button onClick={handleGenerateSummary} disabled={isGeneratingSummary}>
                  {isGeneratingSummary ? (
                    <>
                      <CheckCircle className="mr-2 h-4 w-4 animate-spin" />
                      Generating Summary...
                    </>
                  ) : (
                    'Generate Summary'
                  )}
                </Button>
              </div>
            ) : (
              <ScrollArea className="h-[400px]">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <pre className="whitespace-pre-wrap text-sm">{generatedSummary}</pre>
                </div>
              </ScrollArea>
            )}
            
            {generatedSummary && (
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setSummaryDialog(false)}>
                  Close
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => navigator.clipboard.writeText(generatedSummary)}>
                    <Copy className="mr-2 h-4 w-4" />
                    Copy Summary
                  </Button>
                  <Button>
                    <Download className="mr-2 h-4 w-4" />
                    Export Summary
                  </Button>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Version History Dialog */}
      <Dialog open={versionDialog} onOpenChange={setVersionDialog}>
        <DialogContent className="sm:max-w-[800px] max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Version History
            </DialogTitle>
            <DialogDescription>
              Track all changes and revisions made to this contract
            </DialogDescription>
          </DialogHeader>
          <VersionHistory />
          <div className="flex justify-end pt-4">
            <Button variant="outline" onClick={() => setVersionDialog(false)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
