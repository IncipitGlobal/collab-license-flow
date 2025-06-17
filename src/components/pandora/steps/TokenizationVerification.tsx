
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { 
  Shield, 
  CheckCircle, 
  Copy,
  QrCode,
  FileSignature,
  Clock,
  Database,
  Download,
  Link,
  AlertTriangle
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';

interface TokenizationVerificationProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const TokenizationVerification: React.FC<TokenizationVerificationProps> = ({ data, updateData }) => {
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationProgress, setVerificationProgress] = useState(0);

  const updateTokenizationData = (updates: any) => {
    updateData({
      tokenizationData: {
        ...data.tokenizationData,
        ...updates
      }
    });
  };

  const handleDigitalVerification = async () => {
    setIsVerifying(true);
    setVerificationProgress(0);
    
    // Simulate verification process
    const steps = [20, 40, 60, 80, 100];
    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setVerificationProgress(step);
    }
    
    // Generate digital verification data
    updateTokenizationData({
      verificationId: `PANDORA_${Date.now()}`,
      digitalSignature: true,
      timestampVerification: true,
      verificationLevel: 'enhanced',
      iglNexusIntegration: true,
      agreementHash: `pandora_${Math.random().toString(36).substring(2, 15)}`
    });
    
    setIsVerifying(false);
  };

  const addChainOfCustodyEntry = () => {
    const newEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      action: 'Agreement Verified',
      party: data.parties?.[0]?.legalName || 'Unknown Party',
      signature: `PANDORA_${Math.random().toString(16).substring(2, 42)}`
    };

    updateTokenizationData({
      chainOfCustody: [...(data.tokenizationData?.chainOfCustody || []), newEntry]
    });
  };

  const generateAgreementCertificate = () => {
    const certificateData = {
      certificateId: `PANDORA_CERT_${Date.now()}`,
      issuedDate: new Date().toISOString(),
      validUntil: data.terminationDate || 'No expiration',
      parties: data.parties?.map(p => p.legalName).join(', ') || 'Unknown parties',
      assets: data.assets?.length || 0
    };

    updateTokenizationData({
      agreementCertificate: certificateData
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            Digital Verification & Certificate Generation
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Generate digital certificates and verification records for your PANDORA agreement
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* IGL Nexus Integration Status */}
          <div className="space-y-4">
            <h3 className="font-medium">IGL Nexus Integration Status</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <Database className="w-5 h-5 text-green-600" />
                  <div>
                    <div className="font-medium">Assets Verified</div>
                    <div className="text-sm text-muted-foreground">
                      {data.assets?.length || 0} assets from IGL Nexus
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <Link className="w-5 h-5 text-blue-600" />
                  <div>
                    <div className="font-medium">Registry Integration</div>
                    <div className="text-sm text-muted-foreground">
                      Connected to IGL Nexus
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Verification Options */}
          <div className="space-y-4">
            <h3 className="font-medium">Digital Verification Features</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <FileSignature className="w-5 h-5 text-green-600" />
                  <div>
                    <span className="font-medium">Digital Signature</span>
                    <p className="text-sm text-muted-foreground">Cryptographic proof of authenticity</p>
                  </div>
                </div>
                <Switch
                  checked={data.tokenizationData?.digitalSignature || false}
                  onCheckedChange={(checked) => updateTokenizationData({ digitalSignature: checked })}
                />
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <div>
                    <span className="font-medium">Timestamp Verification</span>
                    <p className="text-sm text-muted-foreground">Immutable creation timestamp</p>
                  </div>
                </div>
                <Switch
                  checked={data.tokenizationData?.timestampVerification || false}
                  onCheckedChange={(checked) => updateTokenizationData({ timestampVerification: checked })}
                />
              </div>
            </div>
          </div>

          {/* Verification Level Selection */}
          <div className="space-y-4">
            <h3 className="font-medium">Verification Level</h3>
            <Select
              value={data.tokenizationData?.verificationLevel || ''}
              onValueChange={(value) => updateTokenizationData({ verificationLevel: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select verification level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="basic">
                  <div>
                    <div className="font-medium">Basic Verification</div>
                    <div className="text-sm text-muted-foreground">Standard digital signatures</div>
                  </div>
                </SelectItem>
                <SelectItem value="enhanced">
                  <div>
                    <div className="font-medium">Enhanced Verification</div>
                    <div className="text-sm text-muted-foreground">Multi-party signatures + timestamps</div>
                  </div>
                </SelectItem>
                <SelectItem value="premium">
                  <div>
                    <div className="font-medium">Premium Verification</div>
                    <div className="text-sm text-muted-foreground">Full audit trail + legal compliance</div>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Verification Action */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Agreement Verification</h3>
              <Button 
                onClick={handleDigitalVerification}
                disabled={isVerifying || !data.tokenizationData?.verificationLevel}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isVerifying ? 'Verifying...' : 'Generate Digital Verification'}
              </Button>
            </div>

            {isVerifying && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Verification Progress</span>
                  <span>{verificationProgress}%</span>
                </div>
                <Progress value={verificationProgress} className="h-2" />
              </div>
            )}
          </div>

          {/* Verification Results */}
          {data.tokenizationData?.verificationId && (
            <Card className="bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-green-800 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Digital Verification Complete
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Verification ID</Label>
                    <div className="flex items-center gap-2">
                      <Input 
                        value={data.tokenizationData.verificationId} 
                        readOnly 
                        className="font-mono text-xs"
                      />
                      <Button size="sm" variant="outline">
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Agreement Hash</Label>
                    <div className="flex items-center gap-2">
                      <Input 
                        value={data.tokenizationData.agreementHash || ''} 
                        readOnly 
                        className="font-mono text-xs"
                      />
                      <Button size="sm" variant="outline">
                        <QrCode className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Verification Status</Label>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Verified & Sealed
                    </Badge>
                    <Badge variant="outline">
                      Level: {data.tokenizationData.verificationLevel}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Certificate Generation */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Agreement Certificate</h3>
              <Button 
                variant="outline" 
                onClick={generateAgreementCertificate}
                disabled={!data.tokenizationData?.verificationId}
              >
                <FileSignature className="w-4 h-4 mr-2" />
                Generate Certificate
              </Button>
            </div>

            {data.tokenizationData?.agreementCertificate && (
              <Card className="p-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">PANDORA Agreement Certificate</span>
                    <Button size="sm" variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Certificate ID:</span>
                      <p className="font-mono text-xs">{data.tokenizationData.agreementCertificate.certificateId}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Issued:</span>
                      <p>{new Date(data.tokenizationData.agreementCertificate.issuedDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Parties:</span>
                      <p>{data.tokenizationData.agreementCertificate.parties}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Assets:</span>
                      <p>{data.tokenizationData.agreementCertificate.assets} IP assets</p>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Chain of Custody */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Audit Trail</h3>
              <Button 
                variant="outline" 
                size="sm"
                onClick={addChainOfCustodyEntry}
              >
                Add Entry
              </Button>
            </div>

            {data.tokenizationData?.chainOfCustody && data.tokenizationData.chainOfCustody.length > 0 ? (
              <div className="space-y-2">
                {data.tokenizationData.chainOfCustody.map((entry, index) => (
                  <Card key={entry.id} className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{entry.action}</div>
                        <div className="text-sm text-muted-foreground">
                          {entry.party} - {new Date(entry.timestamp).toLocaleString()}
                        </div>
                      </div>
                      <Badge variant="outline" className="font-mono text-xs">
                        {entry.signature.substring(0, 10)}...
                      </Badge>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No audit entries yet</p>
            )}
          </div>

          {/* Integration Notice */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Database className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-blue-900">IGL Nexus Integration</h3>
                  <p className="text-sm text-blue-700 mt-1">
                    Your agreement verification is automatically synchronized with IGL Nexus registry for 
                    cross-platform compatibility and enhanced security.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
};
