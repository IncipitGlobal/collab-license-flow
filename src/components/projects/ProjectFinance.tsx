
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { BarChart } from '@/components/ui/bar-chart';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Coins, FileText, Percent, Invoice, Calendar } from 'lucide-react';

interface ProjectFinanceProps {
  projectId: number;
}

const ProjectFinance: React.FC<ProjectFinanceProps> = ({ projectId }) => {
  const [activeTab, setActiveTab] = useState('budget');
  
  // Mock budget data
  const budgetData = [
    { category: 'Legal', planned: 25000, actual: 22500 },
    { category: 'Marketing', planned: 15000, actual: 18000 },
    { category: 'Design', planned: 10000, actual: 9500 },
    { category: 'Production', planned: 30000, actual: 32000 },
    { category: 'Distribution', planned: 20000, actual: 15000 },
  ];

  // Mock invoice data
  const invoices = [
    { id: 'INV-001', title: 'Legal Services', amount: 5000, status: 'paid', date: '2025-01-30' },
    { id: 'INV-002', title: 'Contract Review', amount: 2500, status: 'paid', date: '2025-02-15' },
    { id: 'INV-003', title: 'Marketing Campaign', amount: 8000, status: 'pending', date: '2025-03-10' },
    { id: 'INV-004', title: 'Design Work', amount: 3500, status: 'pending', date: '2025-04-05' },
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

  const generateProposal = () => {
    // In a real app, this would generate a PDF
    alert('Generating proposal PDF...');
  };

  const calculateRoyalties = () => {
    // In a real app, this would open a modal with more detailed calculations
    alert('Opening detailed royalty calculator...');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Financial Overview</h2>
          <p className="text-muted-foreground">Track budget, invoices, and financial milestones</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={generateProposal}>
            <FileText size={16} className="mr-2" />
            Generate Proposal
          </Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple">
            <Coins size={16} className="mr-2" />
            Create Invoice
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-gray-100 p-1 mb-4 rounded-md">
          <TabsTrigger value="budget">Budget</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="milestones">Payment Milestones</TabsTrigger>
          <TabsTrigger value="royalty">Royalty Simulator</TabsTrigger>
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
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                    <div>
                      <p className="text-sm text-gray-500">Total Budget</p>
                      <p className="text-xl font-bold">$100,000</p>
                    </div>
                    <Coins size={24} className="text-brand-purple" />
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                    <div>
                      <p className="text-sm text-gray-500">Spent</p>
                      <p className="text-xl font-bold">$65,000</p>
                    </div>
                    <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-200">65%</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                    <div>
                      <p className="text-sm text-gray-500">Remaining</p>
                      <p className="text-xl font-bold">$35,000</p>
                    </div>
                    <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200">35%</Badge>
                  </div>
                  
                  <Button className="w-full bg-brand-purple hover:bg-brand-dark-purple">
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
              <Button>
                <Invoice size={16} className="mr-2" />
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
                        <Badge className={invoice.status === 'paid' ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}>
                          {invoice.status === 'paid' ? 'Paid' : 'Pending'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">View</Button>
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
                  <div key={milestone.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-md">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${milestone.status === 'completed' ? 'bg-green-500' : 'bg-amber-500'}`}></div>
                      <div>
                        <p className="font-medium">{milestone.title}</p>
                        <p className="text-sm text-gray-500">Due: {new Date(milestone.dueDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="font-bold">${milestone.amount.toLocaleString()}</p>
                      <Badge className={milestone.status === 'completed' ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}>
                        {milestone.status === 'completed' ? 'Completed' : 'Pending'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="royalty" className="mt-0">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Royalty Simulator</CardTitle>
                <CardDescription>Estimate earnings based on different sales scenarios</CardDescription>
              </div>
              <Button onClick={calculateRoyalties}>
                <Percent size={16} className="mr-2" />
                Customize Calculations
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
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
                          <TableCell>{sim.tier}</TableCell>
                          <TableCell>{sim.rate}</TableCell>
                          <TableCell>{sim.revenue}</TableCell>
                          <TableCell className="font-medium">{sim.royalty}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-md">
                  <h3 className="font-medium mb-3">Total Projection</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Total Units:</span>
                      <span className="font-medium">25,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Total Revenue:</span>
                      <span className="font-medium">$1,600,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Total Royalties:</span>
                      <span className="font-bold text-brand-purple">$241,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Effective Rate:</span>
                      <span className="font-medium">15.06%</span>
                    </div>
                    <div className="pt-3 border-t">
                      <Button className="w-full bg-brand-purple hover:bg-brand-dark-purple">
                        Export Royalty Report
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProjectFinance;
