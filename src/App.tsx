
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from '@/pages/Dashboard';
import Projects from '@/pages/Projects';
import Licensing from '@/pages/Licensing';
import AgreementEditor from '@/pages/AgreementEditor';
import RoyalFin from '@/pages/RoyalFin';
import AgreementTemplates from '@/pages/AgreementTemplates';
import AgreementRepository from '@/pages/AgreementRepository';
import ContractRepository from '@/pages/ContractRepository';
import LicensingBuilder from '@/pages/LicensingBuilder';
import NotFound from '@/pages/NotFound';
import ProjectDetails from '@/pages/ProjectDetails';
import { Toaster } from '@/components/ui/toaster';
import RoyalFinPayments from '@/pages/RoyalFinPayments';
import RoyalFinPaymentProcess from '@/pages/RoyalFinPaymentProcess';
import RoyalFinAnalytics from '@/pages/RoyalFinAnalytics';
import RoyalFinReportGenerator from '@/pages/RoyalFinReportGenerator';
import RoyalFinReportPreview from '@/pages/RoyalFinReportPreview';
import RoyalFinDetails from '@/pages/RoyalFinDetails';
import RoyalFinDashboard from '@/pages/RoyalFinDashboard';
import RoyalFinNewAgreement from '@/pages/RoyalFinNewAgreement';
import RoyalFinInsight from '@/pages/RoyalFinInsight';
import InvoiceGenerator from '@/pages/InvoiceGenerator';
import ProposalGenerator from '@/pages/ProposalGenerator';
import Index from '@/pages/Index';
import IPYieldHubMarketplace from '@/pages/IPYieldHubMarketplace';
import IPYieldHubPrism from '@/pages/IPYieldHubPrism';
import IPYieldHubIPX from '@/pages/IPYieldHubIPX';
import Profile from '@/pages/Profile';
import KnowledgeBase from '@/pages/KnowledgeBase';
import RoyaltySmartBuilder from '@/pages/RoyaltySmartBuilder';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/project-details/:id" element={<ProjectDetails />} />
        <Route path="/licensing" element={<Licensing />} />
        <Route path="/agreements/editor" element={<AgreementEditor />} />
        <Route path="/agreements/editor/:id" element={<AgreementEditor />} />
        <Route path="/agreements/templates" element={<AgreementTemplates />} />
        <Route path="/agreements/repository" element={<AgreementRepository />} />
        <Route path="/contracts/repository" element={<ContractRepository />} />
        <Route path="/contracts/editor" element={<AgreementEditor />} />
        <Route path="/contracts/editor/:id" element={<AgreementEditor />} />
        <Route path="/licensing/builder" element={<LicensingBuilder />} />
        <Route path="/royalfin" element={<RoyalFin />} />
        <Route path="/royalfin/payments" element={<RoyalFinPayments />} />
        <Route path="/royalfin/payment-process" element={<RoyalFinPaymentProcess />} />
        <Route path="/royalfin/analytics" element={<RoyalFinAnalytics />} />
        <Route path="/royalfin/reports/generate" element={<RoyalFinReportGenerator />} />
        <Route path="/royalfin/reports/preview" element={<RoyalFinReportPreview />} />
        <Route path="/royalfin/details" element={<RoyalFinDetails />} />
        <Route path="/royalfin/dashboard" element={<RoyalFinDashboard />} />
        <Route path="/royalfin/new-agreement" element={<RoyalFinNewAgreement />} />
        <Route path="/royalfin/smart-agreement" element={<RoyaltySmartBuilder />} />
        <Route path="/royalfin/insight" element={<RoyalFinInsight />} />
        <Route path="/royalfin/invoice" element={<InvoiceGenerator />} />
        <Route path="/royalfin/proposal" element={<ProposalGenerator />} />
        {/* IP Yield Hub Routes */}
        <Route path="/ipyieldhub/marketplace" element={<IPYieldHubMarketplace />} />
        <Route path="/ipyieldhub/prism" element={<IPYieldHubPrism />} />
        <Route path="/ipyieldhub/ipx" element={<IPYieldHubIPX />} />
        {/* User Routes */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/knowledge-base" element={<KnowledgeBase />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;
