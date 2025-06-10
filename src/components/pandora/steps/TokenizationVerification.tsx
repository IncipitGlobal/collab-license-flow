
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { 
  CheckCircle, Shield, Hash, FileText, Download, 
  Zap, Lock, Key, Verified, AlertTriangle, Plus, 
  Database, Globe, Settings, Eye
} from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';
import { toast } from 'sonner';

interface TokenizationVerificationProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

interface TokenMetadata {
  assetId: string;
  tokenId: string;
  hash: string;
  generatedAt: string;
  status: 'pending' | 'generated' | 'verified' | 'failed';
  verificationScore?: number;
  blockchainTxId?: string;
}

export const TokenizationVerification: React.FC<TokenizationVerificationProps> = ({
  data,
  updateData
}) => {
  const [tokenizationProgress, setTokenizationProgress] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedBlockchain, setSelectedBlockchain] = useState('ethereum');

  const blockchainOptions = [
    { value: 'ethereum', label: 'Ethereum', fee: '$15-50' },
    { value: 'polygon', label: 'Polygon', fee: '$0.01-1' },
    { value: 'bsc', label: 'Binance Smart Chain', fee: '$0.20-2' },
    { value: 'avalanche', label: 'Avalanche', fee: '$0.50-5' },
    { value: 'private', label: 'Private Network', fee: 'Free' }
  ];

  const generateCompositeToken = async () => {
    if (!data.assets || data.assets.length === 0) {
      toast.error('No assets found to tokenize');
      return;
    }

    setIsGenerating(true);
    setTokenizationProgress(0);

    // Simulate tokenization process
    const steps = [
      'Analyzing assets...',
      'Generating metadata...',
      'Creating composite hash...',
      'Validating structure...',
      'Generating tokens...',
      'Blockchain deployment...',
      'Verification complete!'
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setTokenizationProgress(((i + 1) / steps.length) * 100);
      toast.info(steps[i]);
    }

    // Generate token metadata for each asset
    const tokenMetadata: TokenMetadata[] = data.assets.map((asset, index) => ({
      assetId: asset.id,
      tokenId: `TOK-${Date.now()}-${index.toString().padStart(3, '0')}`,
      hash: `0x${Math.random().toString(16).substr(2, 64)}`,
      generatedAt: new Date().toISOString(),
      status: 'verified' as const,
      verificationScore: 95 + Math.floor(Math.random() * 5),
      blockchainTxId: `0x${Math.random().toString(16).substr(2, 64)}`
    }));

    updateData({ 
      tokenMetadata,
      tokenizationComplete: true,
      blockchainNetwork: selectedBlockchain,
      compositeTokenId: `COMP-${Date.now()}`
    });

    setIsGenerating(false);
    toast.success('Tokenization completed successfully!');
  };

  const downloadPDF = () => {
    toast.info('PDF generation started - this may take a few moments');
    // Simulate PDF generation
    setTimeout(() => {
      toast.success('Agreement PDF ready for download');
    }, 2000);
  };

  const exportBlockchainData = () => {
    const blockchainData = {
      compositeTokenId: (data as any).compositeTokenId,
      network: (data as any).blockchainNetwork,
      tokenMetadata: data.tokenMetadata,
      agreementHash: `0x${Math.random().toString(16).substr(2, 64)}`,
      timestamp: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(blockchainData, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pandora-blockchain-data.json';
    a.click();
    URL.revokeObjectURL(url);
    
    toast.success('Blockchain data exported');
  };

  const tokenMetadata = data.tokenMetadata || [];
  const isTokenized = Boolean((data as any).tokenizationComplete);

  return (
    <div className="space-y-6">
      {/* Introduction */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Final Tokenization & Verification
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Generate composite tokens with embedded metadata, deploy to blockchain, 
            and create verifiable agreement documents.
          </p>
        </CardHeader>
      </Card>

      {/* Pre-Tokenization Summary */}
      {!isTokenized && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5 text-blue-600" />
              Pre-Tokenization Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-3 border rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{data.assets?.length || 0}</div>
                <div className="text-sm text-muted-foreground">Assets</div>
              </div>
              <div className="text-center p-3 border rounded-lg">
                <div className="text-2xl font-bold text-green-600">{data.parties?.length || 0}</div>
                <div className="text-sm text-muted-foreground">Parties</div>
              </div>
              <div className="text-center p-3 border rounded-lg">
                <div className="text-2xl font-bold text-purple-600">{data.territories?.length || 0}</div>
                <div className="text-sm text-muted-foreground">Territories</div>
              </div>
              <div className="text-center p-3 border rounded-lg">
                <div className="text-2xl font-bold text-orange-600">{data.completedSteps.length}</div>
                <div className="text-sm text-muted-foreground">Completed Steps</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Blockchain Configuration */}
      {!isTokenized && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-gray-600" />
              Blockchain Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="blockchain-network">Target Blockchain</Label>
                <Select value={selectedBlockchain} onValueChange={setSelectedBlockchain}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select blockchain" />
                  </SelectTrigger>
                  <SelectContent>
                    {blockchainOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        <div className="flex justify-between items-center w-full">
                          <span>{option.label}</span>
                          <Badge variant="outline" className="ml-2">{option.fee}</Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="token-standard">Token Standard</Label>
                <Select 
                  value={(data as any).tokenStandard || 'ERC-721'} 
                  onValueChange={(value) => updateData({ tokenStandard: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select standard" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ERC-721">ERC-721 (NFT)</SelectItem>
                    <SelectItem value="ERC-1155">ERC-1155 (Multi-Token)</SelectItem>
                    <SelectItem value="Custom">Custom Standard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="immutable-metadata"
                  checked={Boolean((data as any).immutableMetadata)}
                  onCheckedChange={(checked) => updateData({ immutableMetadata: Boolean(checked) })}
                />
                <Label htmlFor="immutable-metadata" className="text-sm">
                  Make metadata immutable
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="enable-transfers"
                  checked={Boolean((data as any).enableTransfers)}
                  onCheckedChange={(checked) => updateData({ enableTransfers: Boolean(checked) })}
                />
                <Label htmlFor="enable-transfers" className="text-sm">
                  Enable token transfers
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="royalty-enforcement"
                  checked={Boolean((data as any).royaltyEnforcement)}
                  onCheckedChange={(checked) => updateData({ royaltyEnforcement: Boolean(checked) })}
                />
                <Label htmlFor="royalty-enforcement" className="text-sm">
                  Enforce on-chain royalties
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="compliance-tracking"
                  checked={Boolean((data as any).complianceTracking)}
                  onCheckedChange={(checked) => updateData({ complianceTracking: Boolean(checked) })}
                />
                <Label htmlFor="compliance-tracking" className="text-sm">
                  Enable compliance tracking
                </Label>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tokenization Process */}
      {!isTokenized && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-600" />
              Generate Composite Token
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isGenerating && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Tokenization Progress</span>
                  <span className="text-sm text-muted-foreground">{Math.round(tokenizationProgress)}%</span>
                </div>
                <Progress value={tokenizationProgress} className="h-2" />
              </div>
            )}

            <Button 
              onClick={generateCompositeToken} 
              disabled={isGenerating || !data.assets?.length}
              className="w-full"
              size="lg"
            >
              {isGenerating ? (
                <>
                  <Zap className="w-4 h-4 mr-2 animate-spin" />
                  Generating Tokens...
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4 mr-2" />
                  Generate & Deploy Tokens
                </>
              )}
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              This will create verifiable tokens for all assets and deploy to {blockchainOptions.find(b => b.value === selectedBlockchain)?.label}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Token Metadata Display */}
      {isTokenized && tokenMetadata.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5 text-green-600" />
              Generated Token Metadata
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tokenMetadata.map((token: TokenMetadata) => (
                <div key={token.tokenId} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <Verified className="w-5 h-5 mt-1 text-green-600" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-medium">{token.tokenId}</h4>
                          <Badge 
                            variant={token.status === 'verified' ? 'default' : 'secondary'}
                          >
                            {token.status}
                          </Badge>
                          {token.verificationScore && (
                            <Badge variant="outline">
                              {token.verificationScore}% verified
                            </Badge>
                          )}
                        </div>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <p><strong>Asset ID:</strong> {token.assetId}</p>
                          <p><strong>Hash:</strong> <code className="text-xs">{token.hash}</code></p>
                          <p><strong>Generated:</strong> {new Date(token.generatedAt).toLocaleString()}</p>
                          {token.blockchainTxId && (
                            <p><strong>Blockchain TX:</strong> <code className="text-xs">{token.blockchainTxId}</code></p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Verification & Export */}
      {isTokenized && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Verification & Export
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button onClick={downloadPDF} variant="outline" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Download Agreement PDF
              </Button>

              <Button onClick={exportBlockchainData} variant="outline" className="w-full">
                <Database className="w-4 h-4 mr-2" />
                Export Blockchain Data
              </Button>
            </div>

            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-900">Tokenization Complete</span>
              </div>
              <div className="text-sm text-green-700">
                <p><strong>Composite Token ID:</strong> {(data as any).compositeTokenId}</p>
                <p><strong>Blockchain Network:</strong> {blockchainOptions.find(b => b.value === (data as any).blockchainNetwork)?.label}</p>
                <p><strong>Total Tokens Generated:</strong> {tokenMetadata.length}</p>
                <p><strong>Verification Status:</strong> All tokens verified successfully</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Post-Tokenization Actions */}
      {isTokenized && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-purple-600" />
              Post-Tokenization Management
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="monitoring-enabled"
                  checked={Boolean((data as any).monitoringEnabled)}
                  onCheckedChange={(checked) => updateData({ monitoringEnabled: Boolean(checked) })}
                />
                <Label htmlFor="monitoring-enabled" className="text-sm">
                  Enable real-time token monitoring
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="auto-compliance"
                  checked={Boolean((data as any).autoComplianceChecks)}
                  onCheckedChange={(checked) => updateData({ autoComplianceChecks: Boolean(checked) })}
                />
                <Label htmlFor="auto-compliance" className="text-sm">
                  Automated compliance checks
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="usage-analytics"
                  checked={Boolean((data as any).usageAnalytics)}
                  onCheckedChange={(checked) => updateData({ usageAnalytics: Boolean(checked) })}
                />
                <Label htmlFor="usage-analytics" className="text-sm">
                  Track token usage analytics
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="marketplace-listing"
                  checked={Boolean((data as any).marketplaceListing)}
                  onCheckedChange={(checked) => updateData({ marketplaceListing: Boolean(checked) })}
                />
                <Label htmlFor="marketplace-listing" className="text-sm">
                  List tokens in IP marketplace
                </Label>
              </div>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">What's Next?</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Tokens are now active on the blockchain</li>
                <li>• Performance Dashboard and Audit Trail modules are enabled</li>
                <li>• Amendment Engine is ready for future contract updates</li>
                <li>• Agreement parties can now access their token portfolios</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
