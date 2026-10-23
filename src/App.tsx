
import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/contexts/AuthContext';
import Index from '@/pages/Index';
import Experience from '@/pages/Experience';
import Studio from '@/pages/Studio';
import Auth from '@/pages/Auth';
import Dashboard from '@/pages/Dashboard';
import Projects from '@/pages/Projects';
import ProjectDetails from '@/pages/ProjectDetails';
import AgreementRepositoryPage from '@/pages/AgreementRepositoryPage';
import AgreementTemplates from '@/pages/AgreementTemplates';
import AgreementEditor from '@/pages/AgreementEditor';
import AgreementRepository from '@/pages/AgreementRepository';
import ContractTemplates from '@/pages/ContractTemplates';
import ContractEditorPage from '@/pages/ContractEditorPage';
import ContractRepository from '@/pages/ContractRepository';
import Licensing from '@/pages/Licensing';
import LicensingBuilder from '@/pages/LicensingBuilder';
import SmartLicensingAgreement from '@/pages/SmartLicensingAgreement';
import MultiTokenSLA from '@/pages/MultiTokenSLA';
import RoyalFin from '@/pages/RoyalFin';
import RoyalFinDashboard from '@/pages/RoyalFinDashboard';
import RoyalFinNewAgreement from '@/pages/RoyalFinNewAgreement';
import RoyalFinDetails from '@/pages/RoyalFinDetails';
import RoyalFinAnalytics from '@/pages/RoyalFinAnalytics';
import RoyalFinInsight from '@/pages/RoyalFinInsight';
import RoyalFinPayments from '@/pages/RoyalFinPayments';
import RoyalFinPaymentProcess from '@/pages/RoyalFinPaymentProcess';
import RoyaltySmartBuilder from '@/pages/RoyaltySmartBuilder';
import RoyaltyStatementGenerator from '@/pages/RoyaltyStatementGenerator';
import RoyalFinReportGenerator from '@/pages/RoyalFinReportGenerator';
import RoyalFinReportPreview from '@/pages/RoyalFinReportPreview';
import RoyalFinSmartAgreement from '@/pages/RoyalFinSmartAgreement';
import RoyalFinStatements from '@/pages/RoyalFinStatements';
import RevenueReports from '@/pages/RevenueReports';
import PaymentSchedulePage from '@/pages/PaymentSchedulePage';
import RoyaltyStructures from '@/pages/RoyaltyStructures';
import IPYieldHubIPX from '@/pages/IPYieldHubIPX';
import IPYieldHubMarketplace from '@/pages/IPYieldHubMarketplace';
import IPYieldHubPrism from '@/pages/IPYieldHubPrism';
import ProposalGenerator from '@/pages/ProposalGenerator';
import ReportsGenerator from '@/pages/ReportsGenerator';
import InvoiceGenerator from '@/pages/InvoiceGenerator';
import KnowledgeBase from '@/pages/KnowledgeBase';
import Profile from '@/pages/Profile';
import NotFound from '@/pages/NotFound';
import BrandProtection from "./pages/BrandProtection";
import CopyrightRegistry from "./pages/CopyrightRegistry";
import UIAudit from '@/pages/UIAudit';
import NotificationHistory from '@/pages/NotificationHistory';
import ApprovalDashboard from '@/pages/ApprovalDashboard';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/project-details/:id" element={<ProjectDetails />} />
            <Route path="/agreements" element={<AgreementRepositoryPage />} />
            <Route path="/agreements/templates" element={<AgreementTemplates />} />
            <Route path="/agreements/editor" element={<AgreementEditor />} />
            <Route path="/agreements/repository" element={<AgreementRepository />} />
            <Route path="/contracts/templates" element={<ContractTemplates />} />
            <Route path="/contracts/editor" element={<ContractEditorPage />} />
            <Route path="/contracts/repository" element={<ContractRepository />} />
            <Route path="/licensing" element={<Licensing />} />
            <Route path="/licensing/builder" element={<LicensingBuilder />} />
            <Route path="/sla" element={<SmartLicensingAgreement />} />
            <Route path="/sla/multi-token" element={<MultiTokenSLA />} />
            <Route path="/notifications/history" element={<NotificationHistory />} />
            <Route path="/approvals" element={<ApprovalDashboard />} />
            <Route path="/royalfin" element={<RoyalFin />} />
            <Route path="/royalfin/dashboard" element={<RoyalFinDashboard />} />
            <Route path="/royalfin/new-agreement" element={<RoyalFinNewAgreement />} />
            <Route path="/royalfin/details/:id" element={<RoyalFinDetails />} />
            <Route path="/royalfin/analytics" element={<RoyalFinAnalytics />} />
            <Route path="/royalfin/insights" element={<RoyalFinInsight />} />
            <Route path="/royalfin/payments" element={<RoyalFinPayments />} />
            <Route path="/royalfin/payment-process/:id" element={<RoyalFinPaymentProcess />} />
            <Route path="/royalty/smart-builder" element={<RoyaltySmartBuilder />} />
            <Route path="/royalty/statement-generator" element={<RoyaltyStatementGenerator />} />
            <Route path="/royalty/report-generator" element={<RoyalFinReportGenerator />} />
            <Route path="/royalty/report-preview" element={<RoyalFinReportPreview />} />
            <Route path="/royalfin/smart-agreement" element={<RoyalFinSmartAgreement />} />
            <Route path="/royalfin/statements/generate" element={<RoyalFinStatements />} />
            <Route path="/royalfin/reports/revenue" element={<RevenueReports />} />
            <Route path="/royalfin/payments/schedule" element={<PaymentSchedulePage />} />
            <Route path="/royalfin/royalty/structures" element={<RoyaltyStructures />} />
            <Route path="/ipyieldhub/ipx" element={<IPYieldHubIPX />} />
            <Route path="/ipyieldhub/marketplace" element={<IPYieldHubMarketplace />} />
            <Route path="/ipyieldhub/prism" element={<IPYieldHubPrism />} />
            <Route path="/proposals" element={<ProposalGenerator />} />
            <Route path="/invoices" element={<InvoiceGenerator />} />
            <Route path="/royalfin/invoice" element={<InvoiceGenerator />} />
            <Route path="/royalfin/proposal" element={<ProposalGenerator />} />
            <Route path="/reports/generate" element={<ReportsGenerator />} />
            <Route path="/royalfin/reports/generate" element={<ReportsGenerator />} />
            <Route path="/knowledge-base" element={<KnowledgeBase />} />
            <Route path="/profile" element={<Profile />} />
<Route path="/brand-protection" element={<BrandProtection />} />
            <Route path="/copyright-registry" element={<CopyrightRegistry />} />
            <Route path="/ui-audit" element={<UIAudit />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Toaster />
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
