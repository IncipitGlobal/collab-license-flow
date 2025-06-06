
import { HomeIcon, UserIcon, SettingsIcon } from "lucide-react";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import Licensing from "./pages/Licensing";
import AgreementEditor from "./pages/AgreementEditor";
import AgreementTemplates from "./pages/AgreementTemplates";
import AgreementRepository from "./pages/AgreementRepository";
import ContractRepository from "./pages/ContractRepository";
import LicensingBuilder from "./pages/LicensingBuilder";
import RoyalFin from "./pages/RoyalFin";
import RoyalFinDashboard from "./pages/RoyalFinDashboard";
import RoyalFinPayments from "./pages/RoyalFinPayments";
import RoyalFinPaymentProcess from "./pages/RoyalFinPaymentProcess";
import RoyalFinAnalytics from "./pages/RoyalFinAnalytics";
import RoyalFinDetails from "./pages/RoyalFinDetails";
import RoyalFinInsight from "./pages/RoyalFinInsight";
import RoyalFinNewAgreement from "./pages/RoyalFinNewAgreement";
import RoyalFinReportGenerator from "./pages/RoyalFinReportGenerator";
import RoyalFinReportPreview from "./pages/RoyalFinReportPreview";
import RoyaltySmartBuilder from "./pages/RoyaltySmartBuilder";
import InvoiceGenerator from "./pages/InvoiceGenerator";
import ProposalGenerator from "./pages/ProposalGenerator";
import RoyalFinInvoice from "./pages/RoyalFinInvoice";
import RoyalFinProposal from "./pages/RoyalFinProposal";
import Profile from "./pages/Profile";
import KnowledgeBase from "./pages/KnowledgeBase";
import IPYieldHubIPX from "./pages/IPYieldHubIPX";
import IPYieldHubMarketplace from "./pages/IPYieldHubMarketplace";
import IPYieldHubPrism from "./pages/IPYieldHubPrism";
import NotFound from "./pages/NotFound";

/**
 * Central place for defining the navigation items. Used for navigation components and routing.
 */
export const navItems = [
  {
    title: "Home",
    to: "/",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <Index />,
  },
  {
    title: "Dashboard",
    to: "/dashboard",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <Dashboard />,
  },
  {
    title: "Projects",
    to: "/projects",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <Projects />,
  },
  {
    title: "Project Details",
    to: "/projects/:id",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <ProjectDetails />,
  },
  {
    title: "Licensing",
    to: "/licensing",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <Licensing />,
  },
  {
    title: "Agreement Editor",
    to: "/agreements/editor",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <AgreementEditor />,
  },
  {
    title: "Agreement Templates",
    to: "/agreements/templates",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <AgreementTemplates />,
  },
  {
    title: "Agreement Repository",
    to: "/agreements/repository",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <AgreementRepository />,
  },
  {
    title: "Contract Repository",
    to: "/contracts/repository",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <ContractRepository />,
  },
  {
    title: "Licensing Builder",
    to: "/licensing/builder",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <LicensingBuilder />,
  },
  {
    title: "RoyalFin",
    to: "/royalfin",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <RoyalFin />,
  },
  {
    title: "RoyalFin Dashboard",
    to: "/royalfin/dashboard",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <RoyalFinDashboard />,
  },
  {
    title: "RoyalFin Payments",
    to: "/royalfin/payments",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <RoyalFinPayments />,
  },
  {
    title: "RoyalFin Payment Process",
    to: "/royalfin/payments/new",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <RoyalFinPaymentProcess />,
  },
  {
    title: "RoyalFin Analytics",
    to: "/royalfin/analytics",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <RoyalFinAnalytics />,
  },
  {
    title: "RoyalFin Details",
    to: "/royalfin/details/*",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <RoyalFinDetails />,
  },
  {
    title: "RoyalFin Insight",
    to: "/royalfin/insights/*",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <RoyalFinInsight />,
  },
  {
    title: "RoyalFin New Agreement",
    to: "/royalfin/smart-agreement",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <RoyalFinNewAgreement />,
  },
  {
    title: "RoyalFin Report Generator",
    to: "/royalfin/reports/generate",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <RoyalFinReportGenerator />,
  },
  {
    title: "RoyalFin Report Preview",
    to: "/royalfin/reports/preview",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <RoyalFinReportPreview />,
  },
  {
    title: "Royalty Smart Builder",
    to: "/royalfin/royalty/new",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <RoyaltySmartBuilder />,
  },
  {
    title: "Invoice Generator",
    to: "/invoice",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <InvoiceGenerator />,
  },
  {
    title: "Proposal Generator",
    to: "/proposal",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <ProposalGenerator />,
  },
  {
    title: "RoyalFin Invoice",
    to: "/royalfin/invoice",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <RoyalFinInvoice />,
  },
  {
    title: "RoyalFin Proposal",
    to: "/royalfin/proposal",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <RoyalFinProposal />,
  },
  {
    title: "Profile",
    to: "/profile",
    icon: <UserIcon className="h-4 w-4" />,
    page: <Profile />,
  },
  {
    title: "Knowledge Base",
    to: "/knowledge",
    icon: <SettingsIcon className="h-4 w-4" />,
    page: <KnowledgeBase />,
  },
  {
    title: "IPYieldHub IPX",
    to: "/ipyieldhub/ipx",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <IPYieldHubIPX />,
  },
  {
    title: "IPYieldHub Marketplace",
    to: "/ipyieldhub/marketplace",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <IPYieldHubMarketplace />,
  },
  {
    title: "IPYieldHub Prism",
    to: "/ipyieldhub/prism",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <IPYieldHubPrism />,
  },
  {
    title: "Not Found",
    to: "*",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <NotFound />,
  },
];
