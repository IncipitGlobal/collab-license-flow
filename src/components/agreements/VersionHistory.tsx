
import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  History,
  User,
  Clock,
  FileText,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const VersionHistory = () => {
  const { toast } = useToast();
  
  // Sample version history data
  const versions = [
    {
      id: 'v1.0',
      version: '1.0',
      date: '2025-06-15T15:42:00',
      author: 'Sarah Johnson',
      status: 'Active',
      changes: [
        { type: 'added', description: 'Initial version of the agreement' }
      ],
      diff: {
        added: 50,
        removed: 0
      }
    },
    {
      id: 'v0.9',
      version: '0.9',
      date: '2025-06-14T11:30:00',
      author: 'Sarah Johnson',
      status: 'Draft',
      changes: [
        { type: 'added', description: 'Added royalty structure' },
        { type: 'modified', description: 'Updated termination clause' }
      ],
      diff: {
        added: 12,
        removed: 5
      }
    },
    {
      id: 'v0.8',
      version: '0.8',
      date: '2025-06-12T09:15:00',
      author: 'Michael Chen',
      status: 'Draft',
      changes: [
        { type: 'added', description: 'Added territory specifications' },
        { type: 'added', description: 'Added term provisions' }
      ],
      diff: {
        added: 15,
        removed: 0
      }
    },
    {
      id: 'v0.5',
      version: '0.5',
      date: '2025-06-10T14:20:00',
      author: 'Sarah Johnson',
      status: 'Draft',
      changes: [
        { type: 'added', description: 'Created basic agreement structure' },
        { type: 'added', description: 'Added introductory clauses' }
      ],
      diff: {
        added: 23,
        removed: 0
      }
    },
    {
      id: 'v0.3',
      version: '0.3',
      date: '2025-06-08T10:45:00',
      author: 'Sarah Johnson',
      status: 'Draft',
      changes: [
        { type: 'added', description: 'Initial draft' }
      ],
      diff: {
        added: 10,
        removed: 0
      }
    }
  ];
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };
  
  const handleRestore = (version: string) => {
    toast({
      title: `Version ${version} restored`,
      description: `The agreement has been restored to version ${version}.`
    });
  };
  
  const handleCompare = (oldVersion: string, newVersion: string) => {
    toast({
      title: "Comparing versions",
      description: `Comparing ${oldVersion} with ${newVersion}.`
    });
  };
  
  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <History size={18} className="text-foreground" />
        <h3 className="font-medium">Version History</h3>
      </div>
      
      <ScrollArea className="h-[500px]">
        {versions.map((version, index) => (
          <div key={version.id}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1.5 h-1.5 bg-muted rounded-full"></div>
              <h4 className="font-medium">Version {version.version}</h4>
              <Badge className="ml-auto">
                {version.status}
              </Badge>
            </div>
            
            <div className="ml-7 mb-6">
              <div className="flex items-start gap-2 mb-2">
                <Clock size={14} className="mt-1 text-foreground" />
                <div>
                  <span className="text-sm">{formatDate(version.date)}</span>
                </div>
              </div>
              
              <div className="flex items-start gap-2 mb-2">
                <User size={14} className="mt-1 text-foreground" />
                <div>
                  <span className="text-sm">{version.author}</span>
                </div>
              </div>
              
              <div className="flex items-start gap-2 mb-3">
                <FileText size={14} className="mt-1 text-foreground" />
                <div className="text-sm">
                  <ul className="list-disc ml-4 space-y-1">
                    {version.changes.map((change, i) => (
                      <li key={i}>{change.description}</li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="flex items-center gap-2 mb-3">
                <div className="text-xs bg-success/10 text-success px-2 py-0.5 rounded">
                  +{version.diff.added} lines
                </div>
                {version.diff.removed > 0 && (
                  <div className="text-xs bg-destructive/10 text-destructive px-2 py-0.5 rounded">
                    -{version.diff.removed} lines
                  </div>
                )}
              </div>
              
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="text-xs h-7"
                  onClick={() => handleRestore(version.version)}
                >
                  <RotateCcw size={14} className="mr-1" />
                  Restore
                </Button>
                
                {index < versions.length - 1 && (
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    className="text-xs h-7"
                    onClick={() => handleCompare(versions[index + 1].version, version.version)}
                  >
                    <ArrowLeft size={10} className="mr-1" />
                    <ArrowRight size={10} className="mr-1" />
                    Compare
                  </Button>
                )}
              </div>
            </div>
            
            {index < versions.length - 1 && <Separator className="my-4" />}
          </div>
        ))}
      </ScrollArea>
    </div>
  );
};
