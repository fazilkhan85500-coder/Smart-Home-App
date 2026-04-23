import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertTriangle,
  Bell,
  CheckCheck,
  CheckCircle2,
  Info,
  Shield,
  X,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useApp } from "../contexts/AppContext";
import type { Notification, NotificationSeverity } from "../types";

// ─── Config ────────────────────────────────────────────────────────────────────

type TabFilter = "all" | "unread" | "security" | "device";

interface SeverityConfig {
  icon: (props: { size: number }) => ReactNode;
  iconBg: string;
  iconColor: string;
  badgeClass: string;
  accentBorder: string;
  label: string;
}

const SEVERITY_CONFIG: Record<NotificationSeverity, SeverityConfig> = {
  alert: {
    icon: ({ size }) => <Shield size={size} />,
    iconBg: "bg-destructive/12",
    iconColor: "text-destructive",
    badgeClass: "bg-destructive/10 text-destructive border-destructive/20",
    accentBorder: "border-l-destructive",
    label: "Security",
  },
  warning: {
    icon: ({ size }) => <AlertTriangle size={size} />,
    iconBg: "bg-amber-500/12",
    iconColor: "text-amber-500",
    badgeClass:
      "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800",
    accentBorder: "border-l-amber-500",
    label: "Device",
  },
  info: {
    icon: ({ size }) => <Info size={size} />,
    iconBg: "bg-primary/12",
    iconColor: "text-primary",
    badgeClass: "bg-primary/10 text-primary border-primary/20",
    accentBorder: "border-l-primary",
    label: "Info",
  },
};

