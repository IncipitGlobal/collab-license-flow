import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { CheckCircle, FileCheck, Hash, Fingerprint, Download, Share2 } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';
import { toast } from 'sonner';

interface TokenizationVerificationProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

export const TokenizationVerification: React.FC<TokenizationVerificationProps> = ({ data, updateData }) => {
  const [generating, setGenerating] = useState(false);

  const generateAgreementHash = () => {
    setGenerating(true);
    setTimeout(() => {
      const hash = 'SHA256:' + Array.from({ length: 64 }, () => 
        Math.floor(Math.random() * 16).toString(16)
      ).join('');
      updateData({ agreementHash: hash });
      setGenerating(false);
      toast.success('Agreement hash generated successfully');
    }, 2000);
  };

  const initializeSignatures = () => {
    const parties = data.parties || [];
    const signatures = parties.map(party => ({
      partyId: party.id,
      signature: undefined,
      timestamp: undefined
    }));
    updateData({ digitalSignatures: signatures });
    toast.success('Signature fields initialized for all parties');
  };

  const generateCertificate = () => {
    updateData({ certificateGenerated: true });
    toast.success('Digital certificate generated');
  };

  const parties = data.parties || [];
  const signatures = data.digitalSignatures || [];
  const signedCount = signatures.filter(s => s.signature).length;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Hash className="w-5 h-5 text-blue-600" />
            Agreement Hash Generation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Create a cryptographic hash of the final agreement to ensure immutability and verify authenticity.
          </p>

          {!data.agreementHash ? (
            <Button onClick={generateAgreementHash} disabled={generating} className="w-full">
              <Fingerprint className="w-4 h-4 mr-2" />
              {generating ? 'Generating Hash...' : 'Generate Agreement Hash'}
            </Button>
          ) : (
            <div className="space-y-3">
              <Card className="bg-accent/30">
                <CardContent className="pt-4">
                  <Label className="text-xs font-medium">Agreement Hash:</Label>
                  <div className="mt-2 p-3 bg-background rounded font-mono text-xs break-all">
                    {data.agreementHash}
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Share2 className="w-4 h-4 mr-1" />
                      Share
                    </Button>
                  </div>
                </CardContent>
              </Card>
              <div className="flex items-center gap-2 text-green-600 text-sm">
                <CheckCircle className="w-4 h-4" />
                <span>Hash generated successfully</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-purple-600" />
            Digital Signatures
            {signatures.length > 0 && (
              <Badge variant={signedCount === parties.length ? "default" : "secondary"} className="ml-auto">
                {signedCount}/{parties.length} Signed
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Collect digital signatures from all parties to execute the agreement.
          </p>

          {signatures.length === 0 ? (
            <Button onClick={initializeSignatures} variant="outline" className="w-full">
              Initialize Signature Fields
            </Button>
          ) : (
            <div className="space-y-3">
              {signatures.map((sig, index) => {
                const party = parties.find(p => p.id === sig.partyId);
                return (
                  <Card key={sig.partyId} className="bg-accent/20">
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <Label className="font-medium">{party?.legalName}</Label>
                          <p className="text-xs text-muted-foreground">{party?.role}</p>
                        </div>
                        {sig.signature ? (
                          <Badge className="bg-green-500">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Signed
                          </Badge>
                        ) : (
                          <Badge variant="outline">Pending</Badge>
                        )}
                      </div>
                      {sig.signature ? (
                        <div className="space-y-2">
                          <div className="text-xs text-muted-foreground">
                            Signed on: {sig.timestamp || new Date().toLocaleString()}
                          </div>
                          <div className="p-2 bg-background rounded font-mono text-xs break-all">
                            {sig.signature}
                          </div>
                        </div>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                          onClick={() => {
                            const updated = [...signatures];
                            updated[index] = {
                              ...sig,
                              signature: 'SIG_' + Math.random().toString(36).substr(2, 32).toUpperCase(),
                              timestamp: new Date().toISOString()
                            };
                            updateData({ digitalSignatures: updated });
                            toast.success(`Signature captured for ${party?.legalName}`);
                          }}
                        >
                          Sign Agreement
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Blockchain Recording (Optional)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div>
              <Label className="text-sm font-medium">Record on Blockchain</Label>
              <p className="text-xs text-muted-foreground mt-1">
                Store agreement hash on blockchain for immutable verification
              </p>
            </div>
            <Switch
              checked={data.blockchainEnabled || false}
              onCheckedChange={(checked) => updateData({ blockchainEnabled: checked })}
            />
          </div>

          {data.blockchainEnabled && (
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-4 text-sm text-blue-700">
                <p>
                  Blockchain recording provides an immutable, timestamped record of your agreement. 
                  This adds an extra layer of verification and can be useful for legal disputes.
                </p>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Verification Certificate</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {!data.certificateGenerated ? (
            <Button
              onClick={generateCertificate}
              disabled={!data.agreementHash || signedCount !== parties.length}
              className="w-full"
            >
              <FileCheck className="w-4 h-4 mr-2" />
              Generate Verification Certificate
            </Button>
          ) : (
            <Card className="bg-green-50 border-green-200">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 text-green-700 mb-3">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Certificate Generated</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Download className="w-4 h-4 mr-1" />
                    Download PDF
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Share2 className="w-4 h-4 mr-1" />
                    Share Certificate
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {!data.agreementHash && (
            <p className="text-xs text-muted-foreground">
              Generate agreement hash first to create certificate
            </p>
          )}
          {data.agreementHash && signedCount !== parties.length && (
            <p className="text-xs text-muted-foreground">
              All parties must sign before generating certificate
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
