
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Users, CreditCard, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const LicensingOverview = () => {
  const contracts = [
    { id: 1, name: 'Sports Brand Licensing', status: 'Active', partners: ['Nike', 'Adidas'], expiryDate: '2024-12-31' },
    { id: 2, name: 'Character Licensing', status: 'Negotiation', partners: ['Disney', 'Warner Bros'], expiryDate: '-' },
    { id: 3, name: 'Music Distribution', status: 'Draft', partners: ['Sony Music'], expiryDate: '-' }
  ];
  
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
              <Button className="w-full">Create New Agreement</Button>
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
            <CardTitle className="text-lg">AI Assistant</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm mb-4">Generate clauses and recommendations based on your licensing needs.</p>
            <div className="bg-gray-50 p-3 rounded-lg text-sm border">
              <p className="font-medium mb-1">Suggestions</p>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Add territory restrictions to Nike contract</li>
                <li>Update royalty calculation terms</li>
                <li>Include social media usage rights</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LicensingOverview;
