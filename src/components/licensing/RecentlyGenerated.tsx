
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Eye, Edit, Download, Calendar, User, Clock } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const RecentlyGenerated = () => {
  const [documents] = useState([
    {
      id: 1,
      title: 'Sports Brand Licensing Agreement',
      type: 'Agreement',
      status: 'Completed',
      generatedBy: 'AI Assistant',
      createdAt: '2025-01-20T10:30:00',
      size: '2.4 MB',
      format: 'PDF',
      lastModified: '2025-01-20T14:22:00'
    },
    {
      id: 2,
      title: 'Character Merchandising Proposal',
      type: 'Proposal',
      status: 'Draft',
      generatedBy: 'John Smith',
      createdAt: '2025-01-19T16:45:00',
      size: '1.8 MB',
      format: 'DOCX',
      lastModified: '2025-01-20T09:15:00'
    },
    {
      id: 3,
      title: 'Music Distribution Contract',
      type: 'Contract',
      status: 'Under Review',
      generatedBy: 'AI Assistant',
      createdAt: '2025-01-18T11:20:00',
      size: '3.1 MB',
      format: 'PDF',
      lastModified: '2025-01-19T13:45:00'
    },
    {
      id: 4,
      title: 'Technology Licensing Template',
      type: 'Template',
      status: 'Completed',
      generatedBy: 'Sarah Johnson',
      createdAt: '2025-01-17T14:10:00',
      size: '1.2 MB',
      format: 'DOCX',
      lastModified: '2025-01-18T10:30:00'
    },
    {
      id: 5,
      title: 'Co-branding Partnership Agreement',
      type: 'Agreement',
      status: 'Completed',
      generatedBy: 'AI Assistant',
      createdAt: '2025-01-16T09:25:00',
      size: '2.7 MB',
      format: 'PDF',
      lastModified: '2025-01-17T15:20:00'
    }
  ]);

  const handleAction = (action: string, document: any) => {
    toast({
      title: `${action} Document`,
      description: `${action === 'View' ? 'Opening' : action === 'Edit' ? 'Editing' : 'Downloading'} "${document.title}"`
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'Under Review':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Agreement':
        return <FileText className="w-5 h-5 text-blue-500" />;
      case 'Contract':
        return <FileText className="w-5 h-5 text-purple-500" />;
      case 'Proposal':
        return <FileText className="w-5 h-5 text-green-500" />;
      case 'Template':
        return <FileText className="w-5 h-5 text-orange-500" />;
      default:
        return <FileText className="w-5 h-5 text-gray-500" />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatFileSize = (size: string) => {
    return size;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Clock className="mr-2 h-5 w-5" />
          Recently Generated
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {documents.map((doc) => (
            <Card key={doc.id} className="border-l-4 border-l-blue-500 bg-gray-50/50">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="flex-shrink-0 mt-1">
                      {getTypeIcon(doc.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-semibold text-gray-900 truncate">{doc.title}</h4>
                        <Badge variant="outline" className="text-xs">
                          {doc.type}
                        </Badge>
                        <Badge className={`text-xs ${getStatusColor(doc.status)}`}>
                          {doc.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-1" />
                          <span className="truncate">{doc.generatedBy}</span>
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          <span>{formatDate(doc.createdAt)}</span>
                        </div>
                        <div className="flex items-center">
                          <FileText className="w-4 h-4 mr-1" />
                          <span>{formatFileSize(doc.size)} • {doc.format}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          <span>Modified {formatDate(doc.lastModified)}</span>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleAction('View', doc)}
                          className="text-blue-600 border-blue-600 hover:bg-blue-50"
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleAction('Edit', doc)}
                          className="text-green-600 border-green-600 hover:bg-green-50"
                        >
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleAction('Download', doc)}
                          className="text-purple-600 border-purple-600 hover:bg-purple-50"
                        >
                          <Download className="w-4 h-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-6 text-center">
          <Button variant="outline" className="w-full">
            Load More Documents
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentlyGenerated;
