import React from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download, TrendingUp, DollarSign, Calendar } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const RevenueReports = () => {
  const navigate = useNavigate();

  const revenueData = [
    { month: 'January 2025', revenue: '$124,500', growth: '+12%', royalties: '$18,675' },
    { month: 'February 2025', revenue: '$132,780', growth: '+6.6%', royalties: '$19,917' },
    { month: 'March 2025', revenue: '$145,320', growth: '+9.4%', royalties: '$21,798' },
    { month: 'April 2025', revenue: '$138,450', growth: '-4.7%', royalties: '$20,767' },
    { month: 'May 2025', revenue: '$156,890', growth: '+13.3%', royalties: '$23,533' },
  ];

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <Button
              variant="ghost"
              onClick={() => navigate('/royalfin')}
              className="mb-4"
            >
              <ArrowLeft size={18} className="mr-2" />
              Back to RoyalFin
            </Button>
            <h1 className="text-2xl font-bold">Revenue Reports</h1>
            <p className="text-foreground">Comprehensive revenue analysis and insights</p>
          </div>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple">
            <Download size={18} className="mr-2" />
            Export Report
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center">
                <DollarSign className="mr-2 h-4 w-4" />
                Total Revenue (YTD)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$697,940</div>
              <div className="text-xs text-success font-medium mt-1">+7.3% from last year</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center">
                <TrendingUp className="mr-2 h-4 w-4" />
                Average Monthly Growth
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+7.4%</div>
              <div className="text-xs text-foreground mt-1">Month-over-month average</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center">
                <Calendar className="mr-2 h-4 w-4" />
                Reporting Period
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5 Months</div>
              <div className="text-xs text-foreground mt-1">Jan - May 2025</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Revenue Breakdown</CardTitle>
            <CardDescription>Detailed monthly revenue and royalty data</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Month</TableHead>
                  <TableHead>Total Revenue</TableHead>
                  <TableHead>Growth Rate</TableHead>
                  <TableHead>Royalties Generated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {revenueData.map((data, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{data.month}</TableCell>
                    <TableCell>{data.revenue}</TableCell>
                    <TableCell className={data.growth.startsWith('+') ? 'text-success' : 'text-destructive'}>
                      {data.growth}
                    </TableCell>
                    <TableCell>{data.royalties}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default RevenueReports;
