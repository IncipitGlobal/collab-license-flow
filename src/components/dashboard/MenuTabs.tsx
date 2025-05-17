
import React from 'react';

interface MenuTabProps {
  title: string;
  active?: boolean;
  onClick?: () => void;
}

const MenuTab = ({ title, active = false, onClick }: MenuTabProps) => {
  return (
    <button 
      onClick={onClick} 
      className={`menu-tab ${active ? 'menu-tab-active' : ''}`}
    >
      {title}
    </button>
  );
};

interface MenuTabsProps {
  tabs: string[];
  activeTab: string;
  onChange: (tab: string) => void;
}

const MenuTabs = ({ tabs, activeTab, onChange }: MenuTabsProps) => {
  return (
    <div className="flex border-b border-gray-200 mb-6 overflow-x-auto">
      {tabs.map((tab) => (
        <MenuTab 
          key={tab}
          title={tab}
          active={activeTab === tab}
          onClick={() => onChange(tab)}
        />
      ))}
    </div>
  );
};

export default MenuTabs;
