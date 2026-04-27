import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { FileText, BookOpen, Shield, Download, Eye } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface Resource {
  id: string;
  title: string;
  description: string;
  icon: any;
  file: string;
}

const resources: Resource[] = [
  {
    id: 'guide',
    title: 'Royalty Compliance Guide',
    description: 'Best practices document',
    icon: FileText,
    file: 'royalty-compliance-guide.pdf'
  },
  {
    id: 'checklist',
    title: 'Regulatory Requirements Checklist',
    description: 'Updated May 2025',
    icon: BookOpen,
    file: 'regulatory-checklist.pdf'
  },
  {
    id: 'templates',
    title: 'Audit Response Templates',
    description: 'Process documentation',
    icon: Shield,
    file: 'audit-templates.pdf'
  }
];

export const ComplianceResources = () => {
  const [showPreview, setShowPreview] = useState<string | null>(null);

  const handleView = (resource: Resource) => {
    setShowPreview(resource.id);
  };

  const handleDownload = (resource: Resource) => {
    toast({
      title: "Downloading",
      description: `${resource.title} is being downloaded...`
    });
  };

  const selectedResource = resources.find(r => r.id === showPreview);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <Shield className="mr-2 h-5 w-5 text-info" />
            Compliance Resources
          </CardTitle>
          <CardDescription>Essential documents and templates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {resources.map((resource) => {
            const Icon = resource.icon;
            return (
              <div key={resource.id} className="flex items-center justify-between p-3 bg-muted/40 rounded-lg">
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-foreground" />
                  <div>
                    <p className="font-medium">{resource.title}</p>
                    <p className="text-sm text-foreground">{resource.description}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleView(resource)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDownload(resource)}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Dialog open={!!showPreview} onOpenChange={() => setShowPreview(null)}>
        <DialogContent className="max-w-4xl h-[80vh]">
          <DialogHeader>
            <DialogTitle>{selectedResource?.title}</DialogTitle>
            <DialogDescription>
              {selectedResource?.description}
            </DialogDescription>
          </DialogHeader>
          <div className="flex-1 bg-muted/40 rounded-lg p-8 overflow-auto">
            <div className="text-center text-foreground">
              <FileText className="mx-auto h-16 w-16 mb-4" />
              <p>Document preview would be displayed here</p>
              <p className="text-sm mt-2">{selectedResource?.file}</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPreview(null)}>Close</Button>
            <Button onClick={() => selectedResource && handleDownload(selectedResource)}>
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ComplianceResources;
