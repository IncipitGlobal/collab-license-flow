
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { 
  CheckCircle, Shield, Download, FileText, Hash, 
  Users, Target, Clock, Zap, AlertCircle
} from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface TokenizationVerificationProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const TokenizationVerification: React.FC<TokenizationVerificationProps> = ({
  data,
  updateData
}) => {
  const [isTokenizing, setIsTokenizing] = useState(false);
  const [showTokenModal, setShowTokenModal] = useState(false);
  const [tokenizationProgress, setTokenizationProgress] = useState(0);

  const handleTokenizeAgreement = async () => {
    setIsTokenizing(true);
    setTokenizationProgress(0);
    
    // Simulate tokenization process with toasts
    const steps = [
      'Validating agreement data...',
      'Generating composite token...',
      'Creating digital signature...',
      'Storing in Supabase...',
      'Finalizing verification...'
    ];

    for (let i = 0; i < steps.length; i++) {
      toast.info(steps[i]);
      setTokenizationProgress((i + 1) * 20);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }

    // Generate tokenization data
    const compositeTokenId = `PANDORA-${Date.now()}`;
    const agreementHash = `0x${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
    const digitalSignature = `DS-${Date.now()}-${Math.random().toString(36).substring(2, 10)}`;

    const tokenMetadata = (data.assets || []).map(asset => ({
      assetId: asset.id,
      tokenId: `${compositeTokenId}-${asset.id}`,
      hash: `0x${Math.random().toString(36).substring(2, 15)}`,
      generatedAt: new Date().toISOString(),
      status: 'verified' as const,
      verificationScore: Math.floor(Math.random() * 20) + 80
    }));

    updateData({
      tokenizationComplete: true,
      compositeTokenId,
      tokenMetadata,
      blockchainNetwork: 'Lovable-Supabase',
      tokenStandard: 'PANDORA-SLA',
      immutableMetadata: true,
      enableTransfers: false,
      royaltyEnforcement: true,
      complianceTracking: true,
      moduleStates: {
        ...data.moduleStates,
        performanceDashboard: true,
        auditTrail: true,
        amendmentEngine: true
      }
    });

    setIsTokenizing(false);
    setTokenizationProgress(100);
    toast.success('Agreement successfully tokenized!');
    setShowTokenModal(true);
  };

  const handleDownloadPDF = () => {
    toast.success('PDF with embedded signature and metadata will be generated');
    // In real implementation, this would generate and download the PDF
  };

  const getAgreementMetadata = () => {
    return {
      title: data.agreementTitle || 'Untitled Agreement',
      parties: data.parties?.length || 0,
      assets: data.assets?.length || 0,
      territories: data.territories?.length || 0,
      royaltyRate: data.royaltyRate || 0,
      effectiveDate: data.effectiveDate,
      terminationDate: data.terminationDate,
      hash: `0x${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`,
      digitalSignature: `DS-${Date.now()}-${Math.random().toString(36).substring(2, 10)}`
    };
  };

  const metadata = getAgreementMetadata();

  return (
    <div className="space-y-6">
      {/* Pre-Tokenization Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            Agreement Readiness Check
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Verify all required data before tokenization
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Agreement Details</span>
                <Badge variant={data.agreementTitle ? "default" : "secondary"}>
                  {data.agreementTitle ? 'Complete' : 'Missing'}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Parties ({metadata.parties})</span>
                <Badge variant={metadata.parties >= 2 ? "default" : "secondary"}>
                  {metadata.parties >= 2 ? 'Valid' : 'Insufficient'}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">IP Assets ({metadata.assets})</span>
                <Badge variant={metadata.assets > 0 ? "default" : "secondary"}>
                  {metadata.assets > 0 ? 'Present' : 'Missing'}
                </Badge>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Territories ({metadata.territories})</span>
                <Badge variant={metadata.territories > 0 ? "default" : "secondary"}>
                  {metadata.territories > 0 ? 'Defined' : 'Missing'}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Financial Terms</span>
                <Badge variant={metadata.royaltyRate > 0 ? "default" : "secondary"}>
                  {metadata.royaltyRate > 0 ? 'Set' : 'Missing'}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Legal Safeguards</span>
                <Badge variant={data.liabilityCap ? "default" : "secondary"}>
                  {data.liabilityCap ? 'Configured' : 'Pending'}
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tokenization Process */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-green-600" />
            Tokenization & Verification Process
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Generate tokenized agreement with Lovable-Supabase integration
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {!data.tokenizationComplete ? (
            <>
              <div className="text-center space-y-4">
                {isTokenizing ? (
                  <>
                    <Progress value={tokenizationProgress} className="w-full" />
                    <p className="text-sm text-muted-foreground">
                      Tokenizing agreement... {tokenizationProgress}%
                    </p>
                  </>
                ) : (
                  <Button 
                    onClick={handleTokenizeAgreement}
                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg"
                    disabled={!data.agreementTitle || !metadata.parties || !metadata.assets}
                  >
                    <Shield className="w-5 h-5 mr-2" />
                    Verify & Tokenize Agreement
                  </Button>
                )}
              </div>
              
              {(!data.agreementTitle || !metadata.parties || !metadata.assets) && (
                <div className="p-3 bg-orange-50 rounded-lg">
                  <div className="flex items-center gap-2 text-orange-800 mb-1">
                    <AlertCircle className="w-4 h-4" />
                    <span className="font-medium">Prerequisites Required</span>
                  </div>
                  <p className="text-sm text-orange-700">
                    Complete agreement details, add parties, and upload IP assets before tokenization.
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-4">
              <div className="text-center p-6 bg-green-50 rounded-lg">
                <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-green-800 mb-2">
                  Agreement Successfully Tokenized
                </h3>
                <p className="text-green-700">
                  Your PANDORA SLA has been securely tokenized and stored
                </p>
              </div>

              <Separator />

              {/* Tokenized Agreement Hash & Digital Signature */}
              <Card className="bg-blue-50 border-blue-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Hash className="w-4 h-4" />
                    Tokenized Agreement Hash
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="font-mono text-sm bg-white p-3 rounded border break-all">
                    {metadata.hash}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-purple-50 border-purple-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Digital Signature
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="font-mono text-sm bg-white p-3 rounded border break-all">
                    {metadata.digitalSignature}
                  </div>
                </CardContent>
              </Card>

              {/* Licensing Agreement Metadata Summary */}
              <Card className="bg-gray-50 border-gray-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Licensing Agreement Metadata Summary
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="font-medium">Title:</span>
                      <p className="text-gray-600">{metadata.title}</p>
                    </div>
                    <div>
                      <span className="font-medium">Parties:</span>
                      <p className="text-gray-600">{metadata.parties}</p>
                    </div>
                    <div>
                      <span className="font-medium">Assets:</span>
                      <p className="text-gray-600">{metadata.assets}</p>
                    </div>
                    <div>
                      <span className="font-medium">Territories:</span>
                      <p className="text-gray-600">{metadata.territories}</p>
                    </div>
                    <div>
                      <span className="font-medium">Royalty Rate:</span>
                      <p className="text-gray-600">{metadata.royaltyRate}%</p>
                    </div>
                    <div>
                      <span className="font-medium">Effective Date:</span>
                      <p className="text-gray-600">{metadata.effectiveDate || 'Not set'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Separator />

              <div className="space-y-3">
                <Button 
                  onClick={() => setShowTokenModal(true)}
                  className="w-full"
                  variant="outline"
                >
                  <Target className="w-4 h-4 mr-2" />
                  View Composite Token Details
                </Button>

                <Button 
                  onClick={handleDownloadPDF}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Agreement PDF with Embedded Signature & Hash Metadata
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Composite Token Details Modal */}
      <Dialog open={showTokenModal} onOpenChange={setShowTokenModal}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Hash className="w-5 h-5" />
              Composite Token Breakdown
            </DialogTitle>
            <DialogDescription>
              Complete tokenization metadata and asset breakdown
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Composite Token ID */}
            <div>
              <h4 className="font-medium mb-3">Composite Token ID</h4>
              <div className="font-mono text-sm bg-gray-100 p-3 rounded border break-all">
                {data.compositeTokenId}
              </div>
            </div>

            <Separator />

            {/* Sub-Token Breakdown */}
            <div>
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <Target className="w-4 h-4" />
                Sub-Token Breakdown
              </h4>
              {data.tokenMetadata && data.tokenMetadata.length > 0 ? (
                <div className="space-y-3">
                  {data.tokenMetadata.map((token, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Sub-Token {index + 1}</span>
                        <Badge variant="default">Verified</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="font-medium">Asset ID:</span>
                          <p className="font-mono">{token.assetId}</p>
                        </div>
                        <div>
                          <span className="font-medium">Token ID:</span>
                          <p className="font-mono">{token.tokenId}</p>
                        </div>
                        <div>
                          <span className="font-medium">Hash:</span>
                          <p className="font-mono text-blue-600 break-all">{token.hash}</p>
                        </div>
                        <div>
                          <span className="font-medium">Verification Score:</span>
                          <p>{token.verificationScore}%</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No token metadata available</p>
              )}
            </div>

            <Separator />

            {/* Individual Contributors & Usage Rules */}
            <div>
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <Users className="w-4 h-4" />
                Individual Contributors & Usage Rules
              </h4>
              <div className="space-y-3">
                {data.parties?.map((party, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-medium">{party.legalName}</span>
                        <p className="text-sm text-gray-600 capitalize">{party.role}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">{party.revenueShare}% revenue</Badge>
                        {party.aiContributionScore && (
                          <p className="text-xs text-gray-500 mt-1">
                            AI Score: {party.aiContributionScore}%
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Linked Sales Terms */}
            <div>
              <h4 className="font-medium mb-3">Linked Sales Terms</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Royalty Rate:</span>
                  <p>{data.royaltyRate || 0}%</p>
                </div>
                <div>
                  <span className="font-medium">Currency:</span>
                  <p>{data.currency || 'USD'}</p>
                </div>
                <div>
                  <span className="font-medium">Payment Frequency:</span>
                  <p className="capitalize">{data.paymentFrequency || 'Not set'}</p>
                </div>
                <div>
                  <span className="font-medium">Min. Guarantee:</span>
                  <p>${data.minimumGuarantee?.toLocaleString() || 0}</p>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
