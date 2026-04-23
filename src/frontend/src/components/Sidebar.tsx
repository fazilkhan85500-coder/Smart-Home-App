import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import {
  Bell,
  CalendarClock,
  Cpu,
  LayoutDashboard,
  LogOut,
  type LucideIcon,
  Menu,
  Moon,
  Settings,
  Sun,
  X,
} from "lucide-react";
import { useApp } from "../contexts/AppContext";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { SmartHomeLogo } from "./SmartHomeLogo";

const NAV_LINKS = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/devices", icon: Cpu, label: "Devices" },
  { to: "/schedules", icon: CalendarClock, label: "Schedules" },
  { to: "/notifications", icon: Bell, label: "Notifications" },
  { to: "/settings", icon: Settings, label: "Settings" },
] as const;

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

function NavItem({
  to,
  icon: Icon,
  label,
  badge,
  onClick,
}: {
  to: string;
  icon: LucideIcon;
  label: string;
  badge?: number;
  onClick?: () => void;
}) {
  const routerState = useRouterState();
  const isActive =
    routerState.location.pathname === to ||
    routerState.location.pathname.startsWith(`${to}/`);

  return (
    <Link
      to={to}
      onClick={onClick}
      data-ocid={`nav-${label.toLowerCase()}`}
      className={cn(
        // Base layout + transition
        "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
        // Active state: left accent bar + stronger bg
        isActive
          ? [
              "bg-sidebar-primary/12 text-sidebar-primary font-semibold",
              "before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:h-5 before:w-[3px]",
              "before:rounded-r-full before:bg-sidebar-primary",
            ]
          : [
              "font-medium text-sidebar-foreground/65 hover:text-sidebar-foreground",
              "hover:bg-sidebar-accent/15 hover:translate-x-0.5",
            ],
      )}
    >
      <Icon
        size={18}
        className={cn(
          "shrink-0 transition-colors duration-200",
          isActive
            ? "text-sidebar-primary"
            : "group-hover:text-sidebar-foreground",
        )}
        aria-hidden="true"
      />
      <span className="min-w-0 truncate">{label}</span>
      {badge != null && badge > 0 && (
        <Badge className="ml-auto h-5 min-w-[1.25rem] px-1.5 text-xs bg-destructive text-destructive-foreground shrink-0">
          {badge > 99 ? "99+" : badge}
        </Badge>
      )}
    </Link>
  );
}

function SidebarContent({ onLinkClick }: { onLinkClick?: () => void }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { unreadCount } = useApp();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.navigate({ to: "/login" });
  };

  return (
    <div className="flex h-full flex-col bg-sidebar border-r border-sidebar-border">
      {/* Logo — generous vertical breathing room */}
      <div className="flex items-center gap-3 px-4 py-6 border-b border-sidebar-border">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sidebar-primary/10 ring-1 ring-sidebar-primary/20 shadow-subtle">
          <SmartHomeLogo size={38} />
        </div>
        <div className="min-w-0">
          <p className="font-display font-bold text-sidebar-foreground text-[15px] leading-tight truncate">
            SmartHome
          </p>
          <p className="text-[11px] text-sidebar-foreground/45 truncate mt-0.5 tracking-wide">
            Control Panel
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav
        className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5"
        aria-label="Main navigation"
      >
        {NAV_LINKS.map(({ to, icon, label }) => (
          <NavItem
            key={to}
            to={to}
            icon={icon}
            label={label}
            badge={label === "Notifications" ? unreadCount : undefined}
            onClick={onLinkClick}
          />
        ))}
      </nav>

      {/* Footer — card-subtle user info */}
      <div className="border-t border-sidebar-border px-3 py-4 space-y-2">
        {/* Theme toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/65 hover:bg-sidebar-accent/15 hover:text-sidebar-foreground transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          data-ocid="theme-toggle"
        >
          {theme === "dark" ? (
            <Sun
              size={18}
              className="shrink-0 text-primary transition-colors duration-200"
              aria-hidden="true"
            />
          ) : (
            <Moon
              size={18}
              className="shrink-0 transition-colors duration-200"
              aria-hidden="true"
            />
          )}
          <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
        </button>

        {/* User info — card-subtle styling */}
        <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-sidebar-accent/8 border border-sidebar-border/60 shadow-xs">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary text-xs font-bold ring-1 ring-primary/20">
            {user?.name?.charAt(0).toUpperCase() ?? "?"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-sidebar-foreground leading-tight">
              {user?.name}
            </p>
            <p className="truncate text-[11px] text-sidebar-foreground/45 mt-0.5">
              {user?.email}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 shrink-0 text-sidebar-foreground/40 hover:text-destructive hover:bg-destructive/10 transition-colors duration-200 rounded-lg"
            onClick={handleLogout}
            aria-label="Log out"
            data-ocid="logout-btn"
          >
            <LogOut size={14} />
          </Button>
        </div>
      </div>
    </div>
  );
}

export function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:w-60 md:shrink-0 md:flex-col h-screen sticky top-0">
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/25 backdrop-blur-md md:hidden"
          onClick={onMobileClose}
          onKeyDown={(e) => e.key === "Escape" && onMobileClose()}
          role="button"
          tabIndex={0}
          aria-label="Close navigation"
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 md:hidden transition-transform duration-300 ease-in-out",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
        aria-label="Mobile navigation"
      >
        <div className="absolute right-3 top-3 z-10">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-sidebar-foreground hover:bg-sidebar-accent/20 rounded-lg"
            onClick={onMobileClose}
            aria-label="Close menu"
          >
            <X size={16} />
          </Button>
        </div>
        <SidebarContent onLinkClick={onMobileClose} />
      </aside>
    </>
  );
}

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <Button
      variant="ghost"
      size="icon"
      className="md:hidden hover:bg-muted/60 transition-colors duration-200 rounded-lg"
      onClick={onClick}
      aria-label="Open menu"
      data-ocid="mobile-menu-btn"
    >
      <Menu size={20} />
    </Button>
  );
}
