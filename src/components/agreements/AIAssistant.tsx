
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Wand, AlertTriangle, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AIAssistantProps {
  documentType?: string;
}

interface Suggestion {
  id: string;
  type: 'improvement' | 'warning' | 'language';
  title: string;
  description: string;
  applied?: boolean;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ documentType = 'agreement' }) => {
  const [loading, setLoading] = useState(true);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate loading AI suggestions
    const timer = setTimeout(() => {
      setLoading(false);
      // Mock suggestions based on document type
      const mockSuggestions: Suggestion[] = [
        {
          id: '1',
          type: 'improvement',
          title: 'Add Jurisdiction Clause',
          description: 'Consider adding a jurisdiction clause to specify which laws govern this agreement.',
        },
        {
          id: '2',
          type: 'warning',
          title: 'Vague Payment Terms',
          description: 'The payment terms section could be more specific about late payment penalties.',
        },
        {
          id: '3',
          type: 'language',
          title: 'Simplify Technical Language',
          description: 'Some technical terms in section 2.2 could be simplified for better clarity.',
        },
      ];
      
      if (documentType === 'contract') {
        mockSuggestions.push({
          id: '4',
          type: 'improvement',
          title: 'Add Termination Process',
          description: 'Consider detailing the process for early termination by either party.',
        });
      }
      
      setSuggestions(mockSuggestions);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, [documentType]);

  const handleApplySuggestion = (id: string) => {
    setSuggestions(suggestions.map(suggestion => 
      suggestion.id === id ? { ...suggestion, applied: true } : suggestion
    ));
    
    toast({
      title: "Suggestion applied",
      description: "The document has been updated with this suggestion.",
    });
  };

  const handleGenerateClause = () => {
    toast({
      title: "Generating custom clause",
      description: "AI is drafting a clause based on your document context...",
    });
    // In a real implementation, this would connect to an AI service
  };

  return (
    <div className="space-y-4">
      {loading ? (
        <div className="flex flex-col items-center justify-center py-8">
          <div className="animate-pulse flex space-x-2 mb-4">
            <div className="h-3 w-3 bg-brand-purple rounded-full"></div>
            <div className="h-3 w-3 bg-brand-purple rounded-full"></div>
            <div className="h-3 w-3 bg-brand-purple rounded-full"></div>
          </div>
          <p className="text-sm text-foreground">Analyzing document...</p>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-medium">AI Suggestions</h3>
            <Badge variant="outline">{suggestions.length}</Badge>
          </div>
          
          <ScrollArea className="h-[300px] pr-4">
            <div className="space-y-3">
              {suggestions.map((suggestion) => (
                <div
                  key={suggestion.id}
                  className={`border rounded-md p-3 ${
                    suggestion.applied ? 'bg-muted/40' : 'bg-white'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex items-center gap-2">
                      {suggestion.type === 'warning' ? (
                        <AlertTriangle size={14} className="text-warning" />
                      ) : suggestion.type === 'improvement' ? (
                        <Sparkles size={14} className="text-brand-purple" />
                      ) : (
                        <CheckCircle size={14} className="text-success" />
                      )}
                      <span className="text-sm font-medium">{suggestion.title}</span>
                    </div>
                    {suggestion.applied && (
                      <Badge variant="outline" className="text-xs">Applied</Badge>
                    )}
                  </div>
                  <p className="text-xs text-foreground ml-6">{suggestion.description}</p>
                  {!suggestion.applied && (
                    <div className="mt-2 ml-6">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="h-7 text-xs"
                        onClick={() => handleApplySuggestion(suggestion.id)}
                      >
                        Apply Suggestion
                        <ArrowRight size={12} className="ml-1" />
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
          
          <Separator />
          
          <div className="pt-2">
            <Button 
              onClick={handleGenerateClause} 
              className="w-full bg-brand-purple hover:bg-brand-dark-purple gap-2"
            >
              <Wand size={14} />
              Generate Custom Clause
            </Button>
          </div>
        </>
      )}
    </div>
  );
};
