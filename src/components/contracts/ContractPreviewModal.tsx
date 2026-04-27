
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
import { FileText, Download, Copy, Clock, Users } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ContractTemplate {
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

interface ContractPreviewModalProps {
  template: ContractTemplate | null;
  isOpen: boolean;
  onClose: () => void;
  onUseTemplate: (template: ContractTemplate) => void;
}

export const ContractPreviewModal: React.FC<ContractPreviewModalProps> = ({
  template,
  isOpen,
  onClose,
  onUseTemplate,
}) => {
  const { toast } = useToast();

  if (!template) return null;

  const handleUseTemplate = () => {
    onUseTemplate(template);
    onClose();
  };

  const handleCopyTemplate = () => {
    navigator.clipboard.writeText(template.content);
    toast({
      title: "Template Copied",
      description: "Template content has been copied to clipboard",
    });
  };

  const handleDownloadTemplate = () => {
    const blob = new Blob([template.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${template.name.replace(/\s+/g, '_')}_Template.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Template Downloaded",
      description: "Template has been downloaded as a text file",
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'employment':
        return 'bg-info/10 text-info border-info/20';
      case 'confidentiality':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'service':
        return 'bg-success/10 text-success border-success/20';
      case 'supply':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'partnership':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'licensing':
        return 'bg-info/10 text-info border-info/20';
      case 'finance':
        return 'bg-success/10 text-success border-success/20';
      default:
        return 'bg-muted/40 text-foreground border-border';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[85vh] flex flex-col p-0">
        <DialogHeader className="p-6 pb-4 border-b flex-shrink-0">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-info/10 p-3 rounded-lg">
                <FileText size={24} className="text-info" />
              </div>
              <div>
                <DialogTitle className="text-xl">{template.name}</DialogTitle>
                <DialogDescription className="text-base mt-1">
                  {template.description}
                </DialogDescription>
                <div className="flex gap-2 mt-3">
                  <Badge className={`text-xs px-2 py-1 ${getCategoryColor(template.category)}`}>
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

        <div className="flex flex-col flex-1 min-h-0 p-6 pt-4">
          <div className="flex items-center justify-between text-sm text-foreground bg-muted/40 p-3 rounded-lg mb-4 flex-shrink-0">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Clock size={14} />
                <span>Last updated: {template.lastUpdated}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users size={14} />
                <span>Used {template.usageCount} times</span>
              </div>
            </div>
          </div>

          <ScrollArea className="flex-1 border rounded-lg bg-white">
            <div className="p-6">
              <div className="prose max-w-none">
                <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-foreground">
                  {template.content}
                </pre>
              </div>
            </div>
          </ScrollArea>
        </div>

        <div className="flex gap-3 justify-end p-6 pt-4 border-t bg-muted/40 flex-shrink-0">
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
      </DialogContent>
    </Dialog>
  );
};
