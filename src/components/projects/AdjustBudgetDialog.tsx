import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { Coins, TrendingUp, AlertTriangle, Save } from 'lucide-react';

interface AdjustBudgetDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: number;
}

const AdjustBudgetDialog: React.FC<AdjustBudgetDialogProps> = ({ open, onOpenChange, projectId }) => {
  const [activeTab, setActiveTab] = useState('adjust');
  const [saving, setSaving] = useState(false);
  
  // Current budget data
  const [budgetData, setBudgetData] = useState([
    { category: 'Legal', current: 25000, spent: 22500, proposed: 25000 },
    { category: 'Marketing', current: 15000, spent: 18000, proposed: 15000 },
    { category: 'Design', current: 10000, spent: 9500, proposed: 10000 },
    { category: 'Production', current: 30000, spent: 32000, proposed: 30000 },
    { category: 'Distribution', current: 20000, spent: 15000, proposed: 20000 },
  ]);

  const handleBudgetChange = (index: number, value: string) => {
    const newBudgetData = [...budgetData];
    newBudgetData[index].proposed = parseInt(value) || 0;
    setBudgetData(newBudgetData);
  };

  const handleSave = async () => {
    setSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setSaving(false);
      toast({
        title: "Budget Updated",
        description: "Budget allocations have been successfully updated.",
      });
      onOpenChange(false);
    }, 1500);
  };

  const resetBudget = () => {
    setBudgetData(budgetData.map(item => ({ ...item, proposed: item.current })));
    toast({
      title: "Budget Reset",
      description: "All changes have been reset to current values.",
    });
  };

  const totalCurrent = budgetData.reduce((sum, item) => sum + item.current, 0);
  const totalProposed = budgetData.reduce((sum, item) => sum + item.proposed, 0);
  const totalSpent = budgetData.reduce((sum, item) => sum + item.spent, 0);
  const difference = totalProposed - totalCurrent;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Coins className="h-5 w-5 text-primary" />
            Adjust Project Budget
          </DialogTitle>
          <DialogDescription>
            Modify budget allocations across different categories based on project needs.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="adjust">Adjust Budget</TabsTrigger>
            <TabsTrigger value="analysis">Budget Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="adjust" className="space-y-4">
            <div className="space-y-4">
              {budgetData.map((item, index) => (
                <Card key={item.category}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center justify-between">
                      {item.category}
                      <div className="text-sm font-normal text-muted-foreground">
                        Spent: ${item.spent.toLocaleString()}
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <Label htmlFor={`budget-${index}`} className="text-sm">
                          Budget Amount ($)
                        </Label>
                        <Input
                          id={`budget-${index}`}
                          type="number"
                          value={item.proposed}
                          onChange={(e) => handleBudgetChange(index, e.target.value)}
                          className="mt-1"
                        />
                      </div>
                      <div className="text-sm">
                        <div className="text-muted-foreground">Current: ${item.current.toLocaleString()}</div>
                        <div className={`font-medium ${item.proposed > item.current ? 'text-destructive' : item.proposed < item.current ? 'text-success' : 'text-foreground'}`}>
                          {item.proposed > item.current ? '+' : ''}${(item.proposed - item.current).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    
                    {item.spent > item.proposed && (
                      <div className="mt-2 flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-2 rounded">
                        <AlertTriangle className="h-4 w-4" />
                        Budget insufficient - already spent ${item.spent.toLocaleString()}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-muted/40">
              <CardContent className="p-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-sm text-muted-foreground">Current Total</div>
                    <div className="text-lg font-bold">${totalCurrent.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Proposed Total</div>
                    <div className="text-lg font-bold">${totalProposed.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Difference</div>
                    <div className={`text-lg font-bold ${difference > 0 ? 'text-destructive' : difference < 0 ? 'text-success' : 'text-foreground'}`}>
                      {difference > 0 ? '+' : ''}${difference.toLocaleString()}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Budget Utilization</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {budgetData.map((item) => {
                      const utilization = (item.spent / item.current) * 100;
                      return (
                        <div key={item.category}>
                          <div className="flex justify-between text-sm">
                            <span>{item.category}</span>
                            <span>{utilization.toFixed(1)}%</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2 mt-1">
                            <div 
                              className={`h-2 rounded-full ${utilization > 100 ? 'bg-destructive' : utilization > 80 ? 'bg-warning' : 'bg-success'}`}
                              style={{ width: `${Math.min(utilization, 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Financial Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Budget:</span>
                      <span className="font-medium">${totalCurrent.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Spent:</span>
                      <span className="font-medium">${totalSpent.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Remaining:</span>
                      <span className="font-medium">${(totalCurrent - totalSpent).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between border-t pt-3">
                      <span className="text-muted-foreground">Utilization Rate:</span>
                      <span className="font-bold">{((totalSpent / totalCurrent) * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Budget Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="p-3 bg-info/10 rounded-md">
                    <strong>Marketing Overspend:</strong> Marketing category has exceeded budget by $3,000. Consider reallocating funds or adjusting scope.
                  </div>
                  <div className="p-3 bg-success/10 rounded-md">
                    <strong>Distribution Savings:</strong> Distribution is under budget by $5,000. This surplus could be reallocated to marketing.
                  </div>
                  <div className="p-3 bg-warning/10 rounded-md">
                    <strong>Production Alert:</strong> Production spending is close to budget limit. Monitor closely to avoid overrun.
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <DialogFooter className="flex justify-between">
          <Button variant="outline" onClick={resetBudget}>
            Reset Changes
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSave}
              disabled={saving}
              className="bg-primary hover:bg-primary/90"
            >
              {saving ? (
                <>Saving...</>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AdjustBudgetDialog;