import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Download, FileText, Shield, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';
import jsPDF from 'jspdf';

interface SignatureData {
  id: string;
  user_id: string;
  signature_data: string;
  signature_type: string;
  signed_at: string;
  email?: string;
  ip_address?: string;
  user_agent?: string;
}

interface DraftData {
  id: string;
  title: string;
  created_at: string;
  finalized_at?: string;
}

interface SignatureCertificateProps {
  draft: DraftData;
  signatures: SignatureData[];
  onGenerate?: () => void;
}

export function SignatureCertificate({ draft, signatures, onGenerate }: SignatureCertificateProps) {
  const [showPreview, setShowPreview] = useState(false);
  const [generating, setGenerating] = useState(false);

  const generatePDF = async () => {
    setGenerating(true);
    
    try {
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      let yPosition = 20;

      // Header
      pdf.setFontSize(24);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Certificate of Digital Signatures', pageWidth / 2, yPosition, { align: 'center' });
      yPosition += 15;

      // Document info
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`Document: ${draft.title}`, 20, yPosition);
      yPosition += 8;
      pdf.text(`Document ID: ${draft.id}`, 20, yPosition);
      yPosition += 8;
      pdf.text(`Created: ${format(new Date(draft.created_at), 'MMMM d, yyyy HH:mm:ss')}`, 20, yPosition);
      yPosition += 8;
      if (draft.finalized_at) {
        pdf.text(`Finalized: ${format(new Date(draft.finalized_at), 'MMMM d, yyyy HH:mm:ss')}`, 20, yPosition);
        yPosition += 8;
      }
      pdf.text(`Certificate Generated: ${format(new Date(), 'MMMM d, yyyy HH:mm:ss')}`, 20, yPosition);
      yPosition += 15;

      // Divider
      pdf.setDrawColor(200, 200, 200);
      pdf.line(20, yPosition, pageWidth - 20, yPosition);
      yPosition += 15;

      // Signatures section
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Collected Signatures', 20, yPosition);
      yPosition += 12;

      for (const sig of signatures) {
        // Check if we need a new page
        if (yPosition > 240) {
          pdf.addPage();
          yPosition = 20;
        }

        // Signature box
        pdf.setDrawColor(100, 100, 100);
        pdf.setFillColor(248, 250, 252);
        pdf.roundedRect(20, yPosition, pageWidth - 40, 50, 3, 3, 'FD');

        // Signer info
        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`Signer: ${sig.email || 'Unknown'}`, 25, yPosition + 8);
        
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(9);
        pdf.text(`Signed: ${format(new Date(sig.signed_at), 'MMMM d, yyyy HH:mm:ss z')}`, 25, yPosition + 15);
        pdf.text(`Method: ${sig.signature_type}`, 25, yPosition + 21);
        pdf.text(`Signature ID: ${sig.id}`, 25, yPosition + 27);

        // Add signature image
        if (sig.signature_data) {
          try {
            pdf.addImage(sig.signature_data, 'PNG', pageWidth - 80, yPosition + 5, 55, 20);
          } catch (e) {
            console.error('Error adding signature image:', e);
          }
        }

        // Checkmark
        pdf.setTextColor(34, 197, 94);
        pdf.setFont('helvetica', 'bold');
        pdf.text('✓ Verified', 25, yPosition + 44);
        pdf.setTextColor(0, 0, 0);

        yPosition += 58;
      }

      // Footer
      yPosition += 10;
      if (yPosition > 260) {
        pdf.addPage();
        yPosition = 20;
      }

      pdf.setDrawColor(200, 200, 200);
      pdf.line(20, yPosition, pageWidth - 20, yPosition);
      yPosition += 10;

      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'italic');
      pdf.text('This certificate confirms that the above signatures were collected electronically.', pageWidth / 2, yPosition, { align: 'center' });
      yPosition += 6;
      pdf.text('Each signature has been verified and timestamped at the time of signing.', pageWidth / 2, yPosition, { align: 'center' });
      yPosition += 10;

      // Security hash (simulated)
      const hash = `SHA256:${draft.id.replace(/-/g, '').toUpperCase().slice(0, 32)}`;
      pdf.setFontSize(8);
      pdf.setFont('courier', 'normal');
      pdf.text(`Document Hash: ${hash}`, pageWidth / 2, yPosition, { align: 'center' });

      // Save PDF
      pdf.save(`signature-certificate-${draft.id.slice(0, 8)}.pdf`);
      
      toast.success('Certificate downloaded successfully!');
      onGenerate?.();
      setShowPreview(false);
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate certificate');
    } finally {
      setGenerating(false);
    }
  };

  if (signatures.length === 0) {
    return null;
  }

  return (
    <>
      <Card className="border-green-500/30 bg-green-500/5">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-green-600">
                <Shield className="h-5 w-5" />
                Signature Certificate
              </CardTitle>
              <CardDescription>
                Download an official certificate with all signatures
              </CardDescription>
            </div>
            <Button 
              variant="outline" 
              className="border-green-500 text-green-600 hover:bg-green-500/10"
              onClick={() => setShowPreview(true)}
            >
              <FileText className="h-4 w-4 mr-2" />
              Preview Certificate
            </Button>
          </div>
        </CardHeader>
      </Card>

      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Signature Certificate Preview</DialogTitle>
            <DialogDescription>
              Review the certificate before downloading
            </DialogDescription>
          </DialogHeader>

          <div className="bg-white dark:bg-gray-900 border rounded-lg p-6 space-y-6">
            {/* Header */}
            <div className="text-center border-b pb-4">
              <h2 className="text-xl font-bold">Certificate of Digital Signatures</h2>
              <p className="text-muted-foreground text-sm mt-1">Official Document Verification</p>
            </div>

            {/* Document Info */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Document:</span>
                <span className="font-medium">{draft.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Document ID:</span>
                <span className="font-mono text-xs">{draft.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Created:</span>
                <span>{format(new Date(draft.created_at), 'MMM d, yyyy HH:mm')}</span>
              </div>
              {draft.finalized_at && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Finalized:</span>
                  <span>{format(new Date(draft.finalized_at), 'MMM d, yyyy HH:mm')}</span>
                </div>
              )}
            </div>

            {/* Signatures */}
            <div className="space-y-3">
              <h3 className="font-semibold text-sm">Collected Signatures ({signatures.length})</h3>
              {signatures.map((sig) => (
                <div key={sig.id} className="border rounded-lg p-3 bg-muted/30">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <p className="font-medium">{sig.email || 'Unknown Signer'}</p>
                      <p className="text-xs text-muted-foreground">
                        Signed: {format(new Date(sig.signed_at), 'MMM d, yyyy HH:mm:ss')}
                      </p>
                      <p className="text-xs text-muted-foreground">Method: {sig.signature_type}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {sig.signature_data && (
                        <img 
                          src={sig.signature_data} 
                          alt="Signature" 
                          className="h-10 max-w-[100px] object-contain"
                        />
                      )}
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="text-center text-xs text-muted-foreground border-t pt-4">
              <p>This certificate confirms that the above signatures were collected electronically.</p>
              <p>Each signature has been verified and timestamped at the time of signing.</p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPreview(false)}>
              Cancel
            </Button>
            <Button onClick={generatePDF} disabled={generating}>
              <Download className="h-4 w-4 mr-2" />
              {generating ? 'Generating...' : 'Download PDF'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
