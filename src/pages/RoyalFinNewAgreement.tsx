import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import {
  BookOpen,
  Calendar as CalendarIcon,
  Check,
  ChevronRight,
  FileText,
  Info,
  Plus,
  Search,
  Settings,
  User,
  Edit,
  AlertTriangle,
  ArrowLeft,
  Save,
  Users,
  Calculator,
  CalendarDays,
} from 'lucide-react';

const RoyalFinNewAgreement = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeStep, setActiveStep] = useState(1);
  const [agreementType, setAgreementType] = useState('');
  const [isAdvancedOption, setIsAdvancedOption] = useState(false);

  const handleNext = () => {
    if (activeStep < 5) {
      setActiveStep(activeStep + 1);
      window.scrollTo(0, 0);
    } else {
      // Final step - handle submission
      toast({
        title: "Agreement Created",
        description: "Your royalty agreement has been created successfully!"
      });
      navigate('/royalfin/royalty');
    }
  };

  const handlePrevious = () => {
    if (activeStep > 1) {
      setActiveStep(activeStep - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleSaveDraft = () => {
    toast({
      title: "Draft Saved",
      description: "Your agreement draft has been saved successfully."
    });
  };

  const renderStepIndicator = () => {
    return (
      <div className="mb-8">
        <div className="flex justify-between items-center">
          {[1, 2, 3, 4, 5].map((step) => (
            <React.Fragment key={step}>
              <div 
                className={`flex flex-col items-center ${step < activeStep ? 'text-brand-purple' : step === activeStep ? 'text-brand-dark-purple' : 'text-gray-400'}`}
              >
                <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                  step < activeStep 
                    ? 'bg-brand-purple text-white' 
                    : step === activeStep 
                    ? 'bg-brand-dark-purple text-white border-2 border-brand-dark-purple' 
                    : 'bg-gray-100 border-2 border-gray-200 text-gray-400'
                }`}>
                  {step < activeStep ? <Check size={18} /> : step}
                </div>
                <span className="mt-2 text-xs font-medium">
                  {step === 1 && "Basic Info"}
                  {step === 2 && "Parties"}
                  {step === 3 && "Royalty Terms"}
                  {step === 4 && "Payment Schedule"}
                  {step === 5 && "Review"}
                </span>
              </div>
              {step < 5 && (
                <div className={`h-1 flex-1 mx-2 ${step < activeStep ? 'bg-brand-purple' : 'bg-gray-200'}`}></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <Button 
            variant="ghost" 
            size="sm" 
            className="mr-4" 
            onClick={() => navigate('/royalfin')}
          >
            <ArrowLeft size={18} />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">New Royalty Agreement</h1>
            <p className="text-gray-500">Create and configure royalty structure</p>
          </div>
        </div>
        <div className="space-x-2">
          <Button variant="outline" onClick={handleSaveDraft}>
            <Save size={18} className="mr-2" />
            Save Draft
          </Button>
        </div>
      </div>

      {renderStepIndicator()}
      
      <Card className="mb-6">
        {activeStep === 1 && (
          <>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>
                Provide the fundamental details of the royalty agreement
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <FormItem>
                  <FormLabel>Agreement Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter agreement name" />
                  </FormControl>
                  <FormDescription>
                    Provide a descriptive name for this royalty agreement
                  </FormDescription>
                </FormItem>
                
                <FormItem>
                  <FormLabel>Agreement Type</FormLabel>
                  <Select defaultValue={agreementType} onValueChange={setAgreementType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select agreement type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">Percentage-based Royalty</SelectItem>
                      <SelectItem value="tiered">Tiered Royalty</SelectItem>
                      <SelectItem value="minimum-guarantee">Minimum Guarantee</SelectItem>
                      <SelectItem value="revenue-share">Revenue Share</SelectItem>
                      <SelectItem value="fixed-fee">Fixed Fee</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    Select the type of royalty structure for this agreement
                  </FormDescription>
                </FormItem>
                
                <div className="grid grid-cols-2 gap-4">
                  <FormItem>
                    <FormLabel>Start Date</FormLabel>
                    <FormControl>
                      <Input type="date" />
                    </FormControl>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>End Date</FormLabel>
                    <FormControl>
                      <Input type="date" />
                    </FormControl>
                  </FormItem>
                </div>
                
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Enter a description of the agreement"
                      rows={3}
                    />
                  </FormControl>
                </FormItem>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Advanced Options</h3>
                    <p className="text-sm text-gray-500">Configure additional terms and settings</p>
                  </div>
                  <Switch 
                    checked={isAdvancedOption} 
                    onCheckedChange={setIsAdvancedOption}
                  />
                </div>
                
                {isAdvancedOption && (
                  <div className="space-y-4 border-l-4 border-brand-purple pl-4 py-2">
                    <FormItem>
                      <FormLabel>Reference Number</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter reference number" />
                      </FormControl>
                    </FormItem>
                    
                    <FormItem>
                      <FormLabel>Territory</FormLabel>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select territory" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="worldwide">Worldwide</SelectItem>
                          <SelectItem value="regional">Regional</SelectItem>
                          <SelectItem value="country">Country-specific</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                    
                    <FormItem>
                      <FormLabel>Auto-renewal</FormLabel>
                      <div className="flex items-center space-x-2">
                        <Switch id="auto-renewal" />
                        <label
                          htmlFor="auto-renewal"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          Enable auto-renewal
                        </label>
                      </div>
                    </FormItem>
                  </div>
                )}
              </div>
            </CardContent>
          </>
        )}
        
        {activeStep === 2 && (
          <>
            <CardHeader>
              <CardTitle>Parties & Stakeholders</CardTitle>
              <CardDescription>
                Define all parties involved in the royalty agreement
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Card className="border-2 border-dashed border-gray-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Licensor</CardTitle>
                  <CardDescription>
                    The entity granting rights and receiving royalty payments
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <FormItem>
                      <FormLabel>Licensor Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter licensor name" />
                      </FormControl>
                    </FormItem>
                    <div className="grid grid-cols-2 gap-4">
                      <FormItem>
                        <FormLabel>Contact Person</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter contact name" />
                        </FormControl>
                      </FormItem>
                      <FormItem>
                        <FormLabel>Contact Email</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter contact email" type="email" />
                        </FormControl>
                      </FormItem>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-dashed border-gray-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Licensee</CardTitle>
                  <CardDescription>
                    The entity acquiring rights and making royalty payments
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <FormItem>
                      <FormLabel>Licensee Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter licensee name" />
                      </FormControl>
                    </FormItem>
                    <div className="grid grid-cols-2 gap-4">
                      <FormItem>
                        <FormLabel>Contact Person</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter contact name" />
                        </FormControl>
                      </FormItem>
                      <FormItem>
                        <FormLabel>Contact Email</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter contact email" type="email" />
                        </FormControl>
                      </FormItem>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <div>
                <Button variant="outline" className="w-full justify-center">
                  <Plus size={18} className="mr-2" />
                  Add Additional Party
                </Button>
              </div>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Revenue Split</CardTitle>
                  <CardDescription>
                    Define how royalties will be distributed among multiple parties (if applicable)
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-2 mb-4">
                    <Switch id="enable-split" />
                    <label
                      htmlFor="enable-split"
                      className="text-sm font-medium leading-none"
                    >
                      Enable multi-party split
                    </label>
                  </div>
                  
                  <Button variant="outline" disabled className="w-full justify-center">
                    <Users size={18} className="mr-2" />
                    Configure Revenue Split
                  </Button>
                </CardContent>
              </Card>
            </CardContent>
          </>
        )}
        
        {activeStep === 3 && (
          <>
            <CardHeader>
              <CardTitle>Royalty Terms</CardTitle>
              <CardDescription>
                Define the royalty calculation structure
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {agreementType === 'percentage' && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Percentage-Based Royalty</CardTitle>
                    <CardDescription>
                      Fixed percentage of revenue or net sales
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FormItem>
                      <FormLabel>Base Rate (%)</FormLabel>
                      <FormControl>
                        <Input type="number" min="0" max="100" placeholder="Enter percentage" />
                      </FormControl>
                      <FormDescription>
                        Enter the fixed percentage rate for royalty calculations
                      </FormDescription>
                    </FormItem>
                    
                    <FormItem>
                      <FormLabel>Calculation Basis</FormLabel>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select calculation basis" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="gross">Gross Revenue</SelectItem>
                          <SelectItem value="net">Net Revenue</SelectItem>
                          <SelectItem value="wholesale">Wholesale Price</SelectItem>
                          <SelectItem value="retail">Retail Price</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        Define what the percentage is applied to
                      </FormDescription>
                    </FormItem>
                  </CardContent>
                </Card>
              )}
              
              {agreementType === 'tiered' && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Tiered Royalty Structure</CardTitle>
                    <CardDescription>
                      Different rates based on sales thresholds
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-4">
                      <div className="p-4 border rounded-md">
                        <h4 className="font-medium mb-2">Tier 1</h4>
                        <div className="grid grid-cols-3 gap-4">
                          <FormItem>
                            <FormLabel>From ($)</FormLabel>
                            <FormControl>
                              <Input type="number" value="0" disabled />
                            </FormControl>
                          </FormItem>
                          <FormItem>
                            <FormLabel>To ($)</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="Enter amount" />
                            </FormControl>
                          </FormItem>
                          <FormItem>
                            <FormLabel>Rate (%)</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="Enter percentage" />
                            </FormControl>
                          </FormItem>
                        </div>
                      </div>
                      
                      <div className="p-4 border rounded-md">
                        <h4 className="font-medium mb-2">Tier 2</h4>
                        <div className="grid grid-cols-3 gap-4">
                          <FormItem>
                            <FormLabel>From ($)</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="Auto-calculated" disabled />
                            </FormControl>
                          </FormItem>
                          <FormItem>
                            <FormLabel>To ($)</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="Enter amount" />
                            </FormControl>
                          </FormItem>
                          <FormItem>
                            <FormLabel>Rate (%)</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="Enter percentage" />
                            </FormControl>
                          </FormItem>
                        </div>
                      </div>
                    </div>
                    
                    <Button variant="outline" className="w-full">
                      <Plus size={16} className="mr-2" />
                      Add Tier
                    </Button>
                  </CardContent>
                </Card>
              )}
              
              {agreementType === 'minimum-guarantee' && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Minimum Guarantee</CardTitle>
                    <CardDescription>
                      Fixed payment plus percentage-based royalty
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FormItem>
                      <FormLabel>Minimum Guarantee Amount ($)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="Enter amount" />
                      </FormControl>
                      <FormDescription>
                        The guaranteed minimum payment amount
                      </FormDescription>
                    </FormItem>
                    
                    <FormItem>
                      <FormLabel>Base Royalty Rate (%)</FormLabel>
                      <FormControl>
                        <Input type="number" min="0" max="100" placeholder="Enter percentage" />
                      </FormControl>
                      <FormDescription>
                        Percentage rate after minimum guarantee is recouped
                      </FormDescription>
                    </FormItem>
                    
                    <FormItem>
                      <FormLabel>Recoupment Method</FormLabel>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select recoupment method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="full">100% Recoupment</SelectItem>
                          <SelectItem value="partial">Partial Recoupment</SelectItem>
                          <SelectItem value="none">Non-recoupable</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        How the minimum guarantee is recouped from royalties
                      </FormDescription>
                    </FormItem>
                  </CardContent>
                </Card>
              )}
              
              {(!agreementType || agreementType === '') && (
                <div className="text-center py-8">
                  <Settings className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium">Please Select an Agreement Type</h3>
                  <p className="text-gray-500 mt-2">
                    Return to the first step to select a royalty agreement type
                  </p>
                  <Button 
                    className="mt-4 bg-brand-purple hover:bg-brand-dark-purple"
                    onClick={() => setActiveStep(1)}
                  >
                    Go to Agreement Type
                  </Button>
                </div>
              )}
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <Calculator size={18} className="mr-2" />
                    Advanced Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormItem>
                    <div className="flex items-center justify-between">
                      <div>
                        <FormLabel>Deductions & Allowances</FormLabel>
                        <FormDescription>
                          Enable deductions from gross revenue before royalty calculation
                        </FormDescription>
                      </div>
                      <Switch />
                    </div>
                  </FormItem>
                  
                  <FormItem>
                    <div className="flex items-center justify-between">
                      <div>
                        <FormLabel>Escalation Clauses</FormLabel>
                        <FormDescription>
                          Automatically increase rates based on performance
                        </FormDescription>
                      </div>
                      <Switch />
                    </div>
                  </FormItem>
                  
                  <FormItem>
                    <div className="flex items-center justify-between">
                      <div>
                        <FormLabel>Advances</FormLabel>
                        <FormDescription>
                          Configure advance payments against future royalties
                        </FormDescription>
                      </div>
                      <Switch />
                    </div>
                  </FormItem>
                </CardContent>
              </Card>
            </CardContent>
          </>
        )}
        
        {activeStep === 4 && (
          <>
            <CardHeader>
              <CardTitle>Payment Schedule</CardTitle>
              <CardDescription>
                Define when and how royalty payments will be made
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormItem>
                <FormLabel>Payment Frequency</FormLabel>
                <Select defaultValue="quarterly">
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="semi-annual">Semi-Annual</SelectItem>
                    <SelectItem value="annual">Annual</SelectItem>
                    <SelectItem value="custom">Custom Schedule</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription>
                  How often royalty payments will be calculated and paid
                </FormDescription>
              </FormItem>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Payment Dates</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="quarterly">
                    <TabsList>
                      <TabsTrigger value="monthly">Monthly</TabsTrigger>
                      <TabsTrigger value="quarterly">Quarterly</TabsTrigger>
                      <TabsTrigger value="custom">Custom</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="quarterly" className="pt-4">
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <FormItem>
                            <FormLabel>Q1 Payment Due</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="Days after quarter end" defaultValue="45" />
                            </FormControl>
                            <FormDescription>April 15</FormDescription>
                          </FormItem>
                          <FormItem>
                            <FormLabel>Q2 Payment Due</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="Days after quarter end" defaultValue="45" />
                            </FormControl>
                            <FormDescription>July 15</FormDescription>
                          </FormItem>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <FormItem>
                            <FormLabel>Q3 Payment Due</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="Days after quarter end" defaultValue="45" />
                            </FormControl>
                            <FormDescription>October 15</FormDescription>
                          </FormItem>
                          <FormItem>
                            <FormLabel>Q4 Payment Due</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="Days after quarter end" defaultValue="45" />
                            </FormControl>
                            <FormDescription>January 15</FormDescription>
                          </FormItem>
                        </div>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="monthly" className="pt-4">
                      <FormItem>
                        <FormLabel>Monthly Due Date</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="Days after month end" defaultValue="30" />
                        </FormControl>
                        <FormDescription>
                          Number of days after month-end when payment is due
                        </FormDescription>
                      </FormItem>
                    </TabsContent>
                    
                    <TabsContent value="custom" className="pt-4">
                      <div className="p-6 text-center border rounded-md bg-gray-50">
                        <CalendarDays className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                        <h4 className="font-medium">Custom Schedule Builder</h4>
                        <p className="text-sm text-gray-500 mb-3">
                          Create a custom payment schedule for this agreement
                        </p>
                        <Button variant="outline" disabled>
                          Configure Custom Schedule
                        </Button>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Statement & Payment Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormItem>
                    <FormLabel>Statement Generation</FormLabel>
                    <Select defaultValue="auto">
                      <SelectTrigger>
                        <SelectValue placeholder="Statement generation" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="auto">Automatic</SelectItem>
                        <SelectItem value="manual">Manual</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      How royalty statements will be generated
                    </FormDescription>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Payment Method</FormLabel>
                    <Select defaultValue="wire">
                      <SelectTrigger>
                        <SelectValue placeholder="Select payment method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="wire">Wire Transfer</SelectItem>
                        <SelectItem value="ach">ACH</SelectItem>
                        <SelectItem value="check">Check</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Currency</FormLabel>
                    <Select defaultValue="usd">
                      <SelectTrigger>
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="usd">USD</SelectItem>
                        <SelectItem value="eur">EUR</SelectItem>
                        <SelectItem value="gbp">GBP</SelectItem>
                        <SelectItem value="cad">CAD</SelectItem>
                        <SelectItem value="jpy">JPY</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                </CardContent>
              </Card>
              
              <FormItem>
                <div className="flex items-center justify-between">
                  <div>
                    <FormLabel>Payment Notification</FormLabel>
                    <FormDescription>
                      Send email notifications when payments are processed
                    </FormDescription>
                  </div>
                  <Switch defaultChecked />
                </div>
              </FormItem>
            </CardContent>
          </>
        )}
        
        {activeStep === 5 && (
          <>
            <CardHeader>
              <CardTitle>Review & Confirm</CardTitle>
              <CardDescription>
                Verify all details before creating the royalty agreement
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <Card className="bg-gray-50">
                  <CardHeader>
                    <CardTitle className="text-lg">Agreement Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="text-gray-500">Agreement Name:</div>
                        <div className="font-medium">Sports Apparel Licensing</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="text-gray-500">Agreement Type:</div>
                        <div className="font-medium">Percentage-based Royalty</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="text-gray-500">Effective Dates:</div>
                        <div className="font-medium">Jun 1, 2025 - May 31, 2028</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="text-gray-500">Licensor:</div>
                        <div className="font-medium">Your Company Inc.</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="text-gray-500">Licensee:</div>
                        <div className="font-medium">Sports Brand Corp.</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gray-50">
                  <CardHeader>
                    <CardTitle className="text-lg">Royalty Terms</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="text-gray-500">Royalty Rate:</div>
                        <div className="font-medium">8%</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="text-gray-500">Calculation Basis:</div>
                        <div className="font-medium">Net Revenue</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="text-gray-500">Additional Terms:</div>
                        <div className="font-medium">Deductions for returns and discounts</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gray-50">
                  <CardHeader>
                    <CardTitle className="text-lg">Payment Schedule</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="text-gray-500">Frequency:</div>
                        <div className="font-medium">Quarterly</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="text-gray-500">Payment Due:</div>
                        <div className="font-medium">45 days after quarter end</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="text-gray-500">Payment Method:</div>
                        <div className="font-medium">Wire Transfer</div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="text-gray-500">Currency:</div>
                        <div className="font-medium">USD</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-md">
                  <h3 className="flex items-center text-amber-800 font-medium">
                    <AlertTriangle className="h-5 w-5 mr-2 text-amber-600" />
                    Please Review Carefully
                  </h3>
                  <p className="mt-1 text-amber-800">
                    Verify all details before finalizing the agreement. Once created, changes may require amendments.
                  </p>
                </div>
              </div>
            </CardContent>
          </>
        )}
        
        <CardFooter className="flex justify-between">
          <Button 
            variant="outline" 
            onClick={handlePrevious}
            disabled={activeStep === 1}
          >
            Previous
          </Button>
          <Button 
            className="bg-brand-purple hover:bg-brand-dark-purple"
            onClick={handleNext}
          >
            {activeStep === 5 ? 'Create Agreement' : 'Next'}
            {activeStep !== 5 && <ChevronRight size={16} className="ml-1" />}
          </Button>
        </CardFooter>
      </Card>
    </Layout>
  );
};

export default RoyalFinNewAgreement;
