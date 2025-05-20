
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  FileText, 
  Package2, 
  Users, 
  ShoppingCart, 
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
  MessageSquare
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
        <SidebarItem 
          icon={<Users size={18} />} 
          text="Services" 
          isNew={true}
          path="/services" 
        />
        <SidebarItem 
          icon={<Users size={18} />} 
          text="Co-Creation" 
          isNew={true}
          path="/co-creation" 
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
          <Link to="/agreements" className={`sidebar-item py-1.5 ${currentPath === '/agreements' ? 'text-primary font-medium' : ''}`}>
            Agreement Repository
          </Link>
          <Link to="/agreements/editor" className={`sidebar-item py-1.5 ${currentPath === '/agreements/editor' ? 'text-primary font-medium' : ''}`}>
            Agreement Editor
          </Link>
          <Link to="/templates" className={`sidebar-item py-1.5 ${currentPath === '/templates' ? 'text-primary font-medium' : ''}`}>
            Templates
          </Link>
          <Link to="/builder" className={`sidebar-item py-1.5 ${currentPath === '/builder' ? 'text-primary font-medium' : ''}`}>
            Agreement Builder
          </Link>
          <Link to="/contracts" className={`sidebar-item py-1.5 ${currentPath === '/contracts' ? 'text-primary font-medium' : ''}`}>
            Contract Repository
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
        </SidebarAccordion>
        
        <SidebarItem 
          icon={<ShoppingCart size={18} />} 
          text="IP Monetization"
          path="/monetization" 
        />
        <SidebarItem 
          icon={<BarChart3 size={18} />} 
          text="Service Catalog"
          path="/service-catalog" 
        />
        <SidebarItem 
          icon={<Briefcase size={18} />} 
          text="Compliance"
          path="/compliance" 
        />
        <SidebarItem 
          icon={<Briefcase size={18} />} 
          text="Projects"
          path="/projects" 
        />
        <SidebarItem 
          icon={<BarChart3 size={18} />} 
          text="Accounting"
          path="/accounting" 
        />
      </nav>
      
      <div className="absolute bottom-0 w-64 border-t border-gray-200">
        <div className="p-4">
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
