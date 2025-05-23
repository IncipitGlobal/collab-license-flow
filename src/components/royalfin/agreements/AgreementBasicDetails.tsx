
import React from 'react';
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import * as z from 'zod';
import { UseFormReturn } from 'react-hook-form';

// Define the form schema for basic details
export const basicDetailsSchema = z.object({
  title: z.string().min(1, "Title is required"),
  agreementType: z.string().min(1, "Agreement type is required"),
  effectiveDate: z.string().min(1, "Effective date is required"),
  expirationDate: z.string().optional(),
  summary: z.string().optional(),
  productDescription: z.string().optional(),
  territories: z.string().optional(),
});

export type BasicDetailsFormValues = z.infer<typeof basicDetailsSchema>;

interface AgreementBasicDetailsProps {
  form: UseFormReturn<BasicDetailsFormValues>;
  onNext: () => void;
}

const AgreementBasicDetails = ({ form, onNext }: AgreementBasicDetailsProps) => {
  return (
    <Form {...form}>
      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Agreement Title <Badge variant="purple" className="ml-1">Required</Badge></FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Music Royalty Agreement" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="agreementType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Agreement Type <Badge variant="purple" className="ml-1">Required</Badge></FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select agreement type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="standard">Standard Royalty</SelectItem>
                    <SelectItem value="publishing">Publishing</SelectItem>
                    <SelectItem value="licensing">Licensing</SelectItem>
                    <SelectItem value="distribution">Distribution</SelectItem>
                    <SelectItem value="franchise">Franchise</SelectItem>
                    <SelectItem value="patent">Patent</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="effectiveDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Effective Date <Badge variant="purple" className="ml-1">Required</Badge></FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="expirationDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Expiration Date</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="summary"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Summary</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Brief description of the agreement"
                  className="min-h-24"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="productDescription"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Product/IP Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe the product or IP covered"
                    className="min-h-24"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="territories"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Territories</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Geographic regions where agreement applies"
                    className="min-h-24"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </form>
      <div className="flex justify-end mt-6">
        <Button onClick={onNext} className="flex items-center">
          Next <ChevronRight size={16} className="ml-1" />
        </Button>
      </div>
    </Form>
  );
};

export default AgreementBasicDetails;
