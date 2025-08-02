
import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { FileText, X, Download, Copy } from 'lucide-react';

interface Template {
  id: string;
  name: string;
  category: string;
  description: string;
  lastUpdated: string;
  usageCount: number;
  starred: boolean;
  tags: string[];
  content: string;
}

interface TemplatePreviewModalProps {
  template: Template | null;
  isOpen: boolean;
  onClose: () => void;
  onUseTemplate: (templateId: string) => void;
  onCopyTemplate: (template: Template) => void;
  onDownloadTemplate: (template: Template) => void;
}

export const TemplatePreviewModal: React.FC<TemplatePreviewModalProps> = ({
  template,
  isOpen,
  onClose,
  onUseTemplate,
  onCopyTemplate,
  onDownloadTemplate,
}) => {
  if (!template) return null;

  const handleUseTemplate = () => {
    onUseTemplate(template.id);
    onClose();
  };

  const handleCopyTemplate = () => {
    onCopyTemplate(template);
  };

  const handleDownloadTemplate = () => {
    onDownloadTemplate(template);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden">
        <DialogHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-3 rounded-lg">
                <FileText size={24} className="text-blue-600" />
              </div>
              <div>
                <DialogTitle className="text-xl">{template.name}</DialogTitle>
                <DialogDescription className="text-base mt-1">
                  {template.description}
                </DialogDescription>
                <div className="flex gap-2 mt-2">
                  <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                    {template.category}
                  </Badge>
                  {template.tags.map(tag => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <div className="text-sm text-gray-500">
            Last updated: {template.lastUpdated} • Used {template.usageCount} times
          </div>

          <ScrollArea className="h-[400px] border rounded-lg p-4">
            <div className="prose max-w-none">
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                {template.content}
              </pre>
            </div>
          </ScrollArea>

          <div className="flex gap-2 justify-end pt-4 border-t">
            <Button
              variant="outline"
              onClick={handleCopyTemplate}
              className="gap-2"
            >
              <Copy size={16} />
              Copy Template
            </Button>
            <Button
              variant="outline"
              onClick={handleDownloadTemplate}
              className="gap-2"
            >
              <Download size={16} />
              Download
            </Button>
            <Button
              onClick={handleUseTemplate}
              className="bg-brand-purple hover:bg-brand-dark-purple gap-2"
            >
              <FileText size={16} />
              Use Template
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
