
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Lightbulb, 
  AlertTriangle, 
  TrendingUp, 
  CalendarClock, 
  ArrowRight, 
  ChevronRight, 
  BarChart3,
  Check,
  X,
  Calendar,
  Settings,
  FileText,
  FileEdit,
  FilePlus
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface InsightDialogProps {
  insightType: string | null;
  isOpen: boolean;
  onClose: () => void;
}

const InsightDialog: React.FC<InsightDialogProps> = ({ 
  insightType, 
  isOpen, 
  onClose 
}) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [actionTaken, setActionTaken] = useState(false);
  
  const getDialogContent = () => {
    switch (insightType) {
      case 'recommendation':
        return (
          <>
            <DialogHeader>
              <div className="flex items-start gap-2">
                <Lightbulb className="h-5 w-5 text-primary mt-1" />
                <div>
                  <DialogTitle>Optimize royalty structure</DialogTitle>
                  <DialogDescription className="mt-1">
                    AI analysis suggests a tiered royalty rate structure for the Sports Brand agreement 
                    could increase returns by up to 12%.
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>
            
            <div className="mt-4 space-y-4">
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                <h3 className="font-medium text-sm mb-2">Current Structure</h3>
                <p className="text-sm text-foreground">
                  Sports Brand agreement uses a flat 7% royalty rate across all revenue tiers
                </p>
                
                <h3 className="font-medium text-sm mt-4 mb-2">Recommended Structure</h3>
                <div className="text-sm">
                  <div className="grid grid-cols-2 gap-2 mb-1">
                    <span>$0 - $500,000:</span>
                    <span className="font-medium">5%</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mb-1">
                    <span>$500,001 - $1,000,000:</span>
                    <span className="font-medium">7%</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mb-1">
                    <span>$1,000,001 - $2,000,000:</span>
                    <span className="font-medium">9%</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <span>$2,000,001+:</span>
                    <span className="font-medium">10%</span>
                  </div>
                </div>
              </div>
              
              <div className="border rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-medium text-sm">Projected Revenue Impact</h3>
                  <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={() => navigate('/royalfin/analytics')}>
                    View Analysis
                    <ChevronRight className="ml-1 h-3 w-3" />
                  </Button>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-foreground">Current Annual:</p>
                    <p className="text-lg font-medium">$245,000</p>
                  </div>
                  <div>
                    <p className="text-foreground">Projected Annual:</p>
                    <p className="text-lg font-medium text-success">$274,400</p>
                    <p className="text-xs text-success">+$29,400 (12%)</p>
                  </div>
                </div>
              </div>
            </div>
            
            <DialogFooter className="mt-6 gap-2">
              <Button variant="outline" onClick={onClose}>
                Review Later
              </Button>
              <Button 
                className="bg-brand-purple hover:bg-brand-dark-purple"
                onClick={() => {
                  setActionTaken(true);
                  toast({
                    title: "Creating amendment",
                    description: "Preparing royalty structure amendment for Sports Brand agreement"
                  });
                  setTimeout(() => {
                    navigate('/agreements/editor?id=agr-001&type=amendment');
                    onClose();
                  }, 500);
                }}
              >
                Create Amendment
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </DialogFooter>
          </>
        );
      
      case 'alert':
        return (
          <>
            <DialogHeader>
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive mt-1" />
                <div>
                  <DialogTitle>Payment anomaly detected</DialogTitle>
                  <DialogDescription className="mt-1">
                    Entertainment Group Q1 payment is 15% below historical average and projected values.
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>
            
            <div className="mt-4 space-y-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-medium">Payment Details</h3>
                    <Badge className="bg-destructive/10 text-destructive hover:bg-destructive/15">-15%</Badge>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-foreground">Expected</p>
                      <p className="font-medium">$33,500</p>
                    </div>
                    <div>
                      <p className="text-foreground">Actual</p>
                      <p className="font-medium">$28,450</p>
                    </div>
                    <div>
                      <p className="text-foreground">Difference</p>
                      <p className="font-medium text-destructive">-$5,050</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <div>
                <h3 className="text-sm font-medium mb-2">Possible Causes</h3>
                <ul className="text-sm space-y-1 list-disc pl-4">
                  <li>Lower than projected Q1 sales</li>
                  <li>Incorrect application of royalty rates</li>
                  <li>Missing sales data from specific channels</li>
                  <li>Calculation error in statement</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-sm font-medium mb-2">Recommended Actions</h3>
                <div className="space-y-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full justify-start"
                    onClick={() => {
                      setActionTaken(true);
                      toast({
                        title: "Generating report",
                        description: "Creating detailed variance analysis report"
                      });
                    }}
                  >
                    <BarChart3 size={14} className="mr-2" />
                    Generate Variance Report
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full justify-start"
                    onClick={() => {
                      setActionTaken(true);
                      toast({
                        title: "Creating inquiry message",
                        description: "Drafting payment variance inquiry message"
                      });
                    }}
                  >
                    <FileText size={14} className="mr-2" />
                    Draft Inquiry Message
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full justify-start"
                    onClick={() => {
                      setActionTaken(true);
                      toast({
                        title: "Scheduling audit",
                        description: "Preparing for statement audit"
                      });
                    }}
                  >
                    <Settings size={14} className="mr-2" />
                    Schedule Statement Audit
                  </Button>
                </div>
              </div>
            </div>
            
            <DialogFooter className="mt-6 gap-2">
              <Button variant="outline" onClick={onClose}>Dismiss</Button>
              <Button 
                className="bg-brand-purple hover:bg-brand-dark-purple"
                onClick={() => {
                  setActionTaken(true);
                  toast({
                    title: "Creating case",
                    description: "Payment anomaly case has been created"
                  });
                  setTimeout(() => {
                    navigate('/royalfin/payments');
                    onClose();
                  }, 500);
                }}
              >
                Open Investigation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </DialogFooter>
          </>
        );
      
      case 'forecast':
        return (
          <>
            <DialogHeader>
              <div className="flex items-start gap-2">
                <TrendingUp className="h-5 w-5 text-success mt-1" />
                <div>
                  <DialogTitle>Revenue forecast updated</DialogTitle>
                  <DialogDescription className="mt-1">
                    Q3-Q4 projections increased by 8.2% based on current performance metrics.
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>
            
            <div className="mt-4 space-y-4">
              <Tabs defaultValue="revenue">
                <TabsList className="grid grid-cols-3 w-full">
                  <TabsTrigger value="revenue">Revenue</TabsTrigger>
                  <TabsTrigger value="royalties">Royalties</TabsTrigger>
                  <TabsTrigger value="accounts">By Account</TabsTrigger>
                </TabsList>
                
                <TabsContent value="revenue" className="pt-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="font-medium">Revenue Forecast</h3>
                        <Badge className="bg-success/10 text-success hover:bg-success/15">+8.2%</Badge>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                        <div>
                          <p className="text-foreground">Previous</p>
                          <p className="font-medium">$3.4M</p>
                        </div>
                        <div>
                          <p className="text-foreground">Updated</p>
                          <p className="font-medium">$3.68M</p>
                        </div>
                        <div>
                          <p className="text-foreground">Difference</p>
                          <p className="font-medium text-success">+$280K</p>
                        </div>
                      </div>
                      
                      <div className="h-40 flex items-center justify-center bg-muted/40 rounded-md">
                        <TrendingUp className="h-12 w-12 text-muted-foreground" />
                      </div>
                      <p className="text-xs text-center mt-2 text-foreground">Revenue forecast chart</p>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="royalties" className="pt-4">
                  <div className="text-center p-6 text-foreground">
                    Royalty forecast data will be displayed here
                  </div>
                </TabsContent>
                
                <TabsContent value="accounts" className="pt-4">
                  <div className="text-center p-6 text-foreground">
                    Account-specific forecast data will be displayed here
                  </div>
                </TabsContent>
              </Tabs>
              
              <div>
                <h3 className="text-sm font-medium mb-2">Key Growth Factors</h3>
                <ul className="text-sm space-y-1 list-disc pl-4">
                  <li>Sports merchandise sales increased by 12%</li>
                  <li>Digital content distribution expanded to 3 new territories</li>
                  <li>Character licensing for toys performing above expectations</li>
                </ul>
              </div>
            </div>
            
            <DialogFooter className="mt-6 gap-2">
              <Button variant="outline" onClick={onClose}>Close</Button>
              <Button 
                variant="outline"
                onClick={() => {
                  setActionTaken(true);
                  toast({
                    title: "Generating report",
                    description: "Detailed forecast report is being generated"
                  });
                }}
              >
                Download Report
              </Button>
              <Button 
                className="bg-brand-purple hover:bg-brand-dark-purple"
                onClick={() => {
                  setActionTaken(true);
                  toast({
                    title: "Opening analytics",
                    description: "Viewing detailed forecast data"
                  });
                  setTimeout(() => {
                    navigate('/royalfin/analytics');
                    onClose();
                  }, 500);
                }}
              >
                View Details
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </DialogFooter>
          </>
        );
      
      case 'deadline':
        return (
          <>
            <DialogHeader>
              <div className="flex items-start gap-2">
                <CalendarClock className="h-5 w-5 text-warning mt-1" />
                <div>
                  <DialogTitle>Contract renewal approaching</DialogTitle>
                  <DialogDescription className="mt-1">
                    Digital Content Distribution agreement expires in 45 days. Planning for renewal should begin now.
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>
            
            <div className="mt-4 space-y-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-medium">Agreement Details</h3>
                    <Badge className="bg-warning/10 text-warning hover:bg-warning/15">45 days</Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-2 text-sm">
                    <div>
                      <p className="text-foreground">Agreement</p>
                      <p className="font-medium">Digital Content Distribution</p>
                    </div>
                    <div>
                      <p className="text-foreground">Partner</p>
                      <p className="font-medium">Global Media Inc.</p>
                    </div>
                    <div>
                      <p className="text-foreground">Effective Date</p>
                      <p className="font-medium">July 15, 2022</p>
                    </div>
                    <div>
                      <p className="text-foreground">Expiration Date</p>
                      <p className="font-medium">July 15, 2025</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <div>
                <h3 className="text-sm font-medium mb-2">Renewal Options</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2">
                    <input type="radio" id="same-terms" name="renewal" defaultChecked />
                    <label htmlFor="same-terms" className="text-sm">Renew with same terms</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="radio" id="negotiate" name="renewal" />
                    <label htmlFor="negotiate" className="text-sm">Negotiate new terms</label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="radio" id="not-renew" name="renewal" />
                    <label htmlFor="not-renew" className="text-sm">Do not renew</label>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-sm font-medium mb-2">Schedule Renewal Planning</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs text-foreground mb-1 block">Date</label>
                      <Input type="date" className="h-8" />
                    </div>
                    <div>
                      <label className="text-xs text-foreground mb-1 block">Assignee</label>
                      <Select defaultValue="sarah">
                        <SelectTrigger className="h-8">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sarah">Sarah Johnson</SelectItem>
                          <SelectItem value="michael">Michael Chen</SelectItem>
                          <SelectItem value="alex">Alex Nguyen</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <DialogFooter className="mt-6 gap-2">
              <Button variant="outline" onClick={onClose}>Remind Later</Button>
              <Button 
                variant="outline"
                onClick={() => {
                  setActionTaken(true);
                  toast({
                    title: "Adding to calendar",
                    description: "Renewal planning meeting has been added to calendar"
                  });
                }}
              >
                <Calendar className="mr-2 h-4 w-4" />
                Add to Calendar
              </Button>
              <Button 
                className="bg-brand-purple hover:bg-brand-dark-purple"
                onClick={() => {
                  setActionTaken(true);
                  toast({
                    title: "Creating renewal",
                    description: "Renewal workflow has been initiated"
                  });
                  setTimeout(() => {
                    navigate('/agreements/editor?template=renewal');
                    onClose();
                  }, 500);
                }}
              >
                Begin Renewal
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </DialogFooter>
          </>
        );
      
      default:
        return (
          <>
            <DialogHeader>
              <DialogTitle>AI Insight</DialogTitle>
              <DialogDescription>
                Loading insight details...
              </DialogDescription>
            </DialogHeader>
          </>
        );
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        {getDialogContent()}
      </DialogContent>
    </Dialog>
  );
};

export default InsightDialog;
