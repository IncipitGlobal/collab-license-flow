import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Network, 
  Globe, 
  Zap, 
  TrendingUp, 
  BarChart3, 
  Brain, 
  DollarSign, 
  Eye, 
  Target, 
  ArrowUpRight, 
  Calculator,
  LineChart,
  PieChart,
  Activity,
  Compass,
  Search,
  Filter,
  Star,
  Award,
  Briefcase,
  Clock,
  Users,
  Shield,
  Lightbulb,
  MessageCircle,
  Download,
  Play,
  Settings,
  CheckCircle
} from 'lucide-react';
import { toast } from 'sonner';

const IPYieldHubIPX = () => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  const assetValuationFeatures = [
    { icon: Brain, title: 'AI-Powered Analysis', description: 'Advanced machine learning algorithms analyze market data' },
    { icon: Calculator, title: 'Dynamic Pricing Models', description: 'Real-time valuation based on multiple data sources' },
    { icon: BarChart3, title: 'Comparative Analysis', description: 'Benchmark against similar IP assets' },
    { icon: Target, title: 'Risk Assessment', description: 'Comprehensive risk evaluation and scoring' }
  ];

  const performanceAnalyticsFeatures = [
    { icon: LineChart, title: 'Performance Tracking', description: 'Monitor IP asset performance over time' },
    { icon: PieChart, title: 'Revenue Analytics', description: 'Detailed breakdown of revenue streams' },
    { icon: Activity, title: 'Real-time Monitoring', description: 'Live performance metrics and alerts' },
    { icon: TrendingUp, title: 'Predictive Insights', description: 'Forecast future performance trends' }
  ];

  const marketInsightsFeatures = [
    { icon: Compass, title: 'Market Intelligence', description: 'Comprehensive industry trend analysis' },
    { icon: Search, title: 'Competitive Research', description: 'In-depth competitor analysis and benchmarking' },
    { icon: Globe, title: 'Global Market Data', description: 'Worldwide market insights and opportunities' },
    { icon: Lightbulb, title: 'Strategic Recommendations', description: 'AI-powered strategic guidance' }
  ];

  const mockData = {
    assetValuation: {
      totalAssets: '2,847',
      totalValue: '$1.2B',
      avgValuation: '$420K',
      accuracy: '94.2%'
    },
    performanceAnalytics: {
      activeMonitoring: '1,234',
      avgGrowth: '+23.5%',
      topPerformer: 'Gaming IP',
      alertsToday: '12'
    },
    marketInsights: {
      marketTrends: '156',
      competitorTracked: '89',
      opportunities: '34',
      riskAlerts: '7'
    }
  };

  const handleCardAction = (cardType: string, action: string) => {
    setSelectedCard(cardType);
    setShowModal(true);
    toast.success(`Opening ${cardType} ${action}...`);
  };

  const renderFeatureCard = (type: 'valuation' | 'analytics' | 'insights') => {
    const cardData = {
      valuation: {
        title: 'Asset Valuation',
        description: 'Advanced AI-powered IP valuation tools',
        subtitle: 'Get precise valuations for your intellectual property using our advanced algorithms and market data.',
        icon: Calculator,
        color: 'blue',
        features: assetValuationFeatures,
        stats: mockData.assetValuation
      },
      analytics: {
        title: 'Performance Analytics',
        description: 'Track IP asset performance over time',
        subtitle: 'Comprehensive analytics to monitor and optimize your intellectual property portfolio.',
        icon: BarChart3,
        color: 'green',
        features: performanceAnalyticsFeatures,
        stats: mockData.performanceAnalytics
      },
      insights: {
        title: 'Market Insights',
        description: 'Industry trends and competitive analysis',
        subtitle: 'Stay ahead with real-time market insights and comprehensive competitive analysis.',
        icon: Compass,
        color: 'purple',
        features: marketInsightsFeatures,
        stats: mockData.marketInsights
      }
    };

    const data = cardData[type];
    const IconComponent = data.icon;

    return (
      <Card className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-500">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-lg bg-${data.color}-500 flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
              <IconComponent size={24} />
            </div>
            <Badge variant="outline" className="text-purple-600">
              <Brain className="w-3 h-3 mr-1" />
              AI Powered
            </Badge>
          </div>
          
          <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
            {data.title}
          </CardTitle>
          <CardDescription className="text-base">{data.description}</CardDescription>
          <p className="text-sm text-muted-foreground mt-2">{data.subtitle}</p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(data.stats).map(([key, value], idx) => (
              <div key={idx} className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-lg font-bold text-gray-900">{value}</div>
                <div className="text-xs text-muted-foreground capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </div>
              </div>
            ))}
          </div>

          {/* Features List */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-gray-700">Key Features</h4>
            <div className="space-y-2">
              {data.features.slice(0, 3).map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm">
                  <feature.icon className={`w-4 h-4 text-${data.color}-500`} />
                  <div>
                    <div className="font-medium">{feature.title}</div>
                    <div className="text-muted-foreground text-xs">{feature.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-4">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleCardAction(data.title, 'demo')}
              className="flex items-center gap-2"
            >
              <Play className="w-4 h-4" />
              Demo
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleCardAction(data.title, 'details')}
              className="flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              Details
            </Button>
            <Button 
              size="sm"
              onClick={() => handleCardAction(data.title, 'get started')}
              className={`col-span-2 bg-${data.color}-600 hover:bg-${data.color}-700`}
            >
              Get Started
              <ArrowUpRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">IP Yield Hub - IPX</h1>
            <p className="text-gray-500 mt-2">Advanced IP Exchange platform for modern digital assets with AI-powered insights</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="text-green-600">
              <Activity className="w-3 h-3 mr-1" />
              Live Data
            </Badge>
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Platform Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardHeader className="pb-2">
              <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center text-white mb-3">
                <Network size={24} />
              </div>
              <CardTitle>IP Exchange</CardTitle>
              <CardDescription>Seamless trading of digital intellectual property</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm mb-4">Our secure exchange platform enables efficient trading of digital intellectual property assets.</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Active Assets</span>
                <span className="font-semibold">2,847</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardHeader className="pb-2">
              <div className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center text-white mb-3">
                <Globe size={24} />
              </div>
              <CardTitle>Global Network</CardTitle>
              <CardDescription>Connect with partners worldwide</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm mb-4">Access our extensive network of global partners and opportunities in the IP market.</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Global Partners</span>
                <span className="font-semibold">156</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardHeader className="pb-2">
              <div className="w-12 h-12 rounded-lg bg-purple-500 flex items-center justify-center text-white mb-3">
                <Zap size={24} />
              </div>
              <CardTitle>Fast Transactions</CardTitle>
              <CardDescription>Efficient and secure IP exchanges</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm mb-4">Execute IP transactions quickly and securely with our optimized platform.</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Avg. Processing</span>
                <span className="font-semibold">2.3 min</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Feature Cards */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Advanced IP Tools</h2>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter Tools
            </Button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {renderFeatureCard('valuation')}
            {renderFeatureCard('analytics')}
            {renderFeatureCard('insights')}
          </div>
        </div>

        {/* Current Opportunities */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5" />
                  Current Opportunities
                </CardTitle>
                <CardDescription>Available exchange opportunities in the IPX marketplace</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-green-100 text-green-800">34 Active</Badge>
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-2" />
                  View All
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: 'Gaming IP Portfolio', value: '$2.5M', type: 'Premium', trend: '+15%' },
                { title: 'Fashion Brand License', value: '$850K', type: 'Standard', trend: '+8%' },
                { title: 'Tech Patent Suite', value: '$4.2M', type: 'Enterprise', trend: '+23%' }
              ].map((opportunity, idx) => (
                <Card key={idx} className="border-l-4 border-l-green-500">
                  <CardContent className="pt-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{opportunity.type}</Badge>
                      <span className="text-sm text-green-600 font-semibold">{opportunity.trend}</span>
                    </div>
                    <h4 className="font-semibold mb-1">{opportunity.title}</h4>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-blue-600">{opportunity.value}</span>
                      <Button size="sm" variant="outline">
                        <MessageCircle className="w-3 h-3 mr-1" />
                        Inquire
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Modal for Card Actions */}
        {showModal && selectedCard && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-600" />
                  {selectedCard} - Advanced Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="overview">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="features">Features</TabsTrigger>
                    <TabsTrigger value="pricing">Pricing</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="overview" className="space-y-4 mt-4">
                    <p className="text-muted-foreground">
                      Comprehensive {selectedCard.toLowerCase()} solution powered by advanced AI algorithms and real-time market data.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <Card>
                        <CardContent className="pt-4 text-center">
                          <div className="text-2xl font-bold text-blue-600">99.2%</div>
                          <div className="text-sm text-muted-foreground">Accuracy Rate</div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="pt-4 text-center">
                          <div className="text-2xl font-bold text-green-600">24/7</div>
                          <div className="text-sm text-muted-foreground">Monitoring</div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="features" className="space-y-4 mt-4">
                    <div className="space-y-3">
                      {[
                        'Real-time data processing',
                        'Advanced machine learning algorithms',
                        'Comprehensive reporting dashboard',
                        'API integration capabilities',
                        'Custom alert system'
                      ].map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="pricing" className="space-y-4 mt-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold">$299</div>
                      <div className="text-muted-foreground">per month</div>
                      <Button className="mt-4 w-full">Get Started</Button>
                    </div>
                  </TabsContent>
                </Tabs>
                
                <div className="flex gap-3 mt-6 pt-4 border-t">
                  <Button variant="outline" onClick={() => setShowModal(false)} className="flex-1">
                    Close
                  </Button>
                  <Button onClick={() => {
                    toast.success('Feature activated!');
                    setShowModal(false);
                  }} className="flex-1">
                    Activate
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default IPYieldHubIPX;
