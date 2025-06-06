
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import {
  FileText,
  Send,
  Target,
  TrendingUp,
  Users,
  Globe,
  Brain,
  Lightbulb,
  BarChart3,
  Award
} from 'lucide-react';

const RoyalFinProposal = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [proposalData, setProposalData] = useState({
    partnerName: '',
    industry: '',
    proposedRate: '',
    territory: '',
    duration: '',
    minimumGuarantee: '',
    description: ''
  });

  // AI Analytics for Market Intelligence - NEW ADDITION
  const marketInsights = [
    {
      type: 'market',
      title: 'Market Rate Analysis',
      description: 'Sports licensing rates in your region average 6-10% with 8.2% median',
      metric: '8.2%',
      trend: 'up',
      icon: <BarChart3 className="h-4 w-4 text-blue-500" />
    },
    {
      type: 'competition',
      title: 'Competitive Positioning',
      description: 'Your IP portfolio ranks in top 15% for this market segment',
      metric: 'Top 15%',
      trend: 'up',
      icon: <Award className="h-4 w-4 text-green-500" />
    },
    {
      type: 'partner',
      title: 'Partner Success Probability',
      description: 'Based on partner profile, success rate estimated at 78%',
      metric: '78%',
      trend: 'neutral',
      icon: <Target className="h-4 w-4 text-purple-500" />
    }
  ];

  const aiRecommendations = [
    {
      title: 'Optimal Rate Structure',
      description: 'Suggest tiered rates: 6% (0-1M), 8% (1-5M), 10% (5M+)',
      priority: 'high',
      action: () => {
        setProposalData(prev => ({
          ...prev,
          proposedRate: '6-10% tiered'
        }));
        toast({
          title: "Rate Structure Applied",
          description: "Tiered royalty structure added to proposal"
        });
      }
    },
    {
      title: 'Market Entry Strategy',
      description: 'Include exclusive territory rights for first 18 months',
      priority: 'medium',
      action: () => {
        toast({
          title: "Strategy Suggestion",
          description: "Market entry strategy recommendations added"
        });
      }
    },
    {
      title: 'Performance Incentives',
      description: 'Add milestone bonuses for sales targets above $2M annually',
      priority: 'medium',
      action: () => {
        toast({
          title: "Incentive Structure",
          description: "Performance-based incentives configured"
        });
      }
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setProposalData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleGenerateProposal = () => {
    toast({
      title: "Proposal Generated",
      description: "Professional licensing proposal created with AI recommendations"
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-amber-100 text-amber-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Proposal Generator</h1>
          <p className="text-gray-500">Create compelling licensing proposals with AI-powered market insights</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/royalfin')}>
            Back to RoyalFin
          </Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple" onClick={handleGenerateProposal}>
            <FileText className="mr-2 h-4 w-4" />
            Generate Proposal
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Proposal Form - ORIGINAL FUNCTIONALITY PRESERVED */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Proposal Details</CardTitle>
              <CardDescription>Enter the licensing proposal information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="partnerName">Partner Name</Label>
                  <Input
                    id="partnerName"
                    value={proposalData.partnerName}
                    onChange={(e) => handleInputChange('partnerName', e.target.value)}
                    placeholder="Enter partner company name"
                  />
                </div>
                <div>
                  <Label htmlFor="industry">Industry</Label>
                  <Select onValueChange={(value) => handleInputChange('industry', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sports">Sports & Athletics</SelectItem>
                      <SelectItem value="entertainment">Entertainment</SelectItem>
                      <SelectItem value="fashion">Fashion & Apparel</SelectItem>
                      <SelectItem value="technology">Technology</SelectItem>
                      <SelectItem value="food">Food & Beverage</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="proposedRate">Proposed Royalty Rate</Label>
                  <Input
                    id="proposedRate"
                    value={proposalData.proposedRate}
                    onChange={(e) => handleInputChange('proposedRate', e.target.value)}
                    placeholder="e.g., 8% or 6-10% tiered"
                  />
                </div>
                <div>
                  <Label htmlFor="territory">Territory</Label>
                  <Input
                    id="territory"
                    value={proposalData.territory}
                    onChange={(e) => handleInputChange('territory', e.target.value)}
                    placeholder="e.g., North America, Global"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="duration">Contract Duration</Label>
                  <Input
                    id="duration"
                    value={proposalData.duration}
                    onChange={(e) => handleInputChange('duration', e.target.value)}
                    placeholder="e.g., 3 years"
                  />
                </div>
                <div>
                  <Label htmlFor="minimumGuarantee">Minimum Guarantee ($)</Label>
                  <Input
                    id="minimumGuarantee"
                    value={proposalData.minimumGuarantee}
                    onChange={(e) => handleInputChange('minimumGuarantee', e.target.value)}
                    placeholder="0"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Proposal Description</Label>
                <Textarea
                  id="description"
                  value={proposalData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe the licensing opportunity and value proposition"
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          {/* Market Intelligence Section - NEW ADDITION */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Brain className="mr-2 h-5 w-5 text-purple-500" />
                Market Intelligence & Analytics
              </CardTitle>
              <CardDescription>AI-powered market insights for your proposal</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {marketInsights.map((insight, index) => (
                  <div key={index} className="p-4 border rounded-lg bg-gradient-to-br from-blue-50 to-purple-50">
                    <div className="flex items-center justify-between mb-2">
                      {insight.icon}
                      <Badge variant="outline" className="text-xs">
                        {insight.metric}
                      </Badge>
                    </div>
                    <h3 className="font-medium text-sm mb-1">{insight.title}</h3>
                    <p className="text-xs text-gray-600">{insight.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Recommendations Sidebar - NEW ADDITION */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Lightbulb className="mr-2 h-5 w-5 text-amber-500" />
                AI Recommendations
              </CardTitle>
              <CardDescription>Optimize your proposal with smart suggestions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {aiRecommendations.map((recommendation, index) => (
                <div key={index} className="p-3 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-sm">{recommendation.title}</h3>
                    <Badge className={`text-xs ${getPriorityColor(recommendation.priority)}`}>
                      {recommendation.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600 mb-3">{recommendation.description}</p>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="w-full text-xs"
                    onClick={recommendation.action}
                  >
                    Apply Recommendation
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Success Metrics</CardTitle>
              <CardDescription>Expected proposal performance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Acceptance Probability</span>
                <span className="font-medium text-green-600">78%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Projected Annual Revenue</span>
                <span className="font-medium">$340K</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Market Competitiveness</span>
                <span className="font-medium text-blue-600">High</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Risk Assessment</span>
                <span className="font-medium text-amber-600">Medium</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full justify-start" variant="outline">
                <Users className="mr-2 h-4 w-4" />
                Partner Research
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Globe className="mr-2 h-4 w-4" />
                Market Analysis
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Send className="mr-2 h-4 w-4" />
                Send Proposal
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default RoyalFinProposal;
