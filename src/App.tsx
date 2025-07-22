import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from '@/pages/Home';
import Dashboard from '@/pages/Dashboard';
import Licensing from '@/pages/Licensing';
import Agreements from '@/pages/Agreements';
import AgreementTemplates from '@/pages/AgreementTemplates';
import RoyalFin from '@/pages/RoyalFin';
import RoyalFinDashboard from '@/components/royalfin/RoyaltyDashboard';
import RoyalFinReportGenerator from '@/pages/RoyalFinReportGenerator';
import SmartAgreements from '@/pages/SmartAgreements';
import Payments from '@/pages/Payments';
import Team from '@/pages/Team';
import Settings from '@/pages/Settings';
import ProposalGenerator from '@/pages/ProposalGenerator';
import ContractTemplates from '@/pages/ContractTemplates';
import ProjectDetails from '@/pages/ProjectDetails';
import Projects from '@/pages/Projects';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/licensing" element={<Licensing />} />
        <Route path="/agreements" element={<Agreements />} />
        <Route path="/agreements/templates" element={<AgreementTemplates />} />
        <Route path="/royalfin" element={<RoyalFin />} />
        <Route path="/royalfin/dashboard" element={<RoyalFinDashboard />} />
        <Route path="/royalfin/reports/generator" element={<RoyalFinReportGenerator />} />
        <Route path="/smart-agreement" element={<SmartAgreements />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/team" element={<Team />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/proposals" element={<ProposalGenerator />} />
        <Route path="/contracts/templates" element={<ContractTemplates />} />
        <Route path="/project-details/:id" element={<ProjectDetails />} />
         <Route path="/projects" element={<Projects />} />
      </Routes>
    </Router>
  );
}

export default App;
