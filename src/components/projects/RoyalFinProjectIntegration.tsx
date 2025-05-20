
import React from 'react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle, 
  CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  BarChart3,
  FileText,
  DollarSign,
  TrendingUp,
  Link,
  ArrowRight,
  ChevronRight,
  Check
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

interface RoyalFinProjectIntegrationProps {
  projectId: string;
}

const RoyalFinProjectIntegration = ({ projectId }: RoyalFinProjectIntegrationProps) => {
  const navigate = useNavigate();
  
  // Mock data
  const financialData = {
    totalRevenue: "$487,450",
    royalties: "$156,350",
    expenses: "$78,900",
    netProfit: "$251,200"
  };
  
  const agreements = [
    {
      id: "RA-001",
      name: "Primary Licensing Agreement",
      status: "Active",
      lastPayment: {
        amount: "$42,780",
        date: "May 15, 2025"
      }
    },
    {
      id: "RA-002",
      name: "Secondary Distribution Agreement",
      status: "Active",
      lastPayment: {
        amount: "$18,450",
        date: "May 10, 2025"
      }
    }
  ];
  
  const alerts = [
    {
      id: "alert1",
      text: "Upcoming payment of $42,780 due on June 15",
      type: "payment"
    },
    {
      id: "alert2",
      text: "Revenue trending 8.7% above projections",
      type: "revenue"
    }
  ];
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">RoyalFin Financial Summary</h3>
        <Button 
          variant="outline" 
          onClick={() => navigate('/royalfin/dashboard')}
          className="text-sm"
        >
          Open RoyalFin
          <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{financialData.totalRevenue}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Royalties</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{financialData.royalties}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{financialData.expenses}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{financialData.netProfit}</div>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Associated Agreements</CardTitle>
            <CardDescription>Royalty agreements linked to this project</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {agreements.map((agreement) => (
                <div key={agreement.id} className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{agreement.name}</p>
                    <div className="flex items-center mt-1">
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 mr-2">
                        {agreement.status}
                      </Badge>
                      <span className="text-sm text-gray-500">
                        Last payment: {agreement.lastPayment.amount} ({agreement.lastPayment.date})
                      </span>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => navigate(`/royalfin/details/agreement/${agreement.id}`)}
                  >
                    View
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button 
                variant="outline" 
                className="w-full mt-2"
                onClick={() => navigate('/royalfin/agreements')}
              >
                <Link className="mr-2 h-4 w-4" />
                Link New Agreement
              </Button>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button 
              className="w-full justify-start"
              onClick={() => navigate('/royalfin/payments/new')}
            >
              <DollarSign className="mr-2 h-4 w-4" />
              Process Payment
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => navigate('/royalfin/statements/generate')}
            >
              <FileText className="mr-2 h-4 w-4" />
              Generate Statement
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => navigate('/royalfin/analytics')}
            >
              <BarChart3 className="mr-2 h-4 w-4" />
              View Analytics
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => navigate('/royalfin/forecast')}
            >
              <TrendingUp className="mr-2 h-4 w-4" />
              View Forecast
            </Button>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Alerts & Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} className={`p-3 border rounded-lg ${
                alert.type === 'payment' ? 'bg-blue-50 border-blue-200' : 'bg-green-50 border-green-200'
              }`}>
                <div className="flex items-center gap-2">
                  {alert.type === 'payment' ? (
                    <DollarSign className="h-5 w-5 text-blue-500" />
                  ) : (
                    <TrendingUp className="h-5 w-5 text-green-500" />
                  )}
                  <p className="text-sm">{alert.text}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter className="bg-gray-50 flex justify-between">
          <div className="text-sm text-gray-500">Last updated: May 18, 2025</div>
          <Button variant="ghost" size="sm">
            <Check className="mr-1 h-4 w-4" />
            Mark All as Read
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default RoyalFinProjectIntegration;
