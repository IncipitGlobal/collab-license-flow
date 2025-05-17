
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Briefcase, FileText, Package2, Users, ShoppingCart, BarChart3, Cog, ChevronDown, ChevronRight } from 'lucide-react';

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
  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-200">
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <h1 className="text-xl font-bold">Incipit</h1>
      </div>
      
      <nav className="p-4 space-y-1.5">
        <SidebarItem 
          icon={<LayoutDashboard size={18} />} 
          text="Dashboard" 
          active={true}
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
          active={true}
        >
          <Link to="/licensing/agreements" className="sidebar-item py-1.5">
            Agreements Repository
          </Link>
          <Link to="/licensing/contracts" className="sidebar-item py-1.5">
            Contracts Repository
          </Link>
          <Link to="/licensing/templates" className="sidebar-item py-1.5">
            Templates
          </Link>
          <Link to="/licensing/requests" className="sidebar-item py-1.5">
            Signature Requests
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
