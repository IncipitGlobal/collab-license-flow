
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from '@/components/ui/tabs';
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
import { Button } from '@/components/ui/button';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { 
  ChevronRight, 
  FileText, 
  Users, 
  Coins, 
  BarChart3, 
  Calendar, 
  Globe, 
  Plus, 
  Shield,
  DollarSign
} from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { AdditionalPartyForm, PartyData } from '@/components/royalfin/AdditionalPartyForm';
import { RoyaltyRateConfig, RoyaltyConfig } from '@/components/royalfin/RoyaltyRateConfig';
import { RevenueSplitConfig } from '@/components/royalfin/RevenueSplitConfig';

// Define the form schema for basic details
const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  agreementType: z.string().min(1, "Agreement type is required"),
  effectiveDate: z.string().min(1, "Effective date is required"),
  expirationDate: z.string().optional(),
  summary: z.string().optional(),
  productDescription: z.string().optional(),
  territories: z.string().optional(),
});

// Define the form schema for payment terms
const paymentTermsSchema = z.object({
  frequency: z.string().min(1, "Payment frequency is required"),
  paymentMethod: z.string().min(1, "Payment method is required"),
  paymentDueDays: z.coerce.number().min(1, "Payment due days is required"),
  lateFeePercentage: z.coerce.number().optional(),
  minimumPayment: z.coerce.number().optional(),
  reportingFormat: z.string().optional(),
  auditRights: z.boolean().optional(),
});

