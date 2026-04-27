
import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Wand, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AIRecommendationsProps {
  formData: any;
  onApplyRecommendation: (field: string, value: string) => void;
}

interface Recommendation {
  id: string;
  field: string;
  value: string;
  label: string;
  description: string;
  confidence: number;
  applied?: boolean;
}

export const AIRecommendations: React.FC<AIRecommendationsProps> = ({
  formData,
  onApplyRecommendation
}) => {
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // In a real implementation, we would analyze the form data and generate recommendations
    const timer = setTimeout(() => {
      setLoading(false);
      
      // Generate mock recommendations based on form data
      const mockRecommendations: Recommendation[] = [];
      
      // Only add recommendations if we have enough form data to analyze
      if (formData.licensorName && formData.licensedContent) {
        // Royalty recommendation based on industry standard
        if (formData.royaltyPercentage === '10') {
          mockRecommendations.push({
            id: '1',
            field: 'royaltyPercentage',
            value: '12',
            label: 'Industry Standard Royalty',
            description: 'Based on similar agreements in this industry, the standard royalty rate is typically 12-15%.',
            confidence: 85
          });
        }
        
        // Term recommendation
        if (formData.termYears === '2') {
          mockRecommendations.push({
            id: '2',
            field: 'termYears',
            value: '3',
            label: 'Optimal Term Length',
            description: 'A 3-year term is more common for this type of licensing agreement and provides better stability.',
            confidence: 78
          });
        }
        
        // Territory recommendation
        if (formData.territory === 'worldwide' && formData.licensorName) {
          mockRecommendations.push({
            id: '3',
            field: 'territory',
            value: 'north-america',
            label: 'Start with Limited Territory',
            description: 'Consider starting with North America before going worldwide to test the market response.',
            confidence: 65
          });
        }
        
        // Add more complex recommendations if we have more data
        if (formData.licensedContent.length > 20 && !formData.minimumGuarantee) {
          mockRecommendations.push({
            id: '4',
            field: 'minimumGuarantee',
            value: '10000',
            label: 'Add Minimum Guarantee',
            description: 'For this type of content, we recommend a minimum guarantee of $10,000 to secure baseline revenue.',
            confidence: 92
          });
        }
      }
      
      setRecommendations(mockRecommendations);
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [formData]);

  const handleApply = (rec: Recommendation) => {
    onApplyRecommendation(rec.field, rec.value);
    
    setRecommendations(recommendations.map(r => 
      r.id === rec.id ? { ...r, applied: true } : r
    ));
    
    toast({
      title: "Recommendation applied",
      description: `Applied "${rec.label}" to your agreement.`,
    });
  };

  const handleGenerateAgreement = () => {
    toast({
      title: "Optimizing agreement",
      description: "AI is analyzing your input and optimizing the entire agreement...",
    });
    // In a real implementation, this would analyze the entire form
    // and apply optimizations
  };

  if (recommendations.length === 0 && !loading) {
    return (
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-brand-purple" />
            AI Recommendations
          </CardTitle>
          <CardDescription>
            Complete more fields to get AI recommendations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="py-8 text-center text-foreground text-sm">
            <p>Add more details to your agreement to receive personalized recommendations.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-brand-purple" />
          AI Recommendations
        </CardTitle>
        <CardDescription>
          Smart suggestions to optimize your agreement
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="animate-pulse flex space-x-2 mb-4">
              <div className="h-3 w-3 bg-brand-purple rounded-full"></div>
              <div className="h-3 w-3 bg-brand-purple rounded-full"></div>
              <div className="h-3 w-3 bg-brand-purple rounded-full"></div>
            </div>
            <p className="text-sm text-foreground">Analyzing your agreement...</p>
          </div>
        ) : (
          <ScrollArea className="h-[300px]">
            <div className="p-4 space-y-3">
              {recommendations.map((rec) => (
                <div 
                  key={rec.id} 
                  className={`border rounded-md p-3 ${rec.applied ? 'bg-muted/40' : 'bg-white'}`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-start gap-2">
                      <div className="mt-0.5">
                        <Sparkles size={14} className="text-brand-purple" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-medium">{rec.label}</h4>
                          <Badge variant="outline" className="text-[10px]">
                            {rec.confidence}% match
                          </Badge>
                        </div>
                        <p className="text-xs text-foreground mt-1">{rec.description}</p>
                      </div>
                    </div>
                  </div>
                  
                  {!rec.applied && (
                    <div className="mt-2 ml-6">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-7 text-xs"
                        onClick={() => handleApply(rec)}
                      >
                        Apply
                        <ArrowRight size={12} className="ml-1" />
                      </Button>
                    </div>
                  )}
                  
                  {rec.applied && (
                    <div className="mt-2 ml-6 flex items-center gap-1 text-xs text-success">
                      <CheckCircle size={12} />
                      <span>Applied</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
      <CardFooter className="pt-2">
        <Button 
          onClick={handleGenerateAgreement} 
          className="w-full bg-brand-purple hover:bg-brand-dark-purple"
        >
          <Wand size={16} className="mr-2" />
          Optimize Entire Agreement
        </Button>
      </CardFooter>
    </Card>
  );
};