function formatTime(ts: number): string {
  const diff = Date.now() - ts;
  if (diff < 60_000) return "Just now";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h ago`;
  if (diff < 604_800_000) return `${Math.floor(diff / 86_400_000)}d ago`;
  return new Date(ts).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

// ─── Pill Tabs ─────────────────────────────────────────────────────────────────

function PillTabs({
  active,
  onChange,
  tabs,
}: {
  active: TabFilter;
  onChange: (v: TabFilter) => void;
  tabs: { id: TabFilter; label: string; count?: number; countClass?: string }[];
}) {
  return (
    <div
      className="inline-flex items-center gap-1 p-1 rounded-2xl bg-muted/50 border border-border shadow-xs"
      role="tablist"
      data-ocid="notifications.tabs"
    >
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            type="button"
            data-ocid={`notifications.tab.${tab.id}`}
            onClick={() => onChange(tab.id)}
            className={[
              "relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-medium transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
              isActive
                ? "bg-card text-foreground shadow-subtle"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
            ].join(" ")}
          >
            {tab.label}
            {tab.count !== undefined && tab.count > 0 && (
              <span
                className={[
                  "inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold leading-none",
                  tab.countClass ?? "bg-primary/15 text-primary",
                ].join(" ")}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

// ─── Notification Item ─────────────────────────────────────────────────────────

interface NotificationItemProps {
  notification: Notification;
  index: number;
  deviceName?: string;
  onMarkRead: (id: string) => void;
  onDismiss: (id: string) => void;
  dismissing: boolean;
}

function NotificationItem({
  notification: notif,
  index,
  deviceName,
  onMarkRead,
  onDismiss,
  dismissing,
}: NotificationItemProps) {
  const cfg = SEVERITY_CONFIG[notif.severity];
  const IconComp = cfg.icon;

  return (
    <div
      className={[
        "transition-all duration-300 ease-in-out overflow-hidden",
        dismissing ? "opacity-0 max-h-0 mb-0" : "opacity-100 max-h-48 mb-2.5",
      ].join(" ")}
      data-ocid={`notifications.item.${index}`}
    >
      <div
        className={[
          "group relative flex items-start gap-3 p-4 rounded-xl border-l-[3px] border border-border",
          "transition-all duration-200 hover:shadow-elevated hover:-translate-y-px",
          cfg.accentBorder,
          !notif.isRead ? "bg-card shadow-subtle" : "bg-muted/20 opacity-75",
        ].join(" ")}
      >
        {/* Unread dot */}
        {!notif.isRead && (
          <span className="absolute top-3.5 right-3.5 h-2 w-2 rounded-full bg-primary" />
        )}

        {/* Icon container */}
        <div
          className={[
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200",
            cfg.iconBg,
            cfg.iconColor,
          ].join(" ")}
        >
          <IconComp size={18} />
        </div>

        {/* Body */}
        <div className="flex-1 min-w-0 pr-14">
          <div className="flex items-center gap-2 flex-wrap mb-0.5">
            <p
              className={[
                "font-semibold text-sm font-display",
                !notif.isRead ? "text-foreground" : "text-muted-foreground",
              ].join(" ")}
            >
              {notif.title}
            </p>
            <span
              className={[
                "text-[10px] px-1.5 py-0.5 rounded-full border font-medium",
                cfg.badgeClass,
              ].join(" ")}
            >
              {cfg.label}
            </span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {notif.message}
          </p>
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            {deviceName && (
              <span className="text-[10px] text-muted-foreground/70 bg-muted/60 px-2 py-0.5 rounded-full font-mono">
                {deviceName}
              </span>
            )}
            <span className="text-[10px] text-muted-foreground/60 font-medium">
              {formatTime(notif.timestamp)}
            </span>
          </div>
        </div>

        {/* Actions — visible on hover */}
        <div
          className={[
            "absolute right-3 top-3 flex items-center gap-1 transition-all duration-150",
            "opacity-0 group-hover:opacity-100",
          ].join(" ")}
        >
          {!notif.isRead && (
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg"
              onClick={() => onMarkRead(notif.id)}
              aria-label="Mark as read"
              data-ocid={`notifications.mark_read.${index}`}
            >
              <CheckCircle2 size={12} className="mr-1" />
              Read
            </Button>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg"
            onClick={() => onDismiss(notif.id)}
            aria-label="Dismiss notification"
            data-ocid={`notifications.dismiss.${index}`}
          >
            <X size={12} />
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Loading Skeleton ──────────────────────────────────────────────────────────

function NotificationSkeleton() {
  return (
    <div className="space-y-2.5">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card shadow-subtle"
        >
          <Skeleton className="h-10 w-10 rounded-xl shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3.5 w-36" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Empty State ───────────────────────────────────────────────────────────────

function EmptyState({ tab }: { tab: TabFilter }) {
  const messages: Record<
    TabFilter,
    { icon: ReactNode; title: string; text: string }
  > = {
    all: {
      icon: <Bell size={28} className="text-muted-foreground/50" />,
      title: "All caught up",
      text: "No notifications to show right now.",
    },
    unread: {
      icon: <CheckCheck size={28} className="text-primary/60" />,
      title: "Nothing unread",
      text: "You've read everything — great work!",
    },
    security: {
      icon: <Shield size={28} className="text-muted-foreground/50" />,
      title: "No security alerts",
      text: "Your home is safe and secure.",
    },
    device: {
      icon: <AlertTriangle size={28} className="text-muted-foreground/50" />,
      title: "No device alerts",
      text: "All devices are running normally.",
    },
  };

  const { icon, title, text } = messages[tab];

  return (
    <div
      className="flex flex-col items-center justify-center py-20 gap-3"
      data-ocid="notifications.empty_state"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted/60">
        {icon}
      </div>
      <div className="text-center space-y-1">
        <p className="font-semibold text-sm text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground max-w-xs">{text}</p>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function NotificationsPage() {
  const {
    notifications,
    devices,
    markNotificationRead,
    markAllNotificationsRead,
    dismissNotification,
    unreadCount,
    isLoading,
  } = useApp();

  const [activeTab, setActiveTab] = useState<TabFilter>("all");
  const [dismissing, setDismissing] = useState<Set<string>>(new Set());

  const deviceNames = Object.fromEntries(devices.map((d) => [d.id, d.name]));

  const filtered = notifications
    .filter((n) => {
      if (activeTab === "unread") return !n.isRead;
      if (activeTab === "security") return n.severity === "alert";
      if (activeTab === "device") return n.severity === "warning";
      return true;
    })
    .sort((a, b) => b.timestamp - a.timestamp);

  const securityCount = notifications.filter(
    (n) => n.severity === "alert" && !n.isRead,
  ).length;
  const deviceCount = notifications.filter(
    (n) => n.severity === "warning" && !n.isRead,
  ).length;

  function handleDismiss(id: string) {
    setDismissing((prev) => new Set(prev).add(id));
    setTimeout(() => {
      dismissNotification(id);
      setDismissing((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 300);
  }

  function handleMarkRead(id: string) {
    markNotificationRead(id);
    toast.success("Notification marked as read.");
  }

  function handleMarkAllRead() {
    markAllNotificationsRead();
    toast.success("All notifications marked as read.");
  }

  const tabs: {
    id: TabFilter;
    label: string;
    count?: number;
    countClass?: string;
  }[] = [
    { id: "all", label: "All", count: notifications.length },
    {
      id: "unread",
      label: "Unread",
      count: unreadCount > 0 ? unreadCount : undefined,
      countClass: "bg-primary text-primary-foreground",
    },
    {
      id: "security",
      label: "Security",
      count: securityCount > 0 ? securityCount : undefined,
      countClass: "bg-destructive/15 text-destructive",
    },
    {
      id: "device",
      label: "Device",
      count: deviceCount > 0 ? deviceCount : undefined,
      countClass: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    },
  ];

  return (
    <Layout
      pageTitle="Notifications"
      headerRight={
        unreadCount > 0 ? (
          <Button
            variant="outline"
            size="sm"
            onClick={handleMarkAllRead}
            data-ocid="notifications.mark_all_read_button"
            className="gap-2 rounded-xl"
          >
            <CheckCheck size={14} />
            Mark all read
          </Button>
        ) : undefined
      }
    >
      {/* Header row */}
      <div className="flex items-center gap-3 mb-5">
        <h2 className="text-lg font-bold font-display text-foreground">
          Activity
        </h2>
        {unreadCount > 0 && (
          <Badge
            className="bg-primary text-primary-foreground text-xs font-semibold px-2 py-0.5 rounded-full"
            data-ocid="notifications.unread_badge"
          >
            {unreadCount} unread
          </Badge>
        )}
      </div>

      {/* Pill tabs */}
      <div className="mb-5 overflow-x-auto pb-1">
        <PillTabs active={activeTab} onChange={setActiveTab} tabs={tabs} />
      </div>

      {/* Content */}
      {isLoading ? (
        <NotificationSkeleton />
      ) : filtered.length === 0 ? (
        <EmptyState tab={activeTab} />
      ) : (
        <div data-ocid="notifications.list">
          {filtered.map((notif, i) => (
            <NotificationItem
              key={notif.id}
              notification={notif}
              index={i + 1}
              deviceName={
                notif.deviceId ? deviceNames[notif.deviceId] : undefined
              }
              onMarkRead={handleMarkRead}
              onDismiss={handleDismiss}
              dismissing={dismissing.has(notif.id)}
            />
          ))}
        </div>
      )}
    </Layout>
  );
}
