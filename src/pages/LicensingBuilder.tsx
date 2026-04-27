import React, { useState, useEffect } from 'react';
import MainLayout from '@/components/MainLayout';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from '@/components/ui/tabs';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  ChevronRight, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Shield,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  Wand,
  Sparkles,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { AIRecommendations } from '@/components/agreements/AIRecommendations';

const LicensingBuilder = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('basic');
  const [formStep, setFormStep] = useState(1);
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  const [showAI, setShowAI] = useState(false);
  
  // Avoid dynamic Tailwind classes being purged in production
  const mainColSpanClass = showAI ? 'xl:col-span-8' : (generatedContent ? 'xl:col-span-6' : 'xl:col-span-12');
  
  const [formData, setFormData] = useState({
    agreementName: 'New Licensing Agreement',
    licensorName: '',
    licenseeName: '',
    licensedContent: '',
    licensePurpose: '',
    territory: 'worldwide',
    customTerritory: '',
    termYears: '2',
    termMonths: '0',
    startDate: '',
    royaltyStructure: 'percentage',
    royaltyPercentage: '10',
    minimumGuarantee: '',
    exclusivity: 'non-exclusive',
    industry: '',
    additionalTerms: '',
  });
  
  const handleInputChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };
  
  const handleNext = () => {
    if (formStep < 4) {
      setFormStep(formStep + 1);
      
      // Change the tabs based on step
      if (formStep === 1) setActiveTab('territory');
      if (formStep === 2) setActiveTab('royalties');
      if (formStep === 3) setActiveTab('review');
    }
  };
  
  const handlePrevious = () => {
    if (formStep > 1) {
      setFormStep(formStep - 1);
      
      // Change the tabs based on step
      if (formStep === 2) setActiveTab('basic');
      if (formStep === 3) setActiveTab('territory');
      if (formStep === 4) setActiveTab('royalties');
    }
  };
  
  const handleTabChange = (value: string) => {
    setActiveTab(value);
    
    // Set form step based on the active tab
    if (value === 'basic') setFormStep(1);
    if (value === 'territory') setFormStep(2);
    if (value === 'royalties') setFormStep(3);
    if (value === 'review') setFormStep(4);
  };
  
  const handleGenerate = () => {
    // In a real-world scenario, this would use AI to generate the agreement
    // based on the form data
    const sampleGeneratedContent = `
LICENSING AGREEMENT

THIS LICENSING AGREEMENT (the "Agreement") is made and entered into as of ${new Date().toLocaleDateString()}, by and between ${formData.licensorName || "[LICENSOR NAME]"} ("Licensor"), and ${formData.licenseeName || "[LICENSEE NAME]"} ("Licensee").

WHEREAS, Licensor is the owner of certain intellectual property described as: ${formData.licensedContent || "[LICENSED CONTENT]"};

WHEREAS, Licensee desires to use such intellectual property for the purpose of: ${formData.licensePurpose || "[LICENSE PURPOSE]"};

NOW, THEREFORE, in consideration of the mutual covenants and agreements set forth herein, the parties agree as follows:

1. GRANT OF LICENSE

1.1 License Grant. Subject to the terms and conditions of this Agreement, Licensor hereby grants to Licensee a ${formData.exclusivity} license to use the Licensed Content for the purpose set forth above.

1.2 Territory. The territory for this license shall be ${formData.territory === 'worldwide' ? 'worldwide' : formData.customTerritory}.

1.3 Term. The term of this Agreement shall be for ${formData.termYears} years and ${formData.termMonths} months, commencing on ${formData.startDate || "[START DATE]"}.

2. ROYALTIES AND PAYMENTS

2.1 Royalty Rate. Licensee shall pay Licensor royalties equal to ${formData.royaltyPercentage}% of Net Receipts derived from the exploitation of the Licensed Content.

2.2 "Net Receipts" shall mean all amounts actually received by Licensee from the exploitation of the Licensed Content, less any applicable taxes, distribution fees, and third-party payment processing fees.

${formData.minimumGuarantee ? `2.3 Minimum Guarantee. Licensee shall pay Licensor a non-refundable minimum guarantee of $${formData.minimumGuarantee}, recoupable against future royalties, payable as follows: [PAYMENT_SCHEDULE].` : ''}

3. REPRESENTATIONS AND WARRANTIES

3.1 Licensor represents and warrants that it owns or controls all rights necessary to grant the rights herein, and that the use of the Licensed Content as permitted herein will not infringe any third-party rights.

4. TERM AND TERMINATION

4.1 Either party may terminate this Agreement upon written notice if the other party breaches any material term of this Agreement and fails to cure such breach within thirty (30) days after receipt of written notice.

5. GENERAL PROVISIONS

5.1 This Agreement constitutes the entire understanding between the parties concerning the subject matter hereof.

${formData.additionalTerms ? `6. ADDITIONAL TERMS\n\n${formData.additionalTerms}` : ''}

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written.

${formData.licensorName || "[LICENSOR NAME]"}                                ${formData.licenseeName || "[LICENSEE NAME]"}

________________________                 ________________________
By:                                                         By:
Title:                                                      Title:
Date:                                                      Date:`;

    setGeneratedContent(sampleGeneratedContent);
    
    toast({
      title: "Agreement Generated",
      description: "Your licensing agreement has been generated successfully.",
    });
  };
  
  const stepCompleted = (step: number) => {
    if (step === 1) {
      return formData.licensorName && formData.licenseeName && formData.licensedContent;
    } else if (step === 2) {
      return formData.territory && (formData.territory !== 'custom' || formData.customTerritory);
    } else if (step === 3) {
      return formData.royaltyStructure && formData.royaltyPercentage;
    }
    return false;
  };

  const toggleAI = () => {
    setShowAI(!showAI);
    if (!showAI) {
      toast({
        title: "AI Recommendations enabled",
        description: "The AI is analyzing your agreement details...",
      });
    }
  };

  useEffect(() => {
    // If form has enough data, automatically show AI recommendations
    if (formData.licensorName && 
        formData.licenseeName && 
        formData.licensedContent && 
        !showAI) {
      setShowAI(true);
    }
  }, [formData.licensorName, formData.licenseeName, formData.licensedContent]);
  
  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold">Licensing Agreement Builder</h1>
          <p className="text-foreground">Create a custom licensing agreement step by step</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={toggleAI}
            className={showAI ? "border-brand-purple text-brand-purple" : ""}
          >
            <Sparkles size={18} className="mr-2" />
            AI Recommendations
            {showAI && <Badge variant="secondary" className="ml-2">On</Badge>}
          </Button>
          {generatedContent && (
            <Button className="bg-brand-purple hover:bg-brand-dark-purple">
              <FileText size={18} className="mr-2" />
              Save Agreement
            </Button>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className={mainColSpanClass}>
          <Card className="overflow-hidden">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <CardTitle>Agreement Details</CardTitle>
                <Badge variant="outline">Step {formStep} of 4</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs 
                value={activeTab} 
                onValueChange={handleTabChange}
                className="space-y-4"
              >
                <TabsList className="grid grid-cols-4 mb-4">
                  <TabsTrigger value="basic" disabled={formStep > 1 && !stepCompleted(1)}>
                    <div className="flex items-center">
                      <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center mr-2">
                        <span className="text-xs">{stepCompleted(1) ? '✓' : '1'}</span>
                      </div>
                      <span className="hidden sm:inline">Basic</span>
                    </div>
                  </TabsTrigger>
                  <TabsTrigger value="territory" disabled={formStep > 2 && !stepCompleted(2)}>
                    <div className="flex items-center">
                      <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center mr-2">
                        <span className="text-xs">{stepCompleted(2) ? '✓' : '2'}</span>
                      </div>
                      <span className="hidden sm:inline">Territory</span>
                    </div>
                  </TabsTrigger>
                  <TabsTrigger value="royalties" disabled={formStep > 3 && !stepCompleted(3)}>
                    <div className="flex items-center">
                      <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center mr-2">
                        <span className="text-xs">{stepCompleted(3) ? '✓' : '3'}</span>
                      </div>
                      <span className="hidden sm:inline">Royalties</span>
                    </div>
                  </TabsTrigger>
                  <TabsTrigger value="review" disabled={!stepCompleted(1) || !stepCompleted(2) || !stepCompleted(3)}>
                    <div className="flex items-center">
                      <div className="h-5 w-5 rounded-full bg-muted flex items-center justify-center mr-2">
                        <span className="text-xs">4</span>
                      </div>
                      <span className="hidden sm:inline">Review</span>
                    </div>
                  </TabsTrigger>
                </TabsList>
                
                <div className="max-w-3xl mx-auto w-full">
                  <TabsContent value="basic" className="space-y-4">
                    <div>
                      <Label htmlFor="agreementName">Agreement Name</Label>
                      <Input 
                        id="agreementName"
                        placeholder="Enter agreement name"
                        value={formData.agreementName}
                        onChange={(e) => handleInputChange('agreementName', e.target.value)}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="licensorName">Licensor Name</Label>
                        <Input 
                          id="licensorName"
                          placeholder="Enter licensor name"
                          value={formData.licensorName}
                          onChange={(e) => handleInputChange('licensorName', e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="licenseeName">Licensee Name</Label>
                        <Input 
                          id="licenseeName"
                          placeholder="Enter licensee name"
                          value={formData.licenseeName}
                          onChange={(e) => handleInputChange('licenseeName', e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="licensedContent">Licensed Content Description</Label>
                      <Textarea 
                        id="licensedContent"
                        placeholder="Describe the content being licensed"
                        className="min-h-[100px]"
                        value={formData.licensedContent}
                        onChange={(e) => handleInputChange('licensedContent', e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="licensePurpose">Purpose of License</Label>
                      <Textarea 
                        id="licensePurpose"
                        placeholder="Describe how the licensed content will be used"
                        className="min-h-[100px]"
                        value={formData.licensePurpose}
                        onChange={(e) => handleInputChange('licensePurpose', e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="exclusivity">Exclusivity</Label>
                      <Select 
                        value={formData.exclusivity}
                        onValueChange={(value) => handleInputChange('exclusivity', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select exclusivity" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="exclusive">Exclusive</SelectItem>
                          <SelectItem value="non-exclusive">Non-exclusive</SelectItem>
                          <SelectItem value="sole">Sole</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-foreground mt-1">
                        An exclusive license grants rights solely to the licensee, while a non-exclusive license allows the licensor to grant similar rights to others.
                      </p>
                    </div>
                    
                    <div>
                      <Label htmlFor="industry">Industry</Label>
                      <Input 
                        id="industry"
                        placeholder="Specify the industry for this license (optional)"
                        value={formData.industry}
                        onChange={(e) => handleInputChange('industry', e.target.value)}
                      />
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="territory" className="space-y-4">
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin size={18} className="text-foreground" />
                        <Label htmlFor="territory" className="text-lg font-medium">Territory</Label>
                      </div>
                      <p className="text-sm text-foreground mb-4">Define the geographic scope of the license</p>
                      
                      <div className="space-y-4">
                        <Select 
                          value={formData.territory}
                          onValueChange={(value) => handleInputChange('territory', value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select territory" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="worldwide">Worldwide</SelectItem>
                            <SelectItem value="north-america">North America</SelectItem>
                            <SelectItem value="europe">Europe</SelectItem>
                            <SelectItem value="asia">Asia</SelectItem>
                            <SelectItem value="custom">Custom Territory</SelectItem>
                          </SelectContent>
                        </Select>
                        
                        {formData.territory === 'custom' && (
                          <div>
                            <Label htmlFor="customTerritory">Custom Territory Description</Label>
                            <Textarea 
                              id="customTerritory"
                              placeholder="Enter specific countries, regions, or territories"
                              value={formData.customTerritory}
                              onChange={(e) => handleInputChange('customTerritory', e.target.value)}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="mt-6">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar size={18} className="text-foreground" />
                        <Label htmlFor="term" className="text-lg font-medium">Term</Label>
                      </div>
                      <p className="text-sm text-foreground mb-4">Define the duration of the license</p>
                      
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="termYears">Years</Label>
                            <Select 
                              value={formData.termYears}
                              onValueChange={(value) => handleInputChange('termYears', value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select years" />
                              </SelectTrigger>
                              <SelectContent>
                                {Array.from({ length: 21 }, (_, i) => (
                                  <SelectItem key={i} value={i.toString()}>
                                    {i}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label htmlFor="termMonths">Months</Label>
                            <Select 
                              value={formData.termMonths}
                              onValueChange={(value) => handleInputChange('termMonths', value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select months" />
                              </SelectTrigger>
                              <SelectContent>
                                {Array.from({ length: 12 }, (_, i) => (
                                  <SelectItem key={i} value={i.toString()}>
                                    {i}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        
                        <div>
                          <Label htmlFor="startDate">Start Date</Label>
                          <Input 
                            id="startDate"
                            type="date"
                            value={formData.startDate}
                            onChange={(e) => handleInputChange('startDate', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="royalties" className="space-y-4">
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign size={18} className="text-foreground" />
                        <Label htmlFor="royaltyStructure" className="text-lg font-medium">Royalty Structure</Label>
                      </div>
                      <p className="text-sm text-foreground mb-4">Define how payments will be calculated</p>
                      
                      <div className="space-y-4">
                        <Select 
                          value={formData.royaltyStructure}
                          onValueChange={(value) => handleInputChange('royaltyStructure', value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select royalty structure" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="percentage">Percentage of Net Revenue</SelectItem>
                            <SelectItem value="flat-fee">Flat Fee</SelectItem>
                            <SelectItem value="tiered">Tiered/Scaled Royalty</SelectItem>
                            <SelectItem value="per-unit">Per-Unit Royalty</SelectItem>
                          </SelectContent>
                        </Select>
                        
                        {formData.royaltyStructure === 'percentage' && (
                          <div>
                            <Label htmlFor="royaltyPercentage">Royalty Percentage (%)</Label>
                            <Input 
                              id="royaltyPercentage"
                              type="number"
                              min="0"
                              max="100"
                              placeholder="Enter percentage"
                              value={formData.royaltyPercentage}
                              onChange={(e) => handleInputChange('royaltyPercentage', e.target.value)}
                            />
                          </div>
                        )}
                        
                        <div>
                          <Label htmlFor="minimumGuarantee">Minimum Guarantee (Optional)</Label>
                          <Input 
                            id="minimumGuarantee"
                            type="number"
                            min="0"
                            placeholder="Enter amount"
                            value={formData.minimumGuarantee}
                            onChange={(e) => handleInputChange('minimumGuarantee', e.target.value)}
                          />
                          <p className="text-xs text-foreground mt-1">
                            A minimum guarantee is a non-refundable upfront payment that ensures the licensor receives a minimum amount regardless of actual sales.
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="mt-6">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield size={18} className="text-foreground" />
                        <Label htmlFor="additionalTerms" className="text-lg font-medium">Additional Terms</Label>
                      </div>
                      <Textarea 
                        id="additionalTerms"
                        placeholder="Add any additional terms or special provisions (optional)"
                        className="min-h-[150px]"
                        value={formData.additionalTerms}
                        onChange={(e) => handleInputChange('additionalTerms', e.target.value)}
                      />
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="review" className="space-y-4">
                    <div className="space-y-6">
                      <div className="bg-muted/40 p-4 rounded-md">
                        <h3 className="font-medium mb-2">Basic Information</h3>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm text-foreground">Agreement Name:</span>
                            <span className="text-sm font-medium">{formData.agreementName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-foreground">Licensor:</span>
                            <span className="text-sm font-medium">{formData.licensorName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-foreground">Licensee:</span>
                            <span className="text-sm font-medium">{formData.licenseeName}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-foreground">Exclusivity:</span>
                            <span className="text-sm font-medium">{formData.exclusivity}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-muted/40 p-4 rounded-md">
                        <h3 className="font-medium mb-2">Territory & Term</h3>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm text-foreground">Territory:</span>
                            <span className="text-sm font-medium">
                              {formData.territory === 'custom' ? formData.customTerritory : formData.territory}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-foreground">Duration:</span>
                            <span className="text-sm font-medium">
                              {formData.termYears} years, {formData.termMonths} months
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-foreground">Start Date:</span>
                            <span className="text-sm font-medium">{formData.startDate || "Not specified"}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-muted/40 p-4 rounded-md">
                        <h3 className="font-medium mb-2">Royalties & Payment</h3>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="text-sm text-foreground">Royalty Structure:</span>
                            <span className="text-sm font-medium">{formData.royaltyStructure}</span>
                          </div>
                          {formData.royaltyStructure === 'percentage' && (
                            <div className="flex justify-between">
                              <span className="text-sm text-foreground">Royalty Percentage:</span>
                              <span className="text-sm font-medium">{formData.royaltyPercentage}%</span>
                            </div>
                          )}
                          <div className="flex justify-between">
                            <span className="text-sm text-foreground">Minimum Guarantee:</span>
                            <span className="text-sm font-medium">
                              {formData.minimumGuarantee ? `$${formData.minimumGuarantee}` : "None"}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex justify-center">
                        <Button 
                          onClick={handleGenerate} 
                          className="bg-brand-purple hover:bg-brand-dark-purple"
                          size="lg"
                        >
                          <Wand size={18} className="mr-2" />
                          Generate Agreement
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            </CardContent>
            <CardFooter className="flex justify-between">
              {formStep > 1 && (
                <Button variant="outline" onClick={handlePrevious}>
                  Previous Step
                </Button>
              )}
              {formStep < 4 && (
                <Button onClick={handleNext} className="ml-auto">
                  Next Step
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
            </CardFooter>
          </Card>
        </div>
        
        {showAI && !generatedContent && (
          <div className="xl:col-span-4">
            <AIRecommendations 
              formData={formData}
              onApplyRecommendation={handleInputChange}
            />
          </div>
        )}
        
        {generatedContent && (
          <div className={`xl:col-span-${showAI ? '4' : '6'}`}>
            <Card>
              <CardHeader>
                <CardTitle>Generated Agreement</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px] w-full">
                  <pre className="whitespace-pre-wrap font-mono text-sm">
                    {generatedContent}
                  </pre>
                </ScrollArea>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline">
                  <FileSearch size={18} className="mr-2" />
                  Preview
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline">
                    Edit
                  </Button>
                  <Button className="bg-brand-purple hover:bg-brand-dark-purple">
                    <CheckCircle2 size={18} className="mr-2" />
                    Finalize
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default LicensingBuilder;
