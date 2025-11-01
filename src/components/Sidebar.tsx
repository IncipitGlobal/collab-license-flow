
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  FileText, 
  Package2, 
  Users, 
  BarChart3, 
  Cog, 
  ChevronDown, 
  ChevronRight,
  FileEdit,
  Files,
  FolderArchive,
  Wand,
  DollarSign,
  Coins,
  Receipt,
  CreditCard,
  Lightbulb,
  MessageSquare,
  Globe,
  Network,
  UserRound,
  BookOpen,
  FileCheck
} from 'lucide-react';

interface SidebarItemProps {
  icon: React.ReactNode;
  text: string;
  active?: boolean;
  isNew?: boolean;
  path: string;
}

interface SidebarAccordionProps {
  icon: React.ReactNode;
  text: string;
  active?: boolean;
  isNew?: boolean;
  children?: React.ReactNode;
}

const SidebarItem = ({ icon, text, active = false, isNew = false, path }: SidebarItemProps) => (
  <Link to={path} className={`sidebar-item ${active ? 'sidebar-item-active' : ''}`}>
    {icon}
    <span className="flex-1">{text}</span>
    {isNew && <span className="badge-new">New</span>}
  </Link>
);

const SidebarAccordion = ({ icon, text, active = false, isNew = false, children }: SidebarAccordionProps) => {
  const [isOpen, setIsOpen] = useState(active);
  
  return (
    <div>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`sidebar-item w-full ${active ? 'sidebar-item-active' : ''}`}
      >
        {icon}
        <span className="flex-1 text-left">{text}</span>
        {isNew && <span className="badge-new">New</span>}
        {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
      </button>
      
      {isOpen && (
        <div className="ml-7 mt-1 space-y-1 border-l-2 border-gray-100 pl-4">
          {children}
        </div>
      )}
    </div>
  );
};

