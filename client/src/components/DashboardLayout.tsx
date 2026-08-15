import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { BrandMark } from "@/components/BrandMark";
import { useAuth } from "@/_core/hooks/useAuth";
import { useIsMobile } from "@/hooks/useMobile";
import { BarChart3, Bot, ChartNoAxesCombined, Goal, LayoutDashboard, LogOut, ReceiptText, Settings, WalletCards } from "lucide-react";
import { toast } from "sonner";
import { useLocation } from "wouter";
import { DashboardLayoutSkeleton } from './DashboardLayoutSkeleton';
import type { Profile } from "../../../drizzle/schema";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: ReceiptText, label: "Transactions", comingSoon: true },
  { icon: WalletCards, label: "Accounts", comingSoon: true },
  { icon: ChartNoAxesCombined, label: "Analytics", comingSoon: true },
  { icon: BarChart3, label: "Budgets", comingSoon: true },
  { icon: Goal, label: "Goals", comingSoon: true },
  { icon: Bot, label: "AI Assistant", comingSoon: true },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export function DashboardLayout({
  children,
  title,
  profile,
}: {
  children: React.ReactNode;
  title: string;
  profile?: Profile;
}) {
  const { loading, user } = useAuth({ redirectOnUnauthenticated: true, redirectPath: "/login" });

  if (loading) {
    return <DashboardLayoutSkeleton />
  }

  if (!user) {
    return null;
  }

  return (
    <SidebarProvider>
      <DashboardLayoutContent title={title} profile={profile}>
        {children}
      </DashboardLayoutContent>
    </SidebarProvider>
  );
}

type DashboardLayoutContentProps = {
  children: React.ReactNode;
  title: string;
  profile?: Profile;
};

function DashboardLayoutContent({
  children,
  title,
  profile,
}: DashboardLayoutContentProps) {
  const { user, logout } = useAuth();
  const [location, setLocation] = useLocation();
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";
  const isMobile = useIsMobile();
  const displayName = profile?.fullName || user?.name || "FinTrack member";
  const avatarInitial = displayName.charAt(0).toUpperCase();

  return (
    <>
      <Sidebar collapsible="icon" className="border-r border-sidebar-border bg-sidebar">
          <SidebarHeader className="h-20 justify-center px-3">
            <BrandMark compact={isCollapsed} />
          </SidebarHeader>
          <SidebarContent className="gap-0 px-2">
            <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground group-data-[collapsible=icon]:hidden">Workspace</p>
            <SidebarMenu className="gap-1">
              {menuItems.map(item => {
                const isActive = location === item.path;
                return (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton
                      isActive={isActive}
                      onClick={() => item.comingSoon ? toast.info(`${item.label} is coming soon`) : item.path && setLocation(item.path)}
                      tooltip={item.comingSoon ? `${item.label} · Coming soon` : item.label}
                      className="h-10 rounded-lg font-medium text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground"
                    >
                      <item.icon className={`size-4 ${isActive ? "text-primary" : ""}`} />
                      <span>{item.label}</span>
                      {item.comingSoon && <span className="ml-auto rounded bg-background/70 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-muted-foreground group-data-[collapsible=icon]:hidden">Soon</span>}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex w-full items-center gap-3 rounded-xl border border-transparent px-2 py-2 text-left transition-colors hover:border-sidebar-border hover:bg-sidebar-accent group-data-[collapsible=icon]:justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring">
                  <Avatar className="size-8 border border-border shrink-0">
                    <AvatarFallback className="bg-secondary text-xs font-semibold text-primary">{avatarInitial}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0 group-data-[collapsible=icon]:hidden">
                    <p className="text-sm font-medium truncate leading-none">{displayName}</p>
                    <p className="mt-1 text-xs text-muted-foreground truncate">
                      {user?.email || "-"}
                    </p>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuItem onClick={() => setLocation("/settings")} className="cursor-pointer"><Settings className="mr-2 size-4" />Settings</DropdownMenuItem>
                <DropdownMenuItem
                  onClick={logout}
                  className="cursor-pointer text-destructive focus:text-destructive"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border/80 bg-background/90 px-4 backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-3">
            {isMobile && <SidebarTrigger className="size-9 rounded-lg border border-border bg-card" />}
            <div><p className="text-sm font-semibold tracking-[-0.02em]">{title}</p><p className="hidden text-xs text-muted-foreground sm:block">Your private financial workspace</p></div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild><button className="flex items-center gap-2 rounded-lg p-1.5 text-left hover:bg-accent"><Avatar className="size-7"><AvatarFallback className="bg-secondary text-[10px] font-semibold text-primary">{avatarInitial}</AvatarFallback></Avatar><span className="hidden max-w-28 truncate text-sm font-medium md:inline">{displayName}</span></button></DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52"><DropdownMenuItem onClick={() => setLocation("/settings")} className="cursor-pointer"><Settings className="mr-2 size-4" />Settings</DropdownMenuItem><DropdownMenuItem onClick={logout} className="cursor-pointer text-destructive focus:text-destructive"><LogOut className="mr-2 size-4" />Sign out</DropdownMenuItem></DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="min-w-0 flex-1 px-4 py-5 sm:px-7 sm:py-7">{children}</main>
      </SidebarInset>
    </>
  );
}

export default DashboardLayout;
