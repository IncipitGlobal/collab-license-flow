import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import RoyalFin from './pages/RoyalFin';
import RoyalFinDashboard from './pages/RoyalFinDashboard';
import RoyalFinDetails from './pages/RoyalFinDetails';
import RoyalFinNewAgreement from './pages/RoyalFinNewAgreement';
import RoyalFinAnalytics from './pages/RoyalFinAnalytics';
import RoyalFinInsight from './pages/RoyalFinInsight';
import RoyalFinPayments from './pages/RoyalFinPayments';
import RoyalFinPaymentProcess from './pages/RoyalFinPaymentProcess';
import RoyalFinReportGenerator from './pages/RoyalFinReportGenerator';
import RoyalFinReportPreview from './pages/RoyalFinReportPreview';
import RoyaltyStatementGenerator from './pages/RoyaltyStatementGenerator';
import AgreementRepositoryPage from './pages/AgreementRepositoryPage';
import ContractEditorPage from './pages/ContractEditorPage';
import RoyaltySmartBuilder from './pages/RoyaltySmartBuilder';
import SmartLicensingAgreement from './pages/SmartLicensingAgreement';
import MultiTokenSLA from './pages/MultiTokenSLA';
import AgreementRepository from './pages/AgreementRepository';
import AgreementTemplates from './pages/AgreementTemplates';
import AgreementEditor from './pages/AgreementEditor';
import ContractRepository from './pages/ContractRepository';
import Licensing from './pages/Licensing';
import LicensingBuilder from './pages/LicensingBuilder';
import ProposalGenerator from './pages/ProposalGenerator';
import InvoiceGenerator from './pages/InvoiceGenerator';
import IPYieldHubMarketplace from './pages/IPYieldHubMarketplace';
import IPYieldHubIPX from './pages/IPYieldHubIPX';
import IPYieldHubPrism from './pages/IPYieldHubPrism';
import KnowledgeBase from './pages/KnowledgeBase';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import ContractTemplates from '@/pages/ContractTemplates';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="/royalfin" element={<RoyalFin />} />
        <Route path="/royalfin/dashboard" element={<RoyalFinDashboard />} />
        <Route path="/royalfin/details/:id" element={<RoyalFinDetails />} />
        <Route path="/royalfin/new-agreement" element={<RoyalFinNewAgreement />} />
        <Route path="/royalfin/analytics" element={<RoyalFinAnalytics />} />
        <Route path="/royalfin/insight" element={<RoyalFinInsight />} />
        <Route path="/royalfin/payments" element={<RoyalFinPayments />} />
        <Route path="/royalfin/payments/process" element={<RoyalFinPaymentProcess />} />
        <Route path="/royalfin/reports" element={<RoyalFinReportGenerator />} />
        <Route path="/royalfin/reports/preview" element={<RoyalFinReportPreview />} />
        <Route path="/royalfin/smart-agreement" element={<RoyaltySmartBuilder />} />
        <Route path="/royalfin/sla-builder" element={<SmartLicensingAgreement />} />
        <Route path="/pandora-sla" element={<MultiTokenSLA />} />
        <Route path="/agreements" element={<AgreementRepository />} />
        <Route path="/agreements/repository" element={<AgreementRepositoryPage />} />
        <Route path="/agreements/templates" element={<AgreementTemplates />} />
        <Route path="/agreements/editor" element={<AgreementEditor />} />
        <Route path="/contracts" element={<ContractRepository />} />
        <Route path="/contracts/editor" element={<ContractEditorPage />} />
        <Route path="/contracts/repository" element={<ContractRepository />} />
        <Route path="/royalfin/royalty" element={<RoyalFinDashboard />} />
        <Route path="/royalfin/statements/generate" element={<RoyaltyStatementGenerator />} />
        <Route path="/licensing" element={<Licensing />} />
        <Route path="/licensing/builder" element={<LicensingBuilder />} />
        <Route path="/proposals" element={<ProposalGenerator />} />
        <Route path="/invoices" element={<InvoiceGenerator />} />
        <Route path="/ipyieldhub/marketplace" element={<IPYieldHubMarketplace />} />
        <Route path="/ipyieldhub/ipx" element={<IPYieldHubIPX />} />
        <Route path="/ipyieldhub/prism" element={<IPYieldHubPrism />} />
        <Route path="/knowledge" element={<KnowledgeBase />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/contracts/templates" element={<ContractTemplates />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