const RoyalFinNewAgreement = () => {
  const [activeTab, setActiveTab] = useState('basic');
  const [additionalPartyOpen, setAdditionalPartyOpen] = useState(false);
  const [parties, setParties] = useState<PartyData[]>([
    {
      id: 'primary',
      name: 'Incipit LLC',
      role: 'Licensor',
      email: 'contracts@incipit.co',
      taxId: '12-3456789',
      address: '123 Main St, San Francisco, CA 94103',
      revenueShare: 100
    }
  ]);
  
  const [royaltyConfig, setRoyaltyConfig] = useState<RoyaltyConfig>({
    type: 'fixed',
    fixedRate: 5,
    rateType: 'percentage',
    currency: 'USD',
    revenueBase: 'gross'
  });

  // Form for basic details
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      agreementType: 'standard',
      effectiveDate: new Date().toISOString().split('T')[0],
      expirationDate: '',
      summary: '',
      productDescription: '',
      territories: 'Worldwide',
    },
  });

  // Form for payment terms
  const paymentTermsForm = useForm<z.infer<typeof paymentTermsSchema>>({
    resolver: zodResolver(paymentTermsSchema),
    defaultValues: {
      frequency: 'quarterly',
      paymentMethod: 'ach',
      paymentDueDays: 30,
      lateFeePercentage: 1.5,
      minimumPayment: 100,
      reportingFormat: 'pdf',
      auditRights: true,
    },
  });

  const handleAddParty = (party: PartyData) => {
    setParties(current => {
      // Calculate remaining percentage
      const totalCurrentShare = current.reduce((total, p) => total + (p.revenueShare || 0), 0);
      const remainingShare = Math.max(0, 100 - totalCurrentShare);
      
      // If there's remaining share, assign it to the new party
      if (remainingShare > 0 && !party.revenueShare) {
        party.revenueShare = remainingShare;
      }
      
      return [...current, party];
    });
  };
  
  const handleRemoveParty = (id: string) => {
    // Don't allow removing the primary party
    if (id === 'primary') {
      toast.error("Cannot remove the primary party");
      return;
    }
    
    setParties(current => current.filter(party => party.id !== id));
  };
  
  const handleUpdateParties = (updatedParties: PartyData[]) => {
    setParties(updatedParties);
  };

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    const paymentData = paymentTermsForm.getValues();
    
    // Combine all data
    const agreementData = {
      ...data,
      ...paymentData,
      parties,
      royaltyConfig
    };
    
    console.log('Form submitted:', agreementData);
    toast.success('Agreement created successfully!');
    // In a real app, you would save this to your database
  };

  const handleNextTab = () => {
    switch (activeTab) {
      case 'basic':
        form.trigger();
        if (form.formState.isValid) {
          setActiveTab('parties');
        }
        break;
      case 'parties':
        setActiveTab('royalties');
        break;
      case 'royalties':
        setActiveTab('payment');
        break;
      case 'payment':
        paymentTermsForm.trigger();
        if (paymentTermsForm.formState.isValid) {
          setActiveTab('review');
        }
        break;
      default:
        break;
    }
  };

  return (
    <Layout>
      <div className="container mx-auto py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">Create Royalty Agreement</h1>
            <p className="text-muted-foreground">Build a comprehensive royalty agreement with all necessary terms</p>
          </div>
          <Button onClick={() => form.handleSubmit(onSubmit)()}>
            Create Agreement
          </Button>
        </div>

        <Card>
          <CardHeader className="border-b px-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid grid-cols-5 w-full">
                <TabsTrigger value="basic" className="flex items-center gap-2">
                  <FileText size={16} />
                  <span className="hidden sm:inline">Basic Details</span>
                </TabsTrigger>
                <TabsTrigger value="parties" className="flex items-center gap-2">
                  <Users size={16} />
                  <span className="hidden sm:inline">Parties</span>
                </TabsTrigger>
                <TabsTrigger value="royalties" className="flex items-center gap-2">
                  <Coins size={16} />
                  <span className="hidden sm:inline">Royalties</span>
                </TabsTrigger>
                <TabsTrigger value="payment" className="flex items-center gap-2">
                  <DollarSign size={16} />
                  <span className="hidden sm:inline">Payment Terms</span>
                </TabsTrigger>
                <TabsTrigger value="review" className="flex items-center gap-2">
                  <FileText size={16} />
                  <span className="hidden sm:inline">Review</span>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent className="p-6">
            <TabsContent value="basic">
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
              </Form>
              <div className="flex justify-end mt-6">
                <Button onClick={handleNextTab} className="flex items-center">
                  Next <ChevronRight size={16} className="ml-1" />
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="parties">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-medium">Parties Involved</h3>
                    <p className="text-sm text-muted-foreground">Add all parties involved in this royalty agreement</p>
                  </div>
                  <Button onClick={() => setAdditionalPartyOpen(true)} className="flex items-center">
                    <Plus size={16} className="mr-1" />
                    Add Additional Party
                  </Button>
                </div>
                
                <RevenueSplitConfig 
                  parties={parties}
                  onUpdateParties={handleUpdateParties}
                  onRemoveParty={handleRemoveParty}
                />

                <div className="flex justify-end mt-6">
                  <Button onClick={handleNextTab} className="flex items-center">
                    Next <ChevronRight size={16} className="ml-1" />
                  </Button>
                </div>
              </div>
              
              <AdditionalPartyForm 
                open={additionalPartyOpen} 
                onOpenChange={setAdditionalPartyOpen} 
                onAddParty={handleAddParty} 
              />
            </TabsContent>

            <TabsContent value="royalties">
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-medium">Royalty Configuration</h3>
                  <p className="text-sm text-muted-foreground">Define how royalties are calculated</p>
                </div>
                
                <RoyaltyRateConfig 
                  config={royaltyConfig} 
                  onChange={setRoyaltyConfig} 
                />
                
                <div className="flex justify-end">
                  <Button onClick={handleNextTab} className="flex items-center">
                    Next <ChevronRight size={16} className="ml-1" />
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="payment">
              <Form {...paymentTermsForm}>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={paymentTermsForm.control}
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
                      control={paymentTermsForm.control}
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
                      control={paymentTermsForm.control}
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
                      control={paymentTermsForm.control}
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
                      control={paymentTermsForm.control}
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
                      control={paymentTermsForm.control}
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
                    control={paymentTermsForm.control}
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
              </Form>
              <div className="flex justify-end mt-6">
                <Button onClick={handleNextTab} className="flex items-center">
                  Next <ChevronRight size={16} className="ml-1" />
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="review">
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-medium">Agreement Review</h3>
                  <p className="text-sm text-muted-foreground">Review your agreement details before finalizing</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <FileText size={18} className="mr-2" /> 
                        Basic Details
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium">Agreement Title</h4>
                        <p>{form.getValues().title || "Not specified"}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">Agreement Type</h4>
                        <p className="capitalize">{form.getValues().agreementType || "Not specified"}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-sm font-medium">Effective Date</h4>
                          <p>{form.getValues().effectiveDate || "Not specified"}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium">Expiration Date</h4>
                          <p>{form.getValues().expirationDate || "Not specified"}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Users size={18} className="mr-2" /> 
                        Parties
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {parties.map((party, index) => (
                        <div key={party.id} className="pb-3 border-b last:border-b-0 last:pb-0">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-medium">{party.name}</h4>
                            <Badge>{party.role}</Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">Revenue share: {party.revenueShare}%</p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Coins size={18} className="mr-2" /> 
                        Royalty Details
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium">Royalty Type</h4>
                        <p className="capitalize">{royaltyConfig.type}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">Revenue Base</h4>
                        <p className="capitalize">{royaltyConfig.revenueBase} Revenue</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">Rate Details</h4>
                        {royaltyConfig.type === 'fixed' ? (
                          <p>{royaltyConfig.fixedRate}{royaltyConfig.rateType === 'percentage' ? '%' : ` ${royaltyConfig.currency}`}</p>
                        ) : royaltyConfig.type === 'variable' ? (
                          <p>Variable rate with {royaltyConfig.tiers?.length || 0} tiers</p>
                        ) : (
                          <p>Performance-based with {royaltyConfig.milestones?.length || 0} milestones</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <DollarSign size={18} className="mr-2" /> 
                        Payment Terms
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-sm font-medium">Payment Frequency</h4>
                          <p className="capitalize">{paymentTermsForm.getValues().frequency}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium">Payment Method</h4>
                          <p className="capitalize">{paymentTermsForm.getValues().paymentMethod === 'ach' ? 'ACH/Direct Deposit' : paymentTermsForm.getValues().paymentMethod}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-sm font-medium">Payment Due</h4>
                          <p>{paymentTermsForm.getValues().paymentDueDays} days</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium">Late Fee</h4>
                          <p>{paymentTermsForm.getValues().lateFeePercentage}%</p>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">Minimum Payment</h4>
                        <p>${paymentTermsForm.getValues().minimumPayment}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">Audit Rights</h4>
                        <p>{paymentTermsForm.getValues().auditRights ? 'Included' : 'Not Included'}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex justify-end gap-4">
                  <Button variant="outline" onClick={() => setActiveTab('basic')}>Edit Details</Button>
                  <Button onClick={() => form.handleSubmit(onSubmit)()}>Create Agreement</Button>
                </div>
              </div>
            </TabsContent>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default RoyalFinNewAgreement;
