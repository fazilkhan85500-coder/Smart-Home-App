import { cn } from "@/lib/utils";

type Status =
  | "active"
  | "online"
  | "alert"
  | "offline"
  | "disabled"
  | "warning";

interface StatusBadgeProps {
  status: Status;
  label?: string;
  className?: string;
}

const STATUS_CONFIG: Record<
  Status,
  { dot: string; bg: string; text: string; label: string }
> = {
  active: {
    dot: "bg-emerald-500 shadow-[0_0_6px_0_rgba(16,185,129,0.5)]",
    bg: "bg-emerald-500/10 border border-emerald-500/20",
    text: "text-emerald-600 dark:text-emerald-400",
    label: "Active",
  },
  online: {
    dot: "bg-emerald-500 shadow-[0_0_6px_0_rgba(16,185,129,0.5)]",
    bg: "bg-emerald-500/10 border border-emerald-500/20",
    text: "text-emerald-600 dark:text-emerald-400",
    label: "Online",
  },
  alert: {
    dot: "bg-red-500 animate-pulse shadow-[0_0_6px_0_rgba(239,68,68,0.5)]",
    bg: "bg-red-500/10 border border-red-500/20",
    text: "text-red-600 dark:text-red-400",
    label: "Alert",
  },
  offline: {
    dot: "bg-muted-foreground/50",
    bg: "bg-muted/60 border border-border",
    text: "text-muted-foreground",
    label: "Offline",
  },
  disabled: {
    dot: "bg-muted-foreground/50",
    bg: "bg-muted/60 border border-border",
    text: "text-muted-foreground",
    label: "Disabled",
  },
  warning: {
    dot: "bg-amber-500 shadow-[0_0_6px_0_rgba(245,158,11,0.4)]",
    bg: "bg-amber-500/10 border border-amber-500/20",
    text: "text-amber-600 dark:text-amber-400",
    label: "Warning",
  },
};

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const cfg = STATUS_CONFIG[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1",
        cfg.bg,
        className,
      )}
    >
      <span
        className={cn(
          "inline-block w-2.5 h-2.5 rounded-full shrink-0",
          cfg.dot,
        )}
        aria-hidden="true"
      />
      <span
        className={cn(
          "text-xs font-medium tracking-wide leading-none",
          cfg.text,
        )}
      >
        {label ?? cfg.label}
      </span>
    </span>
  );
}
