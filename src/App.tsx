
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "@/pages/Dashboard";
import Projects from "@/pages/Projects";
import ProjectDetails from "@/pages/ProjectDetails";
import Licensing from "@/pages/Licensing";
import NotFound from "./pages/NotFound";
import AgreementRepository from "@/pages/AgreementRepository";
import AgreementEditor from "@/pages/AgreementEditor";
import AgreementTemplates from "@/pages/AgreementTemplates";
import LicensingBuilder from "@/pages/LicensingBuilder";
import ContractRepository from "@/pages/ContractRepository";
import RoyalFin from "@/pages/RoyalFin";
import RoyalFinDashboard from "@/pages/RoyalFinDashboard";
import RoyalFinPayments from "@/pages/RoyalFinPayments";
import RoyalFinDetails from "@/pages/RoyalFinDetails";
import RoyalFinAnalytics from "@/pages/RoyalFinAnalytics";

// Add new RoyalFin page imports
import RoyalFinNewAgreement from "@/pages/RoyalFinNewAgreement";
import RoyalFinPaymentProcess from "@/pages/RoyalFinPaymentProcess";

// Create the QueryClient outside the component
const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/project-details/:id" element={<ProjectDetails />} />
            <Route path="/licensing" element={<Licensing />} />
            <Route path="/agreements" element={<AgreementRepository />} />
            <Route path="/agreements/editor" element={<AgreementEditor />} />
            <Route path="/agreements/templates" element={<AgreementTemplates />} />
            <Route path="/builder" element={<LicensingBuilder />} />
            <Route path="/contracts" element={<ContractRepository />} />

            {/* RoyalFin Routes */}
            <Route path="/royalfin" element={<RoyalFin />} />
            <Route path="/royalfin/dashboard" element={<RoyalFinDashboard />} />
            <Route path="/royalfin/payments" element={<RoyalFinPayments />} />
            <Route path="/royalfin/details/:entityType/:id" element={<RoyalFinDetails />} />
            <Route path="/royalfin/analytics" element={<RoyalFinAnalytics />} />
            
            {/* New RoyalFin Routes */}
            <Route path="/royalfin/royalty/new" element={<RoyalFinNewAgreement />} />
            <Route path="/royalfin/payments/process/:id" element={<RoyalFinPaymentProcess />} />
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
