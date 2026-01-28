
import React, { useState } from 'react';
import MainLayout from '@/components/MainLayout';
import { 
  Card, 
  CardContent, 
  CardHeader 
} from '@/components/ui/card';
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from '@/components/ui/tabs';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FileText, Users, Coins, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { PartyData, AdditionalPartyForm } from '@/components/royalfin/AdditionalPartyForm';
import { RoyaltyConfig } from '@/components/royalfin/RoyaltyRateConfig';

// Import our new component sections
import AgreementBasicDetails, { basicDetailsSchema, BasicDetailsFormValues } from '@/components/royalfin/agreements/AgreementBasicDetails';
import AgreementPartiesSection from '@/components/royalfin/agreements/AgreementPartiesSection';
import AgreementRoyaltiesSection from '@/components/royalfin/agreements/AgreementRoyaltiesSection';
import AgreementPaymentTerms, { paymentTermsSchema, PaymentTermsFormValues } from '@/components/royalfin/agreements/AgreementPaymentTerms';
import AgreementReviewSection from '@/components/royalfin/agreements/AgreementReviewSection';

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
  const basicDetailsForm = useForm<BasicDetailsFormValues>({
    resolver: zodResolver(basicDetailsSchema),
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
  const paymentTermsForm = useForm<PaymentTermsFormValues>({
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

  const onSubmit = () => {
    const basicData = basicDetailsForm.getValues();
    const paymentData = paymentTermsForm.getValues();
    
    // Combine all data
    const agreementData = {
      ...basicData,
      ...paymentData,
      parties,
      royaltyConfig
    };
    
    console.log('Agreement created:', agreementData);
    toast.success('Agreement created successfully!');
    // In a real app, you would save this to your database
  };

  const handleNextTab = () => {
    switch (activeTab) {
      case 'basic':
        basicDetailsForm.trigger().then(isValid => {
          if (isValid) {
            setActiveTab('parties');
          }
        });
        break;
      case 'parties':
        setActiveTab('royalties');
        break;
      case 'royalties':
        setActiveTab('payment');
        break;
      case 'payment':
        paymentTermsForm.trigger().then(isValid => {
          if (isValid) {
            setActiveTab('review');
          }
        });
        break;
      default:
        break;
    }
  };

  return (
    <MainLayout>
      <div className="container mx-auto py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">Create Royalty Agreement</h1>
            <p className="text-muted-foreground">Build a comprehensive royalty agreement with all necessary terms</p>
          </div>
          <Button onClick={onSubmit}>
            Create Agreement
          </Button>
        </div>

        <Card>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <CardHeader className="border-b px-6">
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
            </CardHeader>
            
            <CardContent className="p-6">
              <TabsContent value="basic">
                <AgreementBasicDetails 
                  form={basicDetailsForm} 
                  onNext={handleNextTab} 
                />
              </TabsContent>

              <TabsContent value="parties">
                <AgreementPartiesSection
                  parties={parties}
                  onAddParty={() => setAdditionalPartyOpen(true)}
                  onUpdateParties={handleUpdateParties}
                  onRemoveParty={handleRemoveParty}
                  onNext={handleNextTab}
                />
                
                <AdditionalPartyForm 
                  open={additionalPartyOpen} 
                  onOpenChange={setAdditionalPartyOpen} 
                  onAddParty={handleAddParty} 
                />
              </TabsContent>

              <TabsContent value="royalties">
                <AgreementRoyaltiesSection 
                  royaltyConfig={royaltyConfig}
                  onConfigChange={setRoyaltyConfig}
                  onNext={handleNextTab}
                />
              </TabsContent>

              <TabsContent value="payment">
                <AgreementPaymentTerms 
                  form={paymentTermsForm} 
                  onNext={handleNextTab} 
                />
              </TabsContent>

              <TabsContent value="review">
                <AgreementReviewSection
                  basicDetails={basicDetailsForm.getValues()}
                  parties={parties}
                  royaltyConfig={royaltyConfig}
                  paymentTerms={paymentTermsForm.getValues()}
                  onEditDetails={() => setActiveTab('basic')}
                  onCreateAgreement={onSubmit}
                />
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>
      </div>
    </MainLayout>
  );
};

export default RoyalFinNewAgreement;
