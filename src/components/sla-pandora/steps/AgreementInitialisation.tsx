import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, FileText, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { PANDORAData } from '@/hooks/usePANDORAData';

interface AgreementInitialisationProps {
  data: PANDORAData;
  updateData: (data: Partial<PANDORAData>) => void;
}

export const AgreementInitialisation: React.FC<AgreementInitialisationProps> = ({ data, updateData }) => {
  const [effectiveDate, setEffectiveDate] = React.useState<Date>();
  const [terminationDate, setTerminationDate] = React.useState<Date>();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Basic Agreement Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="agreement-type">Agreement Type</Label>
              <Select 
                value={data.agreementType || ''} 
                onValueChange={(value: any) => updateData({ agreementType: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select agreement type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard License</SelectItem>
                  <SelectItem value="exclusive">Exclusive License</SelectItem>
                  <SelectItem value="sub-license">Sub-License</SelectItem>
                  <SelectItem value="distribution">Distribution Agreement</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="agreement-title">Agreement Title</Label>
              <Input
                id="agreement-title"
                placeholder="Enter agreement title"
                value={data.agreementTitle || ''}
                onChange={(e) => updateData({ agreementTitle: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Effective Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !effectiveDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {effectiveDate ? format(effectiveDate, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={effectiveDate}
                    onSelect={(date) => {
                      setEffectiveDate(date);
                      updateData({ effectiveDate: date?.toISOString() });
                    }}
                    initialFocus
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label>Termination Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !terminationDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {terminationDate ? format(terminationDate, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={terminationDate}
                    onSelect={(date) => {
                      setTerminationDate(date);
                      updateData({ terminationDate: date?.toISOString() });
                    }}
                    initialFocus
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="licensing-description">Licensing Description</Label>
            <Textarea
              id="licensing-description"
              placeholder="Describe the licensing arrangement and scope..."
              value={data.licensingDescription || ''}
              onChange={(e) => updateData({ licensingDescription: e.target.value })}
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      {data.agreementTitle && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-blue-900">Agreement Initialized</span>
            </div>
            <p className="text-sm text-blue-700 mt-1">
              {data.agreementTitle} - {data.agreementType} ready for configuration
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
