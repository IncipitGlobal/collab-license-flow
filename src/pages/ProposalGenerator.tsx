import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { 
  Download, 
  FileText, 
  Check, 
  FilePlus, 
  ChevronRight, 
  Settings, 
  ArrowRight, 
  ArrowLeft, 
  PlusCircle, 
  Trash, 
  Calendar,
  Users,
  Send,
  CreditCard,
  Plus,
  MessageSquare,
  Lightbulb,
  Sparkles,
  Bot
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Template thumbnails
const StandardTemplateThumbnail = () => (
  <div className="h-16 w-full bg-white rounded border-2 border-gray-200 flex flex-col justify-center items-center p-1">
    <div className="w-full h-2 bg-gray-200 mb-1"></div>
    <div className="flex w-full">
      <div className="w-2/3 h-2 bg-gray-200 mr-1"></div>
      <div className="w-1/3 h-2 bg-gray-200"></div>
    </div>
    <div className="w-full h-6 bg-gray-100 mt-1 flex items-center justify-center">
      <div className="w-1/2 h-1 bg-gray-200"></div>
    </div>
  </div>
);

const ModernTemplateThumbnail = () => (
  <div className="h-16 w-full bg-white rounded border-2 border-gray-200 flex flex-col justify-center items-center p-1">
    <div className="w-full h-4 bg-brand-purple mb-1"></div>
    <div className="flex w-full">
      <div className="w-1/2 h-2 bg-gray-200 mr-1"></div>
      <div className="w-1/2 h-2 bg-gray-200"></div>
    </div>
    <div className="w-full h-4 bg-gray-100 mt-1 flex items-center justify-center">
      <div className="w-1/3 h-1 bg-brand-purple/30"></div>
    </div>
  </div>
);

const ExecutiveTemplateThumbnail = () => (
  <div className="h-16 w-full bg-white rounded border-2 border-gray-200 flex flex-col justify-center items-center p-1">
    <div className="w-1/3 h-2 bg-gray-900 mb-3"></div>
    <div className="flex w-full">
      <div className="w-2/3 h-1 bg-gray-200 mr-1"></div>
      <div className="w-1/3 h-1 bg-gray-200"></div>
    </div>
    <div className="flex w-full mt-1">
      <div className="w-1/2 h-1 bg-gray-200 mr-1"></div>
      <div className="w-1/2 h-1 bg-gray-200"></div>
    </div>
    <div className="w-1/4 h-2 bg-gray-900 mt-3 ml-auto"></div>
  </div>
);

// Executive Proposal Template
const ExecutiveProposalTemplate = ({
  title, subtitle, client, clientCompany, proposalDate, validUntil,
  authorName, authorTitle, authorEmail, authorPhone,
  companyName, companyAddress, companyWebsite,
  projectDescription, projectScope, deliverables,
  timeline, pricing, terms
}: TemplateProps) => {
  const total = pricing.reduce((sum, item) => sum + item.price, 0);
  
  return (
    <div className="bg-white font-sans min-h-[297mm]">
      {/* Cover Page */}
      <div className="flex flex-col justify-center items-center h-screen p-12 text-center">
        <div className="w-32 h-1 bg-gray-900 mb-16"></div>
        <h1 className="text-5xl font-light mb-4 text-gray-900">{title}</h1>
        <p className="text-xl text-gray-600 mb-16 max-w-2xl">{subtitle}</p>
        
        <div className="mb-16">
          <div className="text-sm text-gray-500 uppercase tracking-wider mb-2">Prepared for</div>
          <div className="text-2xl font-light">{client}</div>
          <div className="text-lg text-gray-600">{clientCompany}</div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 text-sm text-gray-500">
          <div>{companyName}</div>
          <div>{proposalDate}</div>
        </div>
        
        <div className="w-32 h-1 bg-gray-900 mt-16 ml-auto"></div>
      </div>
      
      {/* Executive Summary */}
      <div className="p-12 border-t border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-light mb-8 text-gray-900">Executive Summary</h2>
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p className="text-lg">{projectDescription}</p>
            <p>{projectScope}</p>
          </div>
        </div>
      </div>
      
      {/* Key Deliverables */}
      <div className="p-12 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-light mb-8 text-gray-900">Strategic Deliverables</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {deliverables.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-medium mr-4 mt-1">
                    {index + 1}
                  </div>
                  <p className="text-gray-700">{item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Timeline */}
      <div className="p-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-light mb-8 text-gray-900">Implementation Timeline</h2>
          <div className="space-y-8">
            {timeline.map((phase, index) => (
              <div key={index} className="flex">
                <div className="w-24 text-right pr-8">
                  <div className="text-sm font-medium text-gray-900">{phase.duration}</div>
                </div>
                <div className="flex-1 border-l-2 border-gray-200 pl-8 pb-8">
                  <div className="w-4 h-4 bg-gray-900 rounded-full -ml-2 mb-4"></div>
                  <h3 className="text-xl font-medium mb-2">{phase.phase}</h3>
                  <p className="text-gray-600">{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Investment */}
      <div className="p-12 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-light mb-8 text-gray-900">Investment Summary</h2>
          <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="px-8 py-4 text-left text-gray-900 font-medium">Component</th>
                  <th className="px-8 py-4 text-right text-gray-900 font-medium">Investment</th>
                </tr>
              </thead>
              <tbody>
                {pricing.map((item, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="px-8 py-4 text-gray-700">{item.item}</td>
                    <td className="px-8 py-4 text-right text-gray-900">${item.price.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-gray-900 text-white">
                  <td className="px-8 py-6 font-medium">Total Investment</td>
                  <td className="px-8 py-6 text-right text-xl font-bold">${total.toLocaleString()}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
      
      {/* Terms */}
      <div className="p-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-light mb-8 text-gray-900">Terms & Conditions</h2>
          <div className="prose text-gray-700 leading-relaxed whitespace-pre-line">
            {terms}
          </div>
        </div>
      </div>
      
      {/* Signature */}
      <div className="p-12 border-t border-gray-200">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between">
            <div className="w-1/2 pr-8">
              <div className="border-b border-gray-300 pb-4 mb-4">
                <div className="text-sm text-gray-500 mb-16">Client Signature</div>
                <div className="text-sm text-gray-900 font-medium">{client}</div>
                <div className="text-sm text-gray-600">{clientCompany}</div>
              </div>
              <div className="text-xs text-gray-500">Date: _______________</div>
            </div>
            <div className="w-1/2 pl-8">
              <div className="border-b border-gray-300 pb-4 mb-4">
                <div className="text-sm text-gray-500 mb-16">Company Representative</div>
                <div className="text-sm text-gray-900 font-medium">{authorName}</div>
                <div className="text-sm text-gray-600">{authorTitle}</div>
              </div>
              <div className="text-xs text-gray-500">Date: _______________</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CreativeTemplateThumbnail = () => (
  <div className="h-16 w-full bg-white rounded border-2 border-gray-200 flex flex-col justify-center items-center p-1">
    <div className="w-full h-2 bg-gradient-to-r from-purple-400 to-pink-500 mb-2 rounded-full"></div>
    <div className="flex w-full">
      <div className="w-1/2 h-2 bg-gray-200 mr-1 rounded-full"></div>
      <div className="w-1/4 h-2 bg-gray-200 rounded-full"></div>
    </div>
    <div className="w-3/4 h-2 bg-gray-200 mt-1 rounded-full"></div>
    <div className="w-1/2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 mt-2 ml-auto rounded-full"></div>
  </div>
);

interface TemplateProps {
  title: string;
  subtitle: string;
  client: string;
  clientCompany: string;
  proposalDate: string;
  validUntil: string;
  authorName: string;
  authorTitle: string;
  authorEmail: string;
  authorPhone: string;
  companyName: string;
  companyAddress: string;
  companyWebsite: string;
  projectDescription: string;
  projectScope: string;
  deliverables: string[];
  timeline: {phase: string; duration: string; description: string}[];
  pricing: {item: string; price: number}[];
  terms: string;
}

// Standard Proposal Template
const StandardProposalTemplate = ({
  title, subtitle, client, clientCompany, proposalDate, validUntil,
  authorName, authorTitle, authorEmail, authorPhone,
  companyName, companyAddress, companyWebsite,
  projectDescription, projectScope, deliverables,
  timeline, pricing, terms
}: TemplateProps) => {
  const total = pricing.reduce((sum, item) => sum + item.price, 0);
  
  return (
    <div className="bg-white p-8 font-sans">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-2">{title}</h1>
        <p className="text-gray-600">{subtitle}</p>
        <div className="mt-4 text-sm text-gray-500">
          Prepared on {proposalDate} · Valid until {validUntil}
        </div>
      </div>
      
      <div className="flex justify-between mb-10">
        <div>
          <div className="font-medium text-sm text-gray-500 mb-1">PREPARED FOR</div>
          <div className="font-bold">{client}</div>
          <div>{clientCompany}</div>
        </div>
        <div className="text-right">
          <div className="font-medium text-sm text-gray-500 mb-1">PREPARED BY</div>
          <div className="font-bold">{authorName}</div>
          <div>{authorTitle}</div>
          <div>{authorEmail}</div>
          <div>{authorPhone}</div>
        </div>
      </div>
      
      <div className="mb-10">
        <h2 className="text-xl font-bold mb-4">Project Overview</h2>
        <p className="mb-4 text-gray-700">{projectDescription}</p>
      </div>
      
      <div className="mb-10">
        <h2 className="text-xl font-bold mb-4">Project Scope</h2>
        <p className="mb-4 text-gray-700">{projectScope}</p>
      </div>
      
      <div className="mb-10">
        <h2 className="text-xl font-bold mb-4">Deliverables</h2>
        <ul className="list-disc pl-5 space-y-2">
          {deliverables.map((item, index) => (
            <li key={index} className="text-gray-700">{item}</li>
          ))}
        </ul>
      </div>
      
      <div className="mb-10">
        <h2 className="text-xl font-bold mb-4">Timeline</h2>
        <div className="space-y-4">
          {timeline.map((phase, index) => (
            <div key={index} className="border-b pb-4 last:border-0">
              <div className="flex justify-between">
                <div className="font-medium">{phase.phase}</div>
                <div className="text-gray-500">{phase.duration}</div>
              </div>
              <p className="mt-1 text-gray-600">{phase.description}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mb-10">
        <h2 className="text-xl font-bold mb-4">Investment</h2>
        <div className="border rounded-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left">Item</th>
                <th className="px-4 py-2 text-right">Price</th>
              </tr>
            </thead>
            <tbody>
              {pricing.map((item, index) => (
                <tr key={index} className="border-t">
                  <td className="px-4 py-3">{item.item}</td>
                  <td className="px-4 py-3 text-right">${item.price.toLocaleString()}</td>
                </tr>
              ))}
              <tr className="bg-gray-50 border-t font-medium">
                <td className="px-4 py-3">Total</td>
                <td className="px-4 py-3 text-right">${total.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="mb-10">
        <h2 className="text-xl font-bold mb-4">Terms & Conditions</h2>
        <p className="text-gray-700 whitespace-pre-line">{terms}</p>
      </div>
      
      <div className="mt-16">
        <div className="border-t border-gray-200 pt-6 text-center">
          <div className="font-bold mb-1">{companyName}</div>
          <div className="text-sm text-gray-500">
            {companyAddress} · {companyWebsite}
          </div>
        </div>
      </div>
    </div>
  );
};

// Modern Proposal Template
const ModernProposalTemplate = ({
  title, subtitle, client, clientCompany, proposalDate, validUntil,
  authorName, authorTitle, authorEmail, authorPhone,
  companyName, companyAddress, companyWebsite,
  projectDescription, projectScope, deliverables,
  timeline, pricing, terms
}: TemplateProps) => {
  const total = pricing.reduce((sum, item) => sum + item.price, 0);
  
  return (
    <div className="bg-white font-sans">
      <div className="bg-brand-purple text-white p-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">{title}</h1>
          <p className="opacity-90">{subtitle}</p>
        </div>
        <div className="flex justify-between items-end">
          <div>
            <div className="uppercase text-xs font-bold tracking-wider opacity-75 mb-1">Client</div>
            <div className="font-medium">{client}</div>
            <div className="opacity-90">{clientCompany}</div>
          </div>
          <div className="text-right">
            <div className="flex items-center text-sm opacity-90">
              <Calendar size={14} className="mr-1" />
              <span>Proposal Date: {proposalDate}</span>
            </div>
            <div className="flex items-center text-sm opacity-90 mt-1">
              <Calendar size={14} className="mr-1" />
              <span>Valid Until: {validUntil}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-8 space-y-10">
        <div className="flex bg-gray-50 rounded-lg overflow-hidden">
          <div className="w-1/2 p-6">
            <h2 className="uppercase text-xs font-bold text-brand-purple tracking-wider mb-3">About Us</h2>
            <div className="font-medium mb-1">{companyName}</div>
            <div className="text-sm text-gray-600 mb-3">{companyAddress}</div>
            <div className="text-sm">{companyWebsite}</div>
          </div>
          <div className="w-1/2 bg-gray-100 p-6 border-l border-gray-200">
            <h2 className="uppercase text-xs font-bold text-brand-purple tracking-wider mb-3">Your Contact</h2>
            <div className="font-medium mb-1">{authorName}</div>
            <div className="text-sm mb-1">{authorTitle}</div>
            <div className="text-sm">{authorEmail}</div>
            <div className="text-sm">{authorPhone}</div>
          </div>
        </div>
        
        <div>
          <h2 className="uppercase text-sm font-bold text-brand-purple tracking-wider mb-3">Project Overview</h2>
          <p className="text-gray-700">{projectDescription}</p>
        </div>
        
        <div>
          <h2 className="uppercase text-sm font-bold text-brand-purple tracking-wider mb-3">Scope of Work</h2>
          <p className="text-gray-700">{projectScope}</p>
        </div>
        
        <div>
          <h2 className="uppercase text-sm font-bold text-brand-purple tracking-wider mb-3">Deliverables</h2>
          <div className="bg-gray-50 rounded-lg p-6">
            <ul className="space-y-3">
              {deliverables.map((item, index) => (
                <li key={index} className="flex items-start">
                  <Check size={18} className="text-brand-purple mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div>
          <h2 className="uppercase text-sm font-bold text-brand-purple tracking-wider mb-3">Project Timeline</h2>
          <div className="space-y-4">
            {timeline.map((phase, index) => (
              <div key={index} className="flex bg-gray-50 rounded-lg p-4">
                <div className="bg-brand-purple text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mr-4">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <div className="font-medium">{phase.phase}</div>
                    <div className="text-brand-purple font-medium">{phase.duration}</div>
                  </div>
                  <p className="text-sm text-gray-600">{phase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h2 className="uppercase text-sm font-bold text-brand-purple tracking-wider mb-3">Investment</h2>
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {pricing.map((item, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4">{item.item}</td>
                    <td className="px-6 py-4 text-right">${item.price.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 font-medium">Total Investment</td>
                  <td className="px-6 py-4 text-right font-bold text-brand-purple">${total.toLocaleString()}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
        
        <div>
          <h2 className="uppercase text-sm font-bold text-brand-purple tracking-wider mb-3">Terms & Conditions</h2>
          <div className="bg-gray-50 rounded-lg p-6">
            <p className="text-sm text-gray-700 whitespace-pre-line">{terms}</p>
          </div>
        </div>
        
        <div className="bg-brand-purple text-white p-8 rounded-lg text-center">
          <h2 className="text-xl font-bold mb-4">Next Steps</h2>
          <p className="mb-6">If you would like to proceed with this proposal, please sign below and return a copy to us.</p>
          <div className="flex justify-between items-center">
            <div className="w-1/2 border-t border-white/30 pt-4 px-4">
              <div className="text-sm opacity-75 mb-1">Client Signature</div>
              <div className="h-8"></div>
              <div className="text-sm opacity-75">Date</div>
            </div>
            <div className="w-1/2 border-t border-white/30 pt-4 px-4">
              <div className="text-sm opacity-75 mb-1">Company Signature</div>
              <div className="h-8"></div>
              <div className="text-sm opacity-75">Date</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sample proposal data
const sampleProposal: TemplateProps = {
  title: "IP Licensing Strategy Proposal",
  subtitle: "Comprehensive licensing services for your intellectual property assets",
  client: "Jane Smith",
  clientCompany: "Innovation Tech Inc.",
  proposalDate: "June 1, 2025",
  validUntil: "July 1, 2025",
  authorName: "Alex Johnson",
  authorTitle: "Licensing Specialist",
  authorEmail: "alex@incipit.com",
  authorPhone: "(555) 123-4567",
  companyName: "Incipit IP Services",
  companyAddress: "123 Licensing Avenue, Suite 500, San Francisco, CA 94107",
  companyWebsite: "www.incipit.com",
  projectDescription: "This proposal outlines our comprehensive IP licensing strategy services designed to maximize the value of Innovation Tech's patent portfolio through strategic licensing partnerships and royalty agreements.",
  projectScope: "Our team will analyze your existing IP assets, develop a strategic licensing program, identify potential partners, and negotiate favorable terms to generate royalty revenue from your intellectual property.",
  deliverables: [
    "Comprehensive IP portfolio assessment and valuation report",
    "Strategic licensing plan with target industries and companies",
    "10+ qualified licensing leads with partnership potential",
    "Template agreements customized to your IP requirements",
    "Negotiation support and deal structuring services",
    "Royalty management system implementation"
  ],
  timeline: [
    {
      phase: "Discovery & Assessment",
      duration: "2 Weeks",
      description: "Thorough analysis of your IP assets, market opportunities, and competitive landscape"
    },
    {
      phase: "Strategy Development",
      duration: "3 Weeks",
      description: "Creation of comprehensive licensing plan with clearly defined goals and metrics"
    },
    {
      phase: "Partner Identification",
      duration: "4 Weeks",
      description: "Research and outreach to identify qualified potential licensing partners"
    },
    {
      phase: "Agreement Negotiation",
      duration: "6 Weeks",
      description: "Development of agreement terms and negotiation support"
    },
    {
      phase: "Implementation & Monitoring",
      duration: "Ongoing",
      description: "Setup of royalty tracking systems and ongoing management support"
    }
  ],
  pricing: [
    {
      item: "IP Portfolio Assessment",
      price: 8500
    },
    {
      item: "Licensing Strategy Development",
      price: 12500
    },
    {
      item: "Partner Identification & Outreach",
      price: 15000
    },
    {
      item: "Agreement Template Development",
      price: 7500
    },
    {
      item: "Negotiation Support (80 hours)",
      price: 20000
    },
    {
      item: "Royalty Management System Setup",
      price: 6500
    }
  ],
  terms: "1. Payment Terms: 50% due upon project initiation, 50% due upon completion.\n\n2. Timeline: Project timeline begins upon receipt of initial payment and required documentation.\n\n3. Confidentiality: All client information will be kept strictly confidential.\n\n4. Scope Changes: Any modifications to project scope may result in timeline and fee adjustments.\n\n5. Termination: This agreement may be terminated with 30 days written notice, with payment due for work completed."
};

const ProposalGenerator = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('details');
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  
  // Form state (using sample data for now)
  const [proposalData, setProposalData] = useState<TemplateProps>(sampleProposal);
  
  const handleGenerate = () => {
    setIsGenerating(true);
    
    // Simulate API call with timeout
    setTimeout(() => {
      setIsGenerating(false);
      setIsGenerated(true);
      
      toast({
        title: "Proposal Generated",
        description: "Your proposal has been successfully generated and is ready to preview."
      });
      
      setActiveTab('preview');
    }, 1500);
  };
  
  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Your proposal is being prepared for download."
    });
  };
  
  const handleSendProposal = () => {
    toast({
      title: "Proposal Sent",
      description: `Your proposal has been sent to ${proposalData.client} at ${proposalData.clientCompany}.`
    });
  };
  
  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    }
  };
  
  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    }
  };
  
  // Render the appropriate template
  const renderTemplate = () => {
    switch(selectedTemplate) {
      case 'standard':
        return <StandardProposalTemplate {...proposalData} />;
      case 'modern':
        return <ModernProposalTemplate {...proposalData} />;
      case 'executive':
      case 'creative':
        // These would have their own implementations
        return <ModernProposalTemplate {...proposalData} />;
      default:
        return <StandardProposalTemplate {...proposalData} />;
    }
  };
  
  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Proposal Generator</h1>
          <p className="text-gray-500">Create professional client proposals</p>
        </div>
        <div className="flex gap-2">
          {isGenerated && (
            <>
              <Button variant="outline" onClick={handleSendProposal}>
                <Send size={18} className="mr-2" />
                Send Proposal
              </Button>
              <Button variant="outline" onClick={handleExport}>
                <Download size={18} className="mr-2" />
                Export PDF
              </Button>
            </>
          )}
        </div>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>
        
        <TabsContent value="details">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Step 1: Basic Information */}
              {currentStep === 1 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <span className="bg-brand-purple text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-2">1</span>
                      Basic Information
                    </CardTitle>
                    <CardDescription>Enter the basic proposal details</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Proposal Title</Label>
                      <Input 
                        id="title" 
                        placeholder="Enter proposal title" 
                        value={proposalData.title}
                        onChange={(e) => setProposalData({...proposalData, title: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="subtitle">Subtitle</Label>
                      <Input 
                        id="subtitle" 
                        placeholder="Enter subtitle or tagline" 
                        value={proposalData.subtitle}
                        onChange={(e) => setProposalData({...proposalData, subtitle: e.target.value})}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="proposalDate">Proposal Date</Label>
                        <Input 
                          id="proposalDate" 
                          type="date" 
                          value={proposalData.proposalDate}
                          onChange={(e) => setProposalData({...proposalData, proposalDate: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="validUntil">Valid Until</Label>
                        <Input 
                          id="validUntil" 
                          type="date" 
                          value={proposalData.validUntil}
                          onChange={(e) => setProposalData({...proposalData, validUntil: e.target.value})}
                        />
                      </div>
                    </div>
                    
                    <div className="pt-4">
                      <h3 className="text-sm font-medium mb-3">Client Information</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="client">Client Name</Label>
                          <Input 
                            id="client" 
                            placeholder="Enter client name" 
                            value={proposalData.client}
                            onChange={(e) => setProposalData({...proposalData, client: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="clientCompany">Client Company</Label>
                          <Input 
                            id="clientCompany" 
                            placeholder="Enter client company" 
                            value={proposalData.clientCompany}
                            onChange={(e) => setProposalData({...proposalData, clientCompany: e.target.value})}
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-4">
                      <h3 className="text-sm font-medium mb-3">Your Information</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="authorName">Your Name</Label>
                          <Input 
                            id="authorName" 
                            placeholder="Enter your name" 
                            value={proposalData.authorName}
                            onChange={(e) => setProposalData({...proposalData, authorName: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="authorTitle">Your Title</Label>
                          <Input 
                            id="authorTitle" 
                            placeholder="Enter your title" 
                            value={proposalData.authorTitle}
                            onChange={(e) => setProposalData({...proposalData, authorTitle: e.target.value})}
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div className="space-y-2">
                          <Label htmlFor="authorEmail">Your Email</Label>
                          <Input 
                            id="authorEmail" 
                            type="email"
                            placeholder="Enter your email" 
                            value={proposalData.authorEmail}
                            onChange={(e) => setProposalData({...proposalData, authorEmail: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="authorPhone">Your Phone</Label>
                          <Input 
                            id="authorPhone" 
                            placeholder="Enter your phone number" 
                            value={proposalData.authorPhone}
                            onChange={(e) => setProposalData({...proposalData, authorPhone: e.target.value})}
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-4">
                      <h3 className="text-sm font-medium mb-3">Company Information</h3>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="companyName">Company Name</Label>
                          <Input 
                            id="companyName" 
                            placeholder="Enter company name" 
                            value={proposalData.companyName}
                            onChange={(e) => setProposalData({...proposalData, companyName: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="companyAddress">Company Address</Label>
                          <Textarea 
                            id="companyAddress" 
                            placeholder="Enter company address" 
                            value={proposalData.companyAddress}
                            onChange={(e) => setProposalData({...proposalData, companyAddress: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="companyWebsite">Company Website</Label>
                          <Input 
                            id="companyWebsite" 
                            placeholder="Enter company website" 
                            value={proposalData.companyWebsite}
                            onChange={(e) => setProposalData({...proposalData, companyWebsite: e.target.value})}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
              
              {/* Step 2: Project Details */}
              {currentStep === 2 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <span className="bg-brand-purple text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-2">2</span>
                      Project Details
                    </CardTitle>
                    <CardDescription>Describe the project and its scope</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="projectDescription">Project Overview</Label>
                      <Textarea 
                        id="projectDescription" 
                        placeholder="Describe the project" 
                        rows={4}
                        value={proposalData.projectDescription}
                        onChange={(e) => setProposalData({...proposalData, projectDescription: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="projectScope">Project Scope</Label>
                      <Textarea 
                        id="projectScope" 
                        placeholder="Define the scope of work" 
                        rows={4}
                        value={proposalData.projectScope}
                        onChange={(e) => setProposalData({...proposalData, projectScope: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="deliverables">Deliverables</Label>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => {
                            setProposalData({
                              ...proposalData,
                              deliverables: [...proposalData.deliverables, ""]
                            });
                          }}
                        >
                          <Plus size={14} className="mr-1" /> Add
                        </Button>
                      </div>
                      <div className="space-y-2">
                        {proposalData.deliverables.map((deliverable, index) => (
                          <div key={index} className="flex gap-2">
                            <Input
                              value={deliverable}
                              onChange={(e) => {
                                const newDeliverables = [...proposalData.deliverables];
                                newDeliverables[index] = e.target.value;
                                setProposalData({...proposalData, deliverables: newDeliverables});
                              }}
                              placeholder={`Deliverable ${index + 1}`}
                              className="flex-1"
                            />
                            <Button 
                              variant="ghost" 
                              size="icon"
                              onClick={() => {
                                const newDeliverables = [...proposalData.deliverables];
                                newDeliverables.splice(index, 1);
                                setProposalData({...proposalData, deliverables: newDeliverables});
                              }}
                            >
                              <Trash size={16} />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
              
              {/* Step 3: Timeline */}
              {currentStep === 3 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <span className="bg-brand-purple text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-2">3</span>
                      Project Timeline
                    </CardTitle>
                    <CardDescription>Define project phases and timeline</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium">Project Phases</h3>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => {
                            setProposalData({
                              ...proposalData,
                              timeline: [...proposalData.timeline, {
                                phase: "",
                                duration: "",
                                description: ""
                              }]
                            });
                          }}
                        >
                          <Plus size={14} className="mr-1" /> Add Phase
                        </Button>
                      </div>
                      
                      <div className="space-y-4">
                        {proposalData.timeline.map((phase, index) => (
                          <Card key={index}>
                            <CardHeader className="pb-2">
                              <div className="flex items-center justify-between">
                                <CardTitle className="text-sm">Phase {index + 1}</CardTitle>
                                <Button 
                                  variant="ghost" 
                                  size="icon"
                                  onClick={() => {
                                    const newTimeline = [...proposalData.timeline];
                                    newTimeline.splice(index, 1);
                                    setProposalData({...proposalData, timeline: newTimeline});
                                  }}
                                >
                                  <Trash size={16} />
                                </Button>
                              </div>
                            </CardHeader>
                            <CardContent className="space-y-3 pt-0">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor={`phase-${index}`}>Phase Name</Label>
                                  <Input
                                    id={`phase-${index}`}
                                    value={phase.phase}
                                    onChange={(e) => {
                                      const newTimeline = [...proposalData.timeline];
                                      newTimeline[index].phase = e.target.value;
                                      setProposalData({...proposalData, timeline: newTimeline});
                                    }}
                                    placeholder="Phase name"
                                  />
                                </div>
                                <div className="space-y-2">
                                  <Label htmlFor={`duration-${index}`}>Duration</Label>
                                  <Input
                                    id={`duration-${index}`}
                                    value={phase.duration}
                                    onChange={(e) => {
                                      const newTimeline = [...proposalData.timeline];
                                      newTimeline[index].duration = e.target.value;
                                      setProposalData({...proposalData, timeline: newTimeline});
                                    }}
                                    placeholder="e.g. 2 weeks"
                                  />
                                </div>
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor={`description-${index}`}>Description</Label>
                                <Textarea
                                  id={`description-${index}`}
                                  value={phase.description}
                                  onChange={(e) => {
                                    const newTimeline = [...proposalData.timeline];
                                    newTimeline[index].description = e.target.value;
                                    setProposalData({...proposalData, timeline: newTimeline});
                                  }}
                                  placeholder="Describe this phase"
                                  rows={2}
                                />
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
              
              {/* Step 4: Pricing */}
              {currentStep === 4 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <span className="bg-brand-purple text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-2">4</span>
                      Pricing & Investment
                    </CardTitle>
                    <CardDescription>Define project costs and pricing structure</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium">Pricing Items</h3>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => {
                            setProposalData({
                              ...proposalData,
                              pricing: [...proposalData.pricing, {
                                item: "",
                                price: 0
                              }]
                            });
                          }}
                        >
                          <Plus size={14} className="mr-1" /> Add Item
                        </Button>
                      </div>
                      
                      <div className="space-y-3">
                        {proposalData.pricing.map((item, index) => (
                          <div key={index} className="grid grid-cols-12 gap-4 items-center">
                            <div className="col-span-7">
                              <Label htmlFor={`item-${index}`} className="sr-only">Item</Label>
                              <Input
                                id={`item-${index}`}
                                value={item.item}
                                onChange={(e) => {
                                  const newPricing = [...proposalData.pricing];
                                  newPricing[index].item = e.target.value;
                                  setProposalData({...proposalData, pricing: newPricing});
                                }}
                                placeholder="Item description"
                              />
                            </div>
                            <div className="col-span-4">
                              <Label htmlFor={`price-${index}`} className="sr-only">Price</Label>
                              <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                                <Input
                                  id={`price-${index}`}
                                  type="number"
                                  className="pl-8"
                                  value={item.price === 0 ? "" : item.price}
                                  onChange={(e) => {
                                    const newPricing = [...proposalData.pricing];
                                    newPricing[index].price = parseFloat(e.target.value) || 0;
                                    setProposalData({...proposalData, pricing: newPricing});
                                  }}
                                  placeholder="0.00"
                                />
                              </div>
                            </div>
                            <div className="col-span-1 flex items-center justify-center">
                              <Button 
                                variant="ghost" 
                                size="icon"
                                onClick={() => {
                                  const newPricing = [...proposalData.pricing];
                                  newPricing.splice(index, 1);
                                  setProposalData({...proposalData, pricing: newPricing});
                                }}
                              >
                                <Trash size={16} />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="pt-4 flex justify-end">
                        <div className="w-1/3">
                          <div className="flex justify-between font-medium text-lg">
                            <span>Total:</span>
                            <span>${proposalData.pricing.reduce((sum, item) => sum + item.price, 0).toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
              
              {/* Step 5: Terms & Finalization */}
              {currentStep === 5 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <span className="bg-brand-purple text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-2">5</span>
                      Terms & Finalization
                    </CardTitle>
                    <CardDescription>Define terms and finalize your proposal</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="terms">Terms & Conditions</Label>
                      <Textarea 
                        id="terms" 
                        placeholder="Enter terms and conditions" 
                        rows={6}
                        value={proposalData.terms}
                        onChange={(e) => setProposalData({...proposalData, terms: e.target.value})}
                      />
                    </div>
                    
                    <div className="pt-4">
                      <h3 className="text-sm font-medium mb-3">Proposal Preview</h3>
                      <div className="border rounded-md p-6 bg-gray-50">
                        <h2 className="text-xl font-bold mb-2">{proposalData.title || "Untitled Proposal"}</h2>
                        <p className="text-gray-600 mb-4">{proposalData.subtitle}</p>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div>
                            <p className="text-sm font-medium text-gray-500">Client</p>
                            <p>{proposalData.client}</p>
                            <p>{proposalData.clientCompany}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500">Date</p>
                            <p>{proposalData.proposalDate}</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-500">
                          Total Investment: ${proposalData.pricing.reduce((sum, item) => sum + item.price, 0).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    
                    <div className="pt-4">
                      <Button 
                        className="w-full bg-brand-purple hover:bg-brand-dark-purple"
                        onClick={handleGenerate}
                        disabled={isGenerating}
                      >
                        {isGenerating ? (
                          <span>Generating...</span>
                        ) : (
                          <>
                            <FilePlus size={18} className="mr-2" />
                            Generate Proposal
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
              
              <div className="flex justify-between">
                <Button 
                  variant="outline" 
                  onClick={prevStep}
                  disabled={currentStep === 1}
                >
                  <ArrowLeft size={16} className="mr-2" />
                  Previous
                </Button>
                <Button 
                  variant="default"
                  onClick={nextStep}
                  disabled={currentStep === 5}
                >
                  Next
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </div>
            </div>
            
            <div className="lg:col-span-1">
              <div className="sticky top-6 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Proposal Wizard</CardTitle>
                    <CardDescription>
                      Step {currentStep} of 5
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <div className="space-y-2">
                      <div className={`flex items-center gap-3 rounded-md p-3 ${currentStep === 1 ? 'bg-brand-purple/10 border border-brand-purple' : ''}`}>
                        <span className={`rounded-full w-6 h-6 flex items-center justify-center text-sm ${currentStep >= 1 ? 'bg-brand-purple text-white' : 'bg-gray-200'}`}>
                          {currentStep > 1 ? <Check size={14} /> : 1}
                        </span>
                        <span className={`flex-1 ${currentStep === 1 ? 'font-medium' : ''}`}>Basic Information</span>
                      </div>
                      
                      <div className={`flex items-center gap-3 rounded-md p-3 ${currentStep === 2 ? 'bg-brand-purple/10 border border-brand-purple' : ''}`}>
                        <span className={`rounded-full w-6 h-6 flex items-center justify-center text-sm ${currentStep >= 2 ? 'bg-brand-purple text-white' : 'bg-gray-200'}`}>
                          {currentStep > 2 ? <Check size={14} /> : 2}
                        </span>
                        <span className={`flex-1 ${currentStep === 2 ? 'font-medium' : ''}`}>Project Details</span>
                      </div>
                      
                      <div className={`flex items-center gap-3 rounded-md p-3 ${currentStep === 3 ? 'bg-brand-purple/10 border border-brand-purple' : ''}`}>
                        <span className={`rounded-full w-6 h-6 flex items-center justify-center text-sm ${currentStep >= 3 ? 'bg-brand-purple text-white' : 'bg-gray-200'}`}>
                          {currentStep > 3 ? <Check size={14} /> : 3}
                        </span>
                        <span className={`flex-1 ${currentStep === 3 ? 'font-medium' : ''}`}>Timeline</span>
                      </div>
                      
                      <div className={`flex items-center gap-3 rounded-md p-3 ${currentStep === 4 ? 'bg-brand-purple/10 border border-brand-purple' : ''}`}>
                        <span className={`rounded-full w-6 h-6 flex items-center justify-center text-sm ${currentStep >= 4 ? 'bg-brand-purple text-white' : 'bg-gray-200'}`}>
                          {currentStep > 4 ? <Check size={14} /> : 4}
                        </span>
                        <span className={`flex-1 ${currentStep === 4 ? 'font-medium' : ''}`}>Pricing</span>
                      </div>
                      
                      <div className={`flex items-center gap-3 rounded-md p-3 ${currentStep === 5 ? 'bg-brand-purple/10 border border-brand-purple' : ''}`}>
                        <span className={`rounded-full w-6 h-6 flex items-center justify-center text-sm ${currentStep >= 5 ? 'bg-brand-purple text-white' : 'bg-gray-200'}`}>
                          5
                        </span>
                        <span className={`flex-1 ${currentStep === 5 ? 'font-medium' : ''}`}>Terms & Finalization</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Template</CardTitle>
                    <CardDescription>
                      Current template: {selectedTemplate.charAt(0).toUpperCase() + selectedTemplate.slice(1)}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => setActiveTab('templates')}
                    >
                      <Settings size={16} className="mr-2" />
                      Change Template
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="preview">
          {isGenerated ? (
            <Card>
              <CardContent className="p-6">
                <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
                  {renderTemplate()}
                </div>
              </CardContent>
              <CardFooter className="flex justify-end gap-2 border-t bg-gray-50 p-4">
                <Button variant="outline" onClick={handleSendProposal}>
                  <Send size={18} className="mr-2" />
                  Send Proposal
                </Button>
                <Button variant="outline" onClick={handleExport}>
                  <Download size={18} className="mr-2" />
                  Export PDF
                </Button>
              </CardFooter>
            </Card>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center border rounded-lg bg-gray-50">
              <FileText size={64} className="text-gray-300 mb-4" />
              <h3 className="text-lg font-medium mb-2">No Proposal Generated Yet</h3>
              <p className="text-gray-500 max-w-md mb-6">
                Complete your proposal details and generate a preview to see how your proposal will look.
              </p>
              <Button onClick={() => setActiveTab('details')}>
                Back to Details
              </Button>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="templates">
          <Card>
            <CardHeader>
              <CardTitle>Choose a Template</CardTitle>
              <CardDescription>Select a proposal template style</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div 
                  className={`border rounded-md p-2 flex flex-col items-center cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedTemplate === 'standard' ? 'bg-brand-purple/10 border-brand-purple ring-1 ring-brand-purple' : 'border-gray-200'
                  }`}
                  onClick={() => setSelectedTemplate('standard')}
                >
                  <div className="relative w-full">
                    <StandardTemplateThumbnail />
                    {selectedTemplate === 'standard' && (
                      <div className="absolute top-0 right-0 -mt-2 -mr-2 bg-brand-purple text-white rounded-full p-1">
                        <Check size={12} />
                      </div>
                    )}
                  </div>
                  <span className="text-xs mt-2 font-medium">Standard</span>
                </div>
                
                <div 
                  className={`border rounded-md p-2 flex flex-col items-center cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedTemplate === 'modern' ? 'bg-brand-purple/10 border-brand-purple ring-1 ring-brand-purple' : 'border-gray-200'
                  }`}
                  onClick={() => setSelectedTemplate('modern')}
                >
                  <div className="relative w-full">
                    <ModernTemplateThumbnail />
                    {selectedTemplate === 'modern' && (
                      <div className="absolute top-0 right-0 -mt-2 -mr-2 bg-brand-purple text-white rounded-full p-1">
                        <Check size={12} />
                      </div>
                    )}
                  </div>
                  <span className="text-xs mt-2 font-medium">Modern</span>
                </div>
                
                <div 
                  className={`border rounded-md p-2 flex flex-col items-center cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedTemplate === 'executive' ? 'bg-brand-purple/10 border-brand-purple ring-1 ring-brand-purple' : 'border-gray-200'
                  }`}
                  onClick={() => setSelectedTemplate('executive')}
                >
                  <div className="relative w-full">
                    <ExecutiveTemplateThumbnail />
                    {selectedTemplate === 'executive' && (
                      <div className="absolute top-0 right-0 -mt-2 -mr-2 bg-brand-purple text-white rounded-full p-1">
                        <Check size={12} />
                      </div>
                    )}
                  </div>
                  <span className="text-xs mt-2 font-medium">Executive</span>
                </div>
                
                <div 
                  className={`border rounded-md p-2 flex flex-col items-center cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedTemplate === 'creative' ? 'bg-brand-purple/10 border-brand-purple ring-1 ring-brand-purple' : 'border-gray-200'
                  }`}
                  onClick={() => setSelectedTemplate('creative')}
                >
                  <div className="relative w-full">
                    <CreativeTemplateThumbnail />
                    {selectedTemplate === 'creative' && (
                      <div className="absolute top-0 right-0 -mt-2 -mr-2 bg-brand-purple text-white rounded-full p-1">
                        <Check size={12} />
                      </div>
                    )}
                  </div>
                  <span className="text-xs mt-2 font-medium">Creative</span>
                </div>
              </div>
              
              <div className="mt-6">
                <Button 
                  variant="default" 
                  className="w-full bg-brand-purple hover:bg-brand-dark-purple" 
                  onClick={() => setActiveTab('details')}
                >
                  Apply Template
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
          
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Template Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                {renderTemplate()}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </Layout>
  );
};

export default ProposalGenerator;
