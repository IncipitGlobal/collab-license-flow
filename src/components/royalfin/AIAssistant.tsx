
import React, { useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  MessageSquare,
  Mic,
  MicOff,
  ChevronDown,
  ChevronUp,
  X,
  AlertCircle,
  CheckCircle,
  BarChart3,
  Lightbulb,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

interface AIAlert {
  id: string;
  type: 'payment' | 'deadline' | 'contract' | 'opportunity';
  title: string;
  description: string;
  dueDate?: string;
  severity: 'low' | 'medium' | 'high';
  isRead: boolean;
}

interface AIRecommendation {
  id: string;
  title: string;
  description: string;
  impact: string;
  category: 'royalty' | 'contract' | 'payment' | 'audit';
}

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [activeTab, setActiveTab] = useState<'alerts' | 'recommendations' | 'chat'>('alerts');
  const [inputMessage, setInputMessage] = useState('');
  const { toast } = useToast();

  // Mock data for alerts
  const alerts: AIAlert[] = [
    {
      id: 'alert1',
      type: 'payment',
      title: 'Payment anomaly detected',
      description: 'The Q2 payment from Sports Brand Inc. is 15% below historical average.',
      severity: 'high',
      isRead: false,
    },
    {
      id: 'alert2',
      type: 'deadline',
      title: 'Upcoming contract renewal',
      description: 'Digital Content Distribution agreement expires in 14 days.',
      dueDate: 'Jun 15, 2025',
      severity: 'medium',
      isRead: false,
    },
    {
      id: 'alert3',
      type: 'contract',
      title: 'Missing clause detected',
      description: 'New merchandise agreement is missing exclusivity clause.',
      severity: 'high',
      isRead: false,
    },
    {
      id: 'alert4',
      type: 'opportunity',
      title: 'Potential revenue opportunity',
      description: 'Based on sales patterns, adding digital distribution rights could increase revenue by 22%.',
      severity: 'low',
      isRead: false,
    },
  ];

  // Mock data for recommendations
  const recommendations: AIRecommendation[] = [
    {
      id: 'rec1',
      title: 'Optimize royalty structure',
      description: 'Update Sports Apparel agreement to tiered royalty rates based on performance thresholds.',
      impact: 'Potential 12% increase in royalty revenue',
      category: 'royalty',
    },
    {
      id: 'rec2',
      title: 'Add performance clause',
      description: 'Include minimum sales targets in upcoming Digital Content renewal.',
      impact: 'Protects against underperforming licensees',
      category: 'contract',
    },
    {
      id: 'rec3',
      title: 'Update payment schedule',
      description: 'Adjust payment frequency to quarterly for Character Merchandise agreement.',
      impact: 'Improves cash flow predictability',
      category: 'payment',
    },
    {
      id: 'rec4',
      title: 'Audit suggestion',
      description: 'Schedule audit of Game Developer royalty reports based on discrepancy patterns.',
      impact: 'Potential recovery of $18,500 in unreported sales',
      category: 'audit',
    },
  ];

  // Mock chat messages
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', content: 'Hello! How can I help with your royalty and financial management today?' },
  ]);

  const toggleAssistant = () => {
    setIsOpen(!isOpen);
  };

  const toggleVoice = () => {
    if (!isListening) {
      toast({
        title: "Voice assistant activated",
        description: "Listening for your commands...",
      });
    }
    setIsListening(!isListening);
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    
    // Add user message
    setChatMessages([...chatMessages, { role: 'user', content: inputMessage }]);
    
    // Simulate AI response
    setTimeout(() => {
      let responseMessage = '';
      
      if (inputMessage.toLowerCase().includes('payment')) {
        responseMessage = 'I can help you manage payments. Would you like to see upcoming payments, process a new payment, or view payment anomalies?';
      } else if (inputMessage.toLowerCase().includes('royalty')) {
        responseMessage = 'For royalty management, I can show you royalty performance, optimize structures, or generate statements. What would you like to do?';
      } else if (inputMessage.toLowerCase().includes('forecast') || inputMessage.toLowerCase().includes('predict')) {
        responseMessage = 'Based on current trends, I project a 7.2% increase in royalty revenue for Q3. Would you like to see the detailed forecast report?';
      } else {
        responseMessage = 'I understand you need help with that. I can provide insights, generate reports, or optimize your royalty structures. Please let me know what specific aspect you want to focus on.';
      }
      
      setChatMessages(prevMessages => [...prevMessages, { role: 'assistant', content: responseMessage }]);
    }, 1000);
    
    setInputMessage('');
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-info bg-info/10 border-info/20';
      default: return 'text-foreground bg-muted/40 border-border';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'royalty': return <BarChart3 className="h-4 w-4 text-primary" />;
      case 'contract': return <AlertCircle className="h-4 w-4 text-info" />;
      case 'payment': return <Calendar className="h-4 w-4 text-success" />;
      case 'audit': return <AlertTriangle className="h-4 w-4 text-warning" />;
      default: return <Lightbulb className="h-4 w-4 text-foreground" />;
    }
  };

  return (
    <>
      {/* Floating Assistant Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={toggleAssistant}
          className={`rounded-full w-16 h-16 shadow-lg flex items-center justify-center ${isOpen ? "bg-destructive hover:bg-destructive" : "bg-brand-purple hover:bg-brand-dark-purple"}`}
        >
          {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
        </Button>
      </div>

      {/* Assistant Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 bg-white rounded-lg shadow-xl border border-border z-50 flex flex-col overflow-hidden">
          <div className="bg-brand-purple text-white p-4 flex justify-between items-center">
            <h3 className="font-medium">RoyalFin AI Assistant</h3>
            <div className="flex space-x-2">
              <button onClick={toggleVoice} className="p-1 hover:bg-primary rounded">
                {isListening ? <Mic size={18} /> : <MicOff size={18} />}
              </button>
              <button onClick={toggleAssistant} className="p-1 hover:bg-primary rounded">
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="flex border-b">
            <button 
              onClick={() => setActiveTab('alerts')} 
              className={`flex-1 py-2 px-4 text-sm font-medium ${activeTab === 'alerts' ? 'border-b-2 border-brand-purple text-brand-purple' : 'text-foreground'}`}
            >
              Alerts
            </button>
            <button 
              onClick={() => setActiveTab('recommendations')} 
              className={`flex-1 py-2 px-4 text-sm font-medium ${activeTab === 'recommendations' ? 'border-b-2 border-brand-purple text-brand-purple' : 'text-foreground'}`}
            >
              Insights
            </button>
            <button 
              onClick={() => setActiveTab('chat')} 
              className={`flex-1 py-2 px-4 text-sm font-medium ${activeTab === 'chat' ? 'border-b-2 border-brand-purple text-brand-purple' : 'text-foreground'}`}
            >
              Chat
            </button>
          </div>

          <div className="flex-1 overflow-y-auto max-h-96">
            {activeTab === 'alerts' && (
              <div className="p-4 space-y-3">
                {alerts.map((alert) => (
                  <div 
                    key={alert.id} 
                    className={`p-3 border rounded-lg ${getSeverityColor(alert.severity)} ${alert.isRead ? 'opacity-70' : ''}`}
                  >
                    <div className="flex justify-between items-start">
                      <h4 className="font-medium text-sm">{alert.title}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        alert.severity === 'high' ? 'bg-destructive/10 text-destructive' : 
                        alert.severity === 'medium' ? 'bg-warning/10 text-warning' : 
                        'bg-info/10 text-info'
                      }`}>
                        {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                      </span>
                    </div>
                    <p className="text-sm mt-1">{alert.description}</p>
                    {alert.dueDate && (
                      <div className="flex items-center mt-1 text-xs">
                        <Calendar size={12} className="mr-1" />
                        <span>Due: {alert.dueDate}</span>
                      </div>
                    )}
                    <div className="mt-2 flex justify-end">
                      <Button size="sm" variant="ghost" className="text-xs h-7">
                        Take Action
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {activeTab === 'recommendations' && (
              <div className="p-4 space-y-3">
                {recommendations.map((rec) => (
                  <div 
                    key={rec.id} 
                    className="p-3 border rounded-lg bg-white"
                  >
                    <div className="flex items-start">
                      <div className="mr-2 mt-1">
                        {getCategoryIcon(rec.category)}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{rec.title}</h4>
                        <p className="text-sm mt-1">{rec.description}</p>
                        <div className="flex items-center mt-2 text-xs text-success bg-success/10 px-2 py-1 rounded w-fit">
                          <ChevronUp size={12} className="mr-1" />
                          <span>{rec.impact}</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 flex justify-end">
                      <Button size="sm" variant="outline" className="text-xs h-7">
                        Apply
                      </Button>
                      <Button size="sm" variant="ghost" className="text-xs h-7 ml-1">
                        Dismiss
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {activeTab === 'chat' && (
              <div className="p-4">
                <div className="space-y-4 mb-4">
                  {chatMessages.map((msg, idx) => (
                    <div 
                      key={idx} 
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div 
                        className={`max-w-[80%] p-3 rounded-lg ${
                          msg.role === 'user' 
                            ? 'bg-brand-purple text-white' 
                            : 'bg-muted/40 text-foreground'
                        }`}
                      >
                        <p className="text-sm">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {activeTab === 'chat' && (
            <div className="p-3 border-t">
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Ask something about royalties, forecasts, or contracts..."
                  className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-purple"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <Button onClick={handleSendMessage} className="bg-brand-purple hover:bg-brand-dark-purple">
                  Send
                </Button>
              </div>
              {isListening && (
                <div className="mt-2 text-xs text-center text-brand-purple animate-pulse">
                  Listening... Speak now
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default AIAssistant;
