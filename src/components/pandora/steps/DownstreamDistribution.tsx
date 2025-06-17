
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, Plus, X, MapPin, Users, Globe, 
  Building, DollarSign, CheckCircle, AlertTriangle,
  Network, Target, BarChart3
} from 'lucide-react';
import { PANDORAData } from '@/types/pandora';
import { toast } from 'sonner';

interface DownstreamDistributionProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const DownstreamDistribution: React.FC<DownstreamDistributionProps> = ({ data, updateData }) => {
  const [newDistributor, setNewDistributor] = useState({
    id: '',
    region: '',
    distributorName: '',
    royaltyTier: 1,
    exclusiveRights: false,
    minimumVolume: 0,
    performanceTargets: '',
    contactInfo: ''
  });

  const [newResaleRule, setNewResaleRule] = useState({
    type: 'primary',
    allowResale: false,
    royaltyShare: 0,
    restrictions: [] as string[]
  });

  const regions = [
    'North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East & Africa',
    'United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Japan',
    'Australia', 'Brazil', 'Mexico', 'India', 'China', 'South Korea'
  ];

  const royaltyTiers = [
    { tier: 1, rate: '5-10%', description: 'Standard distributor rate' },
    { tier: 2, rate: '10-15%', description: 'Premium distributor rate' },
    { tier: 3, rate: '15-20%', description: 'Strategic partner rate' },
    { tier: 4, rate: '20-25%', description: 'Exclusive partner rate' }
  ];

  const resaleRestrictions = [
    'Geographic limitations', 'Time-based restrictions', 'Volume caps',
    'Platform exclusions', 'Price controls', 'Quality standards'
  ];

  const addDistributor = () => {
    if (!newDistributor.region || !newDistributor.distributorName) {
      toast.error('Region and distributor name are required');
      return;
    }

    const distributor = {
      id: `dist-${Date.now()}`,
      ...newDistributor
    };

    const currentDistributors = data.downstreamDistributors || [];
    updateData({
      downstreamDistributors: [...currentDistributors, distributor]
    });

    setNewDistributor({
      id: '',
      region: '',
      distributorName: '',
      royaltyTier: 1,
      exclusiveRights: false,
      minimumVolume: 0,
      performanceTargets: '',
      contactInfo: ''
    });

    toast.success('Downstream distributor added');
  };

  const removeDistributor = (id: string) => {
    const updatedDistributors = (data.downstreamDistributors || []).filter(dist => dist.id !== id);
    updateData({ downstreamDistributors: updatedDistributors });
    toast.info('Distributor removed');
  };

  const updateResalePermissions = (type: 'primary' | 'secondary', field: string, value: any) => {
    if (type === 'primary') {
      updateData({ primarySalePermissions: value });
    } else {
      if (field === 'permissions') {
        updateData({ secondarySalePermissions: value });
      } else if (field === 'royaltyShare') {
        updateData({ resaleRoyaltyShare: value });
      } else if (field === 'restrictions') {
        updateData({ geographicResaleRestrictions: value });
      }
    }
  };