const Sidebar = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  
  // Check if the current path is in a specific section
  const isInLicensingSection = currentPath.includes('/licensing') || 
                              currentPath.includes('/agreements') || 
                              currentPath.includes('/templates') || 
                              currentPath.includes('/builder') ||
                              currentPath.includes('/contracts');

  const isInRoyalFinSection = currentPath.includes('/royalfin');
  
  const isInIPYieldHubSection = currentPath.includes('/ipyieldhub');

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-200">
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <h1 className="text-xl font-bold">Incipit</h1>
      </div>
      
      <nav className="p-4 space-y-1.5">
        <SidebarItem 
          icon={<LayoutDashboard size={18} />} 
          text="Dashboard" 
          active={currentPath === '/dashboard' || currentPath === '/'}
          path="/dashboard"
        />
        <SidebarItem 
          icon={<Package2 size={18} />} 
          text="IP Assets" 
          isNew={true}
          path="/assets"
        />
        <SidebarItem 
          icon={<FileText size={18} />} 
          text="IP Catalog"
          path="/catalog" 
        />
        
        <SidebarAccordion 
          icon={<FileText size={18} />} 
          text="Licensing" 
          active={isInLicensingSection}
          isNew={false}
        >
          <Link to="/licensing" className={`sidebar-item py-1.5 ${currentPath === '/licensing' ? 'text-primary font-medium' : ''}`}>
            Overview
          </Link>
          <Link to="/agreements/repository" className={`sidebar-item py-1.5 ${currentPath === '/agreements/repository' ? 'text-primary font-medium' : ''}`}>
            Agreement Repository
          </Link>
          <Link to="/agreements/editor" className={`sidebar-item py-1.5 ${currentPath === '/agreements/editor' ? 'text-primary font-medium' : ''}`}>
            Agreement Editor
          </Link>
          <Link to="/contracts/editor" className={`sidebar-item py-1.5 ${currentPath === '/contracts/editor' ? 'text-primary font-medium' : ''}`}>
            Contract Editor
          </Link>
          <Link to="/agreements/templates" className={`sidebar-item py-1.5 ${currentPath === '/agreements/templates' ? 'text-primary font-medium' : ''}`}>
            Templates
          </Link>
          <Link to="/licensing/builder" className={`sidebar-item py-1.5 ${currentPath === '/licensing/builder' ? 'text-primary font-medium' : ''}`}>
            Agreement Builder
          </Link>
          <Link to="/contracts/repository" className={`sidebar-item py-1.5 ${currentPath === '/contracts/repository' ? 'text-primary font-medium' : ''}`}>
            Contract Repository
          </Link>
          <Link to="/licensing/builder" className={`sidebar-item py-1.5 ${currentPath === '/licensing/tokenization' ? 'text-primary font-medium' : ''}`}>
            Tokenization Builder
          </Link>
          <Link to="/royalty/smart-builder" className={`sidebar-item py-1.5 ${currentPath === '/royalty/smart-builder' ? 'text-primary font-medium' : ''}`}>
            Royalty Builder
          </Link>
        </SidebarAccordion>

        {/* RoyalFin - Enhanced with AI Features */}
        <SidebarAccordion 
          icon={<Coins size={18} />} 
          text="RoyalFin" 
          active={isInRoyalFinSection}
          isNew={true}
        >
          <Link to="/royalfin" className={`sidebar-item py-1.5 ${currentPath === '/royalfin' ? 'text-primary font-medium' : ''}`}>
            Overview
          </Link>
          <Link to="/royalfin/dashboard" className={`sidebar-item py-1.5 ${currentPath === '/royalfin/dashboard' ? 'text-primary font-medium' : ''}`}>
            Financial Dashboard
          </Link>
          <Link to="/royalfin/payments" className={`sidebar-item py-1.5 ${currentPath === '/royalfin/payments' ? 'text-primary font-medium' : ''}`}>
            Payment Management
          </Link>
          <Link to="/royalfin/analytics" className={`sidebar-item py-1.5 flex items-center ${currentPath === '/royalfin/analytics' ? 'text-primary font-medium' : ''}`}>
            <div className="flex items-center">
              Analytics & Insights
              <span className="ml-2 px-1.5 py-0.5 rounded text-[10px] bg-purple-100 text-purple-700">AI</span>
            </div>
          </Link>
          <Link to="/royalfin/reports/generate" className={`sidebar-item py-1.5 ${currentPath === '/royalfin/reports/generate' ? 'text-primary font-medium' : ''}`}>
            Report Generator
          </Link>
          <Link to="/royalfin/invoice" className={`sidebar-item py-1.5 ${currentPath === '/royalfin/invoice' ? 'text-primary font-medium' : ''}`}>
            Invoice Generator
          </Link>
          <Link to="/royalfin/proposal" className={`sidebar-item py-1.5 ${currentPath === '/royalfin/proposal' ? 'text-primary font-medium' : ''}`}>
            Proposal Generator
          </Link>
          <Link to="/royalty/smart-builder" className={`sidebar-item py-1.5 ${currentPath === '/royalty/smart-builder' ? 'text-primary font-medium' : ''}`}>
            Royalty Builder
          </Link>
          <Link to="/royalfin/smart-agreement" className={`sidebar-item py-1.5 flex items-center ${currentPath === '/royalfin/smart-agreement' ? 'text-primary font-medium' : ''}`}>
            <div className="flex items-center">
              Smart Agreement
              <span className="ml-2 px-1.5 py-0.5 rounded text-[10px] bg-green-100 text-green-700">NEW</span>
            </div>
          </Link>
        </SidebarAccordion>
        
        {/* IP Yield Hub - New section */}
        <SidebarAccordion 
          icon={<Globe size={18} />} 
          text="IP Yield Hub" 
          active={isInIPYieldHubSection}
          isNew={true}
        >
          <Link to="/ipyieldhub/marketplace" className={`sidebar-item py-1.5 ${currentPath === '/ipyieldhub/marketplace' ? 'text-primary font-medium' : ''}`}>
            Marketplace
          </Link>
          <Link to="/ipyieldhub/prism" className={`sidebar-item py-1.5 ${currentPath === '/ipyieldhub/prism' ? 'text-primary font-medium' : ''}`}>
            Prism
          </Link>
          <Link to="/ipyieldhub/ipx" className={`sidebar-item py-1.5 ${currentPath === '/ipyieldhub/ipx' ? 'text-primary font-medium' : ''}`}>
            IPX
          </Link>
        </SidebarAccordion>
        
        <SidebarItem 
          icon={<Briefcase size={18} />} 
          text="Projects"
          path="/projects" 
        />
      </nav>
      
      <div className="absolute bottom-0 w-64 border-t border-gray-200">
        <div className="p-4 space-y-1.5">
          {/* User-related links */}
          <SidebarItem 
            icon={<UserRound size={18} />} 
            text="Profile"
            path="/profile" 
          />
          <SidebarItem 
            icon={<BookOpen size={18} />} 
            text="Knowledge Base"
            path="/knowledge-base" 
          />
          <SidebarItem 
            icon={<Cog size={18} />} 
            text="Settings"
            path="/settings" 
          />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
