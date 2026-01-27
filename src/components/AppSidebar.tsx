
import { useState } from "react"
import { 
  Home, 
  FolderOpen, 
  FileText, 
  BarChart3, 
  Users, 
  Settings, 
  Circle, 
  Square, 
  Triangle,
  Building,
  CreditCard,
  BookOpen,
  TrendingUp,
  ChevronRight,
  User
} from "lucide-react"
import { NavLink, useLocation } from "react-router-dom"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

const items = [
  { title: "Dashboard", url: "/dashboard", icon: Home },
  { title: "Projects", url: "/projects", icon: FolderOpen },
]

const licensingItems = [
  { title: "Overview", url: "/licensing", icon: Circle },
  { title: "Agreements", url: "/agreements/editor", icon: FileText },
  { title: "Templates", url: "/agreements/templates", icon: Square },
  { title: "Repository", url: "/agreements/repository", icon: Triangle },
  { title: "Builder", url: "/licensing/builder", icon: Building },
  { title: "Smart Agreement", url: "/multitokensla", icon: BookOpen },
  { title: "Royalty Builder", url: "/royalty/smart-builder", icon: Building },
]

const royalFinItems = [
  { title: "Dashboard", url: "/royalfin", icon: Circle },
  { title: "Analytics", url: "/royalfin/analytics", icon: BarChart3 },
  { title: "Payments", url: "/royalfin/payments", icon: CreditCard },
  { title: "Royalty Builder", url: "/royalty/smart-builder", icon: Building },
  { title: "New Agreement", url: "/royalfin/royalty/new", icon: FileText },
]

const ipYieldItems = [
  { title: "Marketplace", url: "/ipyieldhub/marketplace", icon: Circle },
  { title: "IPX", url: "/ipyieldhub/ipx", icon: Square },
  { title: "Prism", url: "/ipyieldhub/prism", icon: Triangle },
]

const otherItems = [
  { title: "Knowledge Base", url: "/knowledge-base", icon: BookOpen },
  { title: "Profile", url: "/profile", icon: User },
]

export function AppSidebar() {
  const { state } = useSidebar()
  const location = useLocation()
  const currentPath = location.pathname

  // Initialize state based on current path
  const [licensingOpen, setLicensingOpen] = useState(() => 
    licensingItems.some(item => currentPath.startsWith(item.url.split('/')[1] ? `/${item.url.split('/')[1]}` : item.url))
  )
  const [royalFinOpen, setRoyalFinOpen] = useState(() => 
    royalFinItems.some(item => currentPath.startsWith('/royalfin'))
  )
  const [ipYieldOpen, setIPYieldOpen] = useState(() => 
    ipYieldItems.some(item => currentPath.startsWith('/ipyieldhub'))
  )

  const isActive = (path: string) => {
    if (path === '/dashboard') {
      return currentPath === '/dashboard' || currentPath === '/'
    }
    return currentPath === path
  }
  
  const getNavCls = ({ isActive }: { isActive: boolean }) =>
    isActive ? "bg-muted text-primary font-medium" : "hover:bg-muted/50"

  const isCollapsed = state === "collapsed"

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className={getNavCls}>
                      <item.icon className="mr-2 h-4 w-4" />
                      {!isCollapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <Collapsible open={licensingOpen} onOpenChange={setLicensingOpen}>
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                      <FileText className="mr-2 h-4 w-4" />
                      {!isCollapsed && <span>Licensing</span>}
                      {!isCollapsed && (
                        <ChevronRight className={`ml-auto h-4 w-4 transition-transform ${licensingOpen ? 'rotate-90' : ''}`} />
                      )}
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {licensingItems.map((item) => (
                        <SidebarMenuSubItem key={item.title}>
                          <SidebarMenuSubButton asChild>
                            <NavLink to={item.url} className={getNavCls}>
                              <item.icon className="mr-2 h-3 w-3" />
                              <span>{item.title}</span>
                            </NavLink>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>

              <Collapsible open={royalFinOpen} onOpenChange={setRoyalFinOpen}>
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                      <TrendingUp className="mr-2 h-4 w-4" />
                      {!isCollapsed && <span>RoyalFin</span>}
                      {!isCollapsed && (
                        <ChevronRight className={`ml-auto h-4 w-4 transition-transform ${royalFinOpen ? 'rotate-90' : ''}`} />
                      )}
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {royalFinItems.map((item) => (
                        <SidebarMenuSubItem key={item.title}>
                          <SidebarMenuSubButton asChild>
                            <NavLink to={item.url} className={getNavCls}>
                              <item.icon className="mr-2 h-3 w-3" />
                              <span>{item.title}</span>
                            </NavLink>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>

              <Collapsible open={ipYieldOpen} onOpenChange={setIPYieldOpen}>
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                      <Building className="mr-2 h-4 w-4" />
                      {!isCollapsed && <span>IP Yield Hub</span>}
                      {!isCollapsed && (
                        <ChevronRight className={`ml-auto h-4 w-4 transition-transform ${ipYieldOpen ? 'rotate-90' : ''}`} />
                      )}
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {ipYieldItems.map((item) => (
                        <SidebarMenuSubItem key={item.title}>
                          <SidebarMenuSubButton asChild>
                            <NavLink to={item.url} className={getNavCls}>
                              <item.icon className="mr-2 h-3 w-3" />
                              <span>{item.title}</span>
                            </NavLink>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Other</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {otherItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} className={getNavCls}>
                      <item.icon className="mr-2 h-4 w-4" />
                      {!isCollapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
