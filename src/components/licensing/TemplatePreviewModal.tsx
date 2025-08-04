
import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Copy, 
  Download, 
  FileText,
  Clock,
  Users
} from 'lucide-react';
import { getCategoryColor } from '@/components/agreements/AgreementTemplates';

interface TemplatePreviewModalProps {
  template: any;
  isOpen: boolean;
  onClose: () => void;
  onUseTemplate: (template: any) => void;
  onCopyTemplate: (template: any) => void;
  onDownloadTemplate: (template: any) => void;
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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] flex flex-col p-0">
        {/* Header */}
        <DialogHeader className="p-6 pb-4 border-b">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4 flex-1">
              <div className="p-3 bg-blue-100 rounded-lg flex-shrink-0">
                <FileText size={28} className="text-blue-600" />
              </div>
              <div className="flex-1">
                <DialogTitle className="text-2xl font-semibold text-gray-900 mb-2">
                  {template.name}
                </DialogTitle>
                <p className="text-sm text-gray-600 mb-3">
                  {template.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Clock size={12} />
                    Last updated: {template.lastUpdated}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={12} />
                    Used {template.usageCount} times
                  </div>
                </div>
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  <Badge className={`text-xs px-2 py-1 ${getCategoryColor(template.category)}`}>
                    {template.category}
                  </Badge>
                  {template.tags.map((tag: string) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </DialogHeader>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-[50vh] p-6">
            <div className="prose max-w-none">
              <div className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-gray-800 bg-gray-50 p-4 rounded-lg">
                {template.content}
              </div>
            </div>
          </ScrollArea>
        </div>

        {/* Footer with improved button layout */}
        <div className="border-t bg-gray-50 p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="text-sm text-gray-600">
              Ready to use this template for your agreement?
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onCopyTemplate(template)}
                className="gap-2 hover:bg-gray-100"
              >
                <Copy size={16} />
                Copy Template
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDownloadTemplate(template)}
                className="gap-2 hover:bg-gray-100"
              >
                <Download size={16} />
                Download
              </Button>
              <Button
                onClick={() => {
                  onUseTemplate(template);
                  onClose();
                }}
                className="bg-brand-purple hover:bg-brand-dark-purple gap-2 px-8"
              >
                <FileText size={16} />
                Use Template
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
