
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { FileText, Users, CreditCard, AlertTriangle, Calendar, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

const LicensingOverview = () => {
  const { toast } = useToast();
  
  const contracts = [
    { id: 1, name: 'Sports Brand Licensing', status: 'Active', partners: ['Nike', 'Adidas'], expiryDate: '2024-12-31' },
    { id: 2, name: 'Character Licensing', status: 'Negotiation', partners: ['Disney', 'Warner Bros'], expiryDate: '-' },
    { id: 3, name: 'Music Distribution', status: 'Draft', partners: ['Sony Music'], expiryDate: '-' }
  ];

  const upcomingDeadlines = [
    { id: 1, title: 'Contract Renewal: Sports Brand', date: 'June 15, 2025', priority: 'high' },
    { id: 2, title: 'Royalty Payment Due', date: 'June 30, 2025', priority: 'medium' },
    { id: 3, title: 'Quarterly Review Meeting', date: 'July 10, 2025', priority: 'low' }
  ];
  
  const handleCreateAgreement = () => {
    toast({
      title: "Creating new agreement",
      description: "Opening the agreement editor..."
    });
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-200">High</Badge>;
      case 'medium':
        return <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">Medium</Badge>;
      case 'low':
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">Low</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Active Licensing Contracts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {contracts.map((contract) => (
                <div key={contract.id} className="p-4 border rounded-lg flex justify-between items-center">
                  <div>
                    <h3 className="font-medium">{contract.name}</h3>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {contract.partners.map((partner, idx) => (
                        <span key={idx} className="text-xs bg-gray-100 px-2 py-1 rounded">{partner}</span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-2 py-1 rounded text-xs ${
                      contract.status === 'Active' ? 'bg-green-100 text-green-800' :
                      contract.status === 'Negotiation' ? 'bg-amber-100 text-amber-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>{contract.status}</span>
                    <p className="text-xs text-gray-500 mt-1">
                      {contract.status === 'Active' ? `Expires: ${contract.expiryDate}` : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Contract Builder</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500 mb-4">Create new licensing agreements using predefined templates or custom terms.</p>
              <Link to="/agreements/editor">
                <Button className="w-full" onClick={handleCreateAgreement}>Create New Agreement</Button>
              </Link>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Negotiation Hub</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500 mb-4">Track and manage ongoing negotiations with partners.</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Sports Brand Amendments</span>
                  <span className="text-amber-500">In Review</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Character Licensing Terms</span>
                  <span className="text-green-500">Approved</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Participants</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <Users size={18} className="text-purple-600" />
                </div>
                <div>
                  <h4 className="font-medium">Legal Team</h4>
                  <p className="text-xs text-gray-500">5 members</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <FileText size={18} className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium">Brand Partners</h4>
                  <p className="text-xs text-gray-500">3 organizations</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                  <AlertTriangle size={18} className="text-amber-600" />
                </div>
                <div>
                  <h4 className="font-medium">Compliance Officers</h4>
                  <p className="text-xs text-gray-500">2 reviewers</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Upcoming Deadlines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingDeadlines.map(deadline => (
                <div key={deadline.id} className="flex items-center justify-between p-2 border rounded hover:bg-gray-50">
                  <div className="flex items-start gap-2">
                    <Calendar size={16} className="text-brand-purple mt-1" />
                    <div>
                      <p className="font-medium text-sm">{deadline.title}</p>
                      <p className="text-xs text-gray-500">{deadline.date}</p>
                    </div>
                  </div>
                  <div>
                    {getPriorityBadge(deadline.priority)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" size="sm" className="w-full">
              <Calendar size={16} className="mr-2" />
              View Calendar
            </Button>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">AI Assistant</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm mb-4">Generate clauses and recommendations based on your licensing needs.</p>
            <div className="bg-gray-50 p-3 rounded-lg text-sm border">
              <p className="font-medium mb-1">Suggestions</p>
              <ul className="space-y-1">
                {[
                  'Add territory restrictions to Nike contract',
                  'Update royalty calculation terms',
                  'Include social media usage rights'
                ].map((suggestion, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check size={14} className="text-green-600 mt-1" />
                    <span className="text-gray-600">{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LicensingOverview;
