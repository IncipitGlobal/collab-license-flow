
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';

import Index from './pages/Index';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import Licensing from './pages/Licensing';
import LicensingBuilder from './pages/LicensingBuilder';
import AgreementEditor from './pages/AgreementEditor';
import AgreementRepository from './pages/AgreementRepository';
import AgreementTemplates from './pages/AgreementTemplates';
import ContractRepository from './pages/ContractRepository';

// RoyalFin routes
import RoyalFin from './pages/RoyalFin';
import RoyalFinDashboard from './pages/RoyalFinDashboard';
import RoyalFinDetails from './pages/RoyalFinDetails';
import RoyalFinAnalytics from './pages/RoyalFinAnalytics';
import RoyalFinPayments from './pages/RoyalFinPayments';
import RoyalFinPaymentProcess from './pages/RoyalFinPaymentProcess';
import RoyalFinNewAgreement from './pages/RoyalFinNewAgreement';

// New pages for the mockups
import RoyalFinReportGenerator from './pages/RoyalFinReportGenerator';
import RoyalFinReportPreview from './pages/RoyalFinReportPreview';
import RoyalFinInsight from './pages/RoyalFinInsight';

// Create a new QueryClient
const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
          <Route path="/licensing" element={<Licensing />} />
          <Route path="/licensing/builder" element={<LicensingBuilder />} />
          <Route path="/agreements/editor" element={<AgreementEditor />} />
          <Route path="/agreements/repository" element={<AgreementRepository />} />
          <Route path="/agreements/templates" element={<AgreementTemplates />} />
          <Route path="/contracts/repository" element={<ContractRepository />} />
          
          {/* RoyalFin routes */}
          <Route path="/royalfin" element={<RoyalFin />} />
          <Route path="/royalfin/dashboard" element={<RoyalFinDashboard />} />
          <Route path="/royalfin/analytics" element={<RoyalFinAnalytics />} />
          <Route path="/royalfin/payments" element={<RoyalFinPayments />} />
          <Route path="/royalfin/payments/process/:id" element={<RoyalFinPaymentProcess />} />
          <Route path="/royalfin/details/:type/:id" element={<RoyalFinDetails />} />
          <Route path="/royalfin/royalty" element={<RoyalFinNewAgreement />} />
          <Route path="/royalfin/royalty/new" element={<RoyalFinNewAgreement />} />
          
          {/* New routes for mockups */}
          <Route path="/royalfin/reports/generate" element={<RoyalFinReportGenerator />} />
          <Route path="/royalfin/reports/preview" element={<RoyalFinReportPreview />} />
          <Route path="/royalfin/insights/:insightId" element={<RoyalFinInsight />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
        <Toaster />
      </Router>
    </QueryClientProvider>
  );
}

export default App;
