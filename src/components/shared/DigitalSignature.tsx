
import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import {
  PenTool,
  Type,
  Upload,
  Save,
  Trash2,
  Check,
  Clock,
  Shield,
  Download,
  Send,
  Users,
} from 'lucide-react';

interface SignatureData {
  id: string;
  signerName: string;
  signerEmail: string;
  signatureType: 'drawn' | 'typed' | 'uploaded';
  signatureData: string;
  timestamp: Date;
  ipAddress: string;
  verified: boolean;
}

interface DigitalSignatureProps {
  documentId: string;
  documentName: string;
  isOpen: boolean;
  onClose: () => void;
  onSignatureComplete?: (signature: SignatureData) => void;
}

export const DigitalSignature: React.FC<DigitalSignatureProps> = ({
  documentId,
  documentName,
  isOpen,
  onClose,
  onSignatureComplete
}) => {
  const [activeTab, setActiveTab] = useState('sign');
  const [signatureType, setSignatureType] = useState<'drawn' | 'typed' | 'uploaded'>('drawn');
  const [signerName, setSignerName] = useState('');
  const [signerEmail, setSignerEmail] = useState('');
  const [typedSignature, setTypedSignature] = useState('');
  const [isDrawing, setIsDrawing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  // Mock signature data
  const [signatures, setSignatures] = useState<SignatureData[]>([
    {
      id: '1',
      signerName: 'John Doe',
      signerEmail: 'john@example.com',
      signatureType: 'drawn',
      signatureData: 'data:image/png;base64,signature1',
      timestamp: new Date('2025-01-15T10:30:00'),
      ipAddress: '192.168.1.1',
      verified: true
    },
    {
      id: '2',
      signerName: 'Jane Smith',
      signerEmail: 'jane@example.com',
      signatureType: 'typed',
      signatureData: 'Jane Smith',
      timestamp: new Date('2025-01-15T11:45:00'),
      ipAddress: '192.168.1.2',
      verified: true
    }
  ]);

  const pendingSignatures = [
    { name: 'Mike Johnson', email: 'mike@example.com', status: 'pending' },
    { name: 'Sarah Wilson', email: 'sarah@example.com', status: 'sent' }
  ];

  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
      }
    }
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      const rect = canvas.getBoundingClientRect();
      ctx.beginPath();
      ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      const rect = canvas.getBoundingClientRect();
      ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
      ctx.stroke();
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const handleSignDocument = () => {
    if (!signerName || !signerEmail) {
      toast({
        title: "Missing Information",
        description: "Please provide your name and email address",
        variant: "destructive"
      });
      return;
    }

    let signatureData = '';
    
    if (signatureType === 'drawn') {
      const canvas = canvasRef.current;
      if (canvas) {
        signatureData = canvas.toDataURL();
      }
    } else if (signatureType === 'typed') {
      signatureData = typedSignature;
    }

    if (!signatureData) {
      toast({
        title: "No Signature",
        description: "Please provide a signature before proceeding",
        variant: "destructive"
      });
      return;
    }

    const newSignature: SignatureData = {
      id: Date.now().toString(),
      signerName,
      signerEmail,
      signatureType,
      signatureData,
      timestamp: new Date(),
      ipAddress: '192.168.1.100', // Mock IP
      verified: true
    };

    setSignatures([...signatures, newSignature]);
    
    if (onSignatureComplete) {
      onSignatureComplete(newSignature);
    }

    toast({
      title: "Document Signed",
      description: "Your signature has been successfully added to the document",
    });

    // Reset form
    setSignerName('');
    setSignerEmail('');
    setTypedSignature('');
    clearCanvas();
  };

  const handleSendForSignature = () => {
    toast({
      title: "Signature Request Sent",
      description: "Signature requests have been sent to all pending signers",
    });
  };

  const downloadSignedDocument = () => {
    toast({
      title: "Download Started",
      description: "The signed document is being prepared for download",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="text-brand-purple" size={20} />
            Digital Signature - {documentName}
          </DialogTitle>
          <DialogDescription>
            Securely sign documents with legally binding digital signatures
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-3 w-full">
            <TabsTrigger value="sign">Sign Document</TabsTrigger>
            <TabsTrigger value="status">Signature Status</TabsTrigger>
            <TabsTrigger value="request">Request Signatures</TabsTrigger>
          </TabsList>

          {/* Sign Document Tab */}
          <TabsContent value="sign" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Add Your Signature</CardTitle>
                <CardDescription>
                  Choose your preferred method to sign the document
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Signer Information */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Full Name</label>
                    <Input
                      value={signerName}
                      onChange={(e) => setSignerName(e.target.value)}
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email Address</label>
                    <Input
                      type="email"
                      value={signerEmail}
                      onChange={(e) => setSignerEmail(e.target.value)}
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                {/* Signature Method Selection */}
                <div className="flex gap-2">
                  <Button
                    variant={signatureType === 'drawn' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSignatureType('drawn')}
                    className={signatureType === 'drawn' ? 'bg-brand-purple hover:bg-brand-dark-purple' : ''}
                  >
                    <PenTool size={14} className="mr-2" />
                    Draw
                  </Button>
                  <Button
                    variant={signatureType === 'typed' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSignatureType('typed')}
                    className={signatureType === 'typed' ? 'bg-brand-purple hover:bg-brand-dark-purple' : ''}
                  >
                    <Type size={14} className="mr-2" />
                    Type
                  </Button>
                  <Button
                    variant={signatureType === 'uploaded' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSignatureType('uploaded')}
                    className={signatureType === 'uploaded' ? 'bg-brand-purple hover:bg-brand-dark-purple' : ''}
                  >
                    <Upload size={14} className="mr-2" />
                    Upload
                  </Button>
                </div>

                {/* Signature Input Area */}
                <div className="border rounded-lg p-4">
                  {signatureType === 'drawn' && (
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600">Draw your signature below:</p>
                      <canvas
                        ref={canvasRef}
                        width={500}
                        height={150}
                        className="border border-gray-300 rounded cursor-crosshair w-full"
                        onMouseDown={startDrawing}
                        onMouseMove={draw}
                        onMouseUp={stopDrawing}
                        onMouseLeave={stopDrawing}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={clearCanvas}
                      >
                        <Trash2 size={14} className="mr-2" />
                        Clear
                      </Button>
                    </div>
                  )}

                  {signatureType === 'typed' && (
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600">Type your signature:</p>
                      <Input
                        value={typedSignature}
                        onChange={(e) => setTypedSignature(e.target.value)}
                        placeholder="Type your name as signature"
                        className="text-2xl italic font-serif"
                      />
                    </div>
                  )}

                  {signatureType === 'uploaded' && (
                    <div className="space-y-2 text-center py-8">
                      <Upload size={48} className="mx-auto text-gray-400" />
                      <p className="text-sm text-gray-600">Upload an image of your signature</p>
                      <Button variant="outline">
                        Choose File
                      </Button>
                    </div>
                  )}
                </div>

                {/* Sign Button */}
                <Button
                  onClick={handleSignDocument}
                  className="w-full bg-brand-purple hover:bg-brand-dark-purple"
                >
                  <Check size={16} className="mr-2" />
                  Sign Document
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Signature Status Tab */}
          <TabsContent value="status" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Completed Signatures */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Check className="text-green-500" size={18} />
                    Completed Signatures
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {signatures.map((sig) => (
                    <div key={sig.id} className="p-3 border rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{sig.signerName}</p>
                          <p className="text-sm text-gray-600">{sig.signerEmail}</p>
                        </div>
                        <Badge variant="default" className="bg-green-100 text-green-800">
                          Verified
                        </Badge>
                      </div>
                      <div className="mt-2 text-xs text-gray-500">
                        <p>Signed: {sig.timestamp.toLocaleString()}</p>
                        <p>Method: {sig.signatureType}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Pending Signatures */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Clock className="text-orange-500" size={18} />
                    Pending Signatures
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {pendingSignatures.map((pending, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">{pending.name}</p>
                          <p className="text-sm text-gray-600">{pending.email}</p>
                        </div>
                        <Badge variant="outline" className="text-orange-600 border-orange-600">
                          {pending.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button
                onClick={downloadSignedDocument}
                className="bg-brand-purple hover:bg-brand-dark-purple"
              >
                <Download size={16} className="mr-2" />
                Download Signed Document
              </Button>
              <Button variant="outline">
                <Send size={16} className="mr-2" />
                Send Reminder
              </Button>
            </div>
          </TabsContent>

          {/* Request Signatures Tab */}
          <TabsContent value="request" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Request Additional Signatures</CardTitle>
                <CardDescription>
                  Add signers who need to sign this document
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Signer Name</label>
                    <Input placeholder="Enter signer's name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email Address</label>
                    <Input type="email" placeholder="Enter email address" />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium">Signing Order</label>
                  <select className="w-full mt-1 p-2 border rounded-md">
                    <option>Any order</option>
                    <option>Sequential</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium">Message (Optional)</label>
                  <textarea
                    className="w-full mt-1 p-2 border rounded-md"
                    rows={3}
                    placeholder="Add a personal message to the signature request"
                  />
                </div>

                <Button
                  onClick={handleSendForSignature}
                  className="w-full bg-brand-purple hover:bg-brand-dark-purple"
                >
                  <Send size={16} className="mr-2" />
                  Send Signature Request
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
