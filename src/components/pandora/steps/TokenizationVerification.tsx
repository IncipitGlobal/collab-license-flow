
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { 
  Shield, 
  Link, 
  CheckCircle, 
  AlertTriangle, 
  Copy,
  QrCode,
  FileSignature,
  Clock,
  Globe
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';

interface TokenizationVerificationProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const TokenizationVerification: React.FC<TokenizationVerificationProps> = ({ data, updateData }) => {
  const [isTokenizing, setIsTokenizing] = useState(false);
  const [tokenizationProgress, setTokenizationProgress] = useState(0);

  const updateTokenizationData = (updates: any) => {
    updateData({
      tokenizationData: {
        ...data.tokenizationData,
        ...updates
      }
    });
  };

  const handleTokenize = async () => {
    setIsTokenizing(true);
    setTokenizationProgress(0);
    
    // Simulate tokenization process
    const steps = [20, 40, 60, 80, 100];
    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setTokenizationProgress(step);
    }
    
    // Generate mock blockchain data
    updateTokenizationData({
      smartContractAddress: '0x' + Math.random().toString(16).substring(2, 42),
      tokenId: Math.floor(Math.random() * 10000).toString(),
      ipfsHash: 'Qm' + Math.random().toString(36).substring(2, 46),
      digitalSignature: true,
      timestampVerification: true
    });
    
    setIsTokenizing(false);
  };

  const addChainOfCustodyEntry = () => {
    const newEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      action: 'Asset Verified',
      party: data.parties?.[0]?.legalName || 'Unknown Party',
      signature: '0x' + Math.random().toString(16).substring(2, 42)
    };

    updateTokenizationData({
      chainOfCustody: [...(data.tokenizationData?.chainOfCustody || []), newEntry]
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            Digital Asset Tokenization & Verification
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Convert your IP assets into blockchain-verified digital tokens with immutable proof of ownership
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Tokenization Settings */}
          <div className="space-y-4">
            <h3 className="font-medium">Blockchain Configuration</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Blockchain Network</Label>
                <Select
                  value={data.tokenizationData?.blockchainNetwork || ''}
                  onValueChange={(value) => updateTokenizationData({ blockchainNetwork: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select network" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ethereum">Ethereum Mainnet</SelectItem>
                    <SelectItem value="polygon">Polygon</SelectItem>
                    <SelectItem value="binance">Binance Smart Chain</SelectItem>
                    <SelectItem value="avalanche">Avalanche</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Token Standard</Label>
                <Select
                  value={data.tokenizationData?.tokenStandard || ''}
                  onValueChange={(value) => updateTokenizationData({ tokenStandard: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select standard" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ERC-721">ERC-721 (NFT)</SelectItem>
                    <SelectItem value="ERC-1155">ERC-1155 (Multi-Token)</SelectItem>
                    <SelectItem value="ERC-20">ERC-20 (Fungible)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Verification Level</Label>
                <Select
                  value={data.tokenizationData?.verificationLevel || ''}
                  onValueChange={(value) => updateTokenizationData({ verificationLevel: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="basic">Basic</SelectItem>
                    <SelectItem value="enhanced">Enhanced</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Verification Options */}
          <div className="space-y-4">
            <h3 className="font-medium">Verification Features</h3>
            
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

          {/* Tokenization Action */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Asset Tokenization</h3>
              <Button 
                onClick={handleTokenize}
                disabled={isTokenizing || !data.tokenizationData?.blockchainNetwork}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isTokenizing ? 'Tokenizing...' : 'Tokenize Asset'}
              </Button>
            </div>

            {isTokenizing && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Tokenization Progress</span>
                  <span>{tokenizationProgress}%</span>
                </div>
                <Progress value={tokenizationProgress} className="h-2" />
              </div>
            )}
          </div>

          {/* Blockchain Results */}
          {data.tokenizationData?.smartContractAddress && (
            <Card className="bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-green-800 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Tokenization Complete
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Smart Contract Address</Label>
                    <div className="flex items-center gap-2">
                      <Input 
                        value={data.tokenizationData.smartContractAddress} 
                        readOnly 
                        className="font-mono text-xs"
                      />
                      <Button size="sm" variant="outline">
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Token ID</Label>
                    <div className="flex items-center gap-2">
                      <Input 
                        value={data.tokenizationData.tokenId || ''} 
                        readOnly 
                        className="font-mono"
                      />
                      <Button size="sm" variant="outline">
                        <QrCode className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label>IPFS Hash</Label>
                    <div className="flex items-center gap-2">
                      <Input 
                        value={data.tokenizationData.ipfsHash || ''} 
                        readOnly 
                        className="font-mono text-xs"
                      />
                      <Button size="sm" variant="outline">
                        <Globe className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Chain of Custody */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Chain of Custody</h3>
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
              <p className="text-sm text-muted-foreground">No custody entries yet</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
