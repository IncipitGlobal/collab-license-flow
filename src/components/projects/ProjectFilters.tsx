 import React, { useState } from 'react';
 import { Button } from '@/components/ui/button';
 import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
 import { Calendar } from '@/components/ui/calendar';
 import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
 import { Label } from '@/components/ui/label';
 import { Badge } from '@/components/ui/badge';
 import { Filter, X, Calendar as CalendarIcon } from 'lucide-react';
 import { format } from 'date-fns';
 import { cn } from '@/lib/utils';
 
 export interface ProjectFilters {
   status: string;
   projectType: string;
   dateFrom: Date | undefined;
   dateTo: Date | undefined;
 }
 
 interface ProjectFiltersProps {
   filters: ProjectFilters;
   onFiltersChange: (filters: ProjectFilters) => void;
   onClear: () => void;
 }
 
 const ProjectFiltersComponent = ({ filters, onFiltersChange, onClear }: ProjectFiltersProps) => {
   const [isOpen, setIsOpen] = useState(false);
   
   const activeFilterCount = [
     filters.status,
     filters.projectType,
     filters.dateFrom,
     filters.dateTo
   ].filter(Boolean).length;
 
   const handleStatusChange = (value: string) => {
     onFiltersChange({ ...filters, status: value === 'all' ? '' : value });
   };
 
   const handleTypeChange = (value: string) => {
     onFiltersChange({ ...filters, projectType: value === 'all' ? '' : value });
   };
 
   const handleDateFromChange = (date: Date | undefined) => {
     onFiltersChange({ ...filters, dateFrom: date });
   };
 
   const handleDateToChange = (date: Date | undefined) => {
     onFiltersChange({ ...filters, dateTo: date });
   };
 
   return (
     <Popover open={isOpen} onOpenChange={setIsOpen}>
       <PopoverTrigger asChild>
         <Button variant="outline" className="flex items-center gap-2">
           <Filter size={16} />
           Filter
           {activeFilterCount > 0 && (
             <Badge variant="secondary" className="ml-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
               {activeFilterCount}
             </Badge>
           )}
         </Button>
       </PopoverTrigger>
       <PopoverContent className="w-80" align="end">
         <div className="space-y-4">
           <div className="flex items-center justify-between">
             <h4 className="font-medium">Filter Projects</h4>
             {activeFilterCount > 0 && (
               <Button variant="ghost" size="sm" onClick={onClear} className="h-8 px-2 text-muted-foreground">
                 <X size={14} className="mr-1" />
                 Clear all
               </Button>
             )}
           </div>
           
           <div className="space-y-2">
             <Label>Status</Label>
             <Select value={filters.status || 'all'} onValueChange={handleStatusChange}>
               <SelectTrigger>
                 <SelectValue placeholder="All statuses" />
               </SelectTrigger>
               <SelectContent>
                 <SelectItem value="all">All Statuses</SelectItem>
                 <SelectItem value="planning">Planning</SelectItem>
                 <SelectItem value="in_progress">In Progress</SelectItem>
                 <SelectItem value="review">Review</SelectItem>
                 <SelectItem value="completed">Completed</SelectItem>
                 <SelectItem value="on_hold">On Hold</SelectItem>
               </SelectContent>
             </Select>
           </div>
 
           <div className="space-y-2">
             <Label>Project Type</Label>
             <Select value={filters.projectType || 'all'} onValueChange={handleTypeChange}>
               <SelectTrigger>
                 <SelectValue placeholder="All types" />
               </SelectTrigger>
               <SelectContent>
                 <SelectItem value="all">All Types</SelectItem>
                 <SelectItem value="licensing">Licensing</SelectItem>
                 <SelectItem value="merchandise">Merchandise</SelectItem>
                 <SelectItem value="co-brand">Co-Brand</SelectItem>
                 <SelectItem value="retail">Retail Event</SelectItem>
                 <SelectItem value="museum">Museum Exhibition</SelectItem>
                 <SelectItem value="tourism">Tourism Experience</SelectItem>
                 <SelectItem value="art">Art Installation</SelectItem>
                 <SelectItem value="publishing">Book Publishing</SelectItem>
               </SelectContent>
             </Select>
           </div>
 
           <div className="space-y-2">
             <Label>Date Range</Label>
             <div className="grid grid-cols-2 gap-2">
               <Popover>
                 <PopoverTrigger asChild>
                   <Button
                     variant="outline"
                     className={cn(
                       "justify-start text-left font-normal text-sm",
                       !filters.dateFrom && "text-muted-foreground"
                     )}
                   >
                     <CalendarIcon className="mr-1 h-3 w-3" />
                     {filters.dateFrom ? format(filters.dateFrom, "MMM d") : "From"}
                   </Button>
                 </PopoverTrigger>
                 <PopoverContent className="w-auto p-0" align="start">
                   <Calendar
                     mode="single"
                     selected={filters.dateFrom}
                     onSelect={handleDateFromChange}
                     initialFocus
                   />
                 </PopoverContent>
               </Popover>
 
               <Popover>
                 <PopoverTrigger asChild>
                   <Button
                     variant="outline"
                     className={cn(
                       "justify-start text-left font-normal text-sm",
                       !filters.dateTo && "text-muted-foreground"
                     )}
                   >
                     <CalendarIcon className="mr-1 h-3 w-3" />
                     {filters.dateTo ? format(filters.dateTo, "MMM d") : "To"}
                   </Button>
                 </PopoverTrigger>
                 <PopoverContent className="w-auto p-0" align="start">
                   <Calendar
                     mode="single"
                     selected={filters.dateTo}
                     onSelect={handleDateToChange}
                     disabled={(date) => filters.dateFrom ? date < filters.dateFrom : false}
                     initialFocus
                   />
                 </PopoverContent>
               </Popover>
             </div>
           </div>
 
           <Button className="w-full" onClick={() => setIsOpen(false)}>
             Apply Filters
           </Button>
         </div>
       </PopoverContent>
     </Popover>
   );
 };
 
 export default ProjectFiltersComponent;