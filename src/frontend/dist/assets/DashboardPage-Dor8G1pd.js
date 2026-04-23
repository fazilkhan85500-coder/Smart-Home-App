import { c as createLucideIcon, j as jsxRuntimeExports, e as cn, a as useAuth, f as useApp, L as Link, d as ue, r as reactExports } from "./index-DHsrm9W2.js";
import { L as Layout, B as Button, a as Badge } from "./Layout-ZAg275lZ.js";
import { T as TriangleAlert, S as Skeleton } from "./skeleton-CIJUf5H-.js";
import { H as House, D as DeviceIcon, S as StatusBadge } from "./StatusBadge-IxSU6U4v.js";
import { Z as Zap } from "./zap-DmMQ4hbz.js";
import { C as Calendar } from "./calendar-BvM8ZFJu.js";
import { P as Plus } from "./plus-CfbjdWf5.js";
import { B as Bell } from "./bell-DMF18gi2.js";
import { I as Info } from "./info-BjuC-sCy.js";
import { C as ChevronDown } from "./chevron-down-0KtBw91M.js";
import { C as ChevronRight } from "./chevron-right-C1tYy4cU.js";
import "./SmartHomeLogo-B8g8xJvj.js";
import "./shield-DihkuNBr.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 2v10", key: "mnfbl" }],
  ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
];
const Power = createLucideIcon("power", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode);
function Card({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card",
      className: cn(
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      ),
      ...props
    }
  );
}
function CardHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-header",
      className: cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className
      ),
      ...props
    }
  );
}
function CardTitle({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-title",
      className: cn("leading-none font-semibold", className),
      ...props
    }
  );
}
function CardContent({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "card-content",
      className: cn("px-6", className),
      ...props
    }
  );
}
function LiveClock() {
  const [now, setNow] = reactExports.useState(() => /* @__PURE__ */ new Date());
  reactExports.useEffect(() => {
    const id = setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(id);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right min-w-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-mono font-medium text-foreground tabular-nums", children: now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: now.toLocaleDateString([], {
      weekday: "short",
      month: "short",
      day: "numeric"
    }) })
  ] });
}
const accentStyles = {
  green: {
    ring: "ring-1 ring-emerald-500/30",
    glow: "shadow-[0_4px_32px_0_oklch(0.72_0.17_140/0.18)]",
    iconBg: "bg-emerald-500/12",
    iconText: "text-emerald-600 dark:text-emerald-400",
    valueText: "text-emerald-600 dark:text-emerald-400",
    gradient: "from-emerald-500/5 via-transparent to-transparent"
  },
  teal: {
    ring: "ring-1 ring-cyan-500/30",
    glow: "shadow-[0_4px_32px_0_oklch(0.72_0.15_200/0.18)]",
    iconBg: "bg-cyan-500/12",
    iconText: "text-cyan-600 dark:text-cyan-400",
    valueText: "text-cyan-600 dark:text-cyan-400",
    gradient: "from-cyan-500/5 via-transparent to-transparent"
  },
  amber: {
    ring: "ring-1 ring-amber-500/30",
    glow: "shadow-[0_4px_32px_0_oklch(0.8_0.18_70/0.18)]",
    iconBg: "bg-amber-500/12",
    iconText: "text-amber-600 dark:text-amber-400",
    valueText: "text-amber-600 dark:text-amber-400",
    gradient: "from-amber-500/5 via-transparent to-transparent"
  },
  red: {
    ring: "ring-1 ring-red-500/30",
    glow: "shadow-[0_4px_32px_0_oklch(0.55_0.22_25/0.2)]",
    iconBg: "bg-red-500/12",
    iconText: "text-red-500",
    valueText: "text-red-500",
    gradient: "from-red-500/5 via-transparent to-transparent"
  },
  blue: {
    ring: "ring-1 ring-primary/30",
    glow: "shadow-[0_4px_32px_0_oklch(0.38_0.16_240/0.18)]",
    iconBg: "bg-primary/12",
    iconText: "text-primary",
    valueText: "text-primary",
    gradient: "from-primary/5 via-transparent to-transparent"
  },
  none: {
    ring: "",
    glow: "",
    iconBg: "bg-secondary",
    iconText: "text-muted-foreground",
    valueText: "text-foreground",
    gradient: "from-muted/30 via-transparent to-transparent"
  }
};
function SummaryCard({
  icon,
  value,
  label,
  context,
  accent = "none",
  loading = false
}) {
  const isActive = accent !== "none" && value > 0;
  const styles = accentStyles[isActive ? accent : "none"];
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5 sm:p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-12 rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-16" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-24" })
      ] })
    ] }) }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-200",
        "hover:-translate-y-0.5 hover:border-border/80",
        "shadow-[0_2px_8px_0_oklch(0_0_0/0.06)]",
        "hover:shadow-[0_8px_24px_0_oklch(0_0_0/0.12)]",
        isActive && styles.ring,
        isActive && styles.glow,
        "cursor-default"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-100",
              styles.gradient
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative p-5 sm:p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-200",
                styles.iconBg,
                styles.iconText
              ),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "[&>svg]:h-6 [&>svg]:w-6", children: icon })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: cn(
                  "font-display text-4xl font-bold leading-none tracking-tight sm:text-5xl",
                  styles.valueText
                ),
                children: value
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "metric-label mt-2", children: label }),
            context && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-[11px] text-muted-foreground/70 truncate", children: context })
          ] })
        ] })
      ]
    }
  );
}
function RoomChartBar({
  room,
  total,
  active,
  maxTotal,
  index
}) {
  const inactive = total - active;
  const activeW = maxTotal > 0 ? active / maxTotal * 100 : 0;
  const inactiveW = maxTotal > 0 ? inactive / maxTotal * 100 : 0;
  const pct = total > 0 ? Math.round(active / total * 100) : 0;
  const barColors = [
    "bg-accent",
    "bg-primary",
    "bg-cyan-500",
    "bg-emerald-500",
    "bg-amber-500"
  ];
  const barColor = active > 0 ? barColors[index % barColors.length] : "bg-secondary";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: room }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-muted-foreground tabular-nums", children: [
          active,
          "/",
          total
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: cn(
              "text-xs font-semibold tabular-nums",
              active > 0 ? "text-accent" : "text-muted-foreground"
            ),
            children: [
              pct,
              "%"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-2.5 overflow-hidden rounded-full bg-secondary", children: [
      active > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: cn(
            "absolute left-0 top-0 h-full rounded-full transition-all duration-700",
            barColor
          ),
          style: { width: `${activeW}%` }
        }
      ),
      inactive > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute top-0 h-full rounded-full bg-border/60 transition-all duration-700",
          style: { left: `${activeW}%`, width: `${inactiveW}%` }
        }
      )
    ] })
  ] });
}
function DeviceChart({
  devicesByRoom,
  loading,
  error,
  onRetry
}) {
  const rooms = Object.keys(devicesByRoom).sort();
  const maxTotal = Math.max(...rooms.map((r) => devicesByRoom[r].length), 1);
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5 p-1", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-24" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-12" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-2.5 w-full rounded-full" })
    ] }, i)) });
  }
  if (error) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center gap-3 py-8 text-center",
        "data-ocid": "chart.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 20, className: "text-destructive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Failed to load device data." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: onRetry,
              className: "gap-2",
              "data-ocid": "chart.retry_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 14 }),
                "Retry"
              ]
            }
          )
        ]
      }
    );
  }
  if (rooms.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "py-6 text-center text-sm text-muted-foreground",
        "data-ocid": "chart.empty_state",
        children: "No devices to display."
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4 fade-in", children: rooms.map((room, idx) => {
    const devs = devicesByRoom[room];
    const active = devs.filter((d) => d.isOn && d.isOnline).length;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      RoomChartBar,
      {
        room,
        total: devs.length,
        active,
        maxTotal,
        index: idx
      },
      room
    );
  }) });
}
function timeAgo(ts) {
  const diff = Math.floor((Date.now() - ts) / 1e3);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}