  const toggleResaleRestriction = (restriction: string) => {
    const currentRestrictions = data.geographicResaleRestrictions || [];
    const updatedRestrictions = currentRestrictions.includes(restriction)
      ? currentRestrictions.filter(r => r !== restriction)
      : [...currentRestrictions, restriction];
    
    updateData({ geographicResaleRestrictions: updatedRestrictions });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            Downstream Distribution Network
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Configure distribution partners, resale rights, and revenue sharing across territories
          </p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="distributors" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="distributors">Distribution Partners</TabsTrigger>
              <TabsTrigger value="resale-rights">Resale Rights</TabsTrigger>
              <TabsTrigger value="performance">Performance Tracking</TabsTrigger>
            </TabsList>

            <TabsContent value="distributors" className="space-y-4">
              <div className="space-y-4 p-4 border rounded-lg">
                <h3 className="font-medium">Add Distribution Partner</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="distributor-name">
                      Distributor Name <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
                    </Label>
                    <Input
                      id="distributor-name"
                      value={newDistributor.distributorName}
                      onChange={(e) => setNewDistributor({ ...newDistributor, distributorName: e.target.value })}
                      placeholder="e.g., Regional Media Partners LLC"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="distributor-region">
                      Region <Badge variant="destructive" className="ml-1 text-xs">*</Badge>
                    </Label>
                    <Select
                      value={newDistributor.region}
                      onValueChange={(value) => setNewDistributor({ ...newDistributor, region: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select region" />
                      </SelectTrigger>
                      <SelectContent>
                        {regions.map(region => (
                          <SelectItem key={region} value={region}>
                            {region}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="royalty-tier">Royalty Tier</Label>
                    <Select
                      value={newDistributor.royaltyTier.toString()}
                      onValueChange={(value) => setNewDistributor({ ...newDistributor, royaltyTier: Number(value) })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {royaltyTiers.map(tier => (
                          <SelectItem key={tier.tier} value={tier.tier.toString()}>
                            <div>
                              <div className="font-medium">Tier {tier.tier} - {tier.rate}</div>
                              <div className="text-sm text-muted-foreground">{tier.description}</div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="minimum-volume">Minimum Volume (Annual)</Label>
                    <Input
                      id="minimum-volume"
                      type="number"
                      min="0"
                      value={newDistributor.minimumVolume || ''}
                      onChange={(e) => setNewDistributor({ ...newDistributor, minimumVolume: Number(e.target.value) })}
                      placeholder="100000"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="performance-targets">Performance Targets</Label>
                  <Textarea
                    id="performance-targets"
                    value={newDistributor.performanceTargets}
                    onChange={(e) => setNewDistributor({ ...newDistributor, performanceTargets: e.target.value })}
                    placeholder="Define KPIs, sales targets, marketing commitments..."
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-info">Contact Information</Label>
                  <Input
                    id="contact-info"
                    value={newDistributor.contactInfo}
                    onChange={(e) => setNewDistributor({ ...newDistributor, contactInfo: e.target.value })}
                    placeholder="Primary contact email and phone"
                  />
                </div>

                <Button onClick={addDistributor}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Distributor
                </Button>
              </div>

              {data.downstreamDistributors && data.downstreamDistributors.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-medium">Distribution Network ({data.downstreamDistributors.length})</h3>
                  {data.downstreamDistributors.map((distributor) => (
                    <div key={distributor.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Building className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <div className="font-medium">{distributor.distributorName}</div>
                            <div className="text-sm text-muted-foreground flex items-center gap-2">
                              <MapPin className="w-3 h-3" />
                              {distributor.region}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">
                            Tier {distributor.royaltyTier}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeDistributor(distributor.id)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="font-medium">Minimum Volume</div>
                          <div className="text-gray-600">
                            ${distributor.minimumVolume?.toLocaleString() || 'Not specified'}
                          </div>
                        </div>
                        <div>
                          <div className="font-medium">Contact</div>
                          <div className="text-gray-600">
                            {distributor.contactInfo || 'Not provided'}
                          </div>
                        </div>
                      </div>

                      {distributor.performanceTargets && (
                        <div className="mt-3">
                          <div className="font-medium text-sm">Performance Targets</div>
                          <div className="text-gray-600 text-sm">
                            {distributor.performanceTargets}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="resale-rights" className="space-y-4">
              <div className="space-y-6">
                {/* Primary Sales */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Primary Sales Rights</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Configure rights for initial sales and distribution
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-base">Allow Primary Sales</Label>
                        <p className="text-sm text-muted-foreground">
                          Enable distributors to sell licenses to end customers
                        </p>
                      </div>
                      <Select
                        value={data.primarySalePermissions ? 'true' : 'false'}
                        onValueChange={(value) => updateResalePermissions('primary', 'permissions', value === 'true')}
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

                {/* Secondary Sales */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Secondary Sales & Resale Rights</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Configure resale permissions and royalty sharing
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-base">Allow Secondary Sales</Label>
                        <p className="text-sm text-muted-foreground">
                          Enable customers to resell or transfer licenses
                        </p>
                      </div>
                      <Select
                        value={data.secondarySalePermissions ? 'true' : 'false'}
                        onValueChange={(value) => updateResalePermissions('secondary', 'permissions', value === 'true')}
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
                      <>
                        <div className="space-y-2">
                          <Label htmlFor="resale-royalty">Resale Royalty Share (%)</Label>
                          <Input
                            id="resale-royalty"
                            type="number"
                            min="0"
                            max="50"
                            step="0.1"
                            value={data.resaleRoyaltyShare || ''}
                            onChange={(e) => updateResalePermissions('secondary', 'royaltyShare', Number(e.target.value))}
                            placeholder="5.0"
                          />
                          <p className="text-xs text-muted-foreground">
                            Percentage of resale value paid back to original licensor
                          </p>
                        </div>

                        <div className="space-y-3">
                          <Label>Geographic Resale Restrictions</Label>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {resaleRestrictions.map(restriction => (
                              <Button
                                key={restriction}
                                variant={(data.geographicResaleRestrictions || []).includes(restriction) ? "default" : "outline"}
                                size="sm"
                                onClick={() => toggleResaleRestriction(restriction)}
                              >
                                {restriction}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="performance" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-green-600" />
                    Distribution Performance Tracking
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Monitor distributor performance and network effectiveness
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Network className="w-5 h-5 text-blue-600" />
                        <span className="font-medium">Network Size</span>
                      </div>
                      <div className="text-2xl font-bold text-blue-700">
                        {data.downstreamDistributors?.length || 0}
                      </div>
                      <div className="text-sm text-blue-600">Active Distributors</div>
                    </div>

                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Globe className="w-5 h-5 text-green-600" />
                        <span className="font-medium">Coverage</span>
                      </div>
                      <div className="text-2xl font-bold text-green-700">
                        {new Set(data.downstreamDistributors?.map(d => d.region)).size || 0}
                      </div>
                      <div className="text-sm text-green-600">Regions</div>
                    </div>

                    <div className="p-4 bg-yellow-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="w-5 h-5 text-yellow-600" />
                        <span className="font-medium">Performance</span>
                      </div>
                      <div className="text-2xl font-bold text-yellow-700">
                        {data.downstreamDistributors?.filter(d => d.performanceTargets).length || 0}
                      </div>
                      <div className="text-sm text-yellow-600">With Targets</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Regional Distribution</h4>
                    {data.downstreamDistributors && data.downstreamDistributors.length > 0 ? (
                      <div className="space-y-2">
                        {Array.from(new Set(data.downstreamDistributors.map(d => d.region))).map(region => {
                          const distributorsInRegion = data.downstreamDistributors!.filter(d => d.region === region);
                          return (
                            <div key={region} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-gray-600" />
                                <span className="font-medium">{region}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline">
                                  {distributorsInRegion.length} distributor{distributorsInRegion.length !== 1 ? 's' : ''}
                                </Badge>
                                <Badge variant="secondary">
                                  Avg Tier {(distributorsInRegion.reduce((sum, d) => sum + d.royaltyTier, 0) / distributorsInRegion.length).toFixed(1)}
                                </Badge>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <TrendingUp className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No distributors configured yet</p>
                        <p className="text-sm">Add distributors to track performance</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Summary */}
      {data.downstreamDistributors && data.downstreamDistributors.length > 0 && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">Distribution Network Summary</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="font-medium">Total Distributors:</span>
                <p className="text-blue-700">{data.downstreamDistributors.length}</p>
              </div>
              <div>
                <span className="font-medium">Regions Covered:</span>
                <p className="text-blue-700">
                  {new Set(data.downstreamDistributors.map(d => d.region)).size}
                </p>
              </div>
              <div>
                <span className="font-medium">Primary Sales:</span>
                <p className="text-blue-700">
                  {data.primarySalePermissions ? 'Allowed' : 'Restricted'}
                </p>
              </div>
              <div>
                <span className="font-medium">Secondary Sales:</span>
                <p className="text-blue-700">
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
