import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { 
  Pen, 
  Type, 
  Upload, 
  Download, 
  Mail, 
  Check, 
  Clock, 
  AlertCircle,
  X,
  FileText,
  User
} from 'lucide-react';

interface SignatureRequest {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'pending' | 'signed' | 'declined';
  signedAt?: string;
  signature?: string;
}

interface DigitalSignatureProps {
  documentName: string;
  documentId?: string;
  onSignatureComplete?: (signature: string) => void;
  className?: string;
}

export const DigitalSignature: React.FC<DigitalSignatureProps> = ({
  documentName,
  documentId,
  onSignatureComplete,
  className = ''
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [typedSignature, setTypedSignature] = useState('');
  const [signatureMethod, setSignatureMethod] = useState<'draw' | 'type' | 'upload'>('draw');
  const [uploadedSignature, setUploadedSignature] = useState<string | null>(null);
  const { toast } = useToast();

  const [signatureRequests, setSignatureRequests] = useState<SignatureRequest[]>([
    {
      id: '1',
      name: 'John Smith',
      email: 'john.smith@company.com',
      role: 'Licensor',
      status: 'signed',
      signedAt: '2025-01-15 14:30:00',
      signature: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=='
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@partner.com',
      role: 'Licensee',
      status: 'pending',
    }
  ]);

  // Drawing functions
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
      const result = event.target?.result as string;
      setUploadedSignature(result);
    };
    reader.readAsDataURL(file);
  };

  const handleSignDocument = () => {
    let signatureData: string = '';

    switch (signatureMethod) {
      case 'draw':
        const canvas = canvasRef.current;
        if (canvas) {
          signatureData = canvas.toDataURL();
        }
        break;
      case 'type':
        // Create a canvas with typed signature
        const textCanvas = document.createElement('canvas');
        textCanvas.width = 400;
        textCanvas.height = 100;
        const textCtx = textCanvas.getContext('2d');
        if (textCtx) {
          textCtx.font = '30px Brush Script MT, cursive';
          textCtx.fillText(typedSignature, 10, 50);
          signatureData = textCanvas.toDataURL();
        }
        break;
      case 'upload':
        signatureData = uploadedSignature || '';
        break;
    }

    if (signatureData) {
      onSignatureComplete?.(signatureData);
      toast({
        title: "Document Signed",
        description: "Your signature has been applied to the document",
      });
    } else {
      toast({
        title: "No Signature",
        description: "Please create a signature before signing",
        variant: "destructive"
      });
    }
  };

  const handleRequestSignature = (email: string, name: string, role: string) => {
    const newRequest: SignatureRequest = {
      id: Date.now().toString(),
      name,
      email,
      role,
      status: 'pending'
    };

    setSignatureRequests([...signatureRequests, newRequest]);
    
    toast({
      title: "Signature Request Sent",
      description: `A signature request has been sent to ${email}`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'signed':
        return 'bg-success/10 text-success border-success/20';
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'declined':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-muted/40 text-foreground border-border';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'signed':
        return <Check size={14} className="text-success" />;
      case 'pending':
        return <Clock size={14} className="text-warning" />;
      case 'declined':
        return <AlertCircle size={14} className="text-destructive" />;
      default:
        return <Clock size={14} className="text-foreground" />;
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Signature Creation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Pen size={20} />
            Create Your Signature
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={signatureMethod} onValueChange={(value) => setSignatureMethod(value as any)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="draw" className="gap-2">
                <Pen size={16} />
                Draw
              </TabsTrigger>
              <TabsTrigger value="type" className="gap-2">
                <Type size={16} />
                Type
              </TabsTrigger>
              <TabsTrigger value="upload" className="gap-2">
                <Upload size={16} />
                Upload
              </TabsTrigger>
            </TabsList>

            <TabsContent value="draw" className="mt-4">
              <div className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-4">
                  <canvas
                    ref={canvasRef}
                    width={600}
                    height={200}
                    className="border rounded cursor-crosshair w-full"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    style={{ touchAction: 'none' }}
                  />
                  <p className="text-sm text-foreground mt-2">Draw your signature in the box above</p>
                </div>
                <Button variant="outline" onClick={clearCanvas}>
                  Clear
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="type" className="mt-4">
              <div className="space-y-4">
                <Input
                  placeholder="Type your full name"
                  value={typedSignature}
                  onChange={(e) => setTypedSignature(e.target.value)}
                  className="text-2xl"
                  style={{ fontFamily: 'Brush Script MT, cursive' }}
                />
                {typedSignature && (
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <span className="text-4xl" style={{ fontFamily: 'Brush Script MT, cursive' }}>
                      {typedSignature}
                    </span>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="upload" className="mt-4">
              <div className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="signature-upload"
                  />
                  <label
                    htmlFor="signature-upload"
                    className="cursor-pointer flex flex-col items-center gap-2"
                  >
                    <Upload size={32} className="text-muted-foreground" />
                    <span className="text-sm text-foreground">Click to upload signature image</span>
                  </label>
                </div>
                {uploadedSignature && (
                  <div className="text-center">
                    <img
                      src={uploadedSignature}
                      alt="Uploaded signature"
                      className="max-h-32 mx-auto border rounded"
                    />
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex gap-2 mt-6">
            <Button 
              onClick={handleSignDocument}
              className="bg-brand-purple hover:bg-brand-dark-purple"
            >
              Sign Document
            </Button>
            <Button variant="outline">
              Save Signature
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Signature Requests */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail size={20} />
            Signature Requests
          </CardTitle>
          <p className="text-sm text-foreground">Manage signature requests for {documentName}</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Request new signature */}
            <div className="border rounded-lg p-4 bg-muted/40">
              <h3 className="font-medium text-foreground mb-3">Request New Signature</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                <Input placeholder="Signer Name" />
                <Input placeholder="Email Address" type="email" />
                <Input placeholder="Role (e.g., Licensee)" />
              </div>
              <Button 
                className="mt-3" 
                onClick={() => handleRequestSignature('example@email.com', 'New Signer', 'Counterparty')}
              >
                Send Request
              </Button>
            </div>

            {/* Existing requests */}
            <div className="space-y-3">
              {signatureRequests.map((request) => (
                <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback>
                        {request.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">{request.name}</p>
                      <p className="text-sm text-foreground">{request.email}</p>
                      <p className="text-xs text-muted-foreground">{request.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {request.signedAt && (
                      <p className="text-xs text-foreground">
                        Signed {new Date(request.signedAt).toLocaleDateString()}
                      </p>
                    )}
                    <Badge className={`gap-1 ${getStatusColor(request.status)}`}>
                      {getStatusIcon(request.status)}
                      {request.status}
                    </Badge>
                    {request.status === 'pending' && (
                      <Button variant="ghost" size="sm">
                        Resend
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Signature Status Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText size={20} />
            Document Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-success">
                {signatureRequests.filter(r => r.status === 'signed').length}
              </div>
              <p className="text-sm text-foreground">Signed</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-warning">
                {signatureRequests.filter(r => r.status === 'pending').length}
              </div>
              <p className="text-sm text-foreground">Pending</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-foreground">
                {signatureRequests.length}
              </div>
              <p className="text-sm text-foreground">Total Signers</p>
            </div>
          </div>

          {signatureRequests.every(r => r.status === 'signed') && (
            <div className="mt-4 p-4 bg-success/10 border border-success/20 rounded-lg text-center">
              <Check size={24} className="mx-auto text-success mb-2" />
              <p className="font-medium text-success">All signatures collected!</p>
              <p className="text-sm text-success">The document is ready for execution.</p>
              <Button className="mt-3 bg-success hover:bg-success">
                <Download size={16} className="mr-2" />
                Download Completed Document
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
