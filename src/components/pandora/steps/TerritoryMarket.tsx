
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  MapPin, Globe, CheckCircle, AlertTriangle, Brain, TrendingUp,
  X, Plus, Eye, Settings, Target, BarChart3
} from 'lucide-react';
import { PANDORAData } from '@/pages/MultiTokenSLA';
import { toast } from 'sonner';

interface TerritoryMarketProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const TerritoryMarket: React.FC<TerritoryMarketProps> = ({
  data,
  updateData
}) => {
  const [selectedCountry, setSelectedCountry] = useState('');
  const [excludedCountry, setExcludedCountry] = useState('');
  const [showAIPredictions, setShowAIPredictions] = useState(false);

  const worldwideCountries = [
    'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Argentina', 'Armenia', 'Australia',
    'Austria', 'Azerbaijan', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 'Belize',
    'Benin', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria',
    'Burkina Faso', 'Burundi', 'Cambodia', 'Cameroon', 'Canada', 'Cape Verde', 'Central African Republic',
    'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica', 'Croatia', 'Cuba',
    'Cyprus', 'Czech Republic', 'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador',
    'Egypt', 'El Salvador', 'Equatorial Guinea', 'Eritrea', 'Estonia', 'Eswatini', 'Ethiopia',
    'Fiji', 'Finland', 'France', 'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece',
    'Grenada', 'Guatemala', 'Guinea', 'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras', 'Hungary',
    'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy', 'Jamaica',
    'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Kuwait', 'Kyrgyzstan', 'Laos',
    'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein', 'Lithuania', 'Luxembourg',
    'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands', 'Mauritania',
    'Mauritius', 'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco',
    'Mozambique', 'Myanmar', 'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua',
    'Niger', 'Nigeria', 'North Korea', 'North Macedonia', 'Norway', 'Oman', 'Pakistan', 'Palau',
    'Panama', 'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal', 'Qatar',
    'Romania', 'Russia', 'Rwanda', 'Saint Lucia', 'Samoa', 'San Marino', 'Saudi Arabia', 'Senegal',
    'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands',
    'Somalia', 'South Africa', 'South Korea', 'South Sudan', 'Spain', 'Sri Lanka', 'Sudan',
    'Suriname', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand',
    'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Turkey', 'Turkmenistan', 'Tuvalu', 'Uganda',
    'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan',
    'Vanuatu', 'Vatican City', 'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'
  ];

  const complianceRequirements = {
    'United States': ['DMCA Compliance', 'Fair Use Documentation', 'Copyright Registration'],
    'United Kingdom': ['GDPR Compliance', 'Copyright, Designs and Patents Act', 'Broadcasting Standards'],
    'Germany': ['GDPR Compliance', 'German Copyright Act', 'Content Labelling Requirements'],
    'Japan': ['Personal Information Protection Act', 'Copyright Law', 'Broadcasting Content Guidelines'],
    'China': ['Cybersecurity Law', 'Content Approval Requirements', 'Local Partnership Mandate'],
    'France': ['GDPR Compliance', 'Cultural Exception Laws', 'French Language Requirements'],
    'Canada': ['PIPEDA Compliance', 'Canadian Content Requirements', 'Bilingual Labelling'],
    'Australia': ['Privacy Act', 'Australian Content Rules', 'Classification Requirements']
  };

  const addTerritory = () => {
    if (!selectedCountry) return;
    const currentTerritories = data.territories || [];
    if (!currentTerritories.includes(selectedCountry)) {
      updateData({ territories: [...currentTerritories, selectedCountry] });
      setSelectedCountry('');
      toast.success(`${selectedCountry} added to territories`);
    }
  };

  const removeTerritory = (country: string) => {
    const updatedTerritories = (data.territories || []).filter(t => t !== country);
    updateData({ territories: updatedTerritories });
  };

  const addExcludedTerritory = () => {
    if (!excludedCountry) return;
    const currentExcluded = data.excludedTerritories || [];
    if (!currentExcluded.includes(excludedCountry)) {
      updateData({ excludedTerritories: [...currentExcluded, excludedCountry] });
      setExcludedCountry('');
      toast.success(`${excludedCountry} added to excluded territories`);
    }
  };

  const removeExcludedTerritory = (country: string) => {
    const updatedExcluded = (data.excludedTerritories || []).filter(t => t !== country);
    updateData({ excludedTerritories: updatedExcluded });
  };

  const generateAIPredictions = () => {
    setShowAIPredictions(true);
    toast.success("AI Territory Intelligence generated");
  };

  const mockAIPredictions = [
    { territory: 'United States', score: 92, revenue: '$450K', risk: 'Low' },
    { territory: 'United Kingdom', score: 88, revenue: '$280K', risk: 'Low' },
    { territory: 'Germany', score: 85, revenue: '$320K', risk: 'Medium' },
    { territory: 'Japan', score: 78, revenue: '$190K', risk: 'Medium' },
    { territory: 'China', score: 65, revenue: '$380K', risk: 'High' }
  ];

  return (
    <div className="space-y-6">
      {/* Territory Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-600" />
            Territory Selection
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Select target markets for your IP licensing agreement
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="included" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="included">Included Territories</TabsTrigger>
              <TabsTrigger value="excluded">Excluded Territories</TabsTrigger>
            </TabsList>

            <TabsContent value="included" className="space-y-4">
              <div className="flex gap-2">
                <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Select country to include" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {worldwideCountries.map(country => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button onClick={addTerritory} disabled={!selectedCountry}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add
                </Button>
              </div>

              {data.territories && data.territories.length > 0 && (
                <div className="space-y-3">
                  <Label>Included Territories ({data.territories.length})</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {data.territories.map(territory => (
                      <div key={territory} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-green-600" />
                          <span className="font-medium">{territory}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeTerritory(territory)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="excluded" className="space-y-4">
              <div className="flex gap-2">
                <Select value={excludedCountry} onValueChange={setExcludedCountry}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Select country to exclude" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {worldwideCountries.map(country => (
                      <SelectItem key={country} value={country}>
                        {country}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button onClick={addExcludedTerritory} disabled={!excludedCountry}>
                  <Plus className="w-4 h-4 mr-2" />
                  Exclude
                </Button>
              </div>

              {data.excludedTerritories && data.excludedTerritories.length > 0 && (
                <div className="space-y-3">
                  <Label>Excluded Territories ({data.excludedTerritories.length})</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {data.excludedTerritories.map(territory => (
                      <div key={territory} className="flex items-center justify-between p-3 border rounded-lg bg-red-50">
                        <div className="flex items-center gap-2">
                          <X className="w-4 h-4 text-red-600" />
                          <span className="font-medium">{territory}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeExcludedTerritory(territory)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Compliance Requirements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Local Compliance Checklist
          </CardTitle>
        </CardHeader>
        <CardContent>
          {data.territories && data.territories.length > 0 ? (
            <div className="space-y-4">
              {data.territories.map(territory => {
                const requirements = complianceRequirements[territory] || ['General IP Compliance', 'Local Registration Requirements'];
                return (
                  <div key={territory} className="border rounded-lg p-4">
                    <h4 className="font-medium mb-3">{territory}</h4>
                    <div className="space-y-2">
                      {requirements.map((req, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Checkbox id={`${territory}-${index}`} />
                          <Label htmlFor={`${territory}-${index}`} className="text-sm">
                            {req}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-muted-foreground">Add territories to see compliance requirements</p>
          )}
        </CardContent>
      </Card>

      {/* AI Territory Intelligence */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-600" />
              AI Territory Intelligence
            </div>
            <Button onClick={generateAIPredictions} variant="outline">
              <TrendingUp className="w-4 h-4 mr-2" />
              Generate Predictions
            </Button>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            AI-powered licensing performance predictions per territory
          </p>
        </CardHeader>
        <CardContent>
          {showAIPredictions ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-sm font-medium text-gray-700 border-b pb-2">
                <span>Territory</span>
                <span>Success Score</span>
                <span>Est. Revenue</span>
                <span>Risk Level</span>
                <span>Action</span>
              </div>
              {mockAIPredictions.map((prediction, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center py-2 border-b">
                  <span className="font-medium">{prediction.territory}</span>
                  <div className="flex items-center gap-2">
                    <span>{prediction.score}/100</span>
                    <div className="w-16 h-2 bg-gray-200 rounded">
                      <div 
                        className="h-2 bg-green-500 rounded" 
                        style={{ width: `${prediction.score}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-green-600 font-medium">{prediction.revenue}</span>
                  <Badge variant={prediction.risk === 'Low' ? 'default' : prediction.risk === 'Medium' ? 'secondary' : 'destructive'}>
                    {prediction.risk}
                  </Badge>
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4 mr-1" />
                    Details
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <BarChart3 className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-muted-foreground">Generate AI predictions to see territory performance analysis</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Summary */}
      {((data.territories && data.territories.length > 0) || (data.excludedTerritories && data.excludedTerritories.length > 0)) && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">Territory Configuration Summary</span>
            </div>
            <div className="text-sm text-blue-700 space-y-1">
              <p>• {data.territories?.length || 0} territories included for licensing</p>
              <p>• {data.excludedTerritories?.length || 0} territories explicitly excluded</p>
              <p>• Compliance requirements identified for all selected territories</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
