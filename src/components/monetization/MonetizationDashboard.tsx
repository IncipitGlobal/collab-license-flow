
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CustomProgress } from '@/components/ui/custom-progress';
import { DollarSign, FileText, BarChart3, Receipt } from 'lucide-react';
import { BarChart } from '@/components/ui/bar-chart';

const MonetizationDashboard = () => {
  const budgetData = [
    { name: 'Jan', value: 8500 },
    { name: 'Feb', value: 12500 },
    { name: 'Mar', value: 9800 },
    { name: 'Apr', value: 15200 },
    { name: 'May', value: 11400 },
    { name: 'Jun', value: 13800 },
  ];
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center">
                <DollarSign className="h-5 w-5 mr-2 text-success" />
                Total Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">$127,500</p>
              <p className="text-xs text-foreground">+12% from last quarter</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center">
                <Receipt className="h-5 w-5 mr-2 text-info" />
                Invoices
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">28</p>
              <p className="text-xs text-foreground">4 pending payment</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-primary" />
                Royalties
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">$45,800</p>
              <p className="text-xs text-foreground">From 3 active licenses</p>
            </CardContent>
          </Card>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Revenue Forecast</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            <BarChart 
              data={budgetData}
              index="name"
              categories={["value"]}
              colors={["#9b87f5"]}
              valueFormatter={(value) => `$${value.toLocaleString()}`}
              yAxisWidth={60}
            />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Active Proposals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between">
                  <h3 className="font-medium">Sports Merchandise Expansion</h3>
                  <span className="text-sm text-warning">In Review</span>
                </div>
                <p className="text-sm text-foreground my-1">Proposed value: $85,000</p>
                <CustomProgress value={65} className="h-2 bg-muted/40" indicatorClassName="bg-warning" />
              </div>
              
              <div>
                <div className="flex justify-between">
                  <h3 className="font-medium">Digital Content Distribution</h3>
                  <span className="text-sm text-success">Approved</span>
                </div>
                <p className="text-sm text-foreground my-1">Proposed value: $120,000</p>
                <CustomProgress value={90} className="h-2 bg-muted/40" indicatorClassName="bg-success" />
              </div>
              
              <div>
                <div className="flex justify-between">
                  <h3 className="font-medium">International Licensing</h3>
                  <span className="text-sm text-info">Draft</span>
                </div>
                <p className="text-sm text-foreground my-1">Proposed value: $240,000</p>
                <CustomProgress value={30} className="h-2 bg-muted/40" indicatorClassName="bg-info" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Budget Tracking</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm">
                  <span>Marketing</span>
                  <span>$42,500 / $50,000</span>
                </div>
                <CustomProgress value={85} className="h-2 mt-2 bg-muted/40" indicatorClassName="bg-brand-purple" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm">
                  <span>Product Development</span>
                  <span>$68,000 / $75,000</span>
                </div>
                <CustomProgress value={91} className="h-2 mt-2 bg-muted/40" indicatorClassName="bg-brand-purple" />
              </div>
              
              <div>
                <div className="flex justify-between text-sm">
                  <span>Legal</span>
                  <span>$12,500 / $20,000</span>
                </div>
                <CustomProgress value={62} className="h-2 mt-2 bg-muted/40" indicatorClassName="bg-brand-purple" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Invoices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">INV-2025-042</p>
                    <p className="text-xs text-foreground">Sports Brand Co.</p>
                  </div>
                </div>
                <span className="text-success">$12,500</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">INV-2025-041</p>
                    <p className="text-xs text-foreground">Media Partners</p>
                  </div>
                </div>
                <span className="text-success">$8,750</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">INV-2025-040</p>
                    <p className="text-xs text-foreground">Retail Chain Inc.</p>
                  </div>
                </div>
                <span className="text-warning">$15,200</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">AI Revenue Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/40 p-3 rounded-lg border">
              <p className="font-medium mb-2 text-sm">Recommendations</p>
              <ul className="list-disc list-inside text-sm text-foreground space-y-2">
                <li>Renegotiate Sports Brand contract for 15% higher royalty rate</li>
                <li>Followup on overdue invoice #INV-2025-038</li>
                <li>Consider expanding digital distribution channels based on current growth metrics</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MonetizationDashboard;
