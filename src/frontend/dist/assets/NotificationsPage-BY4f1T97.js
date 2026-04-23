import { c as createLucideIcon, f as useApp, r as reactExports, j as jsxRuntimeExports, d as ue } from "./index-DHsrm9W2.js";
import { L as Layout, a as Badge, B as Button, X } from "./Layout-ZAg275lZ.js";
import { S as Skeleton, T as TriangleAlert } from "./skeleton-CIJUf5H-.js";
import { C as CircleCheck } from "./circle-check-DSGQlD2x.js";
import { S as Shield } from "./shield-DihkuNBr.js";
import { B as Bell } from "./bell-DMF18gi2.js";
import { I as Info } from "./info-BjuC-sCy.js";
import "./SmartHomeLogo-B8g8xJvj.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
];
const CheckCheck = createLucideIcon("check-check", __iconNode);
const SEVERITY_CONFIG = {
  alert: {
    icon: ({ size }) => /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size }),
    iconBg: "bg-destructive/12",
    iconColor: "text-destructive",
    badgeClass: "bg-destructive/10 text-destructive border-destructive/20",
    accentBorder: "border-l-destructive",
    label: "Security"
  },
  warning: {
    icon: ({ size }) => /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size }),
    iconBg: "bg-amber-500/12",
    iconColor: "text-amber-500",
    badgeClass: "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800",
    accentBorder: "border-l-amber-500",
    label: "Device"
  },
  info: {
    icon: ({ size }) => /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { size }),
    iconBg: "bg-primary/12",
    iconColor: "text-primary",
    badgeClass: "bg-primary/10 text-primary border-primary/20",
    accentBorder: "border-l-primary",
    label: "Info"
  }
};
function formatTime(ts) {
  const diff = Date.now() - ts;
  if (diff < 6e4) return "Just now";
  if (diff < 36e5) return `${Math.floor(diff / 6e4)}m ago`;
  if (diff < 864e5) return `${Math.floor(diff / 36e5)}h ago`;
  if (diff < 6048e5) return `${Math.floor(diff / 864e5)}d ago`;
  return new Date(ts).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  });
}
function PillTabs({
  active,
  onChange,
  tabs
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "inline-flex items-center gap-1 p-1 rounded-2xl bg-muted/50 border border-border shadow-xs",
      role: "tablist",
      "data-ocid": "notifications.tabs",
      children: tabs.map((tab) => {
        const isActive = active === tab.id;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            role: "tab",
            "aria-selected": isActive,
            type: "button",
            "data-ocid": `notifications.tab.${tab.id}`,
            onClick: () => onChange(tab.id),
            className: [
              "relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-sm font-medium transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
              isActive ? "bg-card text-foreground shadow-subtle" : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
            ].join(" "),
            children: [
              tab.label,
              tab.count !== void 0 && tab.count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: [
                    "inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold leading-none",
                    tab.countClass ?? "bg-primary/15 text-primary"
                  ].join(" "),
                  children: tab.count
                }
              )
            ]
          },
          tab.id
        );
      })
    }
  );
}
function NotificationItem({
  notification: notif,
  index,
  deviceName,
  onMarkRead,
  onDismiss,
  dismissing
}) {
  const cfg = SEVERITY_CONFIG[notif.severity];
  const IconComp = cfg.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: [
        "transition-all duration-300 ease-in-out overflow-hidden",
        dismissing ? "opacity-0 max-h-0 mb-0" : "opacity-100 max-h-48 mb-2.5"
      ].join(" "),
      "data-ocid": `notifications.item.${index}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: [
            "group relative flex items-start gap-3 p-4 rounded-xl border-l-[3px] border border-border",
            "transition-all duration-200 hover:shadow-elevated hover:-translate-y-px",
            cfg.accentBorder,
            !notif.isRead ? "bg-card shadow-subtle" : "bg-muted/20 opacity-75"
          ].join(" "),
          children: [
            !notif.isRead && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-3.5 right-3.5 h-2 w-2 rounded-full bg-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: [
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200",
                  cfg.iconBg,
                  cfg.iconColor
                ].join(" "),
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconComp, { size: 18 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 pr-14", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap mb-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: [
                      "font-semibold text-sm font-display",
                      !notif.isRead ? "text-foreground" : "text-muted-foreground"
                    ].join(" "),
                    children: notif.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: [
                      "text-[10px] px-1.5 py-0.5 rounded-full border font-medium",
                      cfg.badgeClass
                    ].join(" "),
                    children: cfg.label
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: notif.message }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1.5 flex-wrap", children: [
                deviceName && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/70 bg-muted/60 px-2 py-0.5 rounded-full font-mono", children: deviceName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/60 font-medium", children: formatTime(notif.timestamp) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: [
                  "absolute right-3 top-3 flex items-center gap-1 transition-all duration-150",
                  "opacity-0 group-hover:opacity-100"
                ].join(" "),
                children: [
                  !notif.isRead && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      className: "h-7 px-2 text-xs text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg",
                      onClick: () => onMarkRead(notif.id),
                      "aria-label": "Mark as read",
                      "data-ocid": `notifications.mark_read.${index}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 12, className: "mr-1" }),
                        "Read"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg",
                      onClick: () => onDismiss(notif.id),
                      "aria-label": "Dismiss notification",
                      "data-ocid": `notifications.dismiss.${index}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 12 })
                    }
                  )
                ]
              }
            )
          ]
        }
      )
    }
  );
}
function NotificationSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-start gap-3 p-4 rounded-xl border border-border bg-card shadow-subtle",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-10 rounded-xl shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-36" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" })
        ] })
      ]
    },
    i
  )) });
}
function EmptyState({ tab }) {
  const messages = {
    all: {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 28, className: "text-muted-foreground/50" }),
      title: "All caught up",
      text: "No notifications to show right now."
    },
    unread: {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { size: 28, className: "text-primary/60" }),
      title: "Nothing unread",
      text: "You've read everything — great work!"
    },
    security: {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 28, className: "text-muted-foreground/50" }),
      title: "No security alerts",
      text: "Your home is safe and secure."
    },
    device: {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 28, className: "text-muted-foreground/50" }),
      title: "No device alerts",
      text: "All devices are running normally."
    }
  };
  const { icon, title, text } = messages[tab];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-20 gap-3",
      "data-ocid": "notifications.empty_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-2xl bg-muted/60", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground max-w-xs", children: text })
        ] })
      ]
    }
  );
}
function NotificationsPage() {
  const {
    notifications,
    devices,
    markNotificationRead,
    markAllNotificationsRead,
    dismissNotification,
    unreadCount,
    isLoading
  } = useApp();
  const [activeTab, setActiveTab] = reactExports.useState("all");
  const [dismissing, setDismissing] = reactExports.useState(/* @__PURE__ */ new Set());
  const deviceNames = Object.fromEntries(devices.map((d) => [d.id, d.name]));
  const filtered = notifications.filter((n) => {
    if (activeTab === "unread") return !n.isRead;
    if (activeTab === "security") return n.severity === "alert";
    if (activeTab === "device") return n.severity === "warning";
    return true;
  }).sort((a, b) => b.timestamp - a.timestamp);
  const securityCount = notifications.filter(
    (n) => n.severity === "alert" && !n.isRead
  ).length;
  const deviceCount = notifications.filter(
    (n) => n.severity === "warning" && !n.isRead
  ).length;
  function handleDismiss(id) {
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
  function handleMarkRead(id) {
    markNotificationRead(id);
    ue.success("Notification marked as read.");
  }
  function handleMarkAllRead() {
    markAllNotificationsRead();
    ue.success("All notifications marked as read.");
  }
  const tabs = [
    { id: "all", label: "All", count: notifications.length },
    {
      id: "unread",
      label: "Unread",
      count: unreadCount > 0 ? unreadCount : void 0,
      countClass: "bg-primary text-primary-foreground"
    },
    {
      id: "security",
      label: "Security",
      count: securityCount > 0 ? securityCount : void 0,
      countClass: "bg-destructive/15 text-destructive"
    },
    {
      id: "device",
      label: "Device",
      count: deviceCount > 0 ? deviceCount : void 0,
      countClass: "bg-amber-500/15 text-amber-600 dark:text-amber-400"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      pageTitle: "Notifications",
      headerRight: unreadCount > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: handleMarkAllRead,
          "data-ocid": "notifications.mark_all_read_button",
          className: "gap-2 rounded-xl",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { size: 14 }),
            "Mark all read"
          ]
        }
      ) : void 0,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold font-display text-foreground", children: "Activity" }),
          unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              className: "bg-primary text-primary-foreground text-xs font-semibold px-2 py-0.5 rounded-full",
              "data-ocid": "notifications.unread_badge",
              children: [
                unreadCount,
                " unread"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-5 overflow-x-auto pb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PillTabs, { active: activeTab, onChange: setActiveTab, tabs }) }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(NotificationSkeleton, {}) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { tab: activeTab }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "notifications.list", children: filtered.map((notif, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          NotificationItem,
          {
            notification: notif,
            index: i + 1,
            deviceName: notif.deviceId ? deviceNames[notif.deviceId] : void 0,
            onMarkRead: handleMarkRead,
            onDismiss: handleDismiss,
            dismissing: dismissing.has(notif.id)
          },
          notif.id
        )) })
      ]
    }
  );
}
export {
  NotificationsPage as default
};
