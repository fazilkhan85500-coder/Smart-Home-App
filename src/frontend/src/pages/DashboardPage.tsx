import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  Bell,
  Calendar,
  ChevronDown,
  ChevronRight,
  Home,
  Info,
  Plus,
  Power,
  RefreshCw,
  Zap,
} from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { DeviceIcon } from "../components/DeviceIcon";
import { Layout } from "../components/Layout";
import { StatusBadge } from "../components/StatusBadge";
import { useApp } from "../contexts/AppContext";
import { useAuth } from "../contexts/AuthContext";
import type { Device, Notification, NotificationSeverity } from "../types";

// ─── Live Clock ───────────────────────────────────────────────────────────────
function LiveClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="text-right min-w-0">
      <p className="text-sm font-mono font-medium text-foreground tabular-nums">
        {now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })}
      </p>
      <p className="text-xs text-muted-foreground">
        {now.toLocaleDateString([], {
          weekday: "short",
          month: "short",
          day: "numeric",
        })}
      </p>
    </div>
  );
}

// ─── Summary Card ─────────────────────────────────────────────────────────────
interface SummaryCardProps {
  icon: ReactNode;
  value: number;
  label: string;
  context?: string;
  accent?: "green" | "teal" | "amber" | "red" | "blue" | "none";
  loading?: boolean;
}

const accentStyles = {
  green: {
    ring: "ring-1 ring-emerald-500/30",
    glow: "shadow-[0_4px_32px_0_oklch(0.72_0.17_140/0.18)]",
    iconBg: "bg-emerald-500/12",
    iconText: "text-emerald-600 dark:text-emerald-400",
    valueText: "text-emerald-600 dark:text-emerald-400",
    gradient: "from-emerald-500/5 via-transparent to-transparent",
  },
  teal: {
    ring: "ring-1 ring-cyan-500/30",
    glow: "shadow-[0_4px_32px_0_oklch(0.72_0.15_200/0.18)]",
    iconBg: "bg-cyan-500/12",
    iconText: "text-cyan-600 dark:text-cyan-400",
    valueText: "text-cyan-600 dark:text-cyan-400",
    gradient: "from-cyan-500/5 via-transparent to-transparent",
  },
  amber: {
    ring: "ring-1 ring-amber-500/30",
    glow: "shadow-[0_4px_32px_0_oklch(0.8_0.18_70/0.18)]",
    iconBg: "bg-amber-500/12",
    iconText: "text-amber-600 dark:text-amber-400",
    valueText: "text-amber-600 dark:text-amber-400",
    gradient: "from-amber-500/5 via-transparent to-transparent",
  },
  red: {
    ring: "ring-1 ring-red-500/30",
    glow: "shadow-[0_4px_32px_0_oklch(0.55_0.22_25/0.2)]",
    iconBg: "bg-red-500/12",
    iconText: "text-red-500",
    valueText: "text-red-500",
    gradient: "from-red-500/5 via-transparent to-transparent",
  },
  blue: {
    ring: "ring-1 ring-primary/30",
    glow: "shadow-[0_4px_32px_0_oklch(0.38_0.16_240/0.18)]",
    iconBg: "bg-primary/12",
    iconText: "text-primary",
    valueText: "text-primary",
    gradient: "from-primary/5 via-transparent to-transparent",
  },
  none: {
    ring: "",
    glow: "",
    iconBg: "bg-secondary",
    iconText: "text-muted-foreground",
    valueText: "text-foreground",
    gradient: "from-muted/30 via-transparent to-transparent",
  },
};

