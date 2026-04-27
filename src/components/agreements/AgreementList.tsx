
import React from 'react';
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableHead, 
  TableCell 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { FileText, Download, MoreHorizontal, Clock, Lock, Tag } from 'lucide-react';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface AgreementListProps {
  searchQuery: string;
  filter?: 'recent' | 'draft' | 'archived';
}

interface Agreement {
  id: string;
  title: string;
  type: string;
  status: string;
  tags: string[];
  created: string;
  updated: string;
  expires: string;
  version: string;
  accessLevel: 'private' | 'team' | 'public';
}

export const AgreementList = ({ searchQuery, filter }: AgreementListProps) => {
  const { toast } = useToast();
  
  const agreements: Agreement[] = [
    {
      id: 'AGR-001',
      title: 'Sports Brand Licensing Agreement',
      type: 'Merchandise',
      status: 'Active',
      tags: ['licensing', 'merchandise', 'sports'],
      created: 'June 10, 2025',
      updated: 'June 15, 2025',
      expires: 'June 10, 2027',
      version: '1.2',
      accessLevel: 'team'
    },
    {
      id: 'AGR-002',
      title: 'Character Licensing for Toys',
      type: 'Product',
      status: 'In Review',
      tags: ['licensing', 'toys', 'IP'],
      created: 'June 5, 2025',
      updated: 'June 12, 2025',
      expires: 'June 5, 2028',
      version: '2.1',
      accessLevel: 'private'
    },
    {
      id: 'AGR-003',
      title: 'Music Distribution Rights',
      type: 'Digital',
      status: 'Draft',
      tags: ['music', 'digital', 'rights'],
      created: 'June 1, 2025',
      updated: 'June 10, 2025',
      expires: 'N/A',
      version: '0.3',
      accessLevel: 'team'
    },
    {
      id: 'AGR-004',
      title: 'Publishing Rights Agreement',
      type: 'Legal',
      status: 'Active',
      tags: ['publishing', 'legal', 'books'],
      created: 'May 20, 2025',
      updated: 'June 2, 2025',
      expires: 'May 20, 2028',
      version: '1.0',
      accessLevel: 'public'
    },
    {
      id: 'AGR-005',
      title: 'Film Production IP Agreement',
      type: 'Media',
      status: 'Expired',
      tags: ['film', 'production', 'media'],
      created: 'January 15, 2024',
      updated: 'February 10, 2024',
      expires: 'January 15, 2025',
      version: '2.4',
      accessLevel: 'private'
    }
  ];
  
  // Filter agreements based on searchQuery and filter
  const filteredAgreements = agreements.filter(agreement => {
    // Apply search query filter
    const matchesSearch = searchQuery === '' || 
      agreement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agreement.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      agreement.type.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Apply tab filter
    let matchesTabFilter = true;
    if (filter === 'recent') {
      // Assuming "recent" means updated in the last month (just an example)
      matchesTabFilter = new Date(agreement.updated) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    } else if (filter === 'draft') {
      matchesTabFilter = agreement.status === 'Draft';
    } else if (filter === 'archived') {
      matchesTabFilter = agreement.status === 'Expired' || agreement.status === 'Archived';
    }
    
    return matchesSearch && matchesTabFilter;
  });
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-success/10 text-success hover:bg-success/15">{status}</Badge>;
      case 'In Review':
        return <Badge className="bg-warning/10 text-warning hover:bg-warning/15">{status}</Badge>;
      case 'Draft':
        return <Badge className="bg-muted/40 text-foreground hover:bg-muted">{status}</Badge>;
      case 'Expired':
        return <Badge className="bg-destructive/10 text-destructive hover:bg-destructive/15">{status}</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getAccessLevelIcon = (level: 'private' | 'team' | 'public') => {
    switch (level) {
      case 'private':
        return <Lock size={14} className="text-destructive" />;
      case 'team':
        return <Lock size={14} className="text-warning" />;
      case 'public':
        return <Lock size={14} className="text-success" />;
    }
  };
  
  const handleDownload = (id: string) => {
    toast({
      title: "Download started",
      description: `Agreement ${id} is being downloaded.`,
    });
  };
  
  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Tags</TableHead>
            <TableHead>Updated</TableHead>
            <TableHead>Version</TableHead>
            <TableHead className="w-[100px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredAgreements.length > 0 ? (
            filteredAgreements.map((agreement) => (
              <TableRow key={agreement.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <FileText size={16} className="text-foreground" />
                    <div>
                      <div className="font-medium">{agreement.title}</div>
                      <div className="text-xs text-foreground">ID: {agreement.id}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{agreement.type}</TableCell>
                <TableCell>{getStatusBadge(agreement.status)}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {agreement.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center">
                    <Clock size={14} className="mr-1 text-foreground" />
                    {agreement.updated}
                  </div>
                </TableCell>
                <TableCell className="flex items-center gap-1">
                  {getAccessLevelIcon(agreement.accessLevel)}
                  <span>v{agreement.version}</span>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDownload(agreement.id)}
                    >
                      <Download size={16} />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Share</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Version History</DropdownMenuItem>
                        <DropdownMenuItem>Change Access</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={7} className="text-center py-10 text-foreground">
                No agreements found matching your criteria
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};
