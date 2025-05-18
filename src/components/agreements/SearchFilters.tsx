
import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Tag, FolderTree, Calendar, User, CheckCircle } from 'lucide-react';

interface SearchFiltersProps {
  // You can add optional props here if needed in the future
}

export const SearchFilters = ({}: SearchFiltersProps) => {
  const agreementTypes = [
    { id: 'licensing', label: 'Licensing' },
    { id: 'legal', label: 'Legal' },
    { id: 'merchandise', label: 'Merchandise' },
    { id: 'digital', label: 'Digital' },
    { id: 'media', label: 'Media' },
    { id: 'contract', label: 'Contract' }
  ];
  
  const tags = [
    { id: 'sports', label: 'Sports' },
    { id: 'music', label: 'Music' },
    { id: 'film', label: 'Film' },
    { id: 'books', label: 'Books' },
    { id: 'toys', label: 'Toys' },
    { id: 'ip', label: 'IP' },
    { id: 'rights', label: 'Rights' },
    { id: 'distribution', label: 'Distribution' },
    { id: 'production', label: 'Production' }
  ];
  
  const statuses = [
    { id: 'active', label: 'Active' },
    { id: 'draft', label: 'Draft' },
    { id: 'review', label: 'In Review' },
    { id: 'expired', label: 'Expired' },
    { id: 'archived', label: 'Archived' }
  ];

  const timeframes = [
    { id: 'last7', label: 'Last 7 days' },
    { id: 'last30', label: 'Last 30 days' },
    { id: 'last90', label: 'Last 90 days' },
    { id: 'year', label: 'This year' },
    { id: 'custom', label: 'Custom range' }
  ];

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-medium mb-2 flex items-center">
          <Tag size={16} className="mr-2" /> Popular Tags
        </h3>
        <div className="flex flex-wrap gap-2">
          {tags.slice(0, 5).map((tag) => (
            <Badge key={tag.id} variant="outline" className="cursor-pointer hover:bg-gray-100">
              {tag.label}
            </Badge>
          ))}
        </div>
      </div>
      
      <Separator />
      
      <ScrollArea className="h-[calc(100vh-300px)]">
        <Accordion type="multiple" defaultValue={['type', 'tags', 'status']}>
          <AccordionItem value="type">
            <AccordionTrigger className="text-sm">
              <span className="flex items-center">
                <FolderTree size={16} className="mr-2" /> Agreement Type
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {agreementTypes.map((type) => (
                  <div key={type.id} className="flex items-center space-x-2">
                    <Checkbox id={`type-${type.id}`} />
                    <label
                      htmlFor={`type-${type.id}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {type.label}
                    </label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="tags">
            <AccordionTrigger className="text-sm">
              <span className="flex items-center">
                <Tag size={16} className="mr-2" /> Tags
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {tags.map((tag) => (
                  <div key={tag.id} className="flex items-center space-x-2">
                    <Checkbox id={`tag-${tag.id}`} />
                    <label
                      htmlFor={`tag-${tag.id}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {tag.label}
                    </label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="status">
            <AccordionTrigger className="text-sm">
              <span className="flex items-center">
                <CheckCircle size={16} className="mr-2" /> Status
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {statuses.map((status) => (
                  <div key={status.id} className="flex items-center space-x-2">
                    <Checkbox id={`status-${status.id}`} />
                    <label
                      htmlFor={`status-${status.id}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {status.label}
                    </label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="time">
            <AccordionTrigger className="text-sm">
              <span className="flex items-center">
                <Calendar size={16} className="mr-2" /> Time Period
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {timeframes.map((time) => (
                  <div key={time.id} className="flex items-center space-x-2">
                    <Checkbox id={`time-${time.id}`} />
                    <label
                      htmlFor={`time-${time.id}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {time.label}
                    </label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="access">
            <AccordionTrigger className="text-sm">
              <span className="flex items-center">
                <User size={16} className="mr-2" /> Access Level
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="access-private" />
                  <label
                    htmlFor="access-private"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Private
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="access-team" />
                  <label
                    htmlFor="access-team"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Team
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="access-public" />
                  <label
                    htmlFor="access-public"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Public
                  </label>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ScrollArea>
    </div>
  );
};
