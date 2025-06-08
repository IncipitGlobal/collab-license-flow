
import React from 'react';
import { SidebarProvider, SidebarTrigger } from './ui/sidebar';
import AppSidebar from './AppSidebar';
import Navbar from './Navbar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        
        <div className="flex flex-col flex-1 overflow-hidden">
          <Navbar>
            <SidebarTrigger className="mr-2" />
          </Navbar>
          
          <main className="flex-1 overflow-y-auto">
            <div className="container mx-auto max-w-7xl p-4 md:p-6">
              {children}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Layout;
