
import React from 'react';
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
  Coins,
  Globe,
  UserRound,
  BookOpen
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

const AppSidebar: React.FC = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const { state } = useSidebar();
  
  const isCollapsed = state === "collapsed";
  
  const isInLicensingSection = currentPath.includes('/licensing') || 
                              currentPath.includes('/agreements') || 
                              currentPath.includes('/templates') || 
                              currentPath.includes('/builder') ||
                              currentPath.includes('/contracts');

  const isInRoyalFinSection = currentPath.includes('/royalfin');
  const isInIPYieldHubSection = currentPath.includes('/ipyieldhub');

  const mainItems = [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboard,
      isActive: currentPath === '/dashboard' || currentPath === '/'
    },
    {
      title: "IP Assets",
      url: "/assets",
      icon: Package2,
      isNew: true
    },
    {
      title: "IP Catalog",
      url: "/catalog",
      icon: FileText
    },
    {
      title: "Projects",
      url: "/projects",
      icon: Briefcase
    }
  ];

  const licensingItems = [
    { title: "Overview", url: "/licensing" },
    { title: "Agreement Repository", url: "/agreements/repository" },
    { title: "Agreement Editor", url: "/agreements/editor" },
    { title: "Contract Editor", url: "/contracts/editor" },
    { title: "Templates", url: "/agreements/templates" },
    { title: "Agreement Builder", url: "/licensing/builder" },
    { title: "Contract Repository", url: "/contracts/repository" },
    { title: "Tokenization Builder", url: "/licensing/tokenization" }
  ];

  const royalFinItems = [
    { title: "Overview", url: "/royalfin" },
    { title: "Financial Dashboard", url: "/royalfin/dashboard" },
    { title: "Payment Management", url: "/royalfin/payments" },
    { title: "Analytics & Insights", url: "/royalfin/analytics", hasAI: true },
    { title: "Report Generator", url: "/royalfin/reports/generate" },
    { title: "Invoice Generator", url: "/royalfin/invoice" },
    { title: "Proposal Generator", url: "/royalfin/proposal" },
    { title: "Royalty Builder", url: "/royalfin/new-agreement" },
    { title: "Smart Agreement", url: "/royalfin/smart-agreement", isNew: true }
  ];

  const ipYieldHubItems = [
    { title: "Marketplace", url: "/ipyieldhub/marketplace" },
    { title: "Prism", url: "/ipyieldhub/prism" },
    { title: "IPX", url: "/ipyieldhub/ipx" }
  ];

  const footerItems = [
    { title: "Profile", url: "/profile", icon: UserRound },
    { title: "Knowledge Base", url: "/knowledge-base", icon: BookOpen },
    { title: "Settings", url: "/settings", icon: Cog }
  ];

  return (
    <Sidebar collapsible="icon" className="border-r">
      <SidebarHeader className="border-b px-6 py-4">
        <Link to="/dashboard" className="flex items-center">
          <h1 className="text-xl font-bold text-foreground">
            {isCollapsed ? "I" : "Incipit"}
          </h1>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-2">
        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarMenu>
            {mainItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton asChild isActive={item.isActive}>
                  <Link to={item.url} className="flex items-center">
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                    {item.isNew && !isCollapsed && (
                      <Badge variant="secondary" className="ml-auto text-xs">
                        New
                      </Badge>
                    )}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        {/* Licensing Section */}
        <SidebarGroup>
          <Collapsible defaultOpen={isInLicensingSection}>
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton>
                  <FileText className="h-4 w-4" />
                  <span>Licensing</span>
                  <ChevronDown className="ml-auto h-4 w-4" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {licensingItems.map((item) => (
                    <SidebarMenuSubItem key={item.title}>
                      <SidebarMenuSubButton asChild isActive={currentPath === item.url}>
                        <Link to={item.url}>{item.title}</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        </SidebarGroup>

        {/* RoyalFin Section */}
        <SidebarGroup>
          <Collapsible defaultOpen={isInRoyalFinSection}>
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton>
                  <Coins className="h-4 w-4" />
                  <span>RoyalFin</span>
                  {!isCollapsed && (
                    <Badge variant="secondary" className="ml-auto text-xs">
                      New
                    </Badge>
                  )}
                  <ChevronDown className="ml-auto h-4 w-4" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {royalFinItems.map((item) => (
                    <SidebarMenuSubItem key={item.title}>
                      <SidebarMenuSubButton asChild isActive={currentPath === item.url}>
                        <Link to={item.url} className="flex items-center">
                          <span>{item.title}</span>
                          {item.hasAI && !isCollapsed && (
                            <Badge variant="outline" className="ml-auto text-[10px] bg-purple-100 text-purple-700">
                              AI
                            </Badge>
                          )}
                          {item.isNew && !isCollapsed && (
                            <Badge variant="outline" className="ml-auto text-[10px] bg-green-100 text-green-700">
                              NEW
                            </Badge>
                          )}
                        </Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        </SidebarGroup>

        {/* IP Yield Hub Section */}
        <SidebarGroup>
          <Collapsible defaultOpen={isInIPYieldHubSection}>
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton>
                  <Globe className="h-4 w-4" />
                  <span>IP Yield Hub</span>
                  {!isCollapsed && (
                    <Badge variant="secondary" className="ml-auto text-xs">
                      New
                    </Badge>
                  )}
                  <ChevronDown className="ml-auto h-4 w-4" />
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {ipYieldHubItems.map((item) => (
                    <SidebarMenuSubItem key={item.title}>
                      <SidebarMenuSubButton asChild isActive={currentPath === item.url}>
                        <Link to={item.url}>{item.title}</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t px-2">
        <SidebarMenu>
          {footerItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild>
                <Link to={item.url} className="flex items-center">
                  <item.icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
