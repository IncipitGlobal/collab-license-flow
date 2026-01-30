import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '@/components/MainLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Plus, TrendingUp, Percent, DollarSign } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { CreateStructureModal, ViewDetailsModal, EditStructureModal } from '@/components/royalfin/RoyaltyStructureModals';

const RoyaltyStructures = () => {
  const navigate = useNavigate();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedStructure, setSelectedStructure] = useState<any>(null);

  const structures = [
    {
      id: 'RS-001',
      name: 'Standard Tiered Rate',
      type: 'Tiered',
      baseRate: '15%',
      tiers: '3 Tiers',
      agreements: 8,
      status: 'Active',
      description: 'Multi-tier structure with escalating rates based on sales volume'
    },
    {
      id: 'RS-002',
      name: 'Flat Rate Premium',
      type: 'Flat',
      baseRate: '20%',
      tiers: '1 Tier',
      agreements: 5,
      status: 'Active',
      description: 'Single flat rate for high-value partnerships'
    },
    {
      id: 'RS-003',
      name: 'Performance-Based',
      type: 'Variable',
      baseRate: '10-25%',
      tiers: 'Variable',
      agreements: 12,
      status: 'Active',
      description: 'Dynamic rates tied to performance metrics and milestones'
    },
    {
      id: 'RS-004',
      name: 'Territory-Specific',
      type: 'Geographic',
      baseRate: '12-18%',
      tiers: '5 Regions',
      agreements: 6,
      status: 'Active',
      description: 'Different rates for different geographic territories'
    },
    {
      id: 'RS-005',
      name: 'Category-Based',
      type: 'Product',
      baseRate: '8-22%',
      tiers: '4 Categories',
      agreements: 15,
      status: 'Active',
      description: 'Rates vary by product category and market segment'
    },
    {
      id: 'RS-006',
      name: 'Minimum Guarantee',
      type: 'Hybrid',
      baseRate: '15% + MG',
      tiers: 'Hybrid',
      agreements: 4,
      status: 'Active',
      description: 'Combines percentage royalty with minimum guarantee'
    },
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
            <h1 className="text-2xl font-bold">Royalty Structures</h1>
            <p className="text-gray-500">Manage and configure royalty calculation structures</p>
          </div>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple" onClick={() => setShowCreateModal(true)}>
            <Plus size={18} className="mr-2" />
            Create New Structure
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center">
                <Percent className="mr-2 h-4 w-4" />
                Active Structures
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">6</div>
              <div className="text-xs text-gray-500 mt-1">Across all agreements</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center">
                <TrendingUp className="mr-2 h-4 w-4" />
                Agreements Using
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">50</div>
              <div className="text-xs text-gray-500 mt-1">Total active agreements</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center">
                <DollarSign className="mr-2 h-4 w-4" />
                Avg. Base Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">15.8%</div>
              <div className="text-xs text-gray-500 mt-1">Across all structures</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {structures.map((structure) => (
            <Card key={structure.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">{structure.name}</CardTitle>
                  <Badge className="bg-green-100 text-green-800 border-green-200">
                    {structure.status}
                  </Badge>
                </div>
                <CardDescription>{structure.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Type</span>
                  <span className="font-medium">{structure.type}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Base Rate</span>
                  <span className="font-medium">{structure.baseRate}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Tiers</span>
                  <span className="font-medium">{structure.tiers}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Active Agreements</span>
                  <Badge variant="outline">{structure.agreements}</Badge>
                </div>
              </CardContent>
              <CardFooter className="border-t pt-4 flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => {
                    setSelectedStructure(structure);
                    setShowDetailsModal(true);
                  }}
                >
                  View Details
                </Button>
                <Button 
                  size="sm" 
                  className="flex-1"
                  onClick={() => {
                    setSelectedStructure(structure);
                    setShowEditModal(true);
                  }}
                >
                  Edit
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* Modals */}
      <CreateStructureModal open={showCreateModal} onOpenChange={setShowCreateModal} />
      <ViewDetailsModal 
        open={showDetailsModal} 
        onOpenChange={setShowDetailsModal}
        structure={selectedStructure}
      />
      <EditStructureModal 
        open={showEditModal} 
        onOpenChange={setShowEditModal}
        structure={selectedStructure}
      />
    </MainLayout>
  );
};

export default RoyaltyStructures;
