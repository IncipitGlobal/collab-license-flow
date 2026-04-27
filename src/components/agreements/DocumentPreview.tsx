
import React from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Download, Printer, Share2, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';

interface DocumentPreviewProps {
  content: string;
  documentName: string;
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({ content, documentName }) => {
  const { toast } = useToast();
  
  const handleDownload = () => {
    toast({
      title: "Document downloaded",
      description: "Your document has been downloaded as a PDF"
    });
  };
  
  const handlePrint = () => {
    toast({
      title: "Print initiated",
      description: "Opening print dialog for document"
    });
  };
  
  const handleShare = () => {
    toast({
      title: "Share options",
      description: "Document sharing options opened"
    });
  };
  
  return (
    <div className="flex flex-col h-full">
      <SheetHeader>
        <SheetTitle>Preview: {documentName}</SheetTitle>
        <SheetDescription>
          Preview your document before finalizing
        </SheetDescription>
      </SheetHeader>
      
      <div className="flex justify-between items-center mt-4 mb-2">
        <div className="text-sm font-medium">
          <span className="text-foreground">Format:</span> PDF
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleDownload} className="h-8">
            <Download size={14} className="mr-1" />
            Download
          </Button>
          <Button variant="outline" size="sm" onClick={handlePrint} className="h-8">
            <Printer size={14} className="mr-1" />
            Print
          </Button>
          <Button variant="outline" size="sm" onClick={handleShare} className="h-8">
            <Share2 size={14} className="mr-1" />
            Share
          </Button>
        </div>
      </div>
      
      <div className="flex-1 mt-2">
        <div className="bg-white border rounded-md p-6 shadow-sm mx-auto max-w-[800px] min-h-[1000px]">
          <ScrollArea className="h-[calc(100vh-200px)]">
            <div className="pb-8">
              <h1 className="text-center text-xl font-bold mb-6">{documentName.toUpperCase()}</h1>
              <div className="whitespace-pre-wrap leading-relaxed">
                {content}
              </div>
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
};
