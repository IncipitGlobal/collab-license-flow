
import React from 'react';
import { AgreementData } from '@/pages/RoyaltySmartBuilder';
import { 
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { 
  Plus, 
  UserCircle,
  Users,
  Trash
} from 'lucide-react';
import { toast } from 'sonner';

const partiesSchema = z.object({
  licensor: z.object({
    legalName: z.string().min(1, "Legal name is required"),
    businessAddress: z.string().min(1, "Business address is required"),
    registrationDetails: z.string().optional(),
    taxId: z.string().optional(),
    authorizedSignatory: z.string().optional(),
    contactInfo: z.string().optional(),
    bankingDetails: z.string().optional(),
  }),
  licensee: z.object({
    legalName: z.string().min(1, "Legal name is required"),
    businessAddress: z.string().min(1, "Business address is required"),
    registrationDetails: z.string().optional(),
    taxId: z.string().optional(),
    authorizedSignatory: z.string().optional(),
    contactInfo: z.string().optional(),
    financialReferences: z.string().optional(),
  }).optional(),
  additionalParties: z.array(
    z.object({
      name: z.string(),
      role: z.string(),
      contactInfo: z.string(),
    })
  ).optional(),
});

interface PartiesIdentificationProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const PartiesIdentification = ({ data, updateData, onComplete }: PartiesIdentificationProps) => {
  const form = useForm<z.infer<typeof partiesSchema>>({
    resolver: zodResolver(partiesSchema),
    defaultValues: {
      licensor: data.licensor || {
        legalName: '',
        businessAddress: '',
        registrationDetails: '',
        taxId: '',
        authorizedSignatory: '',
        contactInfo: '',
        bankingDetails: '',
      },
      licensee: data.licensee || {
        legalName: '',
        businessAddress: '',
        registrationDetails: '',
        taxId: '',
        authorizedSignatory: '',
        contactInfo: '',
        financialReferences: '',
      },
      additionalParties: data.additionalParties || [],
    },
  });

  const onSubmit = (values: z.infer<typeof partiesSchema>) => {
    updateData(values);
    onComplete();
    toast.success("Party information saved successfully");
  };

  const addAdditionalParty = () => {
    const currentParties = form.getValues('additionalParties') || [];
    form.setValue('additionalParties', [
      ...currentParties,
      { name: '', role: '', contactInfo: '' }
    ]);
  };

  const removeAdditionalParty = (index: number) => {
    const currentParties = form.getValues('additionalParties') || [];
    form.setValue('additionalParties', 
      currentParties.filter((_, i) => i !== index)
    );
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {/* Licensor Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <UserCircle className="mr-2 h-5 w-5" />
              Licensor Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="licensor.legalName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Legal Name</FormLabel>
                    <FormDescription>Full registered business name</FormDescription>
                    <FormControl>
                      <Input placeholder="Acme Corporation" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="licensor.businessAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Business Address</FormLabel>
                    <FormDescription>Primary place of business</FormDescription>
                    <FormControl>
                      <Input placeholder="123 Main St, City, State, ZIP" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="licensor.registrationDetails"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Business Registration</FormLabel>
                    <FormDescription>Registration number and jurisdiction</FormDescription>
                    <FormControl>
                      <Input placeholder="Reg #12345, Delaware" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="licensor.taxId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tax Identification</FormLabel>
                    <FormDescription>Federal and state tax IDs</FormDescription>
                    <FormControl>
                      <Input placeholder="EIN: 12-3456789" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="licensor.authorizedSignatory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Authorized Signatory</FormLabel>
                    <FormDescription>Name and title of signing authority</FormDescription>
                    <FormControl>
                      <Input placeholder="Jane Doe, CEO" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="licensor.contactInfo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Information</FormLabel>
                    <FormDescription>Email, phone for communications</FormDescription>
                    <FormControl>
                      <Input placeholder="contact@acme.com, (555) 123-4567" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="licensor.bankingDetails"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Banking Details</FormLabel>
                  <FormDescription>Payment processing information</FormDescription>
                  <FormControl>
                    <Textarea 
                      placeholder="Bank name, account number, routing information" 
                      {...field} 
                      rows={3}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {/* Licensee Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="mr-2 h-5 w-5" />
              Licensee Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="licensee.legalName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Legal Name</FormLabel>
                    <FormDescription>Full registered business name</FormDescription>
                    <FormControl>
                      <Input placeholder="Partner LLC" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="licensee.businessAddress"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Business Address</FormLabel>
                    <FormDescription>Primary place of business</FormDescription>
                    <FormControl>
                      <Input placeholder="456 Market St, City, State, ZIP" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="licensee.registrationDetails"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Business Registration</FormLabel>
                    <FormDescription>Registration number and jurisdiction</FormDescription>
                    <FormControl>
                      <Input placeholder="Reg #67890, California" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="licensee.taxId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tax Identification</FormLabel>
                    <FormDescription>Federal and state tax IDs</FormDescription>
                    <FormControl>
                      <Input placeholder="EIN: 98-7654321" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="licensee.authorizedSignatory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Authorized Signatory</FormLabel>
                    <FormDescription>Name and title of signing authority</FormDescription>
                    <FormControl>
                      <Input placeholder="John Smith, COO" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="licensee.contactInfo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Information</FormLabel>
                    <FormDescription>Email, phone for communications</FormDescription>
                    <FormControl>
                      <Input placeholder="partner@example.com, (555) 987-6543" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="licensee.financialReferences"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Financial References</FormLabel>
                  <FormDescription>Credit information if applicable</FormDescription>
                  <FormControl>
                    <Textarea 
                      placeholder="Credit rating, business references, etc." 
                      {...field} 
                      rows={3}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {/* Additional Parties */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center">
                <Users className="mr-2 h-5 w-5" />
                Additional Parties
              </span>
              <Button 
                type="button" 
                variant="outline" 
                size="sm"
                onClick={addAdditionalParty}
              >
                <Plus size={16} className="mr-1" />
                Add Party
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {form.watch('additionalParties')?.map((_, index) => (
              <div key={index} className="border rounded-lg p-4 mb-4">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-medium">Additional Party #{index + 1}</h4>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeAdditionalParty(index)}
                  >
                    <Trash size={16} className="text-destructive" />
                  </Button>
                </div>
                
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name={`additionalParties.${index}.name`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Party Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Third Party Inc." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name={`additionalParties.${index}.role`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Role</FormLabel>
                        <FormControl>
                          <Input placeholder="Sub-licensee, Distributor, etc." {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name={`additionalParties.${index}.contactInfo`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Contact Information</FormLabel>
                        <FormControl>
                          <Input placeholder="Email, phone, address" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            ))}
            
            {(!form.watch('additionalParties') || form.watch('additionalParties').length === 0) && (
              <div className="text-center p-6 border border-dashed rounded-lg">
                <p className="text-muted-foreground mb-2">No additional parties added</p>
                <Button 
                  type="button"
                  variant="outline"
                  onClick={addAdditionalParty}
                >
                  <Plus size={16} className="mr-1" />
                  Add Additional Party
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit">
            Save and Continue
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default PartiesIdentification;
