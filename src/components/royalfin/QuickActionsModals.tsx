import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  CreditCard, 
  FileText, 
  DollarSign, 
  BarChart3,
  Calendar,
  Building2,
  User,
  Receipt,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  ArrowUpRight,
  Plus,
  Eye
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface QuickActionsModalsProps {
  activeModal: string | null;
  onClose: () => void;
}

export const QuickActionsModals: React.FC<QuickActionsModalsProps> = ({ activeModal, onClose }) => {
  const [paymentData, setPaymentData] = useState({
    recipient: '',
    amount: '',
    dueDate: '',
    reference: '',
    notes: ''
  });

  const [revenueData, setRevenueData] = useState({
    source: '',
    amount: '',
    date: '',
    agreement: '',
    category: '',
    description: ''
  });

  const [statementData, setStatementData] = useState({
    period: '',
    agreements: [],
    format: 'pdf',
    includeCharts: true
  });

  const { toast } = useToast();

  const handleProcessPayment = () => {
    if (!paymentData.recipient || !paymentData.amount) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Payment Processed",
      description: `Payment of ${paymentData.amount} to ${paymentData.recipient} has been initiated`,
    });
    onClose();
  };

  const handleRecordRevenue = () => {
    if (!revenueData.source || !revenueData.amount) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Revenue Recorded",
      description: `Revenue of ${revenueData.amount} from ${revenueData.source} has been recorded`,
    });
    onClose();
  };

  const handleGenerateStatement = () => {
    toast({
      title: "Statement Generated",
      description: "Your royalty statement has been generated and will be available for download shortly",
    });
    onClose();
  };

  const renderProcessPaymentModal = () => (
    <DialogContent className="max-w-2xl">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Process New Payment
        </DialogTitle>
        <DialogDescription>
          Initiate a new royalty or licensing payment
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-6">
        <Tabs defaultValue="details">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="details">Payment Details</TabsTrigger>
            <TabsTrigger value="review">Review & Confirm</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="recipient">Recipient</Label>
                <Select value={paymentData.recipient} onValueChange={(value) => setPaymentData(prev => ({ ...prev, recipient: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select recipient" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sports-brand">Sports Brand Inc.</SelectItem>
                    <SelectItem value="entertainment">Entertainment Group</SelectItem>
                    <SelectItem value="character-design">Character Design Co.</SelectItem>
                    <SelectItem value="digital-content">Digital Content Inc.</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="amount">Payment Amount</Label>
                <Input
                  id="amount"
                  placeholder="$0.00"
                  value={paymentData.amount}
                  onChange={(e) => setPaymentData(prev => ({ ...prev, amount: e.target.value }))}
                />
              </div>

              <div>
                <Label htmlFor="dueDate">Due Date</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={paymentData.dueDate}
                  onChange={(e) => setPaymentData(prev => ({ ...prev, dueDate: e.target.value }))}
                />
              </div>

              <div>
                <Label htmlFor="reference">Reference Number</Label>
                <Input
                  id="reference"
                  placeholder="PAY-001"
                  value={paymentData.reference}
                  onChange={(e) => setPaymentData(prev => ({ ...prev, reference: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="notes">Payment Notes</Label>
              <Textarea
                id="notes"
                placeholder="Additional notes or payment details"
                value={paymentData.notes}
                onChange={(e) => setPaymentData(prev => ({ ...prev, notes: e.target.value }))}
                rows={3}
              />
            </div>

            {paymentData.recipient && (
              <Card>
                <CardContent className="pt-4">
                  <h4 className="font-medium mb-2">Recipient Information</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Company:</span>
                      <span className="ml-2 font-medium">{paymentData.recipient.replace('-', ' ')}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Agreement Type:</span>
                      <span className="ml-2 font-medium">Percentage Royalty</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Payment Method:</span>
                      <span className="ml-2 font-medium">Bank Transfer</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Currency:</span>
                      <span className="ml-2 font-medium">USD</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="review" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Payment Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-muted-foreground">Recipient:</span>
                    <span className="ml-2 font-medium">{paymentData.recipient || 'Not selected'}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Amount:</span>
                    <span className="ml-2 font-medium text-lg">{paymentData.amount || '$0.00'}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Due Date:</span>
                    <span className="ml-2 font-medium">{paymentData.dueDate || 'Not set'}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Reference:</span>
                    <span className="ml-2 font-medium">{paymentData.reference || 'Auto-generated'}</span>
                  </div>
                </div>
                
                {paymentData.notes && (
                  <div>
                    <span className="text-muted-foreground">Notes:</span>
                    <p className="mt-1 text-sm bg-muted/50 p-3 rounded-lg">{paymentData.notes}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button onClick={handleProcessPayment}>
                <CreditCard className="mr-2 h-4 w-4" />
                Process Payment
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DialogContent>
  );

  const renderRecordRevenueModal = () => (
    <DialogContent className="max-w-2xl">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5" />
          Record Revenue
        </DialogTitle>
        <DialogDescription>
          Record new revenue from licensing agreements or sales
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="source">Revenue Source</Label>
            <Select value={revenueData.source} onValueChange={(value) => setRevenueData(prev => ({ ...prev, source: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sports-apparel">Sports Apparel Sales</SelectItem>
                <SelectItem value="digital-content">Digital Content Licensing</SelectItem>
                <SelectItem value="merchandise">Character Merchandise</SelectItem>
                <SelectItem value="mobile-gaming">Mobile Gaming Revenue</SelectItem>
                <SelectItem value="streaming">Streaming Royalties</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="revenueAmount">Revenue Amount</Label>
            <Input
              id="revenueAmount"
              placeholder="$0.00"
              value={revenueData.amount}
              onChange={(e) => setRevenueData(prev => ({ ...prev, amount: e.target.value }))}
            />
          </div>

          <div>
            <Label htmlFor="revenueDate">Revenue Date</Label>
            <Input
              id="revenueDate"
              type="date"
              value={revenueData.date}
              onChange={(e) => setRevenueData(prev => ({ ...prev, date: e.target.value }))}
            />
          </div>

          <div>
            <Label htmlFor="agreement">Associated Agreement</Label>
            <Select value={revenueData.agreement} onValueChange={(value) => setRevenueData(prev => ({ ...prev, agreement: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select agreement" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="RA-001">Sports Apparel Licensing</SelectItem>
                <SelectItem value="RA-002">Digital Content Distribution</SelectItem>
                <SelectItem value="RA-003">Character Merchandise</SelectItem>
                <SelectItem value="RA-004">Mobile Game Integration</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="category">Revenue Category</Label>
            <Select value={revenueData.category} onValueChange={(value) => setRevenueData(prev => ({ ...prev, category: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="royalties">Royalties</SelectItem>
                <SelectItem value="licensing">Licensing Fees</SelectItem>
                <SelectItem value="minimum-guarantee">Minimum Guarantee</SelectItem>
                <SelectItem value="bonus">Performance Bonus</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            placeholder="Additional details about this revenue"
            value={revenueData.description}
            onChange={(e) => setRevenueData(prev => ({ ...prev, description: e.target.value }))}
            rows={3}
          />
        </div>

        <Card>
          <CardContent className="pt-4">
            <h4 className="font-medium mb-3">Revenue Impact Analysis</h4>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-green-50 rounded-lg">
                <TrendingUp className="h-6 w-6 mx-auto mb-1 text-green-600" />
                <div className="text-sm font-medium">Projected Royalties</div>
                <div className="text-lg font-bold text-green-600">
                  ${revenueData.amount ? (parseFloat(revenueData.amount.replace(/[^0-9.]/g, '')) * 0.08).toFixed(0) : '0'}
                </div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <BarChart3 className="h-6 w-6 mx-auto mb-1 text-blue-600" />
                <div className="text-sm font-medium">Monthly Growth</div>
                <div className="text-lg font-bold text-blue-600">+12.5%</div>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <CheckCircle className="h-6 w-6 mx-auto mb-1 text-purple-600" />
                <div className="text-sm font-medium">Compliance</div>
                <div className="text-lg font-bold text-purple-600">✓ Good</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleRecordRevenue}>
            <DollarSign className="mr-2 h-4 w-4" />
            Record Revenue
          </Button>
        </div>
      </div>
    </DialogContent>
  );

  const renderGenerateStatementModal = () => (
    <DialogContent className="max-w-2xl">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Generate Statement
        </DialogTitle>
        <DialogDescription>
          Generate royalty statements for agreements and partners
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="period">Statement Period</Label>
            <Select value={statementData.period} onValueChange={(value) => setStatementData(prev => ({ ...prev, period: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current-month">Current Month</SelectItem>
                <SelectItem value="last-month">Last Month</SelectItem>
                <SelectItem value="current-quarter">Current Quarter</SelectItem>
                <SelectItem value="last-quarter">Last Quarter</SelectItem>
                <SelectItem value="ytd">Year to Date</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="format">Output Format</Label>
            <Select value={statementData.format} onValueChange={(value) => setStatementData(prev => ({ ...prev, format: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select format" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pdf">PDF Document</SelectItem>
                <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                <SelectItem value="csv">CSV Data File</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label className="text-base font-medium">Select Agreements</Label>
          <div className="mt-3 space-y-2 max-h-48 overflow-y-auto border border-border rounded-lg p-3">
            {[
              { id: 'RA-001', name: 'Sports Apparel Licensing', revenue: '$125,450' },
              { id: 'RA-002', name: 'Digital Content Distribution', revenue: '$87,320' },
              { id: 'RA-003', name: 'Character Merchandise', revenue: '$62,780' },
              { id: 'RA-004', name: 'Mobile Game Integration', revenue: '$38,900' }
            ].map(agreement => (
              <div key={agreement.id} className="flex items-center justify-between p-2 hover:bg-muted/50 rounded">
                <div className="flex items-center space-x-3">
                  <input type="checkbox" id={agreement.id} className="rounded" />
                  <label htmlFor={agreement.id} className="text-sm font-medium cursor-pointer">
                    {agreement.name}
                  </label>
                </div>
                <div className="text-sm text-muted-foreground">{agreement.revenue}</div>
              </div>
            ))}
          </div>
        </div>

        <Card>
          <CardContent className="pt-4">
            <h4 className="font-medium mb-3">Statement Preview</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold">$314,450</div>
                <div className="text-sm text-muted-foreground">Total Revenue</div>
              </div>
              <div>
                <div className="text-2xl font-bold">$25,156</div>
                <div className="text-sm text-muted-foreground">Total Royalties</div>
              </div>
              <div>
                <div className="text-2xl font-bold">4</div>
                <div className="text-sm text-muted-foreground">Agreements</div>
              </div>
              <div>
                <div className="text-2xl font-bold">+8.2%</div>
                <div className="text-sm text-muted-foreground">Growth</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="outline">
            <Eye className="mr-2 h-4 w-4" />
            Preview
          </Button>
          <Button onClick={handleGenerateStatement}>
            <FileText className="mr-2 h-4 w-4" />
            Generate Statement
          </Button>
        </div>
      </div>
    </DialogContent>
  );

  const renderViewAnalyticsModal = () => (
    <DialogContent className="max-w-4xl">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5" />
          Advanced Analytics Dashboard
        </DialogTitle>
        <DialogDescription>
          Comprehensive analytics and insights for your royalty portfolio
        </DialogDescription>
      </DialogHeader>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="forecasts">Forecasts</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-4 text-center">
                <DollarSign className="h-6 w-6 mx-auto mb-2 text-green-600" />
                <div className="text-2xl font-bold">$742,580</div>
                <div className="text-sm text-muted-foreground">YTD Royalties</div>
                <Badge variant="outline" className="mt-1 text-green-600">+12.4%</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4 text-center">
                <Building2 className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                <div className="text-2xl font-bold">23</div>
                <div className="text-sm text-muted-foreground">Active Agreements</div>
                <Badge variant="outline" className="mt-1 text-blue-600">+3 new</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4 text-center">
                <TrendingUp className="h-6 w-6 mx-auto mb-2 text-purple-600" />
                <div className="text-2xl font-bold">18</div>
                <div className="text-sm text-muted-foreground">Avg. Collection Days</div>
                <Badge variant="outline" className="mt-1 text-green-600">-3 days</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4 text-center">
                <CheckCircle className="h-6 w-6 mx-auto mb-2 text-orange-600" />
                <div className="text-2xl font-bold">99.8%</div>
                <div className="text-sm text-muted-foreground">Accuracy Rate</div>
                <Badge variant="outline" className="mt-1 text-green-600">+0.3%</Badge>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Top Performing Agreements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: 'Sports Apparel', revenue: '$125,450', growth: '+15%' },
                    { name: 'Digital Content', revenue: '$87,320', growth: '+8%' },
                    { name: 'Character Merchandise', revenue: '$62,780', growth: '+12%' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                      <span className="font-medium">{item.name}</span>
                      <div className="text-right">
                        <div className="font-bold">{item.revenue}</div>
                        <div className="text-sm text-green-600">{item.growth}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Revenue Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48 bg-muted/30 rounded flex items-center justify-center">
                  <span className="text-muted-foreground">Pie chart visualization</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Trends Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-muted/30 rounded flex items-center justify-center mb-4">
                <span className="text-muted-foreground">Line chart showing revenue trends over time</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-lg font-bold text-green-600">+12.4%</div>
                  <div className="text-sm text-muted-foreground">YoY Growth</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-blue-600">$62K</div>
                  <div className="text-sm text-muted-foreground">Monthly Average</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-purple-600">Q2</div>
                  <div className="text-sm text-muted-foreground">Best Quarter</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Agreement Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: 'Sports Apparel', score: 95, status: 'Excellent' },
                    { name: 'Digital Content', score: 88, status: 'Good' },
                    { name: 'Character Merchandise', score: 82, status: 'Good' },
                    { name: 'Mobile Gaming', score: 76, status: 'Fair' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <span className="font-medium">{item.name}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-muted rounded">
                          <div 
                            className="h-full bg-primary rounded" 
                            style={{ width: `${item.score}%` }}
                          />
                        </div>
                        <span className="text-sm">{item.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Risk Assessment</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded">
                    <div>
                      <div className="font-medium">Overall Risk</div>
                      <div className="text-sm text-muted-foreground">Portfolio health score</div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Low Risk</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Payment Compliance</span>
                      <span className="text-green-600">98.5%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Contract Renewals</span>
                      <span className="text-yellow-600">2 expiring</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Market Exposure</span>
                      <span className="text-green-600">Diversified</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="forecasts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Forecasting</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-muted/30 rounded flex items-center justify-center mb-4">
                <span className="text-muted-foreground">Forecasting chart with predicted revenue trends</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-lg font-bold">$890K</div>
                  <div className="text-sm text-muted-foreground">Q3 Forecast</div>
                </div>
                <div>
                  <div className="text-lg font-bold">$1.2M</div>
                  <div className="text-sm text-muted-foreground">Q4 Forecast</div>
                </div>
                <div>
                  <div className="text-lg font-bold">+18%</div>
                  <div className="text-sm text-muted-foreground">Growth Rate</div>
                </div>
                <div>
                  <div className="text-lg font-bold">92%</div>
                  <div className="text-sm text-muted-foreground">Confidence</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end pt-4 border-t">
        <Button onClick={onClose}>
          Close Analytics
        </Button>
      </div>
    </DialogContent>
  );

  return (
    <Dialog open={!!activeModal} onOpenChange={onClose}>
      {activeModal === 'payment' && renderProcessPaymentModal()}
      {activeModal === 'revenue' && renderRecordRevenueModal()}
      {activeModal === 'statement' && renderGenerateStatementModal()}
      {activeModal === 'analytics' && renderViewAnalyticsModal()}
    </Dialog>
  );
};