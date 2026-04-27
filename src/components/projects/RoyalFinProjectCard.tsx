
import React from 'react';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DollarSign,
  BarChart3,
  ArrowRight,
  FileText,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface RoyalFinProjectCardProps {
  projectId: string;
  projectName: string;
}

const RoyalFinProjectCard = ({ projectId, projectName }: RoyalFinProjectCardProps) => {
  const navigate = useNavigate();

  // Mock financial data
  const financialData = {
    totalRevenue: '$324,750',
    royalties: '$42,780',
    royaltyPercentage: '+8.2%',
    status: 'Active',
    alerts: 2,
    agreementCount: 3
  };

  return (
    <Card className="hover:shadow-md transition-all">
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="flex items-center">
              <DollarSign className="mr-2 h-5 w-5 text-brand-purple" />
              Financial Management
            </CardTitle>
            <CardDescription>RoyalFin integration for {projectName}</CardDescription>
          </div>
          <Badge className="bg-success/10 text-success border-success/20">
            {financialData.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-muted/40 rounded-md">
              <div className="text-foreground text-sm">Total Revenue</div>
              <div className="text-lg font-bold">{financialData.totalRevenue}</div>
            </div>
            <div className="p-3 bg-muted/40 rounded-md">
              <div className="text-foreground text-sm">Royalties</div>
              <div className="flex items-center">
                <span className="text-lg font-bold">{financialData.royalties}</span>
                <span className="ml-2 text-xs text-success">{financialData.royaltyPercentage}</span>
              </div>
            </div>
          </div>
          
          {financialData.alerts > 0 && (
            <div className="flex items-center p-3 bg-warning/10 rounded-md border border-warning/20">
              <AlertTriangle className="h-5 w-5 text-warning mr-2" />
              <div>
                <div className="font-medium">Attention Required</div>
                <div className="text-sm text-warning">{financialData.alerts} financial items need review</div>
              </div>
            </div>
          )}
          
          <div className="flex items-center justify-between p-3 bg-muted/40 rounded-md">
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-foreground mr-2" />
              <div>
                <div className="font-medium">{financialData.agreementCount} Active Agreements</div>
                <div className="text-sm text-foreground">Next payment due in 15 days</div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => navigate('/royalfin/analytics')}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => navigate('/royalfin/payments')}
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              Payments
            </Button>
          </div>
          
          <Button 
            className="w-full bg-brand-purple hover:bg-brand-dark-purple"
            onClick={() => navigate(`/project-details/${projectId}?tab=royalfin`)}
          >
            Full Financial View
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default RoyalFinProjectCard;
