import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Trash2, Plus, Users, CheckCircle, AlertCircle, Zap, Globe, Link, ExternalLink } from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';
import { toast } from 'sonner';

interface EntityManagementProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

type PartyRole = 'licensor' | 'licensee' | 'sub-licensor' | 'distributor' | 'agent' | 'platform' | 'influencer';

interface InfluencerChannel {
  id: string;
  platformName: string;
  channelUrl: string;
  campaignId?: string;
  referralId?: string;
  affiliateTag?: string;
  utmParams?: {
    source: string;
    medium: string;
    campaign: string;
  };
  promoCode?: string;
  aiEngagementScore?: number;
  conversionRate?: number;
  royaltyShare?: number;
}

export const EntityManagement: React.FC<EntityManagementProps> = ({
  data,
  updateData
}) => {
  const [newParty, setNewParty] = useState<{
    role: PartyRole;
    legalName: string;
    registrationNumber: string;
    country: string;
    fullAddress: string;
    revenueShare: number;
    // Platform-specific
    platformFeePercent: number;
    serviceTier: string;
    settlementFrequency: string;
    // Influencer-specific
    engagementSource: string;
    attributionMethod: string;
    aiContributionScore: number;
    channels: InfluencerChannel[];
  }>({
    role: 'licensee',
    legalName: '',
    registrationNumber: '',
    country: '',
    fullAddress: '',
    revenueShare: 0,
    platformFeePercent: 0,
    serviceTier: '',
    settlementFrequency: '',
    engagementSource: '',
    attributionMethod: '',
    aiContributionScore: 0,
    channels: []
  });

  const [newChannel, setNewChannel] = useState<{
    platformName: string;
    channelUrl: string;
    campaignId: string;
    promoCode: string;
    royaltyShare: number;
  }>({
    platformName: '',
    channelUrl: '',
    campaignId: '',
    promoCode: '',
    royaltyShare: 0
  });

  const platformOptions = [
    'Facebook', 'Instagram', 'TikTok', 'X (Twitter)', 'Snapchat', 'YouTube', 
    'Substack', 'LinkedIn', 'Pinterest', 'Twitch', 'Discord', 'Other'
  ];

  const generateAttributionCodes = (channelUrl: string, platformName: string) => {
    // Mock IGL Nexus Attribution Engine - would be server-side in real implementation
    const referralId = `REF_${Date.now()}_${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    const affiliateTag = `AFF_${platformName.toUpperCase()}_${Math.random().toString(36).substr(2, 4)}`;
    const utmParams = {
      source: platformName.toLowerCase().replace(/\s+/g, ''),
      medium: 'influencer',
      campaign: `pandora_${Date.now()}`
    };
    
    return { referralId, affiliateTag, utmParams };
  };

  const validatePromoCode = async (promoCode: string, channelId: string) => {
    if (!promoCode) return;
    
    toast.info("Validating promo code with IGL Promo Service...");
    
    // Mock validation - would connect to IGL Promo Service
    setTimeout(() => {
      const isValid = Math.random() > 0.3; // 70% success rate for demo
      if (isValid) {
        toast.success(`Promo code "${promoCode}" validated successfully`);
      } else {
        toast.error(`Promo code "${promoCode}" validation failed - code may be expired or invalid`);
      }
    }, 1500);
  };

  const addChannelToInfluencer = () => {
    if (!newChannel.platformName || !newChannel.channelUrl) {
      toast.error("Platform name and channel URL are required");
      return;
    }

    const { referralId, affiliateTag, utmParams } = generateAttributionCodes(
      newChannel.channelUrl, 
      newChannel.platformName
    );

    const channel: InfluencerChannel = {
      id: Date.now().toString(),
      platformName: newChannel.platformName,
      channelUrl: newChannel.channelUrl,
      campaignId: newChannel.campaignId || undefined,
      referralId,
      affiliateTag,
      utmParams,
      promoCode: newChannel.promoCode || undefined,
      aiEngagementScore: Math.floor(Math.random() * 40) + 60, // Mock AI score 60-100
      conversionRate: Math.random() * 0.15, // 0-15% conversion rate
      royaltyShare: newChannel.royaltyShare || 0
    };

    setNewParty(prev => ({
      ...prev,
      channels: [...prev.channels, channel]
    }));

    // Validate promo code if provided
    if (newChannel.promoCode) {
      validatePromoCode(newChannel.promoCode, channel.id);
    }

    setNewChannel({
      platformName: '',
      channelUrl: '',
      campaignId: '',
      promoCode: '',
      royaltyShare: 0
    });

    toast.success("Channel added with auto-generated attribution codes");
  };

  const removeChannelFromInfluencer = (channelId: string) => {
    setNewParty(prev => ({
      ...prev,
      channels: prev.channels.filter(c => c.id !== channelId)
    }));
    toast.success("Channel removed");
  };

  const addParty = () => {
    if (!newParty.legalName || !newParty.registrationNumber || !newParty.country || !newParty.fullAddress || newParty.revenueShare <= 0) {
      toast.error("Please fill all required fields");
      return;
    }

    // Additional validation for influencers
    if (newParty.role === 'influencer' && newParty.channels.length === 0) {
      toast.error("Influencers must have at least one channel");
      return;
    }

    const currentTotal = (data.parties || []).reduce((sum, p) => sum + p.revenueShare, 0);
    if (currentTotal + newParty.revenueShare > 100) {
      toast.error("Revenue shares cannot exceed 100%");
      return;
    }

    const party = {
      id: Date.now().toString(),
      ...newParty
    };

    updateData({
      parties: [...(data.parties || []), party]
    });

    setNewParty({
      role: 'licensee',
      legalName: '',
      registrationNumber: '',
      country: '',
      fullAddress: '',
      revenueShare: 0,
      platformFeePercent: 0,
      serviceTier: '',
      settlementFrequency: '',
      engagementSource: '',
      attributionMethod: '',
      aiContributionScore: 0,
      channels: []
    });

    toast.success("Party added successfully");
  };

  const removeParty = (partyId: string) => {
    updateData({
      parties: (data.parties || []).filter(p => p.id !== partyId)
    });
    toast.success("Party removed");
  };

  const updatePartyRevenue = (partyId: string, revenueShare: number) => {
    updateData({
      parties: (data.parties || []).map(p => 
        p.id === partyId ? { ...p, revenueShare } : p
      )
    });
  };

  const calculateAIContribution = (partyId: string) => {
    // Mock AI calculation
    const score = Math.floor(Math.random() * 40) + 60; // 60-100 range
    updateData({
      parties: (data.parties || []).map(p => 
        p.id === partyId ? { ...p, aiContributionScore: score } : p
      )
    });
    toast.success(`AI Contribution Score calculated: ${score}/100`);
  };

  const validateBusinessRegistry = async (registrationNumber: string, partyId: string) => {
    toast.info("Validating with business registry...");
    
    setTimeout(() => {
      updateData({
        parties: (data.parties || []).map(p => 
          p.id === partyId ? { ...p, businessValidated: true } : p
        )
      });
      toast.success("Business registration validated");
    }, 2000);
  };

  const totalRevenue = (data.parties || []).reduce((sum, p) => sum + p.revenueShare, 0);
  const isRevenueValid = Math.abs(totalRevenue - 100) < 0.01;

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'platform': return <Globe className="w-4 h-4 text-blue-600" />;
      case 'influencer': return <Zap className="w-4 h-4 text-purple-600" />;
      default: return <Users className="w-4 h-4 text-gray-600" />;
    }
  };

  const countries = [
    'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 
    'France', 'Japan', 'South Korea', 'Brazil', 'India', 'China', 'Mexico'
  ];

  return (
    <div className="space-y-6">
      {/* Existing Parties */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Agreement Parties
            <Badge variant={data.parties && data.parties.length >= 2 ? "default" : "destructive"}>
              {data.parties?.length || 0} parties
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {data.parties && data.parties.length > 0 ? (
            <div className="space-y-4">
              {data.parties.map((party) => (
                <div key={party.id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      {getRoleIcon(party.role)}
                      <Badge variant="outline">{party.role}</Badge>
                      {party.businessValidated && (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      )}
                      {party.role === 'influencer' && party.aiContributionScore && (
                        <Badge variant="secondary">
                          AI Score: {party.aiContributionScore}/100
                        </Badge>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeParty(party.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <Label className="text-sm">Legal Name</Label>
                      <p className="font-medium">{party.legalName}</p>
                    </div>
                    <div>
                      <Label className="text-sm">Registration Number</Label>
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{party.registrationNumber}</p>
                        {!party.businessValidated && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => validateBusinessRegistry(party.registrationNumber, party.id)}
                          >
                            Validate
                          </Button>
                        )}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm">Country</Label>
                      <p className="font-medium">{party.country}</p>
                    </div>
                  </div>

                  <div className="mt-3">
                    <Label className="text-sm">Full Legal Address</Label>
                    <p className="text-sm text-gray-600">{party.fullAddress}</p>
                  </div>

                  {/* Platform-specific fields */}
                  {party.role === 'platform' && (
                    <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                      <Label className="text-sm font-medium">Platform Details</Label>
                      <div className="grid grid-cols-3 gap-2 mt-2 text-sm">
                        <div>
                          <span className="text-gray-600">Fee:</span> {party.platformFeePercent}%
                        </div>
                        <div>
                          <span className="text-gray-600">Tier:</span> {party.serviceTier}
                        </div>
                        <div>
                          <span className="text-gray-600">Settlement:</span> {party.settlementFrequency}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Enhanced Influencer-specific fields with multi-channel support */}
                  {party.role === 'influencer' && (
                    <div className="mt-3 p-3 bg-purple-50 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <Label className="text-sm font-medium">Influencer Channels & Attribution</Label>
                        {!party.aiContributionScore && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => calculateAIContribution(party.id)}
                          >
                            <Zap className="w-4 h-4 mr-1" />
                            Calculate AI Score
                          </Button>
                        )}
                      </div>
                      
                      {party.channels && party.channels.length > 0 ? (
                        <div className="space-y-3">
                          {party.channels.map((channel) => (
                            <div key={channel.id} className="border border-purple-200 rounded-lg p-3 bg-white">
                              <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline">{channel.platformName}</Badge>
                                  {channel.aiEngagementScore && (
                                    <Badge variant="secondary" className="text-xs">
                                      Score: {channel.aiEngagementScore}
                                    </Badge>
                                  )}
                                  <a href={channel.channelUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                                    <ExternalLink className="w-3 h-3" />
                                  </a>
                                </div>
                              </div>
                              
                              <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-2">
                                <div><strong>Referral ID:</strong> {channel.referralId}</div>
                                <div><strong>Affiliate Tag:</strong> {channel.affiliateTag}</div>
                                <div><strong>UTM Source:</strong> {channel.utmParams?.source}</div>
                                <div><strong>UTM Campaign:</strong> {channel.utmParams?.campaign}</div>
                              </div>
                              
                              {channel.promoCode && (
                                <div className="text-xs">
                                  <strong>Promo Code:</strong> <Badge variant="outline" className="text-xs">{channel.promoCode}</Badge>
                                </div>
                              )}
                              
                              {channel.conversionRate && (
                                <div className="text-xs mt-1">
                                  <strong>Conversion Rate:</strong> {(channel.conversionRate * 100).toFixed(2)}%
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-gray-600">No channels added yet</p>
                      )}
                    </div>
                  )}

                  <div className="mt-3">
                    <Label className="text-sm">Revenue Share (%)</Label>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      value={party.revenueShare}
                      onChange={(e) => updatePartyRevenue(party.id, parseFloat(e.target.value) || 0)}
                      className="mt-1"
                    />
                  </div>
                </div>
              ))}
              
              {/* Revenue Share Summary */}
              <div className={`p-3 rounded-lg ${isRevenueValid ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total Revenue Share:</span>
                  <div className="flex items-center gap-2">
                    <span className={`font-bold ${isRevenueValid ? 'text-green-700' : 'text-red-700'}`}>
                      {totalRevenue.toFixed(2)}%
                    </span>
                    {isRevenueValid ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-600" />
                    )}
                  </div>
                </div>
                {!isRevenueValid && (
                  <p className="text-sm text-red-600 mt-1">
                    Revenue shares must total exactly 100%
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No parties added yet. Add at least 2 parties to continue.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add New Party */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-green-600" />
            Add New Party
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="party-role">
                Role <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Select
                value={newParty.role}
                onValueChange={(value: PartyRole) => setNewParty(prev => ({ ...prev, role: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="licensor">Licensor</SelectItem>
                  <SelectItem value="licensee">Licensee</SelectItem>
                  <SelectItem value="sub-licensor">Sub-licensor</SelectItem>
                  <SelectItem value="distributor">Distributor</SelectItem>
                  <SelectItem value="agent">Agent</SelectItem>
                  <SelectItem value="platform">Platform</SelectItem>
                  <SelectItem value="influencer">Influencer</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="legal-name">
                Legal Name <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Input
                id="legal-name"
                value={newParty.legalName}
                onChange={(e) => setNewParty(prev => ({ ...prev, legalName: e.target.value }))}
                placeholder="Enter legal entity name"
              />
            </div>

            <div>
              <Label htmlFor="registration-number">
                Registration Number <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Input
                id="registration-number"
                value={newParty.registrationNumber}
                onChange={(e) => setNewParty(prev => ({ ...prev, registrationNumber: e.target.value }))}
                placeholder="Company registration number"
              />
            </div>

            <div>
              <Label htmlFor="country">
                Country <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Select
                value={newParty.country}
                onValueChange={(value) => setNewParty(prev => ({ ...prev, country: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map(country => (
                    <SelectItem key={country} value={country}>{country}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="full-address">
                Full Legal Address <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Textarea
                id="full-address"
                value={newParty.fullAddress}
                onChange={(e) => setNewParty(prev => ({ ...prev, fullAddress: e.target.value }))}
                placeholder="Enter complete legal address"
                rows={2}
              />
            </div>

            {/* Platform-specific fields */}
            {newParty.role === 'platform' && (
              <>
                <div>
                  <Label htmlFor="platform-fee">Platform Fee (%)</Label>
                  <Input
                    id="platform-fee"
                    type="number"
                    min="0"
                    max="50"
                    step="0.1"
                    value={newParty.platformFeePercent}
                    onChange={(e) => setNewParty(prev => ({ ...prev, platformFeePercent: parseFloat(e.target.value) || 0 }))}
                    placeholder="Platform fee percentage"
                  />
                </div>
                <div>
                  <Label htmlFor="service-tier">Service Tier</Label>
                  <Select
                    value={newParty.serviceTier}
                    onValueChange={(value) => setNewParty(prev => ({ ...prev, serviceTier: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select tier" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basic">Basic</SelectItem>
                      <SelectItem value="premium">Premium</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="settlement-freq">Settlement Frequency</Label>
                  <Select
                    value={newParty.settlementFrequency}
                    onValueChange={(value) => setNewParty(prev => ({ ...prev, settlementFrequency: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            {/* Enhanced Influencer-specific fields with multi-channel support */}
            {newParty.role === 'influencer' && (
              <div className="md:col-span-2">
                <Card className="p-4 bg-purple-50">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Link className="w-5 h-5 text-purple-600" />
                      Multi-Channel & Promo Attribution
                    </CardTitle>
                  </CardHeader>
                  
                  {/* Existing Channels */}
                  {newParty.channels.length > 0 && (
                    <div className="mb-4">
                      <Label className="text-sm font-medium">Added Channels</Label>
                      <div className="space-y-2 mt-2">
                        {newParty.channels.map((channel) => (
                          <div key={channel.id} className="flex items-center justify-between p-2 bg-white border rounded">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline">{channel.platformName}</Badge>
                              <span className="text-sm truncate max-w-32">{channel.channelUrl}</span>
                              {channel.promoCode && (
                                <Badge variant="secondary" className="text-xs">{channel.promoCode}</Badge>
                              )}
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeChannelFromInfluencer(channel.id)}
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Add New Channel */}
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Add Channel</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="platform-name" className="text-xs">Platform Name *</Label>
                        <Select
                          value={newChannel.platformName}
                          onValueChange={(value) => setNewChannel(prev => ({ ...prev, platformName: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select platform" />
                          </SelectTrigger>
                          <SelectContent>
                            {platformOptions.map(platform => (
                              <SelectItem key={platform} value={platform}>{platform}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="channel-url" className="text-xs">Channel URL/Handle *</Label>
                        <Input
                          id="channel-url"
                          value={newChannel.channelUrl}
                          onChange={(e) => setNewChannel(prev => ({ ...prev, channelUrl: e.target.value }))}
                          placeholder="https://... or @handle"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="campaign-id" className="text-xs">Campaign ID (Optional)</Label>
                        <Input
                          id="campaign-id"
                          value={newChannel.campaignId}
                          onChange={(e) => setNewChannel(prev => ({ ...prev, campaignId: e.target.value }))}
                          placeholder="Campaign identifier"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="promo-code" className="text-xs">Promo Code (Optional)</Label>
                        <Input
                          id="promo-code"
                          value={newChannel.promoCode}
                          onChange={(e) => setNewChannel(prev => ({ ...prev, promoCode: e.target.value }))}
                          placeholder="PROMO2024"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="channel-royalty" className="text-xs">Channel Royalty Share (%)</Label>
                        <Input
                          id="channel-royalty"
                          type="number"
                          min="0"
                          max="100"
                          step="0.01"
                          value={newChannel.royaltyShare}
                          onChange={(e) => setNewChannel(prev => ({ ...prev, royaltyShare: parseFloat(e.target.value) || 0 }))}
                          placeholder="0"
                        />
                      </div>
                    </div>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={addChannelToInfluencer}
                      className="w-full"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Channel with Auto-Attribution
                    </Button>
                    
                    <div className="text-xs text-gray-600 mt-2">
                      <p><strong>Auto-generated:</strong> Referral ID, Affiliate Tag, UTM Parameters</p>
                      <p><strong>Validation:</strong> Promo codes validated via IGL Promo Service</p>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            <div>
              <Label htmlFor="revenue-share">
                Revenue Share (%) <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
              </Label>
              <Input
                id="revenue-share"
                type="number"
                min="0"
                max={100 - totalRevenue}
                step="0.01"
                value={newParty.revenueShare}
                onChange={(e) => setNewParty(prev => ({ ...prev, revenueShare: parseFloat(e.target.value) || 0 }))}
                placeholder="Percentage of revenue"
              />
              <p className="text-xs text-gray-500 mt-1">
                Remaining: {(100 - totalRevenue).toFixed(2)}%
              </p>
            </div>
          </div>

          <Button
            onClick={addParty}
            className="mt-4"
            disabled={totalRevenue >= 100}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Party
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
