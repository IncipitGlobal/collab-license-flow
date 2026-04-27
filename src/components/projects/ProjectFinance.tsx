import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { BarChart } from '@/components/ui/bar-chart';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Coins, FileText, Percent, Receipt, Calendar, Settings, Eye, Plus } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import AdjustBudgetDialog from './AdjustBudgetDialog';
import ViewInvoiceDialog from './ViewInvoiceDialog';
import CreateInvoiceDialog from './CreateInvoiceDialog';
import CustomizeCalculationsDialog from './CustomizeCalculationsDialog';
import ExportRoyaltyReportDialog from './ExportRoyaltyReportDialog';

interface ProjectFinanceProps {
  projectId: number;
}

const ProjectFinance: React.FC<ProjectFinanceProps> = ({ projectId }) => {
  const [activeTab, setActiveTab] = useState('budget');
  
  // Dialog states
  const [adjustBudgetOpen, setAdjustBudgetOpen] = useState(false);
  const [viewInvoiceOpen, setViewInvoiceOpen] = useState(false);
  const [createInvoiceOpen, setCreateInvoiceOpen] = useState(false);
  const [customizeCalculationsOpen, setCustomizeCalculationsOpen] = useState(false);
  const [exportRoyaltyReportOpen, setExportRoyaltyReportOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  
  // Mock budget data
  const budgetData = [
    { category: 'Legal', planned: 25000, actual: 22500 },
    { category: 'Marketing', planned: 15000, actual: 18000 },
    { category: 'Design', planned: 10000, actual: 9500 },
    { category: 'Production', planned: 30000, actual: 32000 },
    { category: 'Distribution', planned: 20000, actual: 15000 },
  ];

  // Mock invoice data with enhanced details
  const invoices = [
    { 
      id: 'INV-001', 
      title: 'Legal Services', 
      amount: 5000, 
      status: 'paid' as const, 
      date: '2025-01-30',
      dueDate: '2025-02-15',
      clientName: 'Acme Legal Partners',
      clientEmail: 'billing@acmelegal.com',
      clientAddress: '123 Legal Street, Law City, LC 12345',
      items: [
        { description: 'Contract drafting and review', quantity: 1, rate: 3000, amount: 3000 },
        { description: 'Legal consultation hours', quantity: 10, rate: 200, amount: 2000 }
      ]
    },
    { 
      id: 'INV-002', 
      title: 'Contract Review', 
      amount: 2500, 
      status: 'paid' as const, 
      date: '2025-02-15',
      dueDate: '2025-03-01',
      clientName: 'Business Solutions Inc',
      clientEmail: 'accounts@businesssolutions.com',
      clientAddress: '456 Business Ave, Commerce City, CC 67890',
      items: [
        { description: 'Contract review and analysis', quantity: 1, rate: 2500, amount: 2500 }
      ]
    },
    { 
      id: 'INV-003', 
      title: 'Marketing Campaign', 
      amount: 8000, 
      status: 'pending' as const, 
      date: '2025-03-10',
      dueDate: '2025-03-25',
      clientName: 'Marketing Masters LLC',
      clientEmail: 'finance@marketingmasters.com',
      clientAddress: '789 Marketing Blvd, Brand City, BC 13579',
      items: [
        { description: 'Campaign strategy and planning', quantity: 1, rate: 4000, amount: 4000 },
        { description: 'Creative design services', quantity: 1, rate: 4000, amount: 4000 }
      ]
    },
    { 
      id: 'INV-004', 
      title: 'Design Work', 
      amount: 3500, 
      status: 'overdue' as const, 
      date: '2025-04-05',
      dueDate: '2025-04-20',
      clientName: 'Creative Studio Pro',
      clientEmail: 'billing@creativestudiopro.com',
      clientAddress: '321 Design Lane, Art City, AC 24680',
      items: [
        { description: 'Logo design and branding', quantity: 1, rate: 2000, amount: 2000 },
        { description: 'Marketing materials design', quantity: 1, rate: 1500, amount: 1500 }
      ]
    },
  ];

  // Mock payment milestones
  const paymentMilestones = [
    { id: 1, title: 'Project Initiation', amount: 15000, status: 'completed', dueDate: '2025-01-20' },
    { id: 2, title: 'Contract Signing', amount: 20000, status: 'completed', dueDate: '2025-02-10' },
    { id: 3, title: 'Mid-project Review', amount: 25000, status: 'pending', dueDate: '2025-04-15' },
    { id: 4, title: 'Final Deliverables', amount: 40000, status: 'pending', dueDate: '2025-06-15' },
  ];

  // Format chart data
  const chartData = budgetData.map(item => ({
    category: item.category,
    Planned: item.planned,
    Actual: item.actual
  }));

  // Mock royalty simulation data
  const royaltySimulations = [
    { tier: 'Tier 1 (0-1000 units)', rate: '10%', revenue: '$100,000', royalty: '$10,000' },
    { tier: 'Tier 2 (1001-5000 units)', rate: '12%', revenue: '$400,000', royalty: '$48,000' },
    { tier: 'Tier 3 (5001-10000 units)', rate: '15%', revenue: '$500,000', royalty: '$75,000' },
    { tier: 'Tier 4 (10001+ units)', rate: '18%', revenue: '$600,000', royalty: '$108,000' },
  ];

  const handleViewInvoice = (invoice: any) => {
    setSelectedInvoice(invoice);
    setViewInvoiceOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Financial Overview</h2>
          <p className="text-muted-foreground">Track budget, invoices, and financial milestones</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => {
            toast({
              title: "Generating Proposal",
              description: "Creating a comprehensive financial proposal based on current project data..."
            });
            setTimeout(() => {
              toast({
                title: "Proposal Generated",
                description: "Your financial proposal is ready for review and download."
              });
            }, 2000);
          }}>
            <FileText size={16} className="mr-2" />
            Generate Proposal
          </Button>
          <Button onClick={() => setCreateInvoiceOpen(true)} className="bg-primary hover:bg-primary/90">
            <Coins size={16} className="mr-2" />
            Create Invoice
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-muted p-1 mb-4 rounded-md">
          <TabsTrigger value="budget">Budget</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="milestones">Payment Milestones</TabsTrigger>
          <TabsTrigger value="calculations">Customize Calculations</TabsTrigger>
        </TabsList>
        
        <TabsContent value="budget" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Budget Breakdown</CardTitle>
                <CardDescription>Planned vs. actual spending by category</CardDescription>
              </CardHeader>
              <CardContent className="h-80">
                <BarChart 
                  data={chartData}
                  index="category"
                  categories={['Planned', 'Actual']}
                  colors={['#9b87f5', '#7E69AB']}
                />
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Budget Summary</CardTitle>
                <CardDescription>Overall financial status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-muted/40 rounded-md">
                    <div>
                      <p className="text-sm text-foreground">Total Budget</p>
                      <p className="text-xl font-bold">$100,000</p>
                    </div>
                    <Coins size={24} className="text-brand-purple" />
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-muted/40 rounded-md">
                    <div>
                      <p className="text-sm text-foreground">Spent</p>
                      <p className="text-xl font-bold">$65,000</p>
                    </div>
                    <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20">65%</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-muted/40 rounded-md">
                    <div>
                      <p className="text-sm text-foreground">Remaining</p>
                      <p className="text-xl font-bold">$35,000</p>
                    </div>
                    <Badge variant="outline" className="bg-success/10 text-success border-success/20">35%</Badge>
                  </div>
                  
                  <Button 
                    className="w-full bg-primary hover:bg-primary/90"
                    onClick={() => setAdjustBudgetOpen(true)}
                  >
                    <Settings size={16} className="mr-2" />
                    Adjust Budget
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="invoices" className="mt-0">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Invoice Tracking</CardTitle>
                <CardDescription>Monitor payment status</CardDescription>
              </div>
              <Button onClick={() => setCreateInvoiceOpen(true)}>
                <Plus size={16} className="mr-2" />
                New Invoice
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice ID</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium">{invoice.id}</TableCell>
                      <TableCell>{invoice.title}</TableCell>
                      <TableCell>{new Date(invoice.date).toLocaleDateString()}</TableCell>
                      <TableCell>${invoice.amount.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge className={
                          invoice.status === 'paid' ? "bg-success/10 text-success border-success/20" : 
                          invoice.status === 'overdue' ? "bg-destructive/10 text-destructive border-destructive/20" :
                          "bg-warning/10 text-warning border-warning/20"
                        }>
                          {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewInvoice(invoice)}
                        >
                          <Eye size={14} className="mr-1" />
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="milestones" className="mt-0">
          <Card>
            <CardHeader>
              <CardTitle>Payment Milestones</CardTitle>
              <CardDescription>Track payment schedule and status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {paymentMilestones.map((milestone) => (
                  <div key={milestone.id} className="flex items-center justify-between p-4 bg-muted/40 rounded-md">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${milestone.status === 'completed' ? 'bg-success' : 'bg-warning'}`}></div>
                      <div>
                        <p className="font-medium">{milestone.title}</p>
                        <p className="text-sm text-foreground">Due: {new Date(milestone.dueDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="font-bold">${milestone.amount.toLocaleString()}</p>
                      <Badge className={milestone.status === 'completed' ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}>
                        {milestone.status === 'completed' ? 'Completed' : 'Pending'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="calculations" className="mt-0">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Royalty Calculations & Reports</CardTitle>
                <CardDescription>Configure calculation rules and generate detailed reports</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button 
                  variant="outline"
                  onClick={() => setCustomizeCalculationsOpen(true)}
                >
                  <Settings size={16} className="mr-2" />
                  Customize Calculations
                </Button>
                <Button 
                  onClick={() => setExportRoyaltyReportOpen(true)}
                  className="bg-primary hover:bg-primary/90"
                >
                  <FileText size={16} className="mr-2" />
                  Export Royalty Report
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Current Royalty Structure */}
                <div>
                  <h3 className="font-medium mb-4">Current Royalty Structure</h3>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Sales Tier</TableHead>
                        <TableHead>Rate</TableHead>
                        <TableHead>Revenue</TableHead>
                        <TableHead>Royalty</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {royaltySimulations.map((sim, i) => (
                        <TableRow key={i}>
                          <TableCell className="text-sm">{sim.tier}</TableCell>
                          <TableCell className="font-medium">{sim.rate}</TableCell>
                          <TableCell>{sim.revenue}</TableCell>
                          <TableCell className="font-medium text-primary">{sim.royalty}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                
                {/* Financial Summary */}
                <div className="space-y-4">
                  <div className="bg-muted p-4 rounded-lg">
                    <h3 className="font-medium mb-3">Financial Summary</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Units Projected:</span>
                        <span className="font-medium">25,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Gross Revenue:</span>
                        <span className="font-medium">$1,600,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Royalties:</span>
                        <span className="font-bold text-primary">$241,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Effective Rate:</span>
                        <span className="font-medium">15.06%</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-info/10 p-4 rounded-lg">
                    <h4 className="font-medium mb-2 text-info">Quick Actions</h4>
                    <div className="space-y-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full justify-start"
                        onClick={() => setCustomizeCalculationsOpen(true)}
                      >
                        <Settings size={14} className="mr-2" />
                        Modify Rate Structure
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full justify-start"
                        onClick={() => setExportRoyaltyReportOpen(true)}
                      >
                        <FileText size={14} className="mr-2" />
                        Generate Detailed Report
                      </Button>
                    </div>
                  </div>

                  <div className="bg-success/10 p-4 rounded-lg">
                    <h4 className="font-medium mb-2 text-success">Performance Insights</h4>
                    <div className="text-sm text-success space-y-1">
                      <p>• Tier 3+ generates 65% of total royalties</p>
                      <p>• Current structure optimizes for volume growth</p>
                      <p>• Estimated annual growth: 12%</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <AdjustBudgetDialog
        open={adjustBudgetOpen}
        onOpenChange={setAdjustBudgetOpen}
        projectId={projectId}
      />
      
      <ViewInvoiceDialog
        open={viewInvoiceOpen}
        onOpenChange={setViewInvoiceOpen}
        invoice={selectedInvoice}
      />
      
      <CreateInvoiceDialog
        open={createInvoiceOpen}
        onOpenChange={setCreateInvoiceOpen}
        projectId={projectId}
      />
      
      <CustomizeCalculationsDialog
        open={customizeCalculationsOpen}
        onOpenChange={setCustomizeCalculationsOpen}
        projectId={projectId}
      />
      
      <ExportRoyaltyReportDialog
        open={exportRoyaltyReportOpen}
        onOpenChange={setExportRoyaltyReportOpen}
        projectId={projectId}
      />
    </div>
  );
};

export default ProjectFinance;
