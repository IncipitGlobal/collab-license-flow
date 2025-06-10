
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { 
  Users, Star, Eye, Globe, Plus, X, CheckCircle, 
  TrendingUp, Heart, Zap, Target
} from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';
import { toast } from 'sonner';

interface CoBrandingPartnershipProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const CoBrandingPartnership: React.FC<CoBrandingPartnershipProps> = ({
  data,
  updateData
}) => {
  const [newMarketingCommitment, setNewMarketingCommitment] = useState('');
  const [newCrossPromotionalTerm, setNewCrossPromotionalTerm] = useState('');

  const brandingLevels = [
    { value: 'primary', label: 'Primary Branding' },
    { value: 'secondary', label: 'Secondary Branding' },
    { value: 'co-equal', label: 'Co-equal Branding' },
    { value: 'endorsement', label: 'Endorsement Only' }
  ];

  const marketingChannels = [
    'Social Media', 'Email Marketing', 'Website Integration', 'Press Releases',
    'Trade Shows', 'Influencer Partnerships', 'Content Marketing', 'Paid Advertising'
  ];

  const addMarketingCommitment = () => {
    if (!newMarketingCommitment) return;
    const currentCommitments = data.marketingCommitments || [];
    const newCommitment = {
      id: Date.now().toString(),
      type: newMarketingCommitment,
      amount: 0,
      frequency: 'monthly',
      description: newMarketingCommitment
    };
    updateData({ marketingCommitments: [...currentCommitments, newCommitment] });
    setNewMarketingCommitment('');
    toast.success('Marketing commitment added');
  };

  const removeMarketingCommitment = (index: number) => {
    const currentCommitments = data.marketingCommitments || [];
    const updatedCommitments = currentCommitments.filter((_, i) => i !== index);
    updateData({ marketingCommitments: updatedCommitments });
  };

  const addCrossPromotionalTerm = () => {
    if (!newCrossPromotionalTerm) return;
    const currentTerms = data.crossPromotionalTerms || [];
    const newTerm = {
      id: Date.now().toString(),
      type: 'general',
      description: newCrossPromotionalTerm,
      frequency: 'monthly',
      requirements: ''
    };
    updateData({ crossPromotionalTerms: [...currentTerms, newTerm] });
    setNewCrossPromotionalTerm('');
    toast.success('Cross-promotional term added');
  };

  const removeCrossPromotionalTerm = (index: number) => {
    const currentTerms = data.crossPromotionalTerms || [];
    const updatedTerms = currentTerms.filter((_, i) => i !== index);
    updateData({ crossPromotionalTerms: updatedTerms });
  };

  return (
    <div className="space-y-6">
      {/* Brand Usage Guidelines */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-600" />
            Brand Usage Guidelines
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Define how brands can be used together and co-branding requirements
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="branding-level">Branding Level</Label>
              <Select 
                value={data.brandingLevel || ''} 
                onValueChange={(value) => updateData({ brandingLevel: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select branding level" />
                </SelectTrigger>
                <SelectContent>
                  {brandingLevels.map(level => (
                    <SelectItem key={level.value} value={level.value}>
                      {level.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="brand-placement">Brand Placement Priority</Label>
              <Select 
                value={data.brandPlacement || ''} 
                onValueChange={(value) => updateData({ brandPlacement: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select placement" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="left-to-right">Left to Right</SelectItem>
                  <SelectItem value="right-to-left">Right to Left</SelectItem>
                  <SelectItem value="alphabetical">Alphabetical</SelectItem>
                  <SelectItem value="by-contribution">By Contribution</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="logo-usage">Logo Usage Guidelines</Label>
            <Textarea
              id="logo-usage"
              placeholder="Specify logo sizing, placement, color variations, and usage restrictions..."
              value={data.logoUsageGuidelines || ''}
              onChange={(e) => updateData({ logoUsageGuidelines: e.target.value })}
              rows={3}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="brand-approval"
              checked={Boolean(data.brandApprovalRequired)}
              onCheckedChange={(checked) => updateData({ brandApprovalRequired: Boolean(checked) })}
            />
            <Label htmlFor="brand-approval" className="text-sm">
              Require brand approval for all marketing materials
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Marketing Commitments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            Marketing Commitments
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="marketing-spend">Minimum Marketing Spend</Label>
              <Input
                id="marketing-spend"
                type="number"
                placeholder="Enter amount"
                value={data.minimumMarketingSpend || ''}
                onChange={(e) => updateData({ minimumMarketingSpend: Number(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="marketing-currency">Currency</Label>
              <Select 
                value={data.marketingCurrency || ''} 
                onValueChange={(value) => updateData({ marketingCurrency: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="GBP">GBP</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-2">
            <Select value={newMarketingCommitment} onValueChange={setNewMarketingCommitment}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Select marketing commitment" />
              </SelectTrigger>
              <SelectContent>
                {marketingChannels.map(channel => (
                  <SelectItem key={channel} value={channel}>
                    {channel}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={addMarketingCommitment} disabled={!newMarketingCommitment}>
              <Plus className="w-4 h-4 mr-2" />
              Add
            </Button>
          </div>

          {data.marketingCommitments && data.marketingCommitments.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {data.marketingCommitments.map((commitment, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <span className="font-medium">{commitment.description}</span>
                  <Button variant="ghost" size="sm" onClick={() => removeMarketingCommitment(index)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Cross-Promotional Terms */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-600" />
            Cross-Promotional Terms
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="promotion-frequency">Promotion Frequency</Label>
              <Select 
                value={data.promotionFrequency || ''} 
                onValueChange={(value) => updateData({ promotionFrequency: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="on-demand">On Demand</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="content-sharing">Content Sharing Rights</Label>
              <Select 
                value={data.contentSharingRights || ''} 
                onValueChange={(value) => updateData({ contentSharingRights: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select rights level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full">Full Rights</SelectItem>
                  <SelectItem value="limited">Limited Rights</SelectItem>
                  <SelectItem value="approval-required">Approval Required</SelectItem>
                  <SelectItem value="none">No Sharing Rights</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Cross-Promotional Commitments</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Enter cross-promotional commitment"
                value={newCrossPromotionalTerm}
                onChange={(e) => setNewCrossPromotionalTerm(e.target.value)}
                className="flex-1"
              />
              <Button onClick={addCrossPromotionalTerm} disabled={!newCrossPromotionalTerm}>
                <Plus className="w-4 h-4 mr-2" />
                Add
              </Button>
            </div>

            {data.crossPromotionalTerms && data.crossPromotionalTerms.length > 0 && (
              <div className="space-y-2 mt-3">
                {data.crossPromotionalTerms.map((term, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="font-medium">{term.description}</span>
                    <Button variant="ghost" size="sm" onClick={() => removeCrossPromotionalTerm(index)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Social Media Integration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-green-600" />
            Social Media & Digital Integration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="social-mentions"
                checked={Boolean(data.socialMediaMentions)}
                onCheckedChange={(checked) => updateData({ socialMediaMentions: Boolean(checked) })}
              />
              <Label htmlFor="social-mentions" className="text-sm">
                Require mutual social media mentions
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="hashtag-campaigns"
                checked={Boolean(data.hashtagCampaigns)}
                onCheckedChange={(checked) => updateData({ hashtagCampaigns: Boolean(checked) })}
              />
              <Label htmlFor="hashtag-campaigns" className="text-sm">
                Joint hashtag campaigns
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="content-collaboration"
                checked={Boolean(data.contentCollaboration)}
                onCheckedChange={(checked) => updateData({ contentCollaboration: Boolean(checked) })}
              />
              <Label htmlFor="content-collaboration" className="text-sm">
                Co-created content campaigns
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="influencer-access"
                checked={Boolean(data.influencerAccess)}
                onCheckedChange={(checked) => updateData({ influencerAccess: Boolean(checked) })}
              />
              <Label htmlFor="influencer-access" className="text-sm">
                Shared influencer network access
              </Label>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="digital-guidelines">Digital Marketing Guidelines</Label>
            <Textarea
              id="digital-guidelines"
              placeholder="Specify social media posting guidelines, content standards, and digital marketing requirements..."
              value={data.digitalMarketingGuidelines || ''}
              onChange={(e) => updateData({ digitalMarketingGuidelines: e.target.value })}
              rows={2}
            />
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      {(data.brandingLevel || data.marketingCommitments?.length) && (
        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-purple-900">Co-branding Summary</span>
            </div>
            <div className="text-sm text-purple-700 space-y-1">
              <p>• Branding level: {data.brandingLevel || 'Not set'}</p>
              <p>• Marketing commitments: {data.marketingCommitments?.length || 0}</p>
              <p>• Cross-promotional terms: {data.crossPromotionalTerms?.length || 0}</p>
              <p>• Brand approval required: {data.brandApprovalRequired ? 'Yes' : 'No'}</p>
              <p>• Social media integration: {[data.socialMediaMentions, data.hashtagCampaigns, data.contentCollaboration, data.influencerAccess].filter(Boolean).length}/4 enabled</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
