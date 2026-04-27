
import React, { useState } from 'react';
import { 
  Card, 
  CardHeader, 
  CardContent, 
  CardTitle, 
  CardFooter,
  CardDescription
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  Folder, 
  Search, 
  Download, 
  Clock,
  Filter,
  ChevronDown,
  Share2
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

const LicensingRepository = () => {
  const [activeFolder, setActiveFolder] = useState<string | null>(null);

  // Mock folders data
  const folders = [
    { id: 'folder1', name: 'Active Agreements', count: 12, icon: 'blue' },
    { id: 'folder2', name: 'Pending Approvals', count: 5, icon: 'amber' },
    { id: 'folder3', name: 'Archived', count: 18, icon: 'gray' },
    { id: 'folder4', name: 'Sports Brand', count: 7, icon: 'green' },
    { id: 'folder5', name: 'Music Distribution', count: 9, icon: 'purple' }
  ];

  // Mock documents data
  const documents = [
    { 
      id: 'doc1', 
      name: 'Sports Brand Licensing Agreement.pdf', 
      type: 'PDF', 
      size: '1.2 MB',
      modified: 'May 20, 2025',
      folder: 'folder1',
      starred: true
    },
    { 
      id: 'doc2', 
      name: 'Character Licensing Contract.docx', 
      type: 'DOCX', 
      size: '850 KB',
      modified: 'May 18, 2025',
      folder: 'folder1',
      starred: false
    },
    { 
      id: 'doc3', 
      name: 'Digital Distribution Agreement.pdf', 
      type: 'PDF', 
      size: '1.5 MB',
      modified: 'May 15, 2025',
      folder: 'folder2',
      starred: true
    },
    { 
      id: 'doc4', 
      name: 'Royalty Statement Q2.xlsx', 
      type: 'XLSX', 
      size: '3.1 MB',
      modified: 'May 12, 2025',
      folder: 'folder1', 
      starred: false
    },
    { 
      id: 'doc5', 
      name: 'Territory Exclusivity Addendum.pdf', 
      type: 'PDF', 
      size: '550 KB',
      modified: 'May 10, 2025',
      folder: 'folder4',
      starred: false
    },
    { 
      id: 'doc6', 
      name: 'Music Rights Agreement.docx', 
      type: 'DOCX', 
      size: '920 KB',
      modified: 'May 8, 2025',
      folder: 'folder5',
      starred: false
    }
  ];

  const filteredDocuments = activeFolder 
    ? documents.filter(doc => doc.folder === activeFolder) 
    : documents;

  const getFolderIcon = (color: string) => {
    return <div className={`w-10 h-10 rounded-lg bg-${color}-100 flex items-center justify-center`}>
      <Folder className={`text-${color}-500`} size={20} />
    </div>;
  };

  const getFileIcon = (type: string) => {
    let bgColor = 'bg-info/10';
    let textColor = 'text-info';
    
    if (type === 'XLSX') {
      bgColor = 'bg-success/10';
      textColor = 'text-success';
    } else if (type === 'DOCX') {
      bgColor = 'bg-primary/10';
      textColor = 'text-primary';
    }
    
    return <div className={`${bgColor} p-2 rounded-lg`}>
      <FileText className={textColor} size={20} />
    </div>;
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div>
              <CardTitle>Document Repository</CardTitle>
              <CardDescription>Centralized storage for all licensing documents</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Filter size={16} className="mr-2" />
                Filter
              </Button>
              <Button variant="outline">
                <Clock size={16} className="mr-2" />
                Recent
              </Button>
              <Button className="bg-brand-purple hover:bg-brand-dark-purple">
                Upload
              </Button>
            </div>
          </div>
          <div className="mt-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
              <Input placeholder="Search documents..." className="pl-10" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="folders" className="mt-2">
            <TabsList>
              <TabsTrigger value="folders">Folders</TabsTrigger>
              <TabsTrigger value="documents">All Documents</TabsTrigger>
              <TabsTrigger value="recent">Recently Accessed</TabsTrigger>
              <TabsTrigger value="starred">Starred</TabsTrigger>
            </TabsList>
            
            <TabsContent value="folders">
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-4">
                {folders.map((folder) => (
                  <button
                    key={folder.id}
                    onClick={() => setActiveFolder(folder.id === activeFolder ? null : folder.id)}
                    className={`text-left p-4 rounded-lg border ${folder.id === activeFolder ? 'border-brand-purple bg-brand-light-purple/10' : 'hover:bg-muted/40'} transition-colors`}
                  >
                    <div className="flex items-center gap-3">
                      {getFolderIcon(folder.icon)}
                      <div>
                        <p className="font-medium">{folder.name}</p>
                        <p className="text-sm text-foreground">{folder.count} items</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              
              {activeFolder && (
                <div className="mt-6">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-semibold">
                      {folders.find(f => f.id === activeFolder)?.name} Contents
                    </h3>
                    <Button variant="outline" size="sm" onClick={() => setActiveFolder(null)}>
                      Back to All Folders
                    </Button>
                  </div>
                  
                  <div className="space-y-2">
                    {filteredDocuments.map((doc) => (
                      <div 
                        key={doc.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/40"
                      >
                        <div className="flex items-center gap-3">
                          {getFileIcon(doc.type)}
                          <div>
                            <p className="font-medium">{doc.name}</p>
                            <div className="flex items-center text-xs text-foreground gap-2">
                              <span>{doc.type}</span>
                              <span>•</span>
                              <span>{doc.size}</span>
                              <span>•</span>
                              <span>Modified {doc.modified}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon">
                            <Share2 size={16} />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Download size={16} />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <ChevronDown size={16} />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="documents">
              <div className="mt-4 space-y-2">
                {documents.map((doc) => (
                  <div 
                    key={doc.id}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/40"
                  >
                    <div className="flex items-center gap-3">
                      {getFileIcon(doc.type)}
                      <div>
                        <p className="font-medium">{doc.name}</p>
                        <div className="flex items-center text-xs text-foreground gap-2">
                          <span>{doc.type}</span>
                          <span>•</span>
                          <span>{doc.size}</span>
                          <span>•</span>
                          <span>Modified {doc.modified}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon">
                        <Share2 size={16} />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Download size={16} />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <ChevronDown size={16} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="recent">
              <div className="mt-4">
                <div className="space-y-2">
                  {documents.slice(0, 4).map((doc) => (
                    <div 
                      key={doc.id}
                      className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/40"
                    >
                      <div className="flex items-center gap-3">
                        {getFileIcon(doc.type)}
                        <div>
                          <p className="font-medium">{doc.name}</p>
                          <div className="flex items-center text-xs text-foreground gap-2">
                            <span>{doc.type}</span>
                            <span>•</span>
                            <span>{doc.size}</span>
                            <span>•</span>
                            <span>Modified {doc.modified}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon">
                          <Share2 size={16} />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Download size={16} />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <ChevronDown size={16} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="starred">
              <div className="mt-4">
                <div className="space-y-2">
                  {documents.filter(doc => doc.starred).map((doc) => (
                    <div 
                      key={doc.id}
                      className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/40"
                    >
                      <div className="flex items-center gap-3">
                        {getFileIcon(doc.type)}
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-medium">{doc.name}</p>
                            <Badge className="bg-warning/10 text-warning text-xs">Starred</Badge>
                          </div>
                          <div className="flex items-center text-xs text-foreground gap-2">
                            <span>{doc.type}</span>
                            <span>•</span>
                            <span>{doc.size}</span>
                            <span>•</span>
                            <span>Modified {doc.modified}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon">
                          <Share2 size={16} />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Download size={16} />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <ChevronDown size={16} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default LicensingRepository;
