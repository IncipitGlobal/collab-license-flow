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
  Globe,
  Shield,
  FileCheck,
  Pencil,
  Receipt,
  LineChart,
  Download
} from 'lucide-react';

const RoyalFinNewAgreement = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeStep, setActiveStep] = useState(1);
  const [agreementType, setAgreementType] = useState('');
  const [isAdvancedOption, setIsAdvancedOption] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleNext = () => {
    if (activeStep < 7) {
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
  
  const handlePreview = () => {
    setShowPreview(true);
  };

  const renderStepIndicator = () => {
    return (
      <div className="mb-8">
        <div className="flex justify-between items-center">
          {[1, 2, 3, 4, 5, 6, 7].map((step) => (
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
                  {step === 3 && "Scope"}
                  {step === 4 && "Financial"}
                  {step === 5 && "Tracking"}
                  {step === 6 && "Legal"}
                  {step === 7 && "Review"}
                </span>
              </div>
              {step < 7 && (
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
          <Button variant="outline" onClick={handlePreview}>
            <FileText size={18} className="mr-2" />
            Preview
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
                    
                    {/* New fields for Licensor */}
                    <div className="grid grid-cols-2 gap-4">
                      <FormItem>
                        <FormLabel>Business Registration Number</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter registration number" />
                        </FormControl>
                      </FormItem>
                      <FormItem>
                        <FormLabel>Tax ID Number</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter tax ID" />
                        </FormControl>
                      </FormItem>
                    </div>
                    
                    <FormItem>
                      <FormLabel>Full Legal Address</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Enter complete legal address" rows={3} />
                      </FormControl>
                    </FormItem>
                    
                    <FormItem>
                      <FormLabel>Authorized Signatory</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter name of authorized signatory" />
                      </FormControl>
                    </FormItem>
                    
                    <FormItem>
                      <FormLabel>Signatory Role/Position</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter role or position (e.g. CEO, Director)" />
                      </FormControl>
                    </FormItem>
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
                    
                    {/* New fields for Licensee */}
                    <div className="grid grid-cols-2 gap-4">
                      <FormItem>
                        <FormLabel>Business Registration Number</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter registration number" />
                        </FormControl>
                      </FormItem>
                      <FormItem>
                        <FormLabel>Tax ID Number</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter tax ID" />
                        </FormControl>
                      </FormItem>
                    </div>
                    
                    <FormItem>
                      <FormLabel>Full Legal Address</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Enter complete legal address" rows={3} />
                      </FormControl>
                    </FormItem>
                    
                    <FormItem>
                      <FormLabel>Authorized Signatory</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter name of authorized signatory" />
                      </FormControl>
                    </FormItem>
                    
                    <FormItem>
                      <FormLabel>Signatory Role/Position</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter role or position (e.g. CEO, Director)" />
                      </FormControl>
                    </FormItem>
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
                  
                  <Button variant="outline" className="w-full justify-center">
                    <Users size={18} className="mr-2" />
                    Configure Revenue Split
                  </Button>
                </CardContent>
              </Card>
            </CardContent>
          </>
        )}
        
        {/* New Step 3: Scope and Subject Matter */}
        {activeStep === 3 && (
          <>
            <CardHeader>
              <CardTitle>Scope and Subject Matter</CardTitle>
              <CardDescription>
                Define what is covered by this royalty agreement
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Subject Matter</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormItem>
                    <FormLabel>Product/IP Description</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Enter detailed description of the product, service, or IP covered by this agreement" 
                        rows={4}
                      />
                    </FormControl>
                    <FormDescription>
                      Clearly describe what intellectual property or products are covered
                    </FormDescription>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Agreement Category</FormLabel>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="trademark">Trademark</SelectItem>
                        <SelectItem value="patent">Patent</SelectItem>
                        <SelectItem value="copyright">Copyright</SelectItem>
                        <SelectItem value="software">Software</SelectItem>
                        <SelectItem value="music">Music/Entertainment</SelectItem>
                        <SelectItem value="publishing">Publishing</SelectItem>
                        <SelectItem value="merchandise">Merchandise</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Territorial Scope</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormItem>
                    <FormLabel>Geographic Coverage</FormLabel>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select territory coverage" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="worldwide">Worldwide</SelectItem>
                        <SelectItem value="regional">Regional</SelectItem>
                        <SelectItem value="country">Single Country</SelectItem>
                        <SelectItem value="custom">Custom Territory</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Territory Details</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Specify countries, regions, or territories included"
                        rows={3} 
                      />
                    </FormControl>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Territory Exclusions</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Specify any excluded territories" 
                        rows={2}
                      />
                    </FormControl>
                  </FormItem>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Rights and Limitations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormItem>
                    <FormLabel>Rights Granted</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Specify all rights granted under this agreement" 
                        rows={3}
                      />
                    </FormControl>
                    <FormDescription>
                      Clearly define what rights are being licensed or transferred
                    </FormDescription>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Revenue Streams Included</FormLabel>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Switch id="stream-direct-sales" />
                        <label htmlFor="stream-direct-sales">Direct Sales</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="stream-sublicensing" />
                        <label htmlFor="stream-sublicensing">Sublicensing Revenue</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="stream-distribution" />
                        <label htmlFor="stream-distribution">Distribution Revenue</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="stream-digital" />
                        <label htmlFor="stream-digital">Digital/Online Revenue</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="stream-other" />
                        <label htmlFor="stream-other">Other Revenue Streams</label>
                      </div>
                    </div>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Exclusions and Limitations</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Specify any exclusions or limitations to the scope" 
                        rows={3}
                      />
                    </FormControl>
                  </FormItem>
                </CardContent>
              </Card>
            </CardContent>
          </>
        )}
        
        {/* Step 4: Financial Terms (formerly Step 3) */}
        {activeStep === 4 && (
          <>
            <CardHeader>
              <CardTitle>Financial Terms</CardTitle>
              <CardDescription>
                Define the royalty calculation structure and payment details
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
                // ... keep existing code for tiered royalty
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
                // ... keep existing code for minimum guarantee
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
                // ... keep existing code for no agreement type selected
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
              
              {/* New Currency and Payment Section */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Currency and Payment Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormItem>
                      <FormLabel>Currency</FormLabel>
                      <Select defaultValue="usd">
                        <SelectTrigger>
                          <SelectValue placeholder="Select currency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="usd">USD ($)</SelectItem>
                          <SelectItem value="eur">EUR (€)</SelectItem>
                          <SelectItem value="gbp">GBP (£)</SelectItem>
                          <SelectItem value="cad">CAD ($)</SelectItem>
                          <SelectItem value="jpy">JPY (¥)</SelectItem>
                          <SelectItem value="aud">AUD ($)</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                    
                    <FormItem>
                      <FormLabel>Exchange Rate Handling</FormLabel>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select handling method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fixed">Fixed Rate</SelectItem>
                          <SelectItem value="spot">Spot Rate on Payment Date</SelectItem>
                          <SelectItem value="average">Monthly Average</SelectItem>
                          <SelectItem value="specified">Specified Source</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormItem>
                  </div>
                  
                  <FormItem>
                    <FormLabel>Revenue Definition</FormLabel>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select revenue definition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gross">Gross Revenue (all income)</SelectItem>
                        <SelectItem value="net">Net Revenue (after specified deductions)</SelectItem>
                        <SelectItem value="custom">Custom Definition</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Deductible Expenses</FormLabel>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Switch id="deduct-returns" />
                        <label htmlFor="deduct-returns">Returns and Refunds</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="deduct-shipping" />
                        <label htmlFor="deduct-shipping">Shipping and Handling</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="deduct-taxes" />
                        <label htmlFor="deduct-taxes">Sales Taxes</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="deduct-discounts" />
                        <label htmlFor="deduct-discounts">Discounts and Promotions</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="deduct-marketing" />
                        <label htmlFor="deduct-marketing">Marketing Expenses</label>
                      </div>
                    </div>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Custom Deductions</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Describe any custom deductions allowed" 
                        rows={2}
                      />
                    </FormControl>
                  </FormItem>
                </CardContent>
              </Card>
              
              {/* Advanced Settings - keep existing code */}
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
        
        {/* New Step 5: Revenue Tracking and Reporting */}
        {activeStep === 5 && (
          <>
            <CardHeader>
              <CardTitle>Revenue Tracking & Reporting</CardTitle>
              <CardDescription>
                Define how revenue will be tracked and reported
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center">
                    <LineChart className="mr-2 h-5 w-5" />
                    Reporting Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormItem>
                    <FormLabel>Reporting Frequency</FormLabel>
                    <Select defaultValue="quarterly">
                      <SelectTrigger>
                        <SelectValue placeholder="Select reporting frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="semiannual">Semi-Annually</SelectItem>
                        <SelectItem value="annual">Annually</SelectItem>
                        <SelectItem value="custom">Custom Schedule</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      How often sales reports must be generated and submitted
                    </FormDescription>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Report Submission Deadline</FormLabel>
                    <div className="grid grid-cols-2 gap-4">
                      <Input type="number" placeholder="Number of days" />
                      <Select defaultValue="after-period">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="after-period">After Period End</SelectItem>
                          <SelectItem value="after-quarter">After Quarter End</SelectItem>
                          <SelectItem value="after-month">After Month End</SelectItem>
                          <SelectItem value="specific-date">On Specific Date</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Required Data Points</FormLabel>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Switch id="data-units" defaultChecked />
                        <label htmlFor="data-units">Units Sold</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="data-revenue" defaultChecked />
                        <label htmlFor="data-revenue">Revenue Generated</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="data-returns" defaultChecked />
                        <label htmlFor="data-returns">Returns & Adjustments</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="data-territory" defaultChecked />
                        <label htmlFor="data-territory">Territory Breakdown</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="data-channel" defaultChecked />
                        <label htmlFor="data-channel">Sales Channel/Distribution Method</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="data-deductions" />
                        <label htmlFor="data-deductions">Deduction Details</label>
                      </div>
                    </div>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Report Format</FormLabel>
                    <Select defaultValue="excel">
                      <SelectTrigger>
                        <SelectValue placeholder="Select report format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="excel">Microsoft Excel</SelectItem>
                        <SelectItem value="csv">CSV</SelectItem>
                        <SelectItem value="pdf">PDF</SelectItem>
                        <SelectItem value="api">API Integration</SelectItem>
                        <SelectItem value="custom">Custom Format</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center">
                    <FileCheck className="mr-2 h-5 w-5" />
                    Audit Rights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormItem>
                    <FormLabel>Audit Frequency</FormLabel>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select audit frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="annual">Annual</SelectItem>
                        <SelectItem value="biannual">Bi-Annual</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="cause">For Cause Only</SelectItem>
                        <SelectItem value="custom">Custom Schedule</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Audit Cost Responsibility</FormLabel>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select responsible party" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="licensor">Licensor Bears All Costs</SelectItem>
                        <SelectItem value="licensee">Licensee Bears All Costs</SelectItem>
                        <SelectItem value="shared">Shared Costs</SelectItem>
                        <SelectItem value="conditional">Conditional (e.g., if discrepancy found)</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Discrepancy Threshold</FormLabel>
                    <div className="flex items-center space-x-2">
                      <Input type="number" placeholder="%" className="w-24" />
                      <span className="text-sm text-gray-500">% discrepancy to trigger additional remedies</span>
                    </div>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Audit Notice Period</FormLabel>
                    <div className="flex items-center space-x-2">
                      <Input type="number" placeholder="Days" className="w-24" />
                      <span className="text-sm text-gray-500">Days of advance notice required</span>
                    </div>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Record Retention Period</FormLabel>
                    <div className="flex items-center space-x-2">
                      <Input type="number" placeholder="Years" className="w-24" defaultValue="7" />
                      <span className="text-sm text-gray-500">Years records must be kept</span>
                    </div>
                  </FormItem>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormItem>
                    <FormLabel>Key Performance Indicators (KPIs)</FormLabel>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Switch id="kpi-sales" defaultChecked />
                        <label htmlFor="kpi-sales">Sales Volume</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="kpi-revenue" defaultChecked />
                        <label htmlFor="kpi-revenue">Revenue Growth</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="kpi-market" />
                        <label htmlFor="kpi-market">Market Share</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="kpi-distribution" />
                        <label htmlFor="kpi-distribution">Distribution Channels</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="kpi-customer" />
                        <label htmlFor="kpi-customer">Customer Acquisition</label>
                      </div>
                    </div>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Performance Standards</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Define any minimum performance standards required" 
                        rows={3}
                      />
                    </FormControl>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Third-Party Verification</FormLabel>
                    <div className="flex items-center space-x-2">
                      <Switch id="third-party-verify" />
                      <div>
                        <label htmlFor="third-party-verify" className="font-medium">Require third-party verification</label>
                        <p className="text-sm text-muted-foreground">Sales or usage data verified by an independent party</p>
                      </div>
                    </div>
                  </FormItem>
                </CardContent>
              </Card>
            </CardContent>
          </>
        )}
        
        {/* Step 6: Payment Terms & Legal Safeguards */}
        {activeStep === 6 && (
          <>
            <CardHeader>
              <CardTitle>Legal Terms & Conditions</CardTitle>
              <CardDescription>
                Define payment terms and legal safeguards for the agreement
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center">
                    <Receipt className="mr-2 h-5 w-5" />
                    Payment Terms
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormItem>
                      <FormLabel>Payment Due Date</FormLabel>
                      <div className="flex items-center space-x-2">
                        <Input type="number" placeholder="Days" className="w-full" defaultValue="30" />
                        <span className="text-sm whitespace-nowrap">days after report</span>
                      </div>
                    </FormItem>
                    
                    <FormItem>
                      <FormLabel>Grace Period</FormLabel>
                      <div className="flex items-center space-x-2">
                        <Input type="number" placeholder="Days" className="w-full" defaultValue="15" />
                        <span className="text-sm whitespace-nowrap">days</span>
                      </div>
                    </FormItem>
                  </div>
                  
                  <FormItem>
                    <FormLabel>Late Payment Penalties</FormLabel>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <Input type="number" placeholder="%" className="w-full" defaultValue="1.5" />
                        <span className="text-sm whitespace-nowrap">% per month</span>
                      </div>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Application" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="simple">Simple Interest</SelectItem>
                          <SelectItem value="compound">Compound Interest</SelectItem>
                          <SelectItem value="flat">Flat Fee</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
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
                        <SelectItem value="electronic">Electronic Payment System</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Tax Withholding</FormLabel>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select tax handling" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="licensee">Licensee Responsible</SelectItem>
                        <SelectItem value="licensor">Licensor Responsible</SelectItem>
                        <SelectItem value="shared">Shared Responsibility</SelectItem>
                        <SelectItem value="custom">Custom Arrangement</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Payment Dispute Resolution</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Specify procedure for payment disputes" 
                        rows={2}
                      />
                    </FormControl>
                  </FormItem>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center">
                    <Shield className="mr-2 h-5 w-5" />
                    Legal Safeguards
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormItem>
                    <FormLabel>Termination Clauses</FormLabel>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Switch id="term-breach" defaultChecked />
                        <label htmlFor="term-breach">Material Breach</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="term-performance" defaultChecked />
                        <label htmlFor="term-performance">Performance Failure</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="term-bankruptcy" defaultChecked />
                        <label htmlFor="term-bankruptcy">Bankruptcy/Insolvency</label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="term-convenience" />
                        <label htmlFor="term-convenience">Convenience (with notice)</label>
                      </div>
                    </div>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Notice Period for Termination</FormLabel>
                    <div className="flex items-center space-x-2">
                      <Input type="number" placeholder="Days" className="w-24" defaultValue="90" />
                      <span className="text-sm text-gray-500">days written notice required</span>
                    </div>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Cure Period for Breaches</FormLabel>
                    <div className="flex items-center space-x-2">
                      <Input type="number" placeholder="Days" className="w-24" defaultValue="30" />
                      <span className="text-sm text-gray-500">days to remedy breaches</span>
                    </div>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Indemnification</FormLabel>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select indemnification type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mutual">Mutual Indemnification</SelectItem>
                        <SelectItem value="licensor">Licensor Indemnifies Licensee</SelectItem>
                        <SelectItem value="licensee">Licensee Indemnifies Licensor</SelectItem>
                        <SelectItem value="custom">Custom Indemnification</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Limitation of Liability</FormLabel>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select liability limitation" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fees">Limited to Fees Paid</SelectItem>
                        <SelectItem value="direct">Direct Damages Only</SelectItem>
                        <SelectItem value="cap">Capped Amount</SelectItem>
                        <SelectItem value="unlimited">No Limitation</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Force Majeure</FormLabel>
                    <div className="flex items-center space-x-2">
                      <Switch id="force-majeure" defaultChecked />
                      <div>
                        <label htmlFor="force-majeure" className="font-medium">Include force majeure clause</label>
                        <p className="text-sm text-muted-foreground">Protects parties from events beyond reasonable control</p>
                      </div>
                    </div>
                  </FormItem>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center">
                    <Pencil className="mr-2 h-5 w-5" />
                    Intellectual Property
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormItem>
                    <FormLabel>IP Ownership</FormLabel>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select IP ownership arrangement" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="licensor">Licensor Retains All IP</SelectItem>
                        <SelectItem value="licensee">Licensee Acquires IP</SelectItem>
                        <SelectItem value="shared">Shared IP Ownership</SelectItem>
                        <SelectItem value="derivative">Split Ownership of Derivatives</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Usage Restrictions</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Specify restrictions on IP usage" 
                        rows={2}
                      />
                    </FormControl>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Quality Control</FormLabel>
                    <div className="flex items-center space-x-2">
                      <Switch id="quality-control" defaultChecked />
                      <div>
                        <label htmlFor="quality-control" className="font-medium">Include quality control provisions</label>
                        <p className="text-sm text-muted-foreground">Standards for maintaining IP quality and value</p>
                      </div>
                    </div>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Confidentiality Term</FormLabel>
                    <div className="grid grid-cols-2 gap-4">
                      <Input type="number" placeholder="Years" className="w-full" defaultValue="5" />
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select term type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fixed">Fixed Term</SelectItem>
                          <SelectItem value="perpetual">Perpetual</SelectItem>
                          <SelectItem value="survival">Survival Period</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </FormItem>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center">
                    <Globe className="mr-2 h-5 w-5" />
                    Governing Law and Dispute Resolution
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormItem>
                    <FormLabel>Governing Law</FormLabel>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select jurisdiction" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ca">California</SelectItem>
                        <SelectItem value="ny">New York</SelectItem>
                        <SelectItem value="de">Delaware</SelectItem>
                        <SelectItem value="uk">United Kingdom</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Dispute Resolution Method</FormLabel>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mediation">Mediation</SelectItem>
                        <SelectItem value="arbitration">Arbitration</SelectItem>
                        <SelectItem value="litigation">Litigation</SelectItem>
                        <SelectItem value="tiered">Tiered Approach</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                  
                  <FormItem>
                    <FormLabel>Venue for Proceedings</FormLabel>
                    <FormControl>
                      <Input placeholder="Specify location for legal proceedings" />
                    </FormControl>
                  </FormItem>
                </CardContent>
              </Card>
            </CardContent>
          </>
        )}
        
        {/* Step 7: Review (formerly Step 5) */}
        {activeStep === 7 && (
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
            {activeStep === 7 ? 'Create Agreement' : 'Next'}
            {activeStep !== 7 && <ChevronRight size={16} className="ml-1" />}
          </Button>
        </CardFooter>
      </Card>

      {/* Preview Dialog */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-4xl h-[80vh]">
          <DialogHeader>
            <DialogTitle>Agreement Preview</DialogTitle>
            <DialogDescription>
              Preview your royalty agreement before finalizing
            </DialogDescription>
          </DialogHeader>
          
          <div className="overflow-y-auto h-full p-6 bg-white border rounded-md">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold">ROYALTY AGREEMENT</h1>
              <p className="text-gray-500">Sports Apparel Licensing</p>
              <p className="text-gray-500 mt-1">Effective: Jun 1, 2025 - May 31, 2028</p>
            </div>
            
            <div className="space-y-6">
              <section>
                <h2 className="text-xl font-bold border-b pb-2 mb-4">1. PARTIES</h2>
                <p className="mb-2"><strong>Licensor:</strong> Your Company Inc.</p>
                <p className="mb-2">123 Main Street, Suite 100, New York, NY 10001</p>
                <p className="mb-4">Tax ID: XX-XXXXXXX</p>
                
                <p className="mb-2"><strong>Licensee:</strong> Sports Brand Corp.</p>
                <p className="mb-2">456 Business Ave, Floor 12, Los Angeles, CA 90001</p>
                <p>Tax ID: XX-XXXXXXX</p>
              </section>
              
              <section>
                <h2 className="text-xl font-bold border-b pb-2 mb-4">2. SUBJECT MATTER</h2>
                <p className="mb-4">
                  This Agreement governs the licensing of certain intellectual property 
                  owned by Licensor, specifically related to sports apparel designs and 
                  brand marks as further defined in Exhibit A.
                </p>
                <p>
                  The Licensee shall have the right to use, reproduce, and distribute 
                  products incorporating the licensed IP within the Territory defined herein.
                </p>
              </section>
              
              <section>
                <h2 className="text-xl font-bold border-b pb-2 mb-4">3. TERRITORY</h2>
                <p>
                  The license granted herein extends to the following territories: 
                  United States, Canada, and Mexico.
                </p>
              </section>
              
              <section>
                <h2 className="text-xl font-bold border-b pb-2 mb-4">4. FINANCIAL TERMS</h2>
                <p className="mb-2"><strong>Royalty Rate:</strong> 8% of Net Revenue</p>
                <p className="mb-2"><strong>Net Revenue Definition:</strong> Gross sales less returns, discounts, and allowances</p>
                <p className="mb-2"><strong>Currency:</strong> USD</p>
                <p className="mb-4"><strong>Payment Terms:</strong> Quarterly payments due 45 days after quarter end</p>
                <p><strong>Payment Method:</strong> Wire transfer to account specified in Exhibit B</p>
              </section>
              
              <section>
                <h2 className="text-xl font-bold border-b pb-2 mb-4">5. REPORTING & AUDITING</h2>
                <p className="mb-2">
                  Licensee shall provide detailed quarterly reports of all sales and 
                  calculations of royalties due, within 30 days after the end of each quarter.
                </p>
                <p className="mb-4">
                  Licensor shall have the right to audit Licensee's books and records 
                  related to the licensed products once per calendar year with 30 days' 
                  prior notice.
                </p>
                <p>
                  If any audit reveals an underpayment of more than 5%, Licensee shall 
                  bear the cost of the audit and pay the underpayment plus interest.
                </p>
              </section>
              
              <section>
                <h2 className="text-xl font-bold border-b pb-2 mb-4">6. TERM & TERMINATION</h2>
                <p className="mb-2">
                  This Agreement shall remain in effect for an initial term of three (3) years, 
                  commencing on June 1, 2025.
                </p>
                <p className="mb-4">
                  Either party may terminate this Agreement with 90 days written notice for 
                  material breach that remains uncured for 30 days after notice.
                </p>
                <p>
                  Upon termination, Licensee shall cease all use of the licensed IP and 
                  submit final payment for all royalties due.
                </p>
              </section>
              
              {/* More sections would be added for a complete preview */}
              
              <section className="mt-12 pt-12 border-t">
                <p className="text-center text-gray-500">
                  This is a preview. The final agreement will include additional terms, 
                  conditions, and legal provisions as configured in the agreement builder.
                </p>
              </section>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPreview(false)}>Close</Button>
            <Button 
              className="bg-brand-purple hover:bg-brand-dark-purple"
              onClick={() => {
                toast({
                  title: "Export Initiated",
                  description: "Your agreement is being prepared for export"
                });
                setShowPreview(false);
              }}
            >
              <Download className="mr-2 h-4 w-4" />
              Export as PDF
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Layout>
  );
};

export default RoyalFinNewAgreement;
