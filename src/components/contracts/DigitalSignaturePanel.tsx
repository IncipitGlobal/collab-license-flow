import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { 
  PenTool, 
  Type, 
  Upload, 
  Send, 
  CheckCircle, 
  Clock, 
  X,
  Plus,
  Download,
  FileSignature
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface SignatureRequest {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'pending' | 'signed' | 'declined';
  sentAt: Date;
  signedAt?: Date;
}

interface DigitalSignaturePanelProps {
  contractTitle: string;
  onSignatureComplete?: (signatureData: any) => void;
}

const DigitalSignaturePanel: React.FC<DigitalSignaturePanelProps> = ({
  contractTitle,
  onSignatureComplete
}) => {
  const { toast } = useToast();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [signatureMethod, setSignatureMethod] = useState<'draw' | 'type' | 'upload'>('draw');
  const [typedSignature, setTypedSignature] = useState('');
  const [uploadedSignature, setUploadedSignature] = useState<string | null>(null);
  const [signatureRequests, setSignatureRequests] = useState<SignatureRequest[]>([
    {
      id: '1',
      name: 'John Smith',
      email: 'john.smith@company.com',
      role: 'Legal Director',
      status: 'signed',
      sentAt: new Date(Date.now() - 86400000),
      signedAt: new Date(Date.now() - 43200000)
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@partner.com',
      role: 'Partnership Manager',
      status: 'pending',
      sentAt: new Date(Date.now() - 3600000)
    }
  ]);
  const [newRequest, setNewRequest] = useState({ name: '', email: '', role: '', message: '' });
  const [showRequestDialog, setShowRequestDialog] = useState(false);

  // Canvas drawing functions
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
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
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      setUploadedSignature(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSignDocument = () => {
    let signatureData = null;
    
    if (signatureMethod === 'draw') {
      const canvas = canvasRef.current;
      if (canvas) {
        signatureData = canvas.toDataURL();
      }
    } else if (signatureMethod === 'type') {
      signatureData = typedSignature;
    } else if (signatureMethod === 'upload') {
      signatureData = uploadedSignature;
    }
    
    if (signatureData) {
      onSignatureComplete?.(signatureData);
      toast({
        title: "Document Signed",
        description: "Your signature has been applied to the contract.",
      });
    } else {
      toast({
        title: "No Signature",
        description: "Please create a signature before signing the document.",
        variant: "destructive"
      });
    }
  };

  const handleSendRequest = () => {
    if (!newRequest.name || !newRequest.email || !newRequest.role) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }
    
    const request: SignatureRequest = {
      id: Date.now().toString(),
      name: newRequest.name,
      email: newRequest.email,
      role: newRequest.role,
      status: 'pending',
      sentAt: new Date()
    };
    
    setSignatureRequests([...signatureRequests, request]);
    setNewRequest({ name: '', email: '', role: '', message: '' });
    setShowRequestDialog(false);
    
    toast({
      title: "Signature Request Sent",
      description: `Signature request sent to ${newRequest.name} at ${newRequest.email}`,
    });
  };

  const getStatusColor = (status: SignatureRequest['status']) => {
    switch (status) {
      case 'signed': return 'bg-success/10 text-success';
      case 'pending': return 'bg-warning/10 text-warning';
      case 'declined': return 'bg-destructive/10 text-destructive';
      default: return 'bg-muted/40 text-foreground';
    }
  };

  const getStatusIcon = (status: SignatureRequest['status']) => {
    switch (status) {
      case 'signed': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'declined': return <X className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const signedCount = signatureRequests.filter(req => req.status === 'signed').length;
  const pendingCount = signatureRequests.filter(req => req.status === 'pending').length;

  return (
    <div className="space-y-6">
      {/* Document Signature Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileSignature className="h-5 w-5" />
            Document Signatures
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-success">{signedCount}</div>
              <div className="text-sm text-muted-foreground">Signed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning">{pendingCount}</div>
              <div className="text-sm text-muted-foreground">Pending</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-info">{signatureRequests.length}</div>
              <div className="text-sm text-muted-foreground">Total</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Create Your Signature */}
      <Card>
        <CardHeader>
          <CardTitle>Your Signature</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={signatureMethod} onValueChange={(value) => setSignatureMethod(value as any)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="draw" className="gap-2">
                <PenTool className="h-4 w-4" />
                Draw
              </TabsTrigger>
              <TabsTrigger value="type" className="gap-2">
                <Type className="h-4 w-4" />
                Type
              </TabsTrigger>
              <TabsTrigger value="upload" className="gap-2">
                <Upload className="h-4 w-4" />
                Upload
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="draw" className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-4">
                <canvas
                  ref={canvasRef}
                  width={400}
                  height={150}
                  className="w-full border rounded cursor-crosshair"
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                />
                <div className="flex justify-between mt-2">
                  <Button variant="outline" size="sm" onClick={clearCanvas}>
                    Clear
                  </Button>
                  <span className="text-sm text-muted-foreground">Draw your signature above</span>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="type" className="space-y-4">
              <div>
                <Label htmlFor="typed-signature">Type your full name</Label>
                <Input
                  id="typed-signature"
                  value={typedSignature}
                  onChange={(e) => setTypedSignature(e.target.value)}
                  placeholder="Enter your full name"
                  className="text-2xl font-script"
                />
              </div>
              {typedSignature && (
                <div className="border rounded-lg p-4 bg-muted/40">
                  <p className="text-3xl font-script text-center">{typedSignature}</p>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="upload" className="space-y-4">
              <div>
                <Label htmlFor="signature-upload">Upload signature image</Label>
                <Input
                  id="signature-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                />
              </div>
              {uploadedSignature && (
                <div className="border rounded-lg p-4 bg-muted/40">
                  <img src={uploadedSignature} alt="Uploaded signature" className="max-h-32 mx-auto" />
                </div>
              )}
            </TabsContent>
          </Tabs>
          
          <div className="flex gap-2 mt-4">
            <Button onClick={handleSignDocument} className="flex-1">
              <FileSignature className="mr-2 h-4 w-4" />
              Sign Document
            </Button>
            <Button variant="outline" onClick={() => {}}>
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Signature Requests */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Signature Requests</CardTitle>
            <Dialog open={showRequestDialog} onOpenChange={setShowRequestDialog}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Request Signature
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Request Signature</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="request-name">Full Name *</Label>
                    <Input
                      id="request-name"
                      value={newRequest.name}
                      onChange={(e) => setNewRequest({ ...newRequest, name: e.target.value })}
                      placeholder="Enter full name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="request-email">Email Address *</Label>
                    <Input
                      id="request-email"
                      type="email"
                      value={newRequest.email}
                      onChange={(e) => setNewRequest({ ...newRequest, email: e.target.value })}
                      placeholder="Enter email address"
                    />
                  </div>
                  <div>
                    <Label htmlFor="request-role">Role/Title *</Label>
                    <Input
                      id="request-role"
                      value={newRequest.role}
                      onChange={(e) => setNewRequest({ ...newRequest, role: e.target.value })}
                      placeholder="e.g., Legal Director, CEO"
                    />
                  </div>
                  <div>
                    <Label htmlFor="request-message">Personal Message (Optional)</Label>
                    <Textarea
                      id="request-message"
                      value={newRequest.message}
                      onChange={(e) => setNewRequest({ ...newRequest, message: e.target.value })}
                      placeholder="Add a personal message..."
                      rows={3}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleSendRequest} className="flex-1">
                      <Send className="mr-2 h-4 w-4" />
                      Send Request
                    </Button>
                    <Button variant="outline" onClick={() => setShowRequestDialog(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {signatureRequests.map((request) => (
              <div key={request.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={`https://avatar.vercel.sh/${request.email}`} />
                    <AvatarFallback>
                      {request.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{request.name}</p>
                    <p className="text-sm text-muted-foreground">{request.email}</p>
                    <p className="text-xs text-muted-foreground">{request.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className={getStatusColor(request.status)}>
                    {getStatusIcon(request.status)}
                    <span className="ml-1 capitalize">{request.status}</span>
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">
                    {request.status === 'signed' && request.signedAt 
                      ? `Signed ${request.signedAt.toLocaleDateString()}`
                      : `Sent ${request.sentAt.toLocaleDateString()}`
                    }
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DigitalSignaturePanel;