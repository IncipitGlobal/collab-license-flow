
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
import { Badge } from '@/components/ui/badge';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import * as z from 'zod';
import { UseFormReturn } from 'react-hook-form';

// Define the form schema for payment terms
export const paymentTermsSchema = z.object({
  frequency: z.string().min(1, "Payment frequency is required"),
  paymentMethod: z.string().min(1, "Payment method is required"),
  paymentDueDays: z.coerce.number().min(1, "Payment due days is required"),
  lateFeePercentage: z.coerce.number().optional(),
  minimumPayment: z.coerce.number().optional(),
  reportingFormat: z.string().optional(),
  auditRights: z.boolean().optional(),
});

export type PaymentTermsFormValues = z.infer<typeof paymentTermsSchema>;

interface AgreementPaymentTermsProps {
  form: UseFormReturn<PaymentTermsFormValues>;
  onNext: () => void;
}

const AgreementPaymentTerms: React.FC<AgreementPaymentTermsProps> = ({ 
  form, 
  onNext 
}) => {
  return (
    <Form {...form}>
      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="frequency"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Payment Frequency <Badge variant="purple" className="ml-1">Required</Badge></FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment frequency" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="biannually">Bi-annually</SelectItem>
                    <SelectItem value="annually">Annually</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="paymentMethod"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Payment Method <Badge variant="purple" className="ml-1">Required</Badge></FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="ach">ACH/Direct Deposit</SelectItem>
                    <SelectItem value="wire">Wire Transfer</SelectItem>
                    <SelectItem value="check">Check</SelectItem>
                    <SelectItem value="crypto">Cryptocurrency</SelectItem>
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
            name="paymentDueDays"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Payment Due (Days) <Badge variant="purple" className="ml-1">Required</Badge></FormLabel>
                <FormControl>
                  <Input type="number" min={1} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lateFeePercentage"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Late Fee (%)</FormLabel>
                <FormControl>
                  <Input type="number" min={0} step={0.1} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="minimumPayment"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Minimum Payment Amount</FormLabel>
                <FormControl>
                  <Input type="number" min={0} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="reportingFormat"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Reporting Format</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select reporting format" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="pdf">PDF Report</SelectItem>
                    <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                    <SelectItem value="csv">CSV File</SelectItem>
                    <SelectItem value="api">API Access</SelectItem>
                    <SelectItem value="dashboard">Online Dashboard</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="auditRights"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center space-x-3 space-y-0">
              <FormControl>
                <input
                  type="checkbox"
                  checked={field.value}
                  onChange={field.onChange}
                  className="h-4 w-4 rounded border-gray-300"
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>Include audit rights</FormLabel>
                <p className="text-muted-foreground text-sm">
                  Allow audit of sales/usage records
                </p>
              </div>
            </FormItem>
          )}
        />
      </form>
      <div className="flex justify-end mt-6">
        <Button onClick={onNext} className="flex items-center">
          Next <ChevronRight size={16} className="ml-1" />
        </Button>
      </div>
    </Form>
  );
};

export default AgreementPaymentTerms;
