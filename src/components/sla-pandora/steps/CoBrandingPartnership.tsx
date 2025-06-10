
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Link, Plus, X, CheckCircle, Handshake, DollarSign, Users } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface CoBrandingPartnershipProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const CoBrandingPartnership: React.FC<CoBrandingPartnershipProps> = ({ data, updateData }) => {
  const [newPartner, setNewPartner] = useState({
    partnerName: '',
    partnershipType: '',
    brandGuidelines: '',
    approvalProcess: '',
    qualityStandards: '',
    marketingCommitment: 0,
    exclusivityLevel: '',
    revenue: 0,
    duration: 12
  });

  const [newMarketing, setNewMarketing] = useState({
    type: '',
    amount: 0,
    frequency: '',
    description: ''
  });

  const [newPromotion, setNewPromotion] = useState({
    type: '',
    description: '',
    frequency: '',
    requirements: ''
  });

  const addBrandPartnership = () => {
    if (!newPartner.partnerName || !newPartner.partnershipType) {
      toast.error('Please fill in partner name and partnership type');
      return;
    }

    const partnership = {
      id: Date.now().toString(),
      ...newPartner
    };

    const currentPartnerships = data.brandPartnerships || [];
    updateData({ brandPartnerships: [...currentPartnerships, partnership] });
    
    setNewPartner({
      partnerName: '',
      partnershipType: '',
      brandGuidelines: '',
      approvalProcess: '',
      qualityStandards: '',
      marketingCommitment: 0,
      exclusivityLevel: '',
      revenue: 0,
      duration: 12
    });
    
    toast.success('Brand partnership added');
  };

  const removeBrandPartnership = (id: string) => {
    const updatedPartnerships = (data.brandPartnerships || []).filter(p => p.id !== id);
    updateData({ brandPartnerships: updatedPartnerships });
    toast.success('Partnership removed');
  };

  const addMarketingCommitment = () => {
    if (!newMarketing.type || !newMarketing.amount) {
      toast.error('Please fill in marketing type and amount');
      return;
    }

    const commitment = {
      id: Date.now().toString(),
      ...newMarketing
    };

    const currentCommitments = data.marketingCommitments || [];
    updateData({ marketingCommitments: [...currentCommitments, commitment] });
    
    setNewMarketing({
      type: '',
      amount: 0,
      frequency: '',
      description: ''
    });
    
    toast.success('Marketing commitment added');
  };

  const addCrossPromotion = () => {
    if (!newPromotion.type || !newPromotion.description) {
      toast.error('Please fill in promotion type and description');
      return;
    }

    const promotion = {
      id: Date.now().toString(),
      ...newPromotion
    };

    const currentPromotions = data.crossPromotionalTerms || [];
    updateData({ crossPromotionalTerms: [...currentPromotions, promotion] });
    
    setNewPromotion({
      type: '',
      description: '',
      frequency: '',
      requirements: ''
    });
    
    toast.success('Cross-promotional term added');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Link className="w-5 h-5 text-purple-600" />
            Co-branding & Partnership Management
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure brand partnerships, marketing commitments, and cross-promotional activities
          </p>
        </CardHeader>
      </Card>

      <Tabs defaultValue="partnerships" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="partnerships">Brand Partnerships</TabsTrigger>
          <TabsTrigger value="marketing">Marketing Commitments</TabsTrigger>
          <TabsTrigger value="promotion">Cross-Promotion</TabsTrigger>
          <TabsTrigger value="guidelines">Brand Guidelines</TabsTrigger>
        </TabsList>

        {/* Brand Partnerships Tab */}
        <TabsContent value="partnerships" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Handshake className="w-5 h-5" />
                Add Brand Partnership
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="partner-name">Partner Name *</Label>
                  <Input
                    id="partner-name"
                    value={newPartner.partnerName}
                    onChange={(e) => setNewPartner({...newPartner, partnerName: e.target.value})}
                    placeholder="Enter partner company name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="partnership-type">Partnership Type *</Label>
                  <Select value={newPartner.partnershipType} onValueChange={(value) => setNewPartner({...newPartner, partnershipType: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select partnership type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="strategic">Strategic Partnership</SelectItem>
                      <SelectItem value="marketing">Marketing Partnership</SelectItem>
                      <SelectItem value="distribution">Distribution Partnership</SelectItem>
                      <SelectItem value="co-branding">Co-branding Agreement</SelectItem>
                      <SelectItem value="licensing">Licensing Partnership</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="exclusivity">Exclusivity Level</Label>
                  <Select value={newPartner.exclusivityLevel} onValueChange={(value) => setNewPartner({...newPartner, exclusivityLevel: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select exclusivity level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="exclusive">Exclusive</SelectItem>
                      <SelectItem value="semi-exclusive">Semi-Exclusive</SelectItem>
                      <SelectItem value="non-exclusive">Non-Exclusive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (months)</Label>
                  <Input
                    id="duration"
                    type="number"
                    value={newPartner.duration}
                    onChange={(e) => setNewPartner({...newPartner, duration: parseInt(e.target.value) || 0})}
                    placeholder="12"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="marketing-commitment">Marketing Commitment ($)</Label>
                  <Input
                    id="marketing-commitment"
                    type="number"
                    value={newPartner.marketingCommitment}
                    onChange={(e) => setNewPartner({...newPartner, marketingCommitment: parseFloat(e.target.value) || 0})}
                    placeholder="0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="revenue">Expected Revenue ($)</Label>
                  <Input
                    id="revenue"
                    type="number"
                    value={newPartner.revenue}
                    onChange={(e) => setNewPartner({...newPartner, revenue: parseFloat(e.target.value) || 0})}
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="brand-guidelines">Brand Guidelines</Label>
                <Textarea
                  id="brand-guidelines"
                  value={newPartner.brandGuidelines}
                  onChange={(e) => setNewPartner({...newPartner, brandGuidelines: e.target.value})}
                  placeholder="Describe brand guidelines and requirements..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="quality-standards">Quality Standards</Label>
                <Textarea
                  id="quality-standards"
                  value={newPartner.qualityStandards}
                  onChange={(e) => setNewPartner({...newPartner, qualityStandards: e.target.value})}
                  placeholder="Define quality standards and requirements..."
                />
              </div>

              <Button onClick={addBrandPartnership} className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Add Brand Partnership
              </Button>
            </CardContent>
          </Card>

          {/* Current Partnerships */}
          {data.brandPartnerships && data.brandPartnerships.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Current Brand Partnerships ({data.brandPartnerships.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {data.brandPartnerships.map((partnership) => (
                    <div key={partnership.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-medium">{partnership.partnerName}</span>
                          <Badge variant="outline">{partnership.partnershipType}</Badge>
                          {partnership.exclusivityLevel && (
                            <Badge variant="secondary">{partnership.exclusivityLevel}</Badge>
                          )}
                        </div>
                        <div className="text-sm text-gray-600 grid grid-cols-2 gap-2">
                          <div>Duration: {partnership.duration} months</div>
                          <div>Marketing: ${partnership.marketingCommitment.toLocaleString()}</div>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeBrandPartnership(partnership.id)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Marketing Commitments Tab */}
        <TabsContent value="marketing" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Marketing Commitments
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="marketing-type">Marketing Type *</Label>
                  <Select value={newMarketing.type} onValueChange={(value) => setNewMarketing({...newMarketing, type: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select marketing type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="digital">Digital Marketing</SelectItem>
                      <SelectItem value="traditional">Traditional Media</SelectItem>
                      <SelectItem value="social">Social Media</SelectItem>
                      <SelectItem value="events">Events & Sponsorships</SelectItem>
                      <SelectItem value="influencer">Influencer Marketing</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="marketing-amount">Amount ($) *</Label>
                  <Input
                    id="marketing-amount"
                    type="number"
                    value={newMarketing.amount}
                    onChange={(e) => setNewMarketing({...newMarketing, amount: parseFloat(e.target.value) || 0})}
                    placeholder="0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="marketing-frequency">Frequency</Label>
                  <Select value={newMarketing.frequency} onValueChange={(value) => setNewMarketing({...newMarketing, frequency: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="one-time">One-time</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annually">Annually</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="marketing-description">Description</Label>
                <Textarea
                  id="marketing-description"
                  value={newMarketing.description}
                  onChange={(e) => setNewMarketing({...newMarketing, description: e.target.value})}
                  placeholder="Describe the marketing commitment..."
                />
              </div>

              <Button onClick={addMarketingCommitment} className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Add Marketing Commitment
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Cross-Promotion Tab */}
        <TabsContent value="promotion" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Cross-Promotional Terms
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="promo-type">Promotion Type *</Label>
                  <Select value={newPromotion.type} onValueChange={(value) => setNewPromotion({...newPromotion, type: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select promotion type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="social-media">Social Media</SelectItem>
                      <SelectItem value="newsletter">Newsletter</SelectItem>
                      <SelectItem value="website">Website Feature</SelectItem>
                      <SelectItem value="event">Event Collaboration</SelectItem>
                      <SelectItem value="content">Content Collaboration</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="promo-frequency">Frequency</Label>
                  <Select value={newPromotion.frequency} onValueChange={(value) => setNewPromotion({...newPromotion, frequency: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="campaign-based">Campaign-based</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="promo-description">Description *</Label>
                <Textarea
                  id="promo-description"
                  value={newPromotion.description}
                  onChange={(e) => setNewPromotion({...newPromotion, description: e.target.value})}
                  placeholder="Describe the cross-promotional activity..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="promo-requirements">Requirements</Label>
                <Textarea
                  id="promo-requirements"
                  value={newPromotion.requirements}
                  onChange={(e) => setNewPromotion({...newPromotion, requirements: e.target.value})}
                  placeholder="Specify any requirements or conditions..."
                />
              </div>

              <Button onClick={addCrossPromotion} className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Add Cross-Promotional Term
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Brand Guidelines Tab */}
        <TabsContent value="guidelines" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Brand Guidelines & Standards</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="branding-level">Branding Level</Label>
                  <Select value={data.brandingLevel || ''} onValueChange={(value) => updateData({ brandingLevel: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select branding level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="primary">Primary Branding</SelectItem>
                      <SelectItem value="secondary">Secondary Branding</SelectItem>
                      <SelectItem value="co-equal">Co-equal Branding</SelectItem>
                      <SelectItem value="subtle">Subtle Branding</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="brand-placement">Brand Placement</Label>
                  <Select value={data.brandPlacement || ''} onValueChange={(value) => updateData({ brandPlacement: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select brand placement" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="header">Header</SelectItem>
                      <SelectItem value="footer">Footer</SelectItem>
                      <SelectItem value="watermark">Watermark</SelectItem>
                      <SelectItem value="corner">Corner Placement</SelectItem>
                      <SelectItem value="integrated">Integrated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="min-marketing-spend">Minimum Marketing Spend ($)</Label>
                  <Input
                    id="min-marketing-spend"
                    type="number"
                    value={data.minimumMarketingSpend || ''}
                    onChange={(e) => updateData({ minimumMarketingSpend: parseFloat(e.target.value) || 0 })}
                    placeholder="0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="marketing-currency">Marketing Currency</Label>
                  <Select value={data.marketingCurrency || ''} onValueChange={(value) => updateData({ marketingCurrency: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD</SelectItem>
                      <SelectItem value="EUR">EUR</SelectItem>
                      <SelectItem value="GBP">GBP</SelectItem>
                      <SelectItem value="JPY">JPY</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="logo-usage">Logo Usage Guidelines</Label>
                <Textarea
                  id="logo-usage"
                  value={data.logoUsageGuidelines || ''}
                  onChange={(e) => updateData({ logoUsageGuidelines: e.target.value })}
                  placeholder="Specify logo usage guidelines, size requirements, placement rules..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="digital-guidelines">Digital Marketing Guidelines</Label>
                <Textarea
                  id="digital-guidelines"
                  value={data.digitalMarketingGuidelines || ''}
                  onChange={(e) => updateData({ digitalMarketingGuidelines: e.target.value })}
                  placeholder="Define digital marketing guidelines, social media rules, content standards..."
                />
              </div>

              <div className="space-y-4">
                <Label>Digital Marketing Features</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="social-mentions"
                      checked={data.socialMediaMentions || false}
                      onCheckedChange={(checked) => updateData({ socialMediaMentions: checked as boolean })}
                    />
                    <Label htmlFor="social-mentions">Social Media Mentions</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="hashtag-campaigns"
                      checked={data.hashtagCampaigns || false}
                      onCheckedChange={(checked) => updateData({ hashtagCampaigns: checked as boolean })}
                    />
                    <Label htmlFor="hashtag-campaigns">Hashtag Campaigns</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="content-collaboration"
                      checked={data.contentCollaboration || false}
                      onCheckedChange={(checked) => updateData({ contentCollaboration: checked as boolean })}
                    />
                    <Label htmlFor="content-collaboration">Content Collaboration</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="influencer-access"
                      checked={data.influencerAccess || false}
                      onCheckedChange={(checked) => updateData({ influencerAccess: checked as boolean })}
                    />
                    <Label htmlFor="influencer-access">Influencer Access</Label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Summary */}
      {((data.brandPartnerships && data.brandPartnerships.length > 0) || 
        (data.marketingCommitments && data.marketingCommitments.length > 0) || 
        (data.crossPromotionalTerms && data.crossPromotionalTerms.length > 0)) && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">Co-branding Configuration Active</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium">Brand Partnerships:</span> {data.brandPartnerships?.length || 0}
              </div>
              <div>
                <span className="font-medium">Marketing Commitments:</span> {data.marketingCommitments?.length || 0}
              </div>
              <div>
                <span className="font-medium">Cross-Promotions:</span> {data.crossPromotionalTerms?.length || 0}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
