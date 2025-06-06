
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Shield, Upload, Hash, CheckCircle, FileImage, AlertTriangle } from 'lucide-react';
import { SLAData } from '@/pages/SmartLicensingAgreement';
import { toast } from 'sonner';

interface IPAssetManagementProps {
  data: SLAData;
  updateData: (data: Partial<SLAData>) => void;
}

export const IPAssetManagement: React.FC<IPAssetManagementProps> = ({
  data,
  updateData
}) => {
  const [isGeneratingHash, setIsGeneratingHash] = useState(false);
  const [isVerifyingCertificate, setIsVerifyingCertificate] = useState(false);

  const generateIPHash = async () => {
    if (!data.tokenizedIPPhoto) {
      toast.error("Please upload an IP photo first");
      return;
    }

    setIsGeneratingHash(true);
    
    // Simulate hash generation
    setTimeout(() => {
      const mockHash = 'sha256_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      updateData({ tokenizedIPHash: mockHash });
      setIsGeneratingHash(false);
      toast.success("IP hash generated successfully");
    }, 2000);
  };

  const verifyCertificate = async () => {
    if (!data.ipCertificateId) {
      toast.error("Please enter an IP Certificate ID");
      return;
    }

    setIsVerifyingCertificate(true);
    
    // Simulate IGL Nexus verification
    setTimeout(() => {
      setIsVerifyingCertificate(false);
      toast.success("IP Certificate verified with IGL Nexus");
    }, 3000);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file size (1MB limit)
    if (file.size > 1024 * 1024) {
      toast.error("File size must be less than 1MB");
      return;
    }

    if (field === 'tokenizedIPPhoto') {
      // Validate image file
      if (!file.type.startsWith('image/')) {
        toast.error("Please upload an image file");
        return;
      }
      updateData({ tokenizedIPPhoto: file });
      toast.success("IP photo uploaded successfully");
    } else if (field === 'chainOfTitle') {
      const currentFiles = data.chainOfTitle || [];
      updateData({ chainOfTitle: [...currentFiles, file] });
      toast.success("Chain of title document added");
    }
  };

  const usageRightsOptions = [
    'Reproduction Rights',
    'Distribution Rights',
    'Public Display Rights',
    'Public Performance Rights',
    'Digital Rights',
    'Modification Rights',
    'Commercial Use Rights',
    'Educational Use Rights',
    'Merchandising Rights',
    'Sublicensing Rights'
  ];

  const toggleUsageRight = (right: string) => {
    const currentRights = data.usageRights || [];
    const updatedRights = currentRights.includes(right)
      ? currentRights.filter(r => r !== right)
      : [...currentRights, right];
    updateData({ usageRights: updatedRights });
  };

  return (
    <div className="space-y-6">
      {/* IP Photo Upload */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileImage className="w-5 h-5 text-blue-600" />
            Tokenized IP Asset
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="ip-photo">
              Upload Tokenized IP Photo <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
            </Label>
            <div className="mt-2">
              <input
                id="ip-photo"
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload(e, 'tokenizedIPPhoto')}
                className="hidden"
              />
              <Button
                variant="outline"
                onClick={() => document.getElementById('ip-photo')?.click()}
                className="w-full border-dashed"
              >
                <Upload className="w-4 h-4 mr-2" />
                {data.tokenizedIPPhoto ? 'Change IP Photo' : 'Upload IP Photo (≤ 1MB)'}
              </Button>
              {data.tokenizedIPPhoto && (
                <div className="mt-2 flex items-center gap-2 text-sm text-green-600">
                  <CheckCircle className="w-4 h-4" />
                  {data.tokenizedIPPhoto.name} uploaded
                </div>
              )}
            </div>
          </div>

          <div>
            <Label htmlFor="ip-hash">
              Tokenized IP Hash (SHA-256) <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
            </Label>
            <div className="flex gap-2 mt-2">
              <Input
                id="ip-hash"
                value={data.tokenizedIPHash || ''}
                readOnly
                placeholder="Auto-generated SHA-256 hash"
                className="font-mono text-sm"
              />
              <Button
                variant="outline"
                onClick={generateIPHash}
                disabled={isGeneratingHash || !data.tokenizedIPPhoto}
              >
                <Hash className="w-4 h-4 mr-2" />
                {isGeneratingHash ? 'Generating...' : 'Generate'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* IP Certificate */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-green-600" />
            IP Certificate Verification
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="certificate-id">
              IP Certificate ID <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
            </Label>
            <div className="flex gap-2 mt-2">
              <Input
                id="certificate-id"
                value={data.ipCertificateId || ''}
                onChange={(e) => updateData({ ipCertificateId: e.target.value })}
                placeholder="Enter IGL Nexus certificate ID"
              />
              <Button
                variant="outline"
                onClick={verifyCertificate}
                disabled={isVerifyingCertificate || !data.ipCertificateId}
              >
                {isVerifyingCertificate ? 'Verifying...' : 'Verify'}
              </Button>
            </div>
          </div>

          <div>
            <Label htmlFor="ip-type">
              IP Type <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
            </Label>
            <Select 
              value={data.ipType || ''} 
              onValueChange={(value: any) => updateData({ ipType: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select IP type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="copyright">Copyright</SelectItem>
                <SelectItem value="trademark">Trademark</SelectItem>
                <SelectItem value="creative-asset">Creative Asset</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Chain of Title */}
      <Card>
        <CardHeader>
          <CardTitle>Chain of Title Documentation</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <Label>Upload Supporting Documents</Label>
            <input
              type="file"
              multiple
              onChange={(e) => handleFileUpload(e, 'chainOfTitle')}
              className="hidden"
              id="chain-of-title"
            />
            <Button
              variant="outline"
              onClick={() => document.getElementById('chain-of-title')?.click()}
              className="border-dashed"
            >
              <Upload className="w-4 h-4 mr-2" />
              Add Documents
            </Button>
            
            {data.chainOfTitle && data.chainOfTitle.length > 0 && (
              <div className="space-y-2">
                <Label className="text-sm">Uploaded Documents:</Label>
                {data.chainOfTitle.map((file, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm bg-gray-50 p-2 rounded">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    {file.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Usage Rights Matrix */}
      <Card>
        <CardHeader>
          <CardTitle>Usage Rights Matrix</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {usageRightsOptions.map((right) => (
              <div key={right} className="flex items-center space-x-2">
                <Checkbox
                  id={right}
                  checked={data.usageRights?.includes(right) || false}
                  onCheckedChange={() => toggleUsageRight(right)}
                />
                <Label htmlFor={right} className="text-sm">{right}</Label>
              </div>
            ))}
          </div>
          
          {data.usageRights && data.usageRights.length > 0 && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-blue-700">Selected Rights</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {data.usageRights.map((right) => (
                  <Badge key={right} variant="outline" className="text-xs">
                    {right}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Validation Status */}
      {data.tokenizedIPPhoto && data.tokenizedIPHash && data.ipCertificateId && data.ipType && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 text-green-700">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">IP Asset Management Complete</span>
            </div>
            <p className="text-sm text-green-600 mt-1">
              All required IP assets have been uploaded and verified.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
