
import React, { useState } from 'react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle, 
  CardFooter 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import {
  ArrowUpRight,
  BarChart3,
  FileText,
  Lightbulb,
  ChevronRight,
  CheckCircle,
  PieChart,
  AlertCircle,
  TrendingUp,
  Calendar
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Recommendation {
  id: string;
  title: string;
  description: string;
  impact: {
    text: string;
    value: string;
    positive: boolean;
  };
  category: 'royalty' | 'contract' | 'payment' | 'audit' | 'forecast';
  priority: 'high' | 'medium' | 'low';
  agreements?: string[];
  timeToImplement?: string;
}

const SmartRecommendations = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [selectedRecommendation, setSelectedRecommendation] = useState<Recommendation | null>(null);
  const { toast } = useToast();
  
  // Mock recommendations data
  const recommendations: Recommendation[] = [
    {
      id: 'rec1',
      title: 'Optimize royalty structure for Sports Brand Inc.',
      description: 'Current flat rate of 8% can be optimized with a tiered structure. Based on historical sales patterns, implementing a tiered rate of 7% for first $250K and 9% thereafter will increase annual revenue.',
      impact: {
        text: 'Projected annual increase',
        value: '$42,500',
        positive: true
      },
      category: 'royalty',
      priority: 'high',
      agreements: ['Sports Brand Licensing Agreement'],
      timeToImplement: '2-4 weeks'
    },
    {
      id: 'rec2',
      title: 'Add performance clauses to Digital Content agreement',
      description: 'The upcoming renewal for Digital Content Distribution lacks performance incentives. Adding minimum guarantee and sales targets can drive better performance.',
      impact: {
        text: 'Potential protection against underperformance',
        value: '$65,000',
        positive: true
      },
      category: 'contract',
      priority: 'medium',
      agreements: ['Digital Content Distribution Agreement'],
      timeToImplement: '1-2 weeks'
    },
    {
      id: 'rec3',
      title: 'Adjust payment schedule for Character Merchandise',
      description: 'Current biannual payment schedule creates cash flow gaps. Moving to quarterly payments will improve predictability and reduce risk.',
      impact: {
        text: 'Cash flow improvement',
        value: '34%',
        positive: true
      },
      category: 'payment',
      priority: 'medium',
      agreements: ['Character Merchandise Licensing'],
      timeToImplement: '1 week'
    },
    {
      id: 'rec4',
      title: 'Conduct audit of Game Developer royalty reports',
      description: 'AI analysis has identified potential discrepancies in reported sales figures from Game Developer across mobile platforms. Historical patterns suggest possible underreporting.',
      impact: {
        text: 'Potential recovery',
        value: '$18,500',
        positive: true
      },
      category: 'audit',
      priority: 'high',
      agreements: ['Mobile Game Integration'],
      timeToImplement: '3-6 weeks'
    },
    {
      id: 'rec5',
      title: 'Adjust Q3-Q4 revenue forecast',
      description: 'Based on current growth patterns and seasonal trends, the current forecast for Q3-Q4 is likely 7-9% below actual potential. Consider adjusting financial projections.',
      impact: {
        text: 'Forecast adjustment',
        value: '+8%',
        positive: true
      },
      category: 'forecast',
      priority: 'low',
      timeToImplement: 'Immediate'
    }
  ];
  
  const filteredRecommendations = selectedCategory === 'all' 
    ? recommendations 
    : recommendations.filter(rec => rec.category === selectedCategory);
  
  const handleApplyRecommendation = (recommendation: Recommendation) => {
    setSelectedRecommendation(recommendation);
    setShowApplyModal(true);
  };

  const handleConfirmApply = () => {
    toast({
      title: "Recommendation applied",
      description: `Implementation workflow for "${selectedRecommendation?.title}" has been initiated.`,
    });
    setShowApplyModal(false);
  };

  const handleViewDetails = (recommendation: Recommendation) => {
    setSelectedRecommendation(recommendation);
    setShowDetailsModal(true);
  };
  
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'royalty': return <BarChart3 size={20} className="text-primary" />;
      case 'contract': return <FileText size={20} className="text-info" />;
      case 'payment': return <Calendar size={20} className="text-success" />;
      case 'audit': return <AlertCircle size={20} className="text-warning" />;
      case 'forecast': return <TrendingUp size={20} className="text-info" />;
      default: return <Lightbulb size={20} className="text-foreground" />;
    }
  };
  
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'medium': return 'bg-warning/10 text-warning border-warning/20';
      case 'low': return 'bg-info/10 text-info border-info/20';
      default: return 'bg-muted/40 text-foreground border-border';
    }
  };
  
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold">Smart Recommendations</h2>
          <p className="text-foreground">AI-powered insights to optimize your royalty business</p>
        </div>
      </div>
      
      <div className="overflow-x-auto pb-2 mb-6">
        <div className="flex gap-3">
          <Button 
            variant={selectedCategory === 'all' ? "default" : "outline"} 
            onClick={() => setSelectedCategory('all')}
            className="whitespace-nowrap"
          >
            All Recommendations
          </Button>
          <Button 
            variant={selectedCategory === 'royalty' ? "default" : "outline"} 
            onClick={() => setSelectedCategory('royalty')}
            className="whitespace-nowrap"
          >
            <BarChart3 size={16} className="mr-2" />
            Royalty Structure
          </Button>
          <Button 
            variant={selectedCategory === 'contract' ? "default" : "outline"} 
            onClick={() => setSelectedCategory('contract')}
            className="whitespace-nowrap"
          >
            <FileText size={16} className="mr-2" />
            Contract Terms
          </Button>
          <Button 
            variant={selectedCategory === 'payment' ? "default" : "outline"} 
            onClick={() => setSelectedCategory('payment')}
            className="whitespace-nowrap"
          >
            <Calendar size={16} className="mr-2" />
            Payment Terms
          </Button>
          <Button 
            variant={selectedCategory === 'audit' ? "default" : "outline"} 
            onClick={() => setSelectedCategory('audit')}
            className="whitespace-nowrap"
          >
            <AlertCircle size={16} className="mr-2" />
            Audit Suggestions
          </Button>
          <Button 
            variant={selectedCategory === 'forecast' ? "default" : "outline"} 
            onClick={() => setSelectedCategory('forecast')}
            className="whitespace-nowrap"
          >
            <TrendingUp size={16} className="mr-2" />
            Forecasting
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {filteredRecommendations.map((recommendation) => (
          <Card key={recommendation.id} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div className="flex items-start gap-2">
                  <div className={`p-2 rounded-lg ${
                    recommendation.category === 'royalty' ? 'bg-primary/10' :
                    recommendation.category === 'contract' ? 'bg-info/10' :
                    recommendation.category === 'payment' ? 'bg-success/10' :
                    recommendation.category === 'audit' ? 'bg-warning/10' :
                    'bg-info/10'
                  }`}>
                    {getCategoryIcon(recommendation.category)}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{recommendation.title}</CardTitle>
                    <CardDescription className="mt-1">
                      {recommendation.category.charAt(0).toUpperCase() + recommendation.category.slice(1)} Optimization
                    </CardDescription>
                  </div>
                </div>
                <Badge className={getPriorityColor(recommendation.priority)}>
                  {recommendation.priority.charAt(0).toUpperCase() + recommendation.priority.slice(1)} Priority
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">{recommendation.description}</p>
              
              <div className="mt-4 flex flex-col sm:flex-row justify-between">
                <div className="mt-4 sm:mt-0">
                  {recommendation.agreements && (
                    <div className="mt-2">
                      <p className="text-sm font-medium text-foreground">Affected Agreements:</p>
                      <ul className="list-disc list-inside text-sm text-foreground mt-1">
                        {recommendation.agreements.map((agreement, idx) => (
                          <li key={idx}>{agreement}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                
                <div className="mt-4 sm:mt-0">
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-1 text-sm text-foreground">
                      <span>{recommendation.impact.text}:</span>
                      <span className={`font-bold ${recommendation.impact.positive ? 'text-success' : 'text-destructive'}`}>
                        {recommendation.impact.value}
                      </span>
                    </div>
                    
                    {recommendation.timeToImplement && (
                      <div className="text-sm text-foreground mt-1">
                        Implementation time: {recommendation.timeToImplement}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-muted/40 flex justify-end">
              <Button 
                variant="outline" 
                className="mr-2"
                onClick={() => handleViewDetails(recommendation)}
              >
                View Details
              </Button>
              <Button 
                className="bg-brand-purple hover:bg-brand-dark-purple"
                onClick={() => handleApplyRecommendation(recommendation)}
              >
                Apply Recommendation
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      {filteredRecommendations.length === 0 && (
        <div className="text-center p-8 border rounded-lg bg-muted/40">
          <Lightbulb className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-medium">No recommendations found</h3>
          <p className="mt-2 text-foreground">
            There are no recommendations for the selected category at this time.
          </p>
        </div>
      )}

      {/* View Details Modal */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{selectedRecommendation?.title}</DialogTitle>
            <DialogDescription>
              Detailed analysis and implementation guidance
            </DialogDescription>
          </DialogHeader>
          
          {selectedRecommendation && (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-sm mb-2">Description</h4>
                <p className="text-foreground">{selectedRecommendation.description}</p>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-sm mb-1">Category</h4>
                  <Badge>{selectedRecommendation.category.charAt(0).toUpperCase() + selectedRecommendation.category.slice(1)}</Badge>
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-1">Priority</h4>
                  <Badge className={getPriorityColor(selectedRecommendation.priority)}>
                    {selectedRecommendation.priority.charAt(0).toUpperCase() + selectedRecommendation.priority.slice(1)}
                  </Badge>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold text-sm mb-2">Expected Impact</h4>
                <div className="p-3 bg-success/10 rounded-lg">
                  <p className="text-sm">
                    <span className="text-foreground">{selectedRecommendation.impact.text}:</span>{' '}
                    <span className="font-bold text-success">{selectedRecommendation.impact.value}</span>
                  </p>
                </div>
              </div>

              {selectedRecommendation.agreements && (
                <>
                  <Separator />
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Affected Agreements</h4>
                    <ul className="list-disc list-inside text-sm text-foreground space-y-1">
                      {selectedRecommendation.agreements.map((agreement, idx) => (
                        <li key={idx}>{agreement}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              {selectedRecommendation.timeToImplement && (
                <>
                  <Separator />
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Implementation Timeline</h4>
                    <p className="text-foreground">{selectedRecommendation.timeToImplement}</p>
                  </div>
                </>
              )}

              <Separator />

              <div className="bg-info/10 p-4 rounded-lg">
                <h4 className="font-semibold text-sm mb-2 flex items-center">
                  <Lightbulb className="h-4 w-4 mr-2 text-info" />
                  Next Steps
                </h4>
                <ol className="list-decimal list-inside text-sm text-foreground space-y-1">
                  <li>Review the recommendation with stakeholders</li>
                  <li>Assess potential impact on current agreements</li>
                  <li>Initiate implementation workflow</li>
                  <li>Monitor progress and measure results</li>
                </ol>
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetailsModal(false)}>
              Close
            </Button>
            <Button
              className="bg-brand-purple hover:bg-brand-dark-purple"
              onClick={() => {
                setShowDetailsModal(false);
                if (selectedRecommendation) {
                  handleApplyRecommendation(selectedRecommendation);
                }
              }}
            >
              Apply Recommendation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Apply Recommendation Modal */}
      <Dialog open={showApplyModal} onOpenChange={setShowApplyModal}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Apply Recommendation</DialogTitle>
            <DialogDescription>
              Confirm implementation of this recommendation
            </DialogDescription>
          </DialogHeader>
          
          {selectedRecommendation && (
            <div className="space-y-4">
              <div className="p-4 bg-muted/40 rounded-lg">
                <h4 className="font-semibold mb-2">{selectedRecommendation.title}</h4>
                <p className="text-sm text-foreground">{selectedRecommendation.description}</p>
              </div>

              <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-success mt-0.5" />
                  <div>
                    <p className="font-semibold text-success">Expected Impact</p>
                    <p className="text-sm text-success">
                      {selectedRecommendation.impact.text}: <strong>{selectedRecommendation.impact.value}</strong>
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-info/10 border border-info/20 rounded-lg">
                <p className="text-sm text-info">
                  <strong>Note:</strong> Applying this recommendation will create an implementation workflow and notify relevant stakeholders. You can monitor progress from your dashboard.
                </p>
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowApplyModal(false)}>
              Cancel
            </Button>
            <Button
              className="bg-brand-purple hover:bg-brand-dark-purple"
              onClick={handleConfirmApply}
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Confirm & Apply
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SmartRecommendations;
