import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CheckCircle, FileCheck, Hash, Fingerprint, Download, Share2, Shield, Bell } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';
import { toast } from 'sonner';
import { SignatureReminderConfig } from '@/components/sla/SignatureReminderConfig';

interface TokenizationVerificationProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
  draftId?: string;
}

export const TokenizationVerification: React.FC<TokenizationVerificationProps> = ({ data, updateData, draftId }) => {
  const [generating, setGenerating] = useState(false);

  const generateAgreementHash = async () => {
    setGenerating(true);
    
    try {
      const agreementData = JSON.stringify({
        type: data.agreementType,
        title: data.agreementTitle,
        parties: data.parties,
        royaltyRate: data.royaltyRate,
        timestamp: new Date().toISOString()
      });

      const encoder = new TextEncoder();
      const dataBuffer = encoder.encode(agreementData);
      const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer);
      
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      const hash = 'SHA256:' + hashHex;
      
      updateData({ agreementHash: hash });
      setGenerating(false);
      toast.success('Agreement hash generated using Web Crypto API');
    } catch (error) {
      console.error('Hash generation failed:', error);
      toast.error('Failed to generate hash. Please try again.');
      setGenerating(false);
    }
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

  // Convert parties to participant format for SignatureReminderConfig
  const participants = parties.map(party => ({
    id: party.id,
    email: party.email || `${party.legalName.toLowerCase().replace(/\s+/g, '.')}@company.com`,
    role: party.role,
    invitation_status: 'accepted'
  }));

  return (
    <Tabs defaultValue="verification" className="space-y-6">
      <TabsList className="grid grid-cols-3 w-full">
        <TabsTrigger value="verification">Verification</TabsTrigger>
        <TabsTrigger value="signatures">Signatures</TabsTrigger>
        <TabsTrigger value="reminders">
          <Bell className="w-4 h-4 mr-2" />
          Reminders
        </TabsTrigger>
      </TabsList>
      
      <TabsContent value="verification" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Hash className="w-5 h-5 text-primary" />
              Web Crypto Verification
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3 p-3 bg-primary/10 border border-primary/20 rounded-lg">
              <Shield className="w-5 h-5 text-primary mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-medium">Secure Browser-Based Verification</p>
                <p className="text-xs text-muted-foreground">
                  Uses the Web Crypto API to generate a cryptographic hash of your agreement directly in your browser. 
                  This ensures data privacy and creates an immutable verification signature.
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Generate a SHA-256 hash of the agreement to ensure immutability and verify authenticity.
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
              <Shield className="w-5 h-5 text-primary" />
              Verification Certificate
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Generate a digital certificate proving the integrity and authenticity of the agreement.
            </p>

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
              <Card className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 text-green-700 dark:text-green-400 mb-3">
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
      </TabsContent>
      
      <TabsContent value="signatures" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-primary" />
              Signature Collection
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
      </TabsContent>

      <TabsContent value="reminders" className="space-y-6">
        {draftId ? (
          <SignatureReminderConfig
            draftId={draftId}
            participants={participants}
            onConfigUpdated={() => toast.success('Reminder configuration updated')}
          />
        ) : (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="font-medium mb-2">Save as Draft First</p>
              <p className="text-sm">
                To configure signature reminders, please save this agreement as a draft first.
              </p>
            </CardContent>
          </Card>
        )}
      </TabsContent>
    </Tabs>
  );
};
