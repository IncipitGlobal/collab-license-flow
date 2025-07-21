import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Search, 
  Filter, 
  FileText, 
  Calendar, 
  DollarSign, 
  Users, 
  Eye, 
  Edit, 
  Copy, 
  Download,
  Plus,
  Star,
  Clock,
  CheckCircle,
  AlertCircle,
  Archive
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

interface Agreement {
  id: string;
  title: string;
  type: 'licensing' | 'royalty' | 'distribution' | 'partnership';
  status: 'active' | 'pending' | 'expired' | 'draft';
  parties: string[];
  value: number;
  createdDate: string;
  expiryDate: string;
  aiScore: number;
  tags: string[];
  lastModified: string;
}

const mockAgreements: Agreement[] = [
  {
    id: '1',
    title: 'Music Publishing Agreement - Universal Records',
    type: 'licensing',
    status: 'active',
    parties: ['Universal Records', 'Artist Collective'],
    value: 850000,
    createdDate: '2024-01-15',
    expiryDate: '2026-01-15',
    aiScore: 92,
    tags: ['music', 'publishing', 'global'],
    lastModified: '2024-12-01'
  },
  {
    id: '2',
    title: 'Software Patent Licensing - TechCorp',
    type: 'royalty',
    status: 'active',
    parties: ['TechCorp', 'Innovation Labs'],
    value: 1200000,
    createdDate: '2024-03-22',
    expiryDate: '2027-03-22',
    aiScore: 88,
    tags: ['software', 'patent', 'tech'],
    lastModified: '2024-11-28'
  },
  {
    id: '3',
    title: 'Content Distribution Agreement - MediaFlow',
    type: 'distribution',
    status: 'pending',
    parties: ['MediaFlow', 'Content Studios'],
    value: 650000,
    createdDate: '2024-11-01',
    expiryDate: '2025-11-01',
    aiScore: 76,
    tags: ['content', 'streaming', 'digital'],
    lastModified: '2024-12-20'
  },
  {
    id: '4',
    title: 'Joint Venture Agreement - Global Partners',
    type: 'partnership',
    status: 'draft',
    parties: ['Global Partners', 'Local Solutions'],
    value: 2000000,
    createdDate: '2024-12-10',
    expiryDate: '2029-12-10',
    aiScore: 84,
    tags: ['partnership', 'international', 'venture'],
    lastModified: '2024-12-21'
  }
];

const AgreementRepositoryPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [sortBy, setSortBy] = useState('modified');
  const navigate = useNavigate();
  const { toast } = useToast();

  const filteredAgreements = mockAgreements.filter(agreement => {
    const matchesSearch = agreement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         agreement.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = selectedType === 'all' || agreement.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || agreement.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'expired': return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'draft': return <Edit className="h-4 w-4 text-gray-500" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'licensing': return 'bg-blue-100 text-blue-800';
      case 'royalty': return 'bg-green-100 text-green-800';
      case 'distribution': return 'bg-purple-100 text-purple-800';
      case 'partnership': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleViewAgreement = (id: string) => {
    navigate(`/agreements/editor?id=${id}`);
  };

  const handleCreateNew = () => {
    navigate('/agreements/editor');
  };

  const handleAIAnalysis = (agreement: Agreement) => {
    toast({
      title: "AI Analysis Started",
      description: `Analyzing "${agreement.title}" for optimization opportunities...`
    });
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Agreement Repository</h1>
            <p className="text-muted-foreground">Manage and analyze all your intellectual property agreements</p>
          </div>
          <Button onClick={handleCreateNew} className="bg-primary hover:bg-primary/90">
            <Plus className="mr-2 h-4 w-4" />
            New Agreement
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search agreements, tags, or parties..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="licensing">Licensing</SelectItem>
              <SelectItem value="royalty">Royalty</SelectItem>
              <SelectItem value="distribution">Distribution</SelectItem>
              <SelectItem value="partnership">Partnership</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="expired">Expired</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Agreements</p>
                  <p className="text-2xl font-bold">{mockAgreements.length}</p>
                </div>
                <FileText className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Value</p>
                  <p className="text-2xl font-bold">${(mockAgreements.filter(a => a.status === 'active').reduce((sum, a) => sum + a.value, 0) / 1000000).toFixed(1)}M</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg AI Score</p>
                  <p className="text-2xl font-bold">{Math.round(mockAgreements.reduce((sum, a) => sum + a.aiScore, 0) / mockAgreements.length)}</p>
                </div>
                <Star className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Expiring Soon</p>
                  <p className="text-2xl font-bold">2</p>
                </div>
                <AlertCircle className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Agreements List */}
        <div className="space-y-4">
          {filteredAgreements.map((agreement) => (
            <Card key={agreement.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {getStatusIcon(agreement.status)}
                      <h3 className="text-lg font-semibold">{agreement.title}</h3>
                      <Badge className={getTypeColor(agreement.type)}>
                        {agreement.type}
                      </Badge>
                      <Badge variant="outline" className="ml-auto">
                        AI Score: {agreement.aiScore}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>{agreement.parties.join(' & ')}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        <span>${agreement.value.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>Expires: {new Date(agreement.expiryDate).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="flex gap-2 mb-3">
                      {agreement.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <p className="text-xs text-muted-foreground">
                      Last modified: {new Date(agreement.lastModified).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex gap-2 ml-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewAgreement(agreement.id)}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAIAnalysis(agreement)}
                    >
                      <Star className="h-4 w-4 mr-1" />
                      AI Analysis
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                    >
                      <Download className="h-4 w-4 mr-1" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAgreements.length === 0 && (
          <div className="text-center py-12">
            <Archive className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No agreements found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your search or filters</p>
            <Button onClick={handleCreateNew}>
              <Plus className="mr-2 h-4 w-4" />
              Create your first agreement
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AgreementRepositoryPage;