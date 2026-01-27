import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useRealtimeSignatures } from '@/hooks/useRealtimeSignatures';
import { SignatureCertificate } from './SignatureCertificate';
import { 
  Pen, 
  Type, 
  Upload, 
  CheckCircle2, 
  Clock, 
  FileSignature,
  Trash2,
  Shield,
  AlertCircle,
  Radio
} from 'lucide-react';
import { format } from 'date-fns';

interface Signature {
  id: string;
  user_id: string;
  signature_data: string;
  signature_type: string;
  signed_at: string;
  email?: string;
}

interface SignatureCollectionProps {
  draftId: string | null;
  isApproved: boolean;
  onSignatureComplete?: () => void;
  draftData?: {
    title: string;
    created_at: string;
    finalized_at?: string;
  };
}

export function SignatureCollection({ draftId, isApproved, onSignatureComplete, draftData }: SignatureCollectionProps) {
  const { user } = useAuth();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [typedSignature, setTypedSignature] = useState('');
  const [signatureMethod, setSignatureMethod] = useState<'draw' | 'type' | 'upload'>('draw');
  const [signatures, setSignatures] = useState<Signature[]>([]);
  const [participants, setParticipants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [signing, setSigning] = useState(false);
  const [showSignDialog, setShowSignDialog] = useState(false);
  const [hasUserSigned, setHasUserSigned] = useState(false);

  const fetchSignatures = useCallback(async () => {
    if (!draftId) return;
    setLoading(true);

    try {
      const { data: signaturesData, error: sigError } = await supabase
        .from('draft_signatures')
        .select('*')
        .eq('draft_id', draftId);

      if (sigError) throw sigError;

      // Get participant emails
      const { data: participantsData } = await supabase
        .from('sla_draft_participants')
        .select('id, email, user_id, role')
        .eq('draft_id', draftId);

      setParticipants(participantsData || []);

      // Enrich signatures with email
      const enrichedSignatures = signaturesData?.map(sig => {
        const participant = participantsData?.find(p => p.user_id === sig.user_id);
        return {
          ...sig,
          email: participant?.email || 'Unknown'
        };
      }) || [];

      setSignatures(enrichedSignatures);
      setHasUserSigned(enrichedSignatures.some(s => s.user_id === user?.id));
    } catch (error) {
      console.error('Error fetching signatures:', error);
    } finally {
      setLoading(false);
    }
  }, [draftId, user?.id]);

  useEffect(() => {
    fetchSignatures();
  }, [fetchSignatures]);

  // Real-time signature updates
  useRealtimeSignatures({
    draftId,
    onInsert: (newSig) => {
      const participant = participants.find(p => p.user_id === newSig.user_id);
      const enrichedSig = {
        ...newSig,
        email: participant?.email || 'Unknown'
      };
      setSignatures(prev => {
        if (prev.some(s => s.id === newSig.id)) return prev;
        return [...prev, enrichedSig];
      });
      if (newSig.user_id === user?.id) {
        setHasUserSigned(true);
      }
      toast.success('New signature collected!', {
        icon: <Radio className="h-4 w-4 text-green-500 animate-pulse" />
      });
    },
    onDelete: (sigId) => {
      setSignatures(prev => prev.filter(s => s.id !== sigId));
    }
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas && showSignDialog) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
      }
    }
  }, [showSignDialog, signatureMethod]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const scale = Math.min(canvas.width / img.width, canvas.height / img.height) * 0.8;
        const x = (canvas.width - img.width * scale) / 2;
        const y = (canvas.height - img.height * scale) / 2;
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const getSignatureData = (): string | null => {
    if (signatureMethod === 'type') {
      if (!typedSignature.trim()) return null;
      
      const canvas = document.createElement('canvas');
      canvas.width = 400;
      canvas.height = 150;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#000000';
      ctx.font = 'italic 48px "Brush Script MT", cursive';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(typedSignature, canvas.width / 2, canvas.height / 2);

      return canvas.toDataURL('image/png');
    }

    const canvas = canvasRef.current;
    if (!canvas) return null;
    return canvas.toDataURL('image/png');
  };

  const sendSignatureNotification = async (action: 'signed' | 'all_signed', recipientEmail: string, recipientName?: string, remainingSigners?: string[]) => {
    if (!draftId) return;
    
    try {
      await supabase.functions.invoke('send-signature-notification', {
        body: {
          draftId,
          draftTitle: draftData?.title || 'Untitled Agreement',
          signerEmail: user?.email || '',
          signerName: user?.email?.split('@')[0] || '',
          action,
          recipientEmail,
          recipientName,
          remainingSigners
        }
      });
    } catch (error) {
      console.error('Error sending notification:', error);
    }
  };

  const handleSign = async () => {
    if (!user || !draftId) return;

    const signatureData = getSignatureData();
    if (!signatureData) {
      toast.error('Please provide a signature');
      return;
    }

    setSigning(true);
    try {
      // Find participant record for current user
      const participant = participants.find(p => p.user_id === user.id || p.email === user.email);

      const { error } = await supabase
        .from('draft_signatures')
        .insert({
          draft_id: draftId,
          user_id: user.id,
          participant_id: participant?.id || null,
          signature_data: signatureData,
          signature_type: signatureMethod
        });

      if (error) throw error;

      // Check remaining signers
      const remainingParticipants = participants.filter(p => 
        p.user_id !== user.id && !signatures.some(s => s.user_id === p.user_id)
      );
      const remainingSignerEmails = remainingParticipants.map(p => p.email);
      const allWillBeSigned = remainingSignerEmails.length === 0;

      // Get draft owner info
      const { data: draftInfo } = await supabase
        .from('sla_drafts')
        .select('user_id')
        .eq('id', draftId)
        .single();

      // Notify draft owner about new signature
      if (draftInfo?.user_id && draftInfo.user_id !== user.id) {
        const { data: ownerData } = await supabase.auth.admin?.getUserById?.(draftInfo.user_id) || {};
        if (ownerData?.user?.email) {
          await sendSignatureNotification(
            allWillBeSigned ? 'all_signed' : 'signed',
            ownerData.user.email,
            undefined,
            remainingSignerEmails
          );
        }
      }

      // If all signed, notify all participants
      if (allWillBeSigned) {
        for (const p of participants) {
          if (p.email && p.email !== user.email) {
            await sendSignatureNotification('all_signed', p.email);
          }
        }
      } else {
        // Notify remaining signers that their signature is needed
        for (const p of remainingParticipants) {
          if (p.email) {
            await sendSignatureNotification('signed', p.email, undefined, remainingSignerEmails);
          }
        }
      }

      toast.success('Agreement signed successfully!');
      setShowSignDialog(false);
      setTypedSignature('');
      clearCanvas();
      fetchSignatures();
      onSignatureComplete?.();
    } catch (error) {
      console.error('Error signing:', error);
      toast.error('Failed to sign agreement');
    } finally {
      setSigning(false);
    }
  };

  const getInitials = (email: string) => {
    return email.slice(0, 2).toUpperCase();
  };

  const requiredSigners = participants.length;
  const collectedSignatures = signatures.length;
  const allSigned = collectedSignatures === requiredSigners && requiredSigners > 0;

  if (!isApproved) {
    return (
      <Card className="border-yellow-500/30 bg-yellow-500/5">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3 text-yellow-500">
            <AlertCircle className="h-5 w-5" />
            <p>Agreement must be fully approved before signatures can be collected.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <FileSignature className="h-5 w-5" />
                Digital Signatures
                <Badge variant="outline" className="ml-2 bg-green-500/10 text-green-600 border-green-500/30">
                  <Radio className="h-3 w-3 mr-1 animate-pulse" />
                  Live
                </Badge>
              </CardTitle>
              <CardDescription>
                {collectedSignatures}/{requiredSigners} signatures collected
              </CardDescription>
            </div>
            {!hasUserSigned && (
              <Button onClick={() => setShowSignDialog(true)}>
                <Pen className="h-4 w-4 mr-2" />
                Sign Agreement
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Signature Progress</span>
              <span className="font-medium">
                {requiredSigners > 0 ? Math.round((collectedSignatures / requiredSigners) * 100) : 0}%
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all"
                style={{ width: `${requiredSigners > 0 ? (collectedSignatures / requiredSigners) * 100 : 0}%` }}
              />
            </div>
          </div>

          {/* Signature Status List */}
          <ScrollArea className="max-h-64">
            <div className="space-y-3">
              {participants.map((participant) => {
                const signature = signatures.find(s => s.user_id === participant.user_id);
                const hasSigned = !!signature;

                return (
                  <div 
                    key={participant.id}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback>{getInitials(participant.email)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{participant.email}</p>
                        <p className="text-sm text-muted-foreground capitalize">{participant.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {hasSigned ? (
                        <>
                          <Badge className="bg-green-500/20 text-green-600 border-green-500/30">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Signed
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {format(new Date(signature.signed_at), 'MMM d, yyyy')}
                          </span>
                        </>
                      ) : (
                        <Badge className="bg-blue-500/20 text-blue-600 border-blue-500/30">
                          <Clock className="h-3 w-3 mr-1" />
                          Pending
                        </Badge>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>

          {/* Finalization Status */}
          {allSigned && (
            <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
              <div className="flex items-center gap-3">
                <Shield className="h-6 w-6 text-green-600" />
                <div>
                  <p className="font-medium text-green-600">Agreement Fully Executed</p>
                  <p className="text-sm text-muted-foreground">
                    All required signatures have been collected. The agreement is now legally binding.
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Certificate Download */}
      {allSigned && draftData && draftId && (
        <SignatureCertificate
          draft={{
            id: draftId,
            title: draftData.title,
            created_at: draftData.created_at,
            finalized_at: draftData.finalized_at
          }}
          signatures={signatures}
        />
      )}

      {/* Sign Dialog */}
      <Dialog open={showSignDialog} onOpenChange={setShowSignDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Sign Agreement</DialogTitle>
            <DialogDescription>
              Create your digital signature using one of the methods below.
            </DialogDescription>
          </DialogHeader>

          <Tabs value={signatureMethod} onValueChange={(v) => setSignatureMethod(v as any)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="draw">
                <Pen className="h-4 w-4 mr-2" />
                Draw
              </TabsTrigger>
              <TabsTrigger value="type">
                <Type className="h-4 w-4 mr-2" />
                Type
              </TabsTrigger>
              <TabsTrigger value="upload">
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </TabsTrigger>
            </TabsList>

            <TabsContent value="draw" className="space-y-4">
              <div className="border rounded-lg overflow-hidden bg-white">
                <canvas
                  ref={canvasRef}
                  width={400}
                  height={150}
                  className="w-full cursor-crosshair touch-none"
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                />
              </div>
              <Button variant="outline" size="sm" onClick={clearCanvas}>
                <Trash2 className="h-4 w-4 mr-2" />
                Clear
              </Button>
            </TabsContent>

            <TabsContent value="type" className="space-y-4">
              <Input
                placeholder="Type your full name"
                value={typedSignature}
                onChange={(e) => setTypedSignature(e.target.value)}
                className="text-xl"
              />
              {typedSignature && (
                <div className="p-4 border rounded-lg bg-white">
                  <p 
                    className="text-3xl text-center text-black"
                    style={{ fontFamily: '"Brush Script MT", cursive', fontStyle: 'italic' }}
                  >
                    {typedSignature}
                  </p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="upload" className="space-y-4">
              <div className="border-2 border-dashed rounded-lg p-8 text-center">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">Upload a signature image</p>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="max-w-xs mx-auto"
                />
              </div>
              <div className="border rounded-lg overflow-hidden bg-white">
                <canvas
                  ref={canvasRef}
                  width={400}
                  height={150}
                  className="w-full"
                />
              </div>
            </TabsContent>
          </Tabs>

          <div className="p-3 bg-muted/50 rounded-lg text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              By signing, you agree that this electronic signature is legally binding.
            </p>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowSignDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSign} disabled={signing}>
              {signing ? 'Signing...' : 'Sign Agreement'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
