import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { 
  AlertTriangle, Globe, X
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';

interface UsageRestrictionsProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const UsageRestrictions: React.FC<UsageRestrictionsProps> = ({ data, updateData }) => {
  const [newRestriction, setNewRestriction] = useState('');

  const worldwideCountries = [
    'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda', 'Argentina', 'Armenia', 'Australia', 'Austria',
    'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 'Belize', 'Benin', 'Bhutan',
    'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi', 'Cabo Verde', 'Cambodia',
    'Cameroon', 'Canada', 'Central African Republic', 'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica',
    'Croatia', 'Cuba', 'Cyprus', 'Czech Republic', 'Democratic Republic of the Congo', 'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador',
    'Egypt', 'El Salvador', 'Equatorial Guinea', 'Eritrea', 'Estonia', 'Eswatini', 'Ethiopia', 'Fiji', 'Finland', 'France',
    'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada', 'Guatemala', 'Guinea', 'Guinea-Bissau',
    'Guyana', 'Haiti', 'Honduras', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland',
    'Israel', 'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Kuwait', 'Kyrgyzstan',
    'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'Madagascar',
    'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands', 'Mauritania', 'Mauritius', 'Mexico', 'Micronesia',
    'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco', 'Mozambique', 'Myanmar', 'Namibia', 'Nauru', 'Nepal',
    'Netherlands', 'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'North Korea', 'North Macedonia', 'Norway', 'Oman', 'Pakistan',
    'Palau', 'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal', 'Qatar',
    'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines', 'Samoa', 'San Marino', 'Sao Tome and Principe', 'Saudi Arabia',
    'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia', 'South Africa',
    'South Korea', 'South Sudan', 'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan',
    'Tajikistan', 'Tanzania', 'Thailand', 'Timor-Leste', 'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan',
    'Tuvalu', 'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City',
    'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            Usage Restrictions & Resale Rights
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Define geographic limitations, usage constraints, and resale permissions
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Geographic Restrictions */}
          <div className="space-y-4">
            <h3 className="font-medium">Geographic Restrictions</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Allowed Territories</Label>
                <Select
                  value=""
                  onValueChange={(value) => {
                    const currentTerritories = data.territories || [];
                    if (!currentTerritories.includes(value)) {
                      updateData({ territories: [...currentTerritories, value] });
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Add territory" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    <SelectItem value="Global">Global (All Countries)</SelectItem>
                    <SelectItem value="Regional">---Regional Groups---</SelectItem>
                    <SelectItem value="North America">North America</SelectItem>
                    <SelectItem value="Europe">Europe</SelectItem>
                    <SelectItem value="Asia Pacific">Asia Pacific</SelectItem>
                    <SelectItem value="Latin America">Latin America</SelectItem>
                    <SelectItem value="Middle East & Africa">Middle East & Africa</SelectItem>
                    <SelectItem value="Countries">---Individual Countries---</SelectItem>
                    {worldwideCountries.map(country => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                {data.territories && data.territories.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {data.territories.map(territory => (
                      <Badge key={territory} variant="outline" className="flex items-center gap-1">
                        {territory}
                        <X 
                          className="w-3 h-3 cursor-pointer" 
                          onClick={() => {
                            const updatedTerritories = data.territories!.filter(t => t !== territory);
                            updateData({ territories: updatedTerritories });
                          }}
                        />
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label>Excluded Territories</Label>
                <Select
                  value=""
                  onValueChange={(value) => {
                    const currentExcluded = data.excludedTerritories || [];
                    if (!currentExcluded.includes(value)) {
                      updateData({ excludedTerritories: [...currentExcluded, value] });
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Add excluded territory" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {worldwideCountries.map(country => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                {data.excludedTerritories && data.excludedTerritories.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {data.excludedTerritories.map(territory => (
                      <Badge key={territory} variant="destructive" className="flex items-center gap-1">
                        {territory}
                        <X 
                          className="w-3 h-3 cursor-pointer" 
                          onClick={() => {
                            const updatedExcluded = data.excludedTerritories!.filter(t => t !== territory);
                            updateData({ excludedTerritories: updatedExcluded });
                          }}
                        />
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Usage Permissions */}
          <div className="space-y-4">
            <h3 className="font-medium">Usage Permissions</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Primary Sales</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Allow Primary Sales</Label>
                    <Select
                      value={data.primarySalePermissions ? 'true' : 'false'}
                      onValueChange={(value) => updateData({ primarySalePermissions: value === 'true' })}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="true">Allowed</SelectItem>
                        <SelectItem value="false">Restricted</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Secondary Sales</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Allow Secondary Sales</Label>
                    <Select
                      value={data.secondarySalePermissions ? 'true' : 'false'}
                      onValueChange={(value) => updateData({ secondarySalePermissions: value === 'true' })}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="true">Allowed</SelectItem>
                        <SelectItem value="false">Restricted</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {data.secondarySalePermissions && (
                    <div className="space-y-2">
                      <Label htmlFor="resale-royalty">Resale Royalty Share (%)</Label>
                      <Input
                        id="resale-royalty"
                        type="number"
                        min="0"
                        max="50"
                        step="0.1"
                        value={data.resaleRoyaltyShare || ''}
                        onChange={(e) => updateData({ resaleRoyaltyShare: Number(e.target.value) })}
                        placeholder="5.0"
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Compliance Requirements */}
          <div className="space-y-4">
            <h3 className="font-medium">Regional Compliance Requirements</h3>
            
            {(data.territories || []).map(territory => (
              <Card key={territory}>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Globe className="w-5 h-5" />
                    {territory}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={data.complianceRequirements?.[territory]?.join('\n') || ''}
                    onChange={(e) => {
                      const requirements = e.target.value.split('\n').filter(req => req.trim());
                      updateData({
                        complianceRequirements: {
                          ...data.complianceRequirements,
                          [territory]: requirements
                        }
                      });
                    }}
                    placeholder={`Enter compliance requirements for ${territory} (one per line)...`}
                    rows={3}
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      {((data.territories && data.territories.length > 0) || (data.excludedTerritories && data.excludedTerritories.length > 0)) && (
        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              <span className="font-medium text-orange-900">Usage Restrictions Summary</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium">Allowed Territories:</span>
                <p className="text-orange-700">{data.territories?.length || 0}</p>
              </div>
              <div>
                <span className="font-medium">Excluded Territories:</span>
                <p className="text-orange-700">{data.excludedTerritories?.length || 0}</p>
              </div>
              <div>
                <span className="font-medium">Resale Rights:</span>
                <p className="text-orange-700">
                  {data.secondarySalePermissions ? 'Allowed' : 'Restricted'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
