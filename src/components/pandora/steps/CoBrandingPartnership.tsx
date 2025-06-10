
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Star, Heart, Globe, Users, CheckCircle, Zap } from 'lucide-react';
import { PANDORAData } from '@/hooks/usePANDORAData';
import { toast } from 'sonner';

interface CoBrandingPartnershipProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const CoBrandingPartnership: React.FC<CoBrandingPartnershipProps> = ({
  data,
  updateData
}) => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5 text-purple-600" />
            Co-branding & Partnership Terms
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure brand partnership and co-marketing terms
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="brand-positioning">Brand Positioning</Label>
              <Select 
                value={data.brandPositioning || ''} 
                onValueChange={(value) => updateData({ brandPositioning: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select positioning" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="equal">Equal Partnership</SelectItem>
                  <SelectItem value="primary">Primary Brand</SelectItem>
                  <SelectItem value="secondary">Secondary Brand</SelectItem>
                  <SelectItem value="endorsement">Endorsement</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="co-marketing">Co-marketing Budget Allocation</Label>
              <Input
                id="co-marketing"
                type="number"
                placeholder="Budget percentage"
                value={data.coMarketingBudget || ''}
                onChange={(e) => updateData({ coMarketingBudget: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="brand-guidelines">Brand Guidelines & Standards</Label>
            <Textarea
              id="brand-guidelines"
              placeholder="Define brand usage guidelines and quality standards..."
              value={data.brandGuidelines || ''}
              onChange={(e) => updateData({ brandGuidelines: e.target.value })}
              rows={4}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="cross-promotion"
              checked={Boolean(data.crossPromotionEnabled)}
              onCheckedChange={(checked) => updateData({ crossPromotionEnabled: Boolean(checked) })}
            />
            <Label htmlFor="cross-promotion">Enable cross-promotion rights</Label>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-600" />
            Partnership Metrics
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Users className="w-8 h-8 mx-auto text-blue-600 mb-2" />
              <div className="font-medium">Reach Amplification</div>
              <div className="text-sm text-gray-600">2.5x expected</div>
            </div>
            
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <Zap className="w-8 h-8 mx-auto text-green-600 mb-2" />
              <div className="font-medium">Engagement Boost</div>
              <div className="text-sm text-gray-600">+40% expected</div>
            </div>
            
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <Globe className="w-8 h-8 mx-auto text-purple-600 mb-2" />
              <div className="font-medium">Market Expansion</div>
              <div className="text-sm text-gray-600">3 new territories</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Social Media & Digital Rights</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="social-guidelines">Social Media Guidelines</Label>
            <Textarea
              id="social-guidelines"
              placeholder="Define social media usage rights, hashtag requirements, and content approval processes..."
              value={data.socialMediaGuidelines || ''}
              onChange={(e) => updateData({ socialMediaGuidelines: e.target.value })}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="content-approval"
                checked={Boolean(data.contentApprovalRequired)}
                onCheckedChange={(checked) => updateData({ contentApprovalRequired: Boolean(checked) })}
              />
              <Label htmlFor="content-approval">Content pre-approval required</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="hashtag-rights"
                checked={Boolean(data.hashtagRights)}
                onCheckedChange={(checked) => updateData({ hashtagRights: Boolean(checked) })}
              />
              <Label htmlFor="hashtag-rights">Shared hashtag usage rights</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {data.brandPositioning && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-900">
                Co-branding terms configured: {data.brandPositioning} partnership
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
