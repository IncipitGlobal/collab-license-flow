import React, { useState } from 'react';
import MainLayout from '@/components/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Globe, 
  ShoppingBag, 
  Zap, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Search,
  Filter,
  Star,
  Eye,
  Brain,
  BarChart3,
  Target,
  Shield,
  Clock,
  Award,
  Briefcase,
  MessageCircle,
  ArrowUpRight,
  Plus,
  Download
} from 'lucide-react';
import { toast } from 'sonner';

const IPYieldHubMarketplace = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedFilter, setSelectedFilter] = useState('trending');
  const [showMarketplaceModal, setShowMarketplaceModal] = useState<string | null>(null);
  const [showAssetModal, setShowAssetModal] = useState<string | null>(null);
  const [showListAssetModal, setShowListAssetModal] = useState(false);
  const [showInquireModal, setShowInquireModal] = useState<string | null>(null);

  // Mock data for marketplace assets
  const featuredAssets = [
    {
      id: 'asset-001',
      title: 'Premium Gaming IP Portfolio',
      category: 'Gaming',
      price: '$2.5M',
      roi: '340%',
      rating: 4.8,
      views: 15420,
      description: 'Comprehensive gaming IP including character designs, storylines, and interactive elements',
      territories: ['North America', 'Europe', 'Asia Pacific'],
      trending: true,
      aiScore: 94
    },
    {
      id: 'asset-002',
      title: 'Fashion Brand Licensing Package',
      category: 'Fashion',
      price: '$850K',
      roi: '225%',
      rating: 4.6,
      views: 8930,
      description: 'Luxury fashion brand with established market presence and licensing opportunities',
      territories: ['Europe', 'North America'],
      trending: false,
      aiScore: 87
    },
    {
      id: 'asset-003',
      title: 'Tech Patent Suite - AI/ML',
      category: 'Technology',
      price: '$4.2M',
      roi: '280%',
      rating: 4.9,
      views: 22140,
      description: 'Cutting-edge AI and machine learning patents with broad commercial applications',
      territories: ['Global'],
      trending: true,
      aiScore: 96
    }
  ];

  const aiInsights = [
    {
      type: 'opportunity',
      title: 'High-Growth Sectors',
      insight: 'Gaming and AI/ML IP showing 40% higher demand this quarter',
      action: 'Explore gaming assets',
      confidence: 89
    },
    {
      type: 'risk',
      title: 'Market Volatility Alert',
      insight: 'Fashion IP experiencing seasonal fluctuation - consider timing',
      action: 'Review market trends',
      confidence: 76
    },
    {
      type: 'recommendation',
      title: 'Portfolio Diversification',
      insight: 'Your current focus on tech IP could benefit from media/entertainment balance',
      action: 'Browse entertainment',
      confidence: 82
    }
  ];

  const marketplaceStats = {
    totalAssets: 12847,
    totalValue: '$847M',
    activeDeals: 234,
    avgROI: '265%'
  };

  const handleAssetView = (assetId: string) => {
    setShowAssetModal(assetId);
    toast.success('Opening asset details...');
  };

  const handleInquire = (assetId: string) => {
    setShowInquireModal(assetId);
    toast.success('Opening inquiry form...');
  };

  const handleListAsset = () => {
    setShowListAssetModal(true);
    toast.success('Opening asset listing form...');
  };

  const [showAIInsightModal, setShowAIInsightModal] = useState<string | null>(null);

  const handleAIInsightAction = (action: string) => {
    setShowAIInsightModal(action);
    toast.success(`Opening ${action}...`);
  };

  const handleMarketplaceAction = (action: string) => {
    setShowMarketplaceModal(action);
  };

  const renderMarketplaceCard = (type: 'global' | 'trading' | 'opportunities') => {
    const cardData = {
      global: {
        icon: Globe,
        title: 'Global Marketplace',
        description: 'Access a worldwide network of IP assets and opportunities',
        color: 'blue',
        features: ['12,847 active assets', 'Global reach', 'Multi-currency support', 'Real-time valuations'],
        aiSuggestions: [
          'Trending: Gaming IP up 40% this month',
          'Opportunity: Southeast Asia markets showing growth',
          'Alert: New pharmaceutical patents available'
        ]
      },
      trading: {
        icon: ShoppingBag,
        title: 'Asset Trading',
        description: 'Buy, sell, and license IP assets securely',
        color: 'purple',
        features: ['Secure transactions', 'Smart contracts', 'Escrow services', 'Due diligence support'],
        aiSuggestions: [
          'Price Alert: Fashion IP 15% below market average',
          'Match Found: 3 assets fit your portfolio criteria',
          'Recommendation: Diversify into entertainment sector'
        ]
      },
      opportunities: {
        icon: Zap,
        title: 'Quick Opportunities',
        description: 'Find trending and high-potential IP assets',
        color: 'green',
        features: ['AI-powered matching', 'Trend analysis', 'ROI predictions', 'Market insights'],
        aiSuggestions: [
          'Hot Deal: AI patent suite with 340% projected ROI',
          'Time Sensitive: Gaming IP licensing window closing',
          'Emerging: Sustainable tech patents gaining traction'
        ]
      }
    };

    const data = cardData[type];
    const IconComponent = data.icon;

    return (
      <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer" onClick={() => handleMarketplaceAction(type)}>
        <CardHeader className="pb-4">
          <div className={`w-12 h-12 rounded-lg bg-${data.color}-500 flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform`}>
            <IconComponent size={24} />
          </div>
          <CardTitle className="group-hover:text-blue-600 transition-colors">{data.title}</CardTitle>
          <CardDescription>{data.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-sm mb-2">Key Features</h4>
              <div className="grid grid-cols-2 gap-1">
                {data.features.map((feature, idx) => (
                  <div key={idx} className="text-xs text-muted-foreground flex items-center">
                    <div className="w-1 h-1 bg-gray-400 rounded-full mr-2" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-sm mb-2 flex items-center">
                <Brain className="w-3 h-3 mr-1 text-purple-500" />
                AI Insights
              </h4>
              <div className="space-y-1">
                {data.aiSuggestions.slice(0, 2).map((suggestion, idx) => (
                  <div key={idx} className="text-xs p-2 bg-gray-50 rounded text-gray-600">
                    {suggestion}
                  </div>
                ))}
              </div>
            </div>

            <Button variant="outline" size="sm" className="w-full group-hover:bg-blue-50 group-hover:border-blue-200">
              Explore {data.title}
              <ArrowUpRight className="w-3 h-3 ml-1" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">IP Yield Hub - Marketplace</h1>
            <p className="text-gray-500">Browse and trade intellectual property assets powered by AI intelligence</p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="text-purple-600">
              <Brain className="w-3 h-3 mr-1" />
              AI Powered
            </Badge>
            <Button onClick={() => setShowListAssetModal(true)}>
              <Plus className="w-4 h-4 mr-2" />
              List Asset
            </Button>
          </div>
        </div>

        {/* Marketplace Stats */}
        <div className="grid grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Assets</p>
                  <p className="text-2xl font-bold">{marketplaceStats.totalAssets.toLocaleString()}</p>
                </div>
                <Briefcase className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Value</p>
                  <p className="text-2xl font-bold">{marketplaceStats.totalValue}</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Deals</p>
                  <p className="text-2xl font-bold">{marketplaceStats.activeDeals}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg ROI</p>
                  <p className="text-2xl font-bold">{marketplaceStats.avgROI}</p>
                </div>
                <Award className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Marketplace Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {renderMarketplaceCard('global')}
          {renderMarketplaceCard('trading')}
          {renderMarketplaceCard('opportunities')}
        </div>

        {/* AI Insights Panel */}
        <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-600" />
              AI Market Intelligence
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {aiInsights.map((insight, idx) => (
                <div key={idx} className="bg-white p-4 rounded-lg border">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant={insight.type === 'opportunity' ? 'default' : insight.type === 'risk' ? 'destructive' : 'secondary'}>
                      {insight.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{insight.confidence}% confidence</span>
                  </div>
                  <h4 className="font-medium mb-1">{insight.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{insight.insight}</p>
                  <Button variant="outline" size="sm" className="w-full" onClick={() => handleAIInsightAction(insight.action)}>
                    {insight.action}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Featured Assets */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Featured Assets</CardTitle>
                <CardDescription>Trending intellectual property available for licensing or purchase</CardDescription>
              </div>
              <div className="flex gap-2">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="gaming">Gaming</SelectItem>
                    <SelectItem value="fashion">Fashion</SelectItem>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="entertainment">Entertainment</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedFilter} onValueChange={setSelectedFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="trending">Trending</SelectItem>
                    <SelectItem value="price-low">Price: Low</SelectItem>
                    <SelectItem value="price-high">Price: High</SelectItem>
                    <SelectItem value="roi">Best ROI</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredAssets.map((asset) => (
                <Card key={asset.id} className="group hover:shadow-lg transition-all duration-300">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold group-hover:text-blue-600 transition-colors">{asset.title}</h3>
                          <p className="text-sm text-muted-foreground">{asset.category}</p>
                        </div>
                        {asset.trending && (
                          <Badge className="bg-orange-100 text-orange-800">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            Trending
                          </Badge>
                        )}
                      </div>

                      <p className="text-sm text-gray-600">{asset.description}</p>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="ml-1">{asset.rating}</span>
                          </div>
                          <div className="flex items-center text-muted-foreground">
                            <Eye className="w-4 h-4 mr-1" />
                            {asset.views.toLocaleString()}
                          </div>
                        </div>
                        <Badge variant="outline" className="text-purple-600">
                          AI Score: {asset.aiScore}
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-2xl font-bold text-green-600">{asset.price}</span>
                          <div className="text-sm text-muted-foreground">Projected ROI: {asset.roi}</div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {asset.territories.map((territory, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {territory}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1" onClick={() => handleAssetView(asset.id)}>
                          <Eye className="w-3 h-3 mr-1" />
                          View Details
                        </Button>
                        <Button size="sm" className="flex-1" onClick={() => handleInquire(asset.id)}>
                          <MessageCircle className="w-3 h-3 mr-1" />
                          Inquire
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Marketplace Action Modal */}
        {showMarketplaceModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {showMarketplaceModal === 'global' && <><Globe className="w-5 h-5" />Global Marketplace</>}
                  {showMarketplaceModal === 'trading' && <><ShoppingBag className="w-5 h-5" />Asset Trading</>}
                  {showMarketplaceModal === 'opportunities' && <><Zap className="w-5 h-5" />Quick Opportunities</>}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <p className="text-muted-foreground">
                    Welcome to the {showMarketplaceModal} section. This is a comprehensive platform for IP asset management and trading.
                  </p>
                  
                  <Tabs defaultValue="overview">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="analytics">Analytics</TabsTrigger>
                      <TabsTrigger value="tools">Tools</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="overview" className="space-y-4">
                      {showMarketplaceModal === 'global' && (
                        <div className="space-y-4">
                          <Card>
                            <CardContent className="pt-6">
                              <h3 className="font-semibold mb-3">Global Marketplace Overview</h3>
                              <div className="grid grid-cols-2 gap-4 mb-4">
                                <div className="text-center p-3 bg-blue-50 rounded-lg">
                                  <div className="text-2xl font-bold text-blue-600">156</div>
                                  <div className="text-sm text-muted-foreground">Countries</div>
                                </div>
                                <div className="text-center p-3 bg-green-50 rounded-lg">
                                  <div className="text-2xl font-bold text-green-600">24/7</div>
                                  <div className="text-sm text-muted-foreground">Trading</div>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                  <Globe className="w-4 h-4 text-blue-500" />
                                  <span className="text-sm">Access to worldwide IP markets and opportunities</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Shield className="w-4 h-4 text-green-500" />
                                  <span className="text-sm">Secure international transaction protocols</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Users className="w-4 h-4 text-purple-500" />
                                  <span className="text-sm">Connect with verified global partners</span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      )}

                      {showMarketplaceModal === 'trading' && (
                        <div className="space-y-4">
                          <Card>
                            <CardContent className="pt-6">
                              <h3 className="font-semibold mb-3">Asset Trading Platform</h3>
                              <div className="grid grid-cols-2 gap-4 mb-4">
                                <div className="text-center p-3 bg-purple-50 rounded-lg">
                                  <div className="text-2xl font-bold text-purple-600">$2.1B</div>
                                  <div className="text-sm text-muted-foreground">Volume</div>
                                </div>
                                <div className="text-center p-3 bg-orange-50 rounded-lg">
                                  <div className="text-2xl font-bold text-orange-600">2.3min</div>
                                  <div className="text-sm text-muted-foreground">Avg Trade</div>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                  <Zap className="w-4 h-4 text-yellow-500" />
                                  <span className="text-sm">Lightning-fast trade execution and settlement</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <BarChart3 className="w-4 h-4 text-blue-500" />
                                  <span className="text-sm">Advanced trading tools and analytics</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <DollarSign className="w-4 h-4 text-green-500" />
                                  <span className="text-sm">Competitive pricing and low transaction fees</span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      )}

                      {showMarketplaceModal === 'opportunities' && (
                        <div className="space-y-4">
                          <Card>
                            <CardContent className="pt-6">
                              <h3 className="font-semibold mb-3">Quick Opportunities</h3>
                              <div className="grid grid-cols-2 gap-4 mb-4">
                                <div className="text-center p-3 bg-red-50 rounded-lg">
                                  <div className="text-2xl font-bold text-red-600">34</div>
                                  <div className="text-sm text-muted-foreground">Active</div>
                                </div>
                                <div className="text-center p-3 bg-blue-50 rounded-lg">
                                  <div className="text-2xl font-bold text-blue-600">48h</div>
                                  <div className="text-sm text-muted-foreground">Avg Close</div>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                  <Zap className="w-4 h-4 text-yellow-500" />
                                  <span className="text-sm">Time-sensitive high-value opportunities</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Brain className="w-4 h-4 text-purple-500" />
                                  <span className="text-sm">AI-curated deals matching your preferences</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <TrendingUp className="w-4 h-4 text-green-500" />
                                  <span className="text-sm">Premium ROI potential with verified assets</span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      )}
                    </TabsContent>
                    
                    <TabsContent value="analytics" className="space-y-4">
                      {showMarketplaceModal === 'global' && (
                        <div className="grid grid-cols-2 gap-4">
                          <Card>
                            <CardContent className="pt-6 text-center">
                              <div className="text-2xl font-bold text-blue-600">15.4K</div>
                              <div className="text-sm text-muted-foreground">Global Listings</div>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardContent className="pt-6 text-center">
                              <div className="text-2xl font-bold text-green-600">89%</div>
                              <div className="text-sm text-muted-foreground">Success Rate</div>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardContent className="pt-6 text-center">
                              <div className="text-2xl font-bold text-purple-600">156</div>
                              <div className="text-sm text-muted-foreground">Countries</div>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardContent className="pt-6 text-center">
                              <div className="text-2xl font-bold text-orange-600">$2.1B</div>
                              <div className="text-sm text-muted-foreground">Total Volume</div>
                            </CardContent>
                          </Card>
                        </div>
                      )}

                      {showMarketplaceModal === 'trading' && (
                        <div className="grid grid-cols-2 gap-4">
                          <Card>
                            <CardContent className="pt-6 text-center">
                              <div className="text-2xl font-bold text-blue-600">2,847</div>
                              <div className="text-sm text-muted-foreground">Daily Trades</div>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardContent className="pt-6 text-center">
                              <div className="text-2xl font-bold text-green-600">0.15%</div>
                              <div className="text-sm text-muted-foreground">Trading Fee</div>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardContent className="pt-6 text-center">
                              <div className="text-2xl font-bold text-purple-600">2.3min</div>
                              <div className="text-sm text-muted-foreground">Avg Settlement</div>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardContent className="pt-6 text-center">
                              <div className="text-2xl font-bold text-orange-600">99.8%</div>
                              <div className="text-sm text-muted-foreground">Uptime</div>
                            </CardContent>
                          </Card>
                        </div>
                      )}

                      {showMarketplaceModal === 'opportunities' && (
                        <div className="grid grid-cols-2 gap-4">
                          <Card>
                            <CardContent className="pt-6 text-center">
                              <div className="text-2xl font-bold text-red-600">34</div>
                              <div className="text-sm text-muted-foreground">Active Deals</div>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardContent className="pt-6 text-center">
                              <div className="text-2xl font-bold text-green-600">315%</div>
                              <div className="text-sm text-muted-foreground">Avg ROI</div>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardContent className="pt-6 text-center">
                              <div className="text-2xl font-bold text-blue-600">48h</div>
                              <div className="text-sm text-muted-foreground">Avg Close Time</div>
                            </CardContent>
                          </Card>
                          <Card>
                            <CardContent className="pt-6 text-center">
                              <div className="text-2xl font-bold text-purple-600">$500K</div>
                              <div className="text-sm text-muted-foreground">Min Investment</div>
                            </CardContent>
                          </Card>
                        </div>
                      )}
                    </TabsContent>
                    
                    <TabsContent value="tools" className="space-y-4">
                      <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline" size="sm">
                          <Search className="w-4 h-4 mr-2" />
                          Advanced Search
                        </Button>
                        <Button variant="outline" size="sm">
                          <Filter className="w-4 h-4 mr-2" />
                          Smart Filters
                        </Button>
                        <Button variant="outline" size="sm">
                          <Target className="w-4 h-4 mr-2" />
                          Asset Matcher
                        </Button>
                        <Button variant="outline" size="sm">
                          <Clock className="w-4 h-4 mr-2" />
                          Watch List
                        </Button>
                      </div>
                    </TabsContent>
                  </Tabs>
                  
                  <div className="flex gap-3 pt-4">
                    <Button variant="outline" onClick={() => setShowMarketplaceModal(null)} className="flex-1">
                      Close
                    </Button>
                    <Button onClick={() => toast.success('Feature coming soon!')} className="flex-1">
                      Get Started
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Asset Details Modal */}
        {showAssetModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-4xl max-h-[90vh] overflow-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  Asset Details - {featuredAssets.find(a => a.id === showAssetModal)?.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="overview">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="analytics">Analytics</TabsTrigger>
                    <TabsTrigger value="legal">Legal</TabsTrigger>
                    <TabsTrigger value="financials">Financials</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="overview" className="space-y-4 mt-4">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold mb-2">Asset Information</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Category:</span>
                            <span>{featuredAssets.find(a => a.id === showAssetModal)?.category}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>AI Score:</span>
                            <Badge variant="outline">{featuredAssets.find(a => a.id === showAssetModal)?.aiScore}/100</Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Views:</span>
                            <span>{featuredAssets.find(a => a.id === showAssetModal)?.views.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Market Performance</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Current Value:</span>
                            <span className="font-bold text-green-600">{featuredAssets.find(a => a.id === showAssetModal)?.price}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Projected ROI:</span>
                            <span className="font-bold text-blue-600">{featuredAssets.find(a => a.id === showAssetModal)?.roi}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Rating:</span>
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-500 fill-current" />
                              <span className="ml-1">{featuredAssets.find(a => a.id === showAssetModal)?.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="analytics" className="space-y-4 mt-4">
                    <div className="grid grid-cols-3 gap-4">
                      <Card>
                        <CardContent className="pt-4 text-center">
                          <div className="text-2xl font-bold text-blue-600">847</div>
                          <div className="text-sm text-muted-foreground">Market Interest</div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="pt-4 text-center">
                          <div className="text-2xl font-bold text-green-600">+23%</div>
                          <div className="text-sm text-muted-foreground">Growth Rate</div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="pt-4 text-center">
                          <div className="text-2xl font-bold text-purple-600">92%</div>
                          <div className="text-sm text-muted-foreground">Success Rate</div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="legal" className="space-y-4 mt-4">
                    <div className="space-y-3">
                      <h3 className="font-semibold">Legal Documentation</h3>
                      <div className="space-y-2">
                        {[
                          'Intellectual Property Registration',
                          'Licensing Agreement Template',
                          'Territory Rights Documentation',
                          'Compliance Certificates'
                        ].map((doc, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2 border rounded">
                            <span className="text-sm">{doc}</span>
                            <Button variant="outline" size="sm">
                              <Download className="w-3 h-3 mr-1" />
                              Download
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="financials" className="space-y-4 mt-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h3 className="font-semibold mb-2">Revenue Streams</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Licensing:</span>
                            <span>65%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Royalties:</span>
                            <span>25%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Direct Sales:</span>
                            <span>10%</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">Payment Terms</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Initial Payment:</span>
                            <span>30%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Monthly Royalties:</span>
                            <span>5-15%</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Performance Bonus:</span>
                            <span>Available</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
                
                <div className="flex gap-3 mt-6 pt-4 border-t">
                  <Button variant="outline" onClick={() => setShowAssetModal(null)} className="flex-1">
                    Close
                  </Button>
                  <Button onClick={() => handleInquire(showAssetModal!)} className="flex-1">
                    Start Inquiry
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Inquire Modal */}
        {showInquireModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Asset Inquiry
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Asset Interest</label>
                    <p className="text-sm text-muted-foreground">
                      {featuredAssets.find(a => a.id === showInquireModal)?.title}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Inquiry Type</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select inquiry type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="licensing">Licensing Opportunity</SelectItem>
                        <SelectItem value="purchase">Direct Purchase</SelectItem>
                        <SelectItem value="partnership">Partnership Discussion</SelectItem>
                        <SelectItem value="valuation">Valuation Request</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Budget Range</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select budget range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-500k">Under $500K</SelectItem>
                        <SelectItem value="500k-1m">$500K - $1M</SelectItem>
                        <SelectItem value="1m-5m">$1M - $5M</SelectItem>
                        <SelectItem value="over-5m">Over $5M</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Additional Details</label>
                    <textarea 
                      className="w-full p-2 border rounded text-sm"
                      rows={3}
                      placeholder="Tell us more about your interest and requirements..."
                    />
                  </div>
                </div>
                
                <div className="flex gap-3 mt-6">
                  <Button variant="outline" onClick={() => setShowInquireModal(null)} className="flex-1">
                    Cancel
                  </Button>
                  <Button onClick={() => {
                    toast.success('Inquiry submitted successfully!');
                    setShowInquireModal(null);
                  }} className="flex-1">
                    Submit Inquiry
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* List Asset Modal */}
        {showListAssetModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  List Your Asset
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="basic">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="basic">Basic Info</TabsTrigger>
                    <TabsTrigger value="details">Details</TabsTrigger>
                    <TabsTrigger value="pricing">Pricing</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="basic" className="space-y-4 mt-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">Asset Title</label>
                        <Input placeholder="Enter asset title" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Category</label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="gaming">Gaming</SelectItem>
                            <SelectItem value="fashion">Fashion</SelectItem>
                            <SelectItem value="technology">Technology</SelectItem>
                            <SelectItem value="entertainment">Entertainment</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Description</label>
                      <textarea 
                        className="w-full p-2 border rounded text-sm"
                        rows={3}
                        placeholder="Describe your intellectual property asset..."
                      />
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="details" className="space-y-4 mt-4">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium">Territories</label>
                        <div className="grid grid-cols-3 gap-2 mt-2">
                          {['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East', 'Global'].map((territory) => (
                            <label key={territory} className="flex items-center space-x-2">
                              <input type="checkbox" className="rounded" />
                              <span className="text-sm">{territory}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Asset Type</label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select asset type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="patent">Patent</SelectItem>
                            <SelectItem value="trademark">Trademark</SelectItem>
                            <SelectItem value="copyright">Copyright</SelectItem>
                            <SelectItem value="trade-secret">Trade Secret</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="pricing" className="space-y-4 mt-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">Listing Price</label>
                        <Input placeholder="$0.00" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Royalty Rate (%)</label>
                        <Input placeholder="0.00%" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Payment Terms</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select payment terms" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="upfront">Full Upfront</SelectItem>
                          <SelectItem value="installments">Installments</SelectItem>
                          <SelectItem value="royalty">Royalty Only</SelectItem>
                          <SelectItem value="hybrid">Upfront + Royalty</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </TabsContent>
                </Tabs>
                
                <div className="flex gap-3 mt-6 pt-4 border-t">
                  <Button variant="outline" onClick={() => setShowListAssetModal(false)} className="flex-1">
                    Cancel
                  </Button>
                  <Button onClick={() => {
                    toast.success('Asset listing request submitted to admin for review');
                    setShowListAssetModal(false);
                  }} className="flex-1">
                    Submit for Review
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* AI Insight Action Modal */}
        {showAIInsightModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-3xl max-h-[90vh] overflow-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-600" />
                  {showAIInsightModal === 'Explore gaming assets' && 'Gaming IP Assets'}
                  {showAIInsightModal === 'Review market trends' && 'Market Trends Analysis'}
                  {showAIInsightModal === 'Browse entertainment' && 'Entertainment IP Portfolio'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {showAIInsightModal === 'Explore gaming assets' && (
                    <>
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <h3 className="font-semibold text-green-800 mb-2">Gaming Sector Growth</h3>
                        <p className="text-sm text-green-700">
                          Gaming IP has shown exceptional 40% growth this quarter, driven by mobile gaming expansion and esports popularity.
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          { name: 'Mobile Game Characters', value: '$1.2M', growth: '+45%', risk: 'Low' },
                          { name: 'Esports Brand Rights', value: '$890K', growth: '+38%', risk: 'Medium' },
                          { name: 'Gaming Soundtrack IP', value: '$650K', growth: '+52%', risk: 'Low' },
                          { name: 'Virtual Asset Rights', value: '$2.1M', growth: '+67%', risk: 'High' }
                        ].map((asset, idx) => (
                          <Card key={idx}>
                            <CardContent className="pt-4">
                              <div className="space-y-2">
                                <h4 className="font-medium">{asset.name}</h4>
                                <div className="flex justify-between text-sm">
                                  <span>Value:</span>
                                  <span className="font-semibold text-green-600">{asset.value}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span>Growth:</span>
                                  <span className="font-semibold text-blue-600">{asset.growth}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span>Risk:</span>
                                  <Badge variant={asset.risk === 'Low' ? 'default' : asset.risk === 'Medium' ? 'secondary' : 'destructive'}>
                                    {asset.risk}
                                  </Badge>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </>
                  )}
                  
                  {showAIInsightModal === 'Review market trends' && (
                    <>
                      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                        <h3 className="font-semibold text-yellow-800 mb-2">Market Volatility Alert</h3>
                        <p className="text-sm text-yellow-700">
                          Fashion IP experiencing seasonal fluctuations. Q4 typically shows 25% increase due to holiday licensing.
                        </p>
                      </div>
                      
                      <div className="space-y-4">
                        <h3 className="font-semibold">Trending Sectors</h3>
                        <div className="grid grid-cols-3 gap-4">
                          {[
                            { sector: 'Gaming', trend: '+40%', color: 'green' },
                            { sector: 'Fashion', trend: '-12%', color: 'red' },
                            { sector: 'Technology', trend: '+28%', color: 'blue' },
                            { sector: 'Entertainment', trend: '+15%', color: 'purple' },
                            { sector: 'Healthcare', trend: '+35%', color: 'teal' },
                            { sector: 'Education', trend: '+22%', color: 'orange' }
                          ].map((item, idx) => (
                            <Card key={idx}>
                              <CardContent className="pt-4 text-center">
                                <h4 className="font-medium">{item.sector}</h4>
                                <div className={`text-lg font-bold text-${item.color}-600`}>
                                  {item.trend}
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                        
                        <div className="bg-blue-50 p-4 rounded-lg">
                          <h4 className="font-medium text-blue-800 mb-2">Recommendations</h4>
                          <ul className="text-sm text-blue-700 space-y-1">
                            <li>• Consider timing fashion IP purchases for Q1 when prices are lower</li>
                            <li>• Gaming and Technology sectors show sustained growth patterns</li>
                            <li>• Healthcare IP emerging as new high-growth opportunity</li>
                          </ul>
                        </div>
                      </div>
                    </>
                  )}
                  
                  {showAIInsightModal === 'Browse entertainment' && (
                    <>
                      <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                        <h3 className="font-semibold text-purple-800 mb-2">Portfolio Diversification</h3>
                        <p className="text-sm text-purple-700">
                          Adding entertainment IP can balance your tech-heavy portfolio and provide stable recurring revenue streams.
                        </p>
                      </div>
                      
                      <div className="space-y-4">
                        <h3 className="font-semibold">Available Entertainment Assets</h3>
                        <div className="space-y-3">
                          {[
                            { title: 'Streaming Content Library', category: 'Video', value: '$3.2M', roi: '180%' },
                            { title: 'Music Catalog Rights', category: 'Audio', value: '$1.8M', roi: '220%' },
                            { title: 'Podcast Network IP', category: 'Audio', value: '$950K', roi: '165%' },
                            { title: 'Documentary Series Rights', category: 'Video', value: '$1.4M', roi: '195%' }
                          ].map((asset, idx) => (
                            <Card key={idx} className="p-4">
                              <div className="flex items-center justify-between">
                                <div>
                                  <h4 className="font-medium">{asset.title}</h4>
                                  <p className="text-sm text-muted-foreground">{asset.category} Content</p>
                                </div>
                                <div className="text-right">
                                  <div className="font-semibold text-green-600">{asset.value}</div>
                                  <div className="text-sm text-blue-600">ROI: {asset.roi}</div>
                                </div>
                              </div>
                            </Card>
                          ))}
                        </div>
                        
                        <div className="bg-green-50 p-4 rounded-lg">
                          <h4 className="font-medium text-green-800 mb-2">Diversification Benefits</h4>
                          <ul className="text-sm text-green-700 space-y-1">
                            <li>• Reduces portfolio risk through sector diversification</li>
                            <li>• Entertainment IP typically provides steady revenue streams</li>
                            <li>• Complements technology assets with creative content</li>
                            <li>• Strong performance during economic downturns</li>
                          </ul>
                        </div>
                      </div>
                    </>
                  )}
                </div>
                
                <div className="flex gap-3 mt-6 pt-4 border-t">
                  <Button variant="outline" onClick={() => setShowAIInsightModal(null)} className="flex-1">
                    Close
                  </Button>
                  <Button onClick={() => {
                    toast.success('Navigating to detailed analysis...');
                    setShowAIInsightModal(null);
                  }} className="flex-1">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default IPYieldHubMarketplace;