function SummaryCard({
  icon,
  value,
  label,
  context,
  accent = "none",
  loading = false,
}: SummaryCardProps) {
  const isActive = accent !== "none" && value > 0;
  const styles = accentStyles[isActive ? accent : "none"];

  if (loading) {
    return (
      <Card>
        <CardContent className="p-5 sm:p-6">
          <div className="flex flex-col gap-4">
            <Skeleton className="h-12 w-12 rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-8 w-16" />
              <Skeleton className="h-3.5 w-24" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-200",
        "hover:-translate-y-0.5 hover:border-border/80",
        "shadow-[0_2px_8px_0_oklch(0_0_0/0.06)]",
        "hover:shadow-[0_8px_24px_0_oklch(0_0_0/0.12)]",
        isActive && styles.ring,
        isActive && styles.glow,
        "cursor-default",
      )}
    >
      {/* Diagonal gradient accent */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-100",
          styles.gradient,
        )}
      />
      <div className="relative p-5 sm:p-6">
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-200",
            styles.iconBg,
            styles.iconText,
          )}
        >
          <span className="[&>svg]:h-6 [&>svg]:w-6">{icon}</span>
        </div>
        <div className="mt-4">
          <p
            className={cn(
              "font-display text-4xl font-bold leading-none tracking-tight sm:text-5xl",
              styles.valueText,
            )}
          >
            {value}
          </p>
          <p className="metric-label mt-2">{label}</p>
          {context && (
            <p className="mt-1 text-[11px] text-muted-foreground/70 truncate">
              {context}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Device Status Chart ──────────────────────────────────────────────────────
interface RoomChartBarProps {
  room: string;
  total: number;
  active: number;
  maxTotal: number;
  index: number;
}

function RoomChartBar({
  room,
  total,
  active,
  maxTotal,
  index,
}: RoomChartBarProps) {
  const inactive = total - active;
  const activeW = maxTotal > 0 ? (active / maxTotal) * 100 : 0;
  const inactiveW = maxTotal > 0 ? (inactive / maxTotal) * 100 : 0;
  const pct = total > 0 ? Math.round((active / total) * 100) : 0;

  // Alternate accent colors for visual richness
  const barColors = [
    "bg-accent",
    "bg-primary",
    "bg-cyan-500",
    "bg-emerald-500",
    "bg-amber-500",
  ];
  const barColor =
    active > 0 ? barColors[index % barColors.length] : "bg-secondary";

  return (
    <div className="group space-y-2">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-foreground truncate">{room}</p>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-mono text-muted-foreground tabular-nums">
            {active}/{total}
          </span>
          <span
            className={cn(
              "text-xs font-semibold tabular-nums",
              active > 0 ? "text-accent" : "text-muted-foreground",
            )}
          >
            {pct}%
          </span>
        </div>
      </div>
      <div className="relative h-2.5 overflow-hidden rounded-full bg-secondary">
        {active > 0 && (
          <div
            className={cn(
              "absolute left-0 top-0 h-full rounded-full transition-all duration-700",
              barColor,
            )}
            style={{ width: `${activeW}%` }}
          />
        )}
        {inactive > 0 && (
          <div
            className="absolute top-0 h-full rounded-full bg-border/60 transition-all duration-700"
            style={{ left: `${activeW}%`, width: `${inactiveW}%` }}
          />
        )}
      </div>
    </div>
  );
}

interface DeviceChartProps {
  devicesByRoom: Record<string, Device[]>;
  loading?: boolean;
  error?: boolean;
  onRetry?: () => void;
}

function DeviceChart({
  devicesByRoom,
  loading,
  error,
  onRetry,
}: DeviceChartProps) {
  const rooms = Object.keys(devicesByRoom).sort();
  const maxTotal = Math.max(...rooms.map((r) => devicesByRoom[r].length), 1);

  if (loading) {
    return (
      <div className="space-y-5 p-1">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-2">
            <div className="flex justify-between">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-3.5 w-12" />
            </div>
            <Skeleton className="h-2.5 w-full rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-3 py-8 text-center"
        data-ocid="chart.error_state"
      >
        <AlertTriangle size={20} className="text-destructive" />
        <p className="text-sm text-muted-foreground">
          Failed to load device data.
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={onRetry}
          className="gap-2"
          data-ocid="chart.retry_button"
        >
          <RefreshCw size={14} />
          Retry
        </Button>
      </div>
    );
  }

  if (rooms.length === 0) {
    return (
      <p
        className="py-6 text-center text-sm text-muted-foreground"
        data-ocid="chart.empty_state"
      >
        No devices to display.
      </p>
    );
  }

  return (
    <div className="space-y-4 fade-in">
      {rooms.map((room, idx) => {
        const devs = devicesByRoom[room];
        const active = devs.filter((d) => d.isOn && d.isOnline).length;
        return (
          <RoomChartBar
            key={room}
            room={room}
            total={devs.length}
            active={active}
            maxTotal={maxTotal}
            index={idx}
          />
        );
      })}
    </div>
  );
}

// ─── Recent Activity Feed ─────────────────────────────────────────────────────
function timeAgo(ts: number): string {
  const diff = Math.floor((Date.now() - ts) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

const severityConfig: Record<
  NotificationSeverity,
  { color: string; bg: string; border: string; Icon: typeof Info }
> = {
  info: {
    color: "text-cyan-600 dark:text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-l-cyan-500",
    Icon: Info,
  },
  warning: {
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-l-amber-500",
    Icon: AlertTriangle,
  },
  alert: {
    color: "text-red-500",
    bg: "bg-red-500/10",
    border: "border-l-red-500",
    Icon: Bell,
  },
};

interface ActivityFeedProps {
  notifications: Notification[];
  loading?: boolean;
  error?: boolean;
  onRetry?: () => void;
}

function ActivityFeed({
  notifications,
  loading,
  error,
  onRetry,
}: ActivityFeedProps) {
  const recent = [...notifications]
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 6);

  if (loading) {
    return (
      <div className="space-y-3">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex items-start gap-3 rounded-xl border-l-[3px] border-l-border p-3"
          >
            <Skeleton className="h-10 w-10 rounded-full shrink-0" />
            <div className="flex-1 space-y-1.5">
              <Skeleton className="h-3.5 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
            <Skeleton className="h-3 w-14 shrink-0" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-3 py-8 text-center"
        data-ocid="activity.error_state"
      >
        <AlertTriangle size={20} className="text-destructive" />
        <p className="text-sm text-muted-foreground">
          Failed to load activity.
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={onRetry}
          className="gap-2"
          data-ocid="activity.retry_button"
        >
          <RefreshCw size={14} />
          Retry
        </Button>
      </div>
    );
  }

  if (recent.length === 0) {
    return (
      <div
        className="flex flex-col items-center gap-3 py-10 text-center"
        data-ocid="activity.empty_state"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
          <Bell size={20} className="text-muted-foreground" />
        </div>
        <p className="text-sm text-muted-foreground">No recent activity yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2 fade-in">
      {recent.map((n, idx) => {
        const cfg = severityConfig[n.severity];
        const Icon = cfg.Icon;
        return (
          <div
            key={n.id}
            className={cn(
              "flex items-start gap-3 rounded-xl border border-border border-l-[3px] p-3 transition-all duration-200",
              "hover:bg-secondary/30 hover:shadow-[0_2px_8px_0_oklch(0_0_0/0.06)]",
              cfg.border,
              !n.isRead && "bg-secondary/15",
            )}
            data-ocid={`activity.item.${idx + 1}`}
          >
            <div
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                cfg.bg,
              )}
            >
              <Icon size={16} className={cfg.color} />
            </div>
            <div className="min-w-0 flex-1">
              <p
                className={cn(
                  "text-sm font-medium leading-snug text-foreground truncate",
                  !n.isRead && "font-semibold",
                )}
              >
                {n.title}
              </p>
              <p className="text-xs text-muted-foreground leading-snug truncate mt-0.5">
                {n.message}
              </p>
            </div>
            <span className="shrink-0 text-xs text-muted-foreground/70 tabular-nums pt-0.5 whitespace-nowrap">
              {timeAgo(n.timestamp)}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ─── Device Card ──────────────────────────────────────────────────────────────
interface DeviceCardProps {
  device: Device;
  onToggle: (device: Device) => void;
}

function formatLastUpdated(ts: number): string {
  const diff = Math.floor((Date.now() - ts) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function resolveDeviceStatus(
  device: Device,
): "active" | "offline" | "disabled" | "alert" {
  if (!device.isOnline) return "offline";
  if (device.settings.alarmActive) return "alert";
  if (!device.isOn) return "disabled";
  return "active";
}

function DeviceCard({ device, onToggle }: DeviceCardProps) {
  const status = resolveDeviceStatus(device);
  const [lastUpdated, setLastUpdated] = useState(() =>
    formatLastUpdated(device.lastUpdated),
  );

  useEffect(() => {
    setLastUpdated(formatLastUpdated(device.lastUpdated));
    const id = setInterval(
      () => setLastUpdated(formatLastUpdated(device.lastUpdated)),
      30_000,
    );
    return () => clearInterval(id);
  }, [device.lastUpdated]);

  const isActive = device.isOn && device.isOnline;

  return (
    <Link
      to="/devices"
      className="block rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      data-ocid={`device-card-${device.id}`}
    >
      <div
        className={cn(
          "group h-full cursor-pointer rounded-xl border bg-card p-4 transition-all duration-200",
          "shadow-[0_2px_8px_0_oklch(0_0_0/0.05)]",
          "hover:-translate-y-1 hover:shadow-[0_8px_24px_0_oklch(0_0_0/0.12)]",
          isActive
            ? "border-primary/25 hover:border-primary/40"
            : "border-border hover:border-border/70",
        )}
      >
        <div className="flex items-start justify-between gap-2">
          <div
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-200",
              isActive ? "bg-primary/10" : "bg-secondary",
            )}
          >
            <DeviceIcon
              type={device.type}
              name={device.name}
              isOn={isActive}
              size={22}
            />
          </div>

          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-8 w-8 shrink-0 rounded-full transition-all duration-200",
              isActive
                ? "text-primary hover:bg-primary/10 hover:scale-110"
                : "text-muted-foreground hover:bg-secondary hover:scale-110",
            )}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggle(device);
            }}
            aria-label={device.isOn ? "Turn off" : "Turn on"}
            disabled={!device.isOnline}
            data-ocid={`toggle-${device.id}`}
          >
            <Power size={14} />
          </Button>
        </div>

        <div className="mt-3 min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">
            {device.name}
          </p>
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <StatusBadge status={status} />
            <span className="shrink-0 text-xs text-muted-foreground/70">
              {lastUpdated}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ─── Room Section ─────────────────────────────────────────────────────────────
interface RoomSectionProps {
  room: string;
  devices: Device[];
  onToggle: (device: Device) => void;
  defaultOpen?: boolean;
}

function RoomSection({
  room,
  devices,
  onToggle,
  defaultOpen = true,
}: RoomSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const activeCount = devices.filter((d) => d.isOn && d.isOnline).length;

  return (
    <section
      data-ocid={`room-${room.toLowerCase().replace(/\s+/g, "-")}`}
      className="space-y-3"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center gap-2.5 rounded-lg px-1 py-1.5 transition-all duration-200 hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="font-display text-sm font-semibold text-foreground">
          {room}
        </span>
        <Badge variant="secondary" className="text-xs font-normal">
          {devices.length}
        </Badge>
        {activeCount > 0 && (
          <Badge className="border-0 bg-emerald-500/15 text-xs font-normal text-emerald-600 dark:text-emerald-400">
            {activeCount} on
          </Badge>
        )}
        <span className="ml-auto text-muted-foreground">
          {open ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </span>
      </button>

      {open && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
          {devices.map((device) => (
            <DeviceCard key={device.id} device={device} onToggle={onToggle} />
          ))}
        </div>
      )}
    </section>
  );
}

// ─── Skeleton Loaders ─────────────────────────────────────────────────────────
function SummaryCardsSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {[0, 1, 2, 3].map((i) => (
        <Card key={i}>
          <CardContent className="p-5 sm:p-6">
            <Skeleton className="h-12 w-12 rounded-xl" />
            <div className="mt-4 space-y-2">
              <Skeleton className="h-9 w-16" />
              <Skeleton className="h-3 w-24" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function RoomsSkeleton() {
  return (
    <div className="space-y-6">
      {[0, 1].map((i) => (
        <div key={i} className="space-y-3">
          <Skeleton className="h-6 w-32 rounded" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[0, 1, 2].map((j) => (
              <Skeleton key={j} className="h-32 rounded-xl" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────
function EmptyDevices() {
  return (
    <div
      className="flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-border bg-muted/30 py-16 text-center"
      data-ocid="empty-devices"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary">
        <Home size={32} className="text-muted-foreground" />
      </div>
      <div>
        <p className="font-display font-semibold text-foreground">
          No devices yet
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Add your first device to start managing your smart home.
        </p>
      </div>
      <Link to="/devices">
        <Button className="gap-2" data-ocid="empty-add-device">
          <Plus size={16} />
          Add Device
        </Button>
      </Link>
    </div>
  );
}

// ─── Auto-refresh ─────────────────────────────────────────────────────────────
function useAutoRefresh(refresh: () => void, intervalMs: number) {
  const ref = useRef(refresh);
  ref.current = refresh;
  useEffect(() => {
    const id = setInterval(() => ref.current(), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
}

// ─── Section Header ───────────────────────────────────────────────────────────
function SectionHeader({
  title,
  action,
}: { title: string; action?: ReactNode }) {
  return (
    <div className="mb-5 flex items-center justify-between">
      <h2 className="font-display text-xl font-semibold text-foreground">
        {title}
      </h2>
      {action}
    </div>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────
export default function DashboardPage() {
  const { user } = useAuth();
  const {
    devices,
    devicesByRoom,
    notifications,
    schedules,
    unreadCount,
    isLoading,
    updateDevice,
    refresh,
  } = useApp();

  useAutoRefresh(refresh, 30_000);

  const totalDevices = devices.length;
  const activeDevices = devices.filter((d) => d.isOn && d.isOnline).length;
  const activeSchedules = schedules.filter((s) => s.enabled).length;

  function handleToggle(device: Device) {
    const newIsOn = !device.isOn;
    updateDevice({ ...device, isOn: newIsOn, lastUpdated: Date.now() });
    if (newIsOn) {
      toast.success(`${device.name} is now ON`, {
        description: `${device.room} · Turned on`,
        duration: 4000,
      });
    } else {
      toast(`${device.name} is now OFF`, {
        description: `${device.room} · Turned off`,
        duration: 3000,
      });
    }
  }

  const rooms = Object.keys(devicesByRoom).sort();

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const headerRight = (
    <div className="flex items-center gap-3">
      <LiveClock />
      <Link to="/notifications">
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label="Notifications"
          data-ocid="notif-bell"
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </Button>
      </Link>
    </div>
  );

  return (
    <Layout
      pageTitle={`${greeting}, ${user?.name?.split(" ")[0] ?? "there"} 👋`}
      headerRight={headerRight}
    >
      <div className="mx-auto max-w-6xl space-y-8">
        {/* ── Summary Cards ── */}
        <section aria-label="Summary" data-ocid="summary-cards">
          {isLoading ? (
            <SummaryCardsSkeleton />
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <SummaryCard
                icon={<Home />}
                value={totalDevices}
                label="Total Devices"
                context={`${rooms.length} room${rooms.length !== 1 ? "s" : ""}`}
                accent="blue"
              />
              <SummaryCard
                icon={<Zap />}
                value={activeDevices}
                label="Active Devices"
                context={
                  totalDevices > 0
                    ? `${Math.round((activeDevices / totalDevices) * 100)}% active`
                    : "–"
                }
                accent="green"
              />
              <SummaryCard
                icon={<Calendar />}
                value={activeSchedules}
                label="Active Schedules"
                context={`of ${schedules.length} total`}
                accent="teal"
              />
              <SummaryCard
                icon={<AlertTriangle />}
                value={unreadCount}
                label="Unread Alerts"
                context={unreadCount > 0 ? "Tap to review" : "All clear"}
                accent="red"
              />
            </div>
          )}
        </section>

        {/* ── Middle row: Chart + Activity ── */}
        <div
          className="grid grid-cols-1 gap-6 lg:grid-cols-2"
          data-ocid="insight-row"
        >
          {/* Device Status by Room */}
          <Card
            className="shadow-[0_2px_12px_0_oklch(0_0_0/0.07)] hover:shadow-[0_6px_24px_0_oklch(0_0_0/0.10)] transition-shadow duration-200"
            data-ocid="device-chart-card"
          >
            <CardHeader className="pb-4">
              <CardTitle className="font-display text-xl font-semibold">
                Device Activity by Room
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                Real-time device status per room
              </p>
            </CardHeader>
            <CardContent>
              <DeviceChart
                devicesByRoom={devicesByRoom}
                loading={isLoading}
                error={!isLoading && devices.length === 0 && rooms.length === 0}
                onRetry={refresh}
              />
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card
            className="shadow-[0_2px_12px_0_oklch(0_0_0/0.07)] hover:shadow-[0_6px_24px_0_oklch(0_0_0/0.10)] transition-shadow duration-200"
            data-ocid="activity-feed-card"
          >
            <CardHeader className="flex flex-row items-start justify-between gap-2 pb-4">
              <div>
                <CardTitle className="font-display text-xl font-semibold">
                  Recent Activity
                </CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Latest alerts and device events
                </p>
              </div>
              <Link to="/notifications">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground shrink-0"
                  data-ocid="view-all-notifications"
                >
                  View all
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <ActivityFeed
                notifications={notifications}
                loading={isLoading}
                error={
                  !isLoading && notifications.length === 0 && devices.length > 0
                }
                onRetry={refresh}
              />
            </CardContent>
          </Card>
        </div>

        {/* ── Devices by Room ── */}
        <section aria-label="Devices by room" data-ocid="devices-section">
          <SectionHeader
            title="Devices"
            action={
              <Link to="/devices">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 text-xs hover:bg-secondary/80 transition-all duration-200"
                  data-ocid="manage-devices"
                >
                  <Plus size={14} />
                  Add Device
                </Button>
              </Link>
            }
          />

          {isLoading ? (
            <RoomsSkeleton />
          ) : rooms.length === 0 ? (
            <EmptyDevices />
          ) : (
            <div className="space-y-6 fade-in">
              {rooms.map((room, idx) => (
                <RoomSection
                  key={room}
                  room={room}
                  devices={devicesByRoom[room]}
                  onToggle={handleToggle}
                  defaultOpen={idx < 3}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
}
