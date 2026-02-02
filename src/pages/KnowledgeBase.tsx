import React, { useState } from 'react';
import MainLayout from '@/components/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  BookOpen, 
  Search, 
  FileText, 
  Lightbulb, 
  Video, 
  MessageSquare,
  Loader2,
  Send,
  ChevronRight,
  ExternalLink,
  DollarSign,
  FileSignature,
  Users,
  BarChart3,
  Settings,
  Sparkles
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import ReactMarkdown from 'react-markdown';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface SearchResult {
  id: string;
  title: string;
  content: string;
  category: string;
  relevance: number;
}

const KnowledgeBase = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const guides = [
    {
      id: 'getting-started',
      title: 'Getting Started Guide',
      description: 'Learn the basics of our platform',
      icon: BookOpen,
      color: 'bg-blue-500',
      topics: ['Creating your first project', 'Understanding the dashboard', 'Navigation basics']
    },
    {
      id: 'licensing',
      title: 'Licensing Management',
      description: 'Mastering licensing workflows',
      icon: FileSignature,
      color: 'bg-purple-500',
      topics: ['Creating licensing agreements', 'Using templates', 'Compliance tracking']
    },
    {
      id: 'royalfin',
      title: 'Financial Operations',
      description: 'Managing royalties and payments',
      icon: DollarSign,
      color: 'bg-amber-500',
      topics: ['Royalty calculations', 'Payment processing', 'Financial reporting']
    },
    {
      id: 'sla',
      title: 'Smart Licensing Agreements',
      description: 'Multi-party agreement workflows',
      icon: Users,
      color: 'bg-green-500',
      topics: ['Collaborative editing', 'Approval workflows', 'Digital signatures']
    },
    {
      id: 'analytics',
      title: 'Analytics & Insights',
      description: 'Understanding your data',
      icon: BarChart3,
      color: 'bg-indigo-500',
      topics: ['Performance metrics', 'Predictive analytics', 'Custom reports']
    },
    {
      id: 'settings',
      title: 'Account & Settings',
      description: 'Configure your experience',
      icon: Settings,
      color: 'bg-slate-500',
      topics: ['Profile management', 'Notification preferences', 'Team settings']
    }
  ];

  const faqs = [
    { q: 'How do I create a new licensing agreement?', a: 'Navigate to Licensing > New Agreement and follow the guided wizard.' },
    { q: 'Can multiple parties edit an agreement simultaneously?', a: 'Yes! Our Smart Licensing Agreement feature supports real-time collaborative editing with presence indicators.' },
    { q: 'How are royalty payments calculated?', a: 'Royalties are calculated based on your configured rates, which can be fixed, tiered, or percentage-based on gross or net revenue.' },
    { q: 'What happens when all parties sign an agreement?', a: 'When all required signatures are collected, the system generates a PDF certificate and notifies all parties.' },
    { q: 'How do I track approval status?', a: 'Visit the Approval Dashboard to see all pending and completed approvals with real-time status updates.' }
  ];

  const handleSemanticSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    setSearchResults([]);

    try {
      const { data, error } = await supabase.functions.invoke('knowledge-base-semantic-search', {
        body: { query: searchQuery, limit: 5 }
      });

      if (error) throw error;

      if (data.success && data.results) {
        setSearchResults(data.results);
        if (data.results.length === 0) {
          toast.info('No results found. Try different keywords.');
        }
      }
    } catch (error) {
      console.error('Search error:', error);
      toast.error('Search failed. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleAskAI = async () => {
    if (!inputValue.trim()) return;
    
    const userMessage: ChatMessage = { role: 'user', content: inputValue };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('knowledge-base-ai', {
        body: { question: inputValue }
      });

      if (error) throw error;

      const assistantMessage: ChatMessage = { 
        role: 'assistant', 
        content: data.answer || 'I couldn\'t find an answer to that question.' 
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('AI error:', error);
      toast.error('Failed to get AI response. Please try again.');
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Sorry, I encountered an error. Please try asking your question again.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
  };

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Knowledge Base</h1>
          <p className="text-muted-foreground">Guides, tutorials, and AI-powered help</p>
        </div>
      </div>
      
      <Tabs defaultValue="search" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="search" className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            Semantic Search
          </TabsTrigger>
          <TabsTrigger value="ai-assistant" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            AI Assistant
          </TabsTrigger>
          <TabsTrigger value="guides" className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            Guides
          </TabsTrigger>
          <TabsTrigger value="faq" className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4" />
            FAQ
          </TabsTrigger>
          <TabsTrigger value="videos" className="flex items-center gap-2">
            <Video className="h-4 w-4" />
            Videos
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="search" className="space-y-6">
          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Semantic Search
              </CardTitle>
              <CardDescription>
                Search the knowledge base using natural language queries
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Search for topics, features, or how-to guides..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSemanticSearch()}
                  disabled={isSearching}
                />
                <Button onClick={handleSemanticSearch} disabled={isSearching || !searchQuery.trim()}>
                  {isSearching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                </Button>
              </div>

              {/* Quick search suggestions */}
              {searchResults.length === 0 && !isSearching && (
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">Try searching for:</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'How to create agreements',
                      'Digital signatures',
                      'Royalty calculations',
                      'Approval workflows',
                      'PANDORA builder'
                    ].map((q) => (
                      <Button 
                        key={q} 
                        variant="outline" 
                        size="sm"
                        onClick={() => { setSearchQuery(q); }}
                        className="text-xs"
                      >
                        {q}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Search Results */}
              {searchResults.length > 0 && (
                <div className="space-y-4 mt-4">
                  <h3 className="font-medium text-sm text-muted-foreground">
                    Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
                  </h3>
                  {searchResults.map((result) => (
                    <Card key={result.id} className="hover:shadow-md transition-shadow">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base">{result.title}</CardTitle>
                          <Badge variant="secondary">{result.category}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{result.content}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline" className="text-xs">
                            Relevance: {result.relevance}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="ai-assistant" className="space-y-6">
          <Card className="border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary" />
                Ask AI Assistant
              </CardTitle>
              <CardDescription>
                Get instant answers about the platform's features and capabilities
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Quick Questions */}
              {messages.length === 0 && (
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">Try asking about:</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'How do I set up approval workflows?',
                      'Explain digital signatures',
                      'How do royalty calculations work?',
                      'What is PANDORA?'
                    ].map((q) => (
                      <Button 
                        key={q} 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleQuickQuestion(q)}
                        className="text-xs"
                      >
                        {q}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Chat Messages */}
              {messages.length > 0 && (
                <ScrollArea className="h-[400px] pr-4">
                  <div className="space-y-4">
                    {messages.map((msg, i) => (
                      <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] rounded-lg p-3 ${
                          msg.role === 'user' 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-muted'
                        }`}>
                          {msg.role === 'assistant' ? (
                            <div className="prose prose-sm dark:prose-invert max-w-none">
                              <ReactMarkdown>{msg.content}</ReactMarkdown>
                            </div>
                          ) : (
                            <p className="text-sm">{msg.content}</p>
                          )}
                        </div>
                      </div>
                    ))}
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-muted rounded-lg p-3">
                          <Loader2 className="h-4 w-4 animate-spin" />
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              )}

              {/* Input */}
              <div className="flex gap-2">
                <Input
                  placeholder="Ask a question about the platform..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleAskAI()}
                  disabled={isLoading}
                />
                <Button onClick={handleAskAI} disabled={isLoading || !inputValue.trim()}>
                  {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="guides" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guides.map((guide) => {
              const Icon = guide.icon;
              return (
                <Card key={guide.id} className="hover:shadow-md transition-shadow cursor-pointer group">
                  <CardHeader className="pb-2">
                    <div className={`w-12 h-12 rounded-lg ${guide.color} flex items-center justify-center text-white mb-3`}>
                      <Icon size={24} />
                    </div>
                    <CardTitle className="flex items-center justify-between">
                      {guide.title}
                      <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </CardTitle>
                    <CardDescription>{guide.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-1">
                      {guide.topics.map((topic, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                          <div className="h-1 w-1 rounded-full bg-muted-foreground" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
        
        <TabsContent value="faq" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
              <CardDescription>Quick answers to common questions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="border-b last:border-0 pb-4 last:pb-0">
                  <h4 className="font-medium mb-2 flex items-start gap-2">
                    <Badge variant="outline" className="shrink-0">Q</Badge>
                    {faq.q}
                  </h4>
                  <p className="text-sm text-muted-foreground pl-7">{faq.a}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="videos" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Video Tutorials</CardTitle>
              <CardDescription>Visual learning resources</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Video className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
                <h3 className="text-lg font-medium mb-2">Video tutorials coming soon</h3>
                <p className="text-muted-foreground mb-4">
                  We're working on comprehensive video guides to help you get the most out of the platform.
                </p>
                <Button variant="outline">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Request a Topic
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </MainLayout>
  );
};

export default KnowledgeBase;