const severityConfig = {
  info: {
    color: "text-cyan-600 dark:text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-l-cyan-500",
    Icon: Info
  },
  warning: {
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-l-amber-500",
    Icon: TriangleAlert
  },
  alert: {
    color: "text-red-500",
    bg: "bg-red-500/10",
    border: "border-l-red-500",
    Icon: Bell
  }
};
function ActivityFeed({
  notifications,
  loading,
  error,
  onRetry
}) {
  const recent = [...notifications].sort((a, b) => b.timestamp - a.timestamp).slice(0, 6);
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [0, 1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-start gap-3 rounded-xl border-l-[3px] border-l-border p-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-10 rounded-full shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-3/4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-14 shrink-0" })
        ]
      },
      i
    )) });
  }
  if (error) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center gap-3 py-8 text-center",
        "data-ocid": "activity.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 20, className: "text-destructive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Failed to load activity." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: onRetry,
              className: "gap-2",
              "data-ocid": "activity.retry_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 14 }),
                "Retry"
              ]
            }
          )
        ]
      }
    );
  }
  if (recent.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-3 py-10 text-center",
        "data-ocid": "activity.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-full bg-secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 20, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No recent activity yet." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 fade-in", children: recent.map((n, idx) => {
    const cfg = severityConfig[n.severity];
    const Icon = cfg.Icon;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: cn(
          "flex items-start gap-3 rounded-xl border border-border border-l-[3px] p-3 transition-all duration-200",
          "hover:bg-secondary/30 hover:shadow-[0_2px_8px_0_oklch(0_0_0/0.06)]",
          cfg.border,
          !n.isRead && "bg-secondary/15"
        ),
        "data-ocid": `activity.item.${idx + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                cfg.bg
              ),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16, className: cfg.color })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: cn(
                  "text-sm font-medium leading-snug text-foreground truncate",
                  !n.isRead && "font-semibold"
                ),
                children: n.title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-snug truncate mt-0.5", children: n.message })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-xs text-muted-foreground/70 tabular-nums pt-0.5 whitespace-nowrap", children: timeAgo(n.timestamp) })
        ]
      },
      n.id
    );
  }) });
}
function formatLastUpdated(ts) {
  const diff = Math.floor((Date.now() - ts) / 1e3);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}
function resolveDeviceStatus(device) {
  if (!device.isOnline) return "offline";
  if (device.settings.alarmActive) return "alert";
  if (!device.isOn) return "disabled";
  return "active";
}
function DeviceCard({ device, onToggle }) {
  const status = resolveDeviceStatus(device);
  const [lastUpdated, setLastUpdated] = reactExports.useState(
    () => formatLastUpdated(device.lastUpdated)
  );
  reactExports.useEffect(() => {
    setLastUpdated(formatLastUpdated(device.lastUpdated));
    const id = setInterval(
      () => setLastUpdated(formatLastUpdated(device.lastUpdated)),
      3e4
    );
    return () => clearInterval(id);
  }, [device.lastUpdated]);
  const isActive = device.isOn && device.isOnline;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Link,
    {
      to: "/devices",
      className: "block rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      "data-ocid": `device-card-${device.id}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: cn(
            "group h-full cursor-pointer rounded-xl border bg-card p-4 transition-all duration-200",
            "shadow-[0_2px_8px_0_oklch(0_0_0/0.05)]",
            "hover:-translate-y-1 hover:shadow-[0_8px_24px_0_oklch(0_0_0/0.12)]",
            isActive ? "border-primary/25 hover:border-primary/40" : "border-border hover:border-border/70"
          ),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-200",
                    isActive ? "bg-primary/10" : "bg-secondary"
                  ),
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    DeviceIcon,
                    {
                      type: device.type,
                      name: device.name,
                      isOn: isActive,
                      size: 22
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: cn(
                    "h-8 w-8 shrink-0 rounded-full transition-all duration-200",
                    isActive ? "text-primary hover:bg-primary/10 hover:scale-110" : "text-muted-foreground hover:bg-secondary hover:scale-110"
                  ),
                  onClick: (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onToggle(device);
                  },
                  "aria-label": device.isOn ? "Turn off" : "Turn on",
                  disabled: !device.isOnline,
                  "data-ocid": `toggle-${device.id}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Power, { size: 14 })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-semibold text-foreground", children: device.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-xs text-muted-foreground/70", children: lastUpdated })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function RoomSection({
  room,
  devices,
  onToggle,
  defaultOpen = true
}) {
  const [open, setOpen] = reactExports.useState(defaultOpen);
  const activeCount = devices.filter((d) => d.isOn && d.isOnline).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      "data-ocid": `room-${room.toLowerCase().replace(/\s+/g, "-")}`,
      className: "space-y-3",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setOpen((v) => !v),
            "aria-expanded": open,
            className: "flex w-full items-center gap-2.5 rounded-lg px-1 py-1.5 transition-all duration-200 hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-sm font-semibold text-foreground", children: room }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs font-normal", children: devices.length }),
              activeCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "border-0 bg-emerald-500/15 text-xs font-normal text-emerald-600 dark:text-emerald-400", children: [
                activeCount,
                " on"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-muted-foreground", children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16 }) })
            ]
          }
        ),
        open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4", children: devices.map((device) => /* @__PURE__ */ jsxRuntimeExports.jsx(DeviceCard, { device, onToggle }, device.id)) })
      ]
    }
  );
}
function SummaryCardsSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-4 sm:grid-cols-4", children: [0, 1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 sm:p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-12 rounded-xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-16" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24" })
    ] })
  ] }) }, i)) });
}
function RoomsSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: [0, 1].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-32 rounded" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3", children: [0, 1, 2].map((j) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 rounded-xl" }, j)) })
  ] }, i)) });
}
function EmptyDevices() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-border bg-muted/30 py-16 text-center",
      "data-ocid": "empty-devices",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 32, className: "text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No devices yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Add your first device to start managing your smart home." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/devices", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "gap-2", "data-ocid": "empty-add-device", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }),
          "Add Device"
        ] }) })
      ]
    }
  );
}
function useAutoRefresh(refresh, intervalMs) {
  const ref = reactExports.useRef(refresh);
  ref.current = refresh;
  reactExports.useEffect(() => {
    const id = setInterval(() => ref.current(), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
}
function SectionHeader({
  title,
  action
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5 flex items-center justify-between", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: title }),
    action
  ] });
}
function DashboardPage() {
  var _a;
  const { user } = useAuth();
  const {
    devices,
    devicesByRoom,
    notifications,
    schedules,
    unreadCount,
    isLoading,
    updateDevice,
    refresh
  } = useApp();
  useAutoRefresh(refresh, 3e4);
  const totalDevices = devices.length;
  const activeDevices = devices.filter((d) => d.isOn && d.isOnline).length;
  const activeSchedules = schedules.filter((s) => s.enabled).length;
  function handleToggle(device) {
    const newIsOn = !device.isOn;
    updateDevice({ ...device, isOn: newIsOn, lastUpdated: Date.now() });
    if (newIsOn) {
      ue.success(`${device.name} is now ON`, {
        description: `${device.room} · Turned on`,
        duration: 4e3
      });
    } else {
      ue(`${device.name} is now OFF`, {
        description: `${device.room} · Turned off`,
        duration: 3e3
      });
    }
  }
  const rooms = Object.keys(devicesByRoom).sort();
  const hour = (/* @__PURE__ */ new Date()).getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const headerRight = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(LiveClock, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/notifications", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "ghost",
        size: "icon",
        className: "relative",
        "aria-label": "Notifications",
        "data-ocid": "notif-bell",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 18 }),
          unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white", children: unreadCount > 9 ? "9+" : unreadCount })
        ]
      }
    ) })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      pageTitle: `${greeting}, ${((_a = user == null ? void 0 : user.name) == null ? void 0 : _a.split(" ")[0]) ?? "there"} 👋`,
      headerRight,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl space-y-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "aria-label": "Summary", "data-ocid": "summary-cards", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryCardsSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 sm:grid-cols-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(House, {}),
              value: totalDevices,
              label: "Total Devices",
              context: `${rooms.length} room${rooms.length !== 1 ? "s" : ""}`,
              accent: "blue"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, {}),
              value: activeDevices,
              label: "Active Devices",
              context: totalDevices > 0 ? `${Math.round(activeDevices / totalDevices * 100)}% active` : "–",
              accent: "green"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, {}),
              value: activeSchedules,
              label: "Active Schedules",
              context: `of ${schedules.length} total`,
              accent: "teal"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, {}),
              value: unreadCount,
              label: "Unread Alerts",
              context: unreadCount > 0 ? "Tap to review" : "All clear",
              accent: "red"
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "grid grid-cols-1 gap-6 lg:grid-cols-2",
            "data-ocid": "insight-row",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Card,
                {
                  className: "shadow-[0_2px_12px_0_oklch(0_0_0/0.07)] hover:shadow-[0_6px_24px_0_oklch(0_0_0/0.10)] transition-shadow duration-200",
                  "data-ocid": "device-chart-card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-xl font-semibold", children: "Device Activity by Room" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Real-time device status per room" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      DeviceChart,
                      {
                        devicesByRoom,
                        loading: isLoading,
                        error: !isLoading && devices.length === 0 && rooms.length === 0,
                        onRetry: refresh
                      }
                    ) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Card,
                {
                  className: "shadow-[0_2px_12px_0_oklch(0_0_0/0.07)] hover:shadow-[0_6px_24px_0_oklch(0_0_0/0.10)] transition-shadow duration-200",
                  "data-ocid": "activity-feed-card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "flex flex-row items-start justify-between gap-2 pb-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-xl font-semibold", children: "Recent Activity" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Latest alerts and device events" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/notifications", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          variant: "ghost",
                          size: "sm",
                          className: "h-7 px-2 text-xs text-muted-foreground hover:text-foreground shrink-0",
                          "data-ocid": "view-all-notifications",
                          children: "View all"
                        }
                      ) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ActivityFeed,
                      {
                        notifications,
                        loading: isLoading,
                        error: !isLoading && notifications.length === 0 && devices.length > 0,
                        onRetry: refresh
                      }
                    ) })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-label": "Devices by room", "data-ocid": "devices-section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              title: "Devices",
              action: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/devices", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "gap-1.5 text-xs hover:bg-secondary/80 transition-all duration-200",
                  "data-ocid": "manage-devices",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 }),
                    "Add Device"
                  ]
                }
              ) })
            }
          ),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(RoomsSkeleton, {}) : rooms.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyDevices, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6 fade-in", children: rooms.map((room, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            RoomSection,
            {
              room,
              devices: devicesByRoom[room],
              onToggle: handleToggle,
              defaultOpen: idx < 3
            },
            room
          )) })
        ] })
      ] })
    }
  );
}
export {
  DashboardPage as default
};
