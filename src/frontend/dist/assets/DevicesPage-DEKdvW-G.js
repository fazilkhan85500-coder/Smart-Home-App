import { c as createLucideIcon, f as useApp, r as reactExports, j as jsxRuntimeExports, e as cn, g as LoaderCircle, d as ue } from "./index-DHsrm9W2.js";
import { L as Layout, B as Button } from "./Layout-ZAg275lZ.js";
import { I as Input, L as Label } from "./index-DDSr0Hm7.js";
import { M as Modal, S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem, e as Switch, T as Trash2 } from "./Modal-D6__Pbvl.js";
import { H as House, S as StatusBadge, D as DeviceIcon } from "./StatusBadge-IxSU6U4v.js";
import "./SmartHomeLogo-B8g8xJvj.js";
import "./bell-DMF18gi2.js";
import "./chevron-down-0KtBw91M.js";
import "./shield-DihkuNBr.js";
import "./zap-DmMQ4hbz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "M12 8v8", key: "napkw2" }]
];
const CirclePlus = createLucideIcon("circle-plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode);
const DEVICE_TYPES = [
  { value: "light", label: "Light" },
  { value: "fan", label: "Fan" },
  { value: "appliance", label: "Appliance" }
];
const ROOMS = [
  "Kitchen",
  "Bedroom",
  "Living Room",
  "Bathroom",
  "Garage",
  "Office",
  "Other"
];
const TYPE_ICON_BG = {
  light: {
    on: "bg-amber-500/15 border border-amber-500/30 shadow-[0_0_12px_rgba(245,158,11,0.15)]",
    off: "bg-muted/60 border border-border"
  },
  fan: {
    on: "bg-sky-500/15 border border-sky-500/30 shadow-[0_0_12px_rgba(14,165,233,0.15)]",
    off: "bg-muted/60 border border-border"
  },
  appliance: {
    on: "bg-emerald-500/15 border border-emerald-500/30 shadow-[0_0_12px_rgba(16,185,129,0.15)]",
    off: "bg-muted/60 border border-border"
  },
  security: {
    on: "bg-violet-500/15 border border-violet-500/30",
    off: "bg-muted/60 border border-border"
  }
};
const TYPE_LABEL = {
  light: "Light",
  fan: "Fan",
  appliance: "Appliance",
  security: "Device"
};
const TYPE_ACCENT = {
  light: "from-amber-500/70 to-amber-400/40",
  fan: "from-sky-500/70 to-sky-400/40",
  appliance: "from-emerald-500/70 to-emerald-400/40",
  security: "from-violet-500/70 to-violet-400/40"
};
function timeAgo(ms) {
  const diff = Date.now() - ms;
  if (diff < 6e4) return "just now";
  if (diff < 36e5) return `${Math.floor(diff / 6e4)}m ago`;
  if (diff < 864e5) return `${Math.floor(diff / 36e5)}h ago`;
  return `${Math.floor(diff / 864e5)}d ago`;
}
function getDeviceStatus(device) {
  if (!device.isOnline) return "offline";
  if (device.settings.alarmActive) return "alert";
  if (device.isOn) return "active";
  return null;
}
function DeviceCard({
  device,
  index,
  onUpdate,
  onEdit,
  onDeleteRequest,
  loadingId
}) {
  const isLoading = loadingId === device.id;
  const status = getDeviceStatus(device);
  const iconBg = TYPE_ICON_BG[device.type];
  const accentGradient = TYPE_ACCENT[device.type];
  function handleToggle() {
    const newIsOn = !device.isOn;
    onUpdate({ ...device, isOn: newIsOn, lastUpdated: Date.now() });
    if (newIsOn) {
      ue.success(`${device.name} activated`, {
        description: `${device.room} · Turned on`,
        duration: 4e3
      });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `device-card.item.${index}`,
      className: cn(
        "group relative flex flex-col rounded-2xl border overflow-hidden",
        "transition-all duration-300 ease-out",
        "shadow-[0_2px_8px_rgba(0,0,0,0.06)]",
        "hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:-translate-y-0.5",
        "bg-card",
        device.isOn ? "border-primary/20" : "border-border",
        !device.isOnline && "opacity-60"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "h-[3px] w-full bg-gradient-to-r transition-opacity duration-300",
              accentGradient,
              device.isOn ? "opacity-100" : "opacity-0"
            )
          }
        ),
        status !== null && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 pb-3 flex items-start gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl",
                "transition-all duration-300",
                device.isOn ? iconBg.on : iconBg.off
              ),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                DeviceIcon,
                {
                  type: device.type,
                  name: device.name,
                  isOn: device.isOn,
                  size: 26
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 pt-1 pr-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-base text-foreground leading-tight truncate", children: device.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground uppercase tracking-wider mt-0.5 block", children: [
              device.room,
              " · ",
              TYPE_LABEL[device.type]
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-3 flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: timeAgo(device.lastUpdated) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              "data-ocid": `device-toggle.${index}`,
              checked: device.isOn,
              onCheckedChange: handleToggle,
              disabled: !device.isOnline || isLoading,
              "aria-label": `Toggle ${device.name}`,
              className: "scale-110"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-4 flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 ml-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              "data-ocid": `device-edit.${index}`,
              variant: "ghost",
              size: "icon",
              className: "h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-all duration-200",
              onClick: () => onEdit(device),
              "aria-label": `Edit ${device.name}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 14 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              "data-ocid": `device-delete.${index}`,
              variant: "ghost",
              size: "icon",
              className: "h-8 w-8 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-200",
              onClick: () => onDeleteRequest(device.id),
              disabled: isLoading,
              "aria-label": `Delete ${device.name}`,
              children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
            }
          )
        ] }) })
      ]
    }
  );
}
function RoomSection({
  room,
  devices,
  onUpdate,
  onEdit,
  onDeleteRequest,
  loadingId
}) {
  const onCount = devices.filter((d) => d.isOn).length;
  const offlineCount = devices.filter((d) => !d.isOnline).length;
  const roomSlug = room.toLowerCase().replace(/\s/g, "-");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": `room-section-${roomSlug}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 border border-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(House, { size: 14, className: "text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-lg text-foreground tracking-tight", children: room })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-muted text-muted-foreground border border-border", children: [
          devices.length,
          " device",
          devices.length !== 1 ? "s" : ""
        ] }),
        onCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-primary/12 text-primary border border-primary/25", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mr-1 h-1.5 w-1.5 rounded-full bg-primary inline-block" }),
          onCount,
          " on"
        ] }),
        offlineCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-muted text-muted-foreground/70 border border-border", children: [
          offlineCount,
          " offline"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-gradient-to-r from-border to-transparent" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4", children: devices.map((device, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      DeviceCard,
      {
        device,
        index: i + 1,
        onUpdate,
        onEdit,
        onDeleteRequest,
        loadingId
      },
      device.id
    )) })
  ] });
}
const EMPTY_FORM = {
  name: "",
  type: "light",
  room: "Living Room"
};
function DeviceForm({
  value,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "device-name", children: "Device Name" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "device-name",
          "data-ocid": "device-name-input",
          placeholder: "e.g. Bedroom Ceiling Light",
          value: value.name,
          onChange: (e) => onChange({ ...value, name: e.target.value }),
          maxLength: 60
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "device-type", children: "Device Type" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: value.type,
          onValueChange: (v) => onChange({ ...value, type: v }),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { id: "device-type", "data-ocid": "device-type-select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: DEVICE_TYPES.map((dt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: dt.value, children: dt.label }, dt.value)) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "device-room", children: "Room" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: value.room,
          onValueChange: (v) => onChange({ ...value, room: v }),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { id: "device-room", "data-ocid": "device-room-select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ROOMS.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: r, children: r }, r)) })
          ]
        }
      )
    ] })
  ] });
}
function DevicesPage() {
  const { devices, updateDevice, addDevice, removeDevice } = useApp();
  const [typeFilter, setTypeFilter] = reactExports.useState("all");
  const [roomFilter, setRoomFilter] = reactExports.useState("all");
  const [search, setSearch] = reactExports.useState("");
  const [addOpen, setAddOpen] = reactExports.useState(false);
  const [editTarget, setEditTarget] = reactExports.useState(null);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [isSaving, setIsSaving] = reactExports.useState(false);
  const [loadingId, setLoadingId] = reactExports.useState(null);
  const allRooms = Array.from(new Set(devices.map((d) => d.room))).sort();
  const filtered = devices.filter((d) => {
    if (typeFilter !== "all" && d.type !== typeFilter) return false;
    if (roomFilter !== "all" && d.room !== roomFilter) return false;
    if (search && !d.name.toLowerCase().includes(search.toLowerCase()))
      return false;
    return true;
  });
  const roomOrder = Array.from(new Set(devices.map((d) => d.room)));
  const groupedByRoom = roomOrder.reduce(
    (acc, room) => {
      const roomDevices = filtered.filter((d) => d.room === room);
      if (roomDevices.length > 0) acc[room] = roomDevices;
      return acc;
    },
    {}
  );
  const visibleRooms = Object.keys(groupedByRoom);
  function handleUpdate(device) {
    setLoadingId(device.id);
    updateDevice(device);
    setTimeout(() => setLoadingId(null), 400);
  }
  function handleEditOpen(device) {
    setEditTarget(device);
    setForm({ name: device.name, type: device.type, room: device.room });
  }
  function handleEditSave() {
    if (!editTarget || !form.name.trim()) return;
    setIsSaving(true);
    updateDevice({
      ...editTarget,
      name: form.name.trim(),
      type: form.type,
      room: form.room,
      lastUpdated: Date.now()
    });
    setTimeout(() => {
      setIsSaving(false);
      setEditTarget(null);
      ue.success("Device updated");
    }, 300);
  }
  function handleAddOpen() {
    setForm(EMPTY_FORM);
    setAddOpen(true);
  }
  function handleAddSave() {
    if (!form.name.trim()) return;
    setIsSaving(true);
    addDevice({
      name: form.name.trim(),
      type: form.type,
      room: form.room,
      isOn: false,
      isOnline: true,
      settings: {}
    });
    setTimeout(() => {
      setIsSaving(false);
      setAddOpen(false);
      ue.success("Device added");
    }, 300);
  }
  function handleDeleteConfirm() {
    var _a;
    if (!deleteTarget) return;
    const name = ((_a = devices.find((d) => d.id === deleteTarget)) == null ? void 0 : _a.name) ?? "Device";
    removeDevice(deleteTarget);
    setDeleteTarget(null);
    ue.success(`${name} removed`);
  }
  const totalOn = filtered.filter((d) => d.isOn).length;
  const totalOffline = filtered.filter((d) => !d.isOnline).length;
  const typePills = [
    { value: "all", label: "All" },
    ...DEVICE_TYPES
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      pageTitle: "My Devices",
      headerRight: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          "data-ocid": "add-device-btn",
          size: "sm",
          className: "gap-2 rounded-xl shadow-sm px-4",
          onClick: handleAddOpen,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { size: 15 }),
            "Add Device"
          ]
        }
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6 flex flex-wrap gap-3", children: [
          {
            label: "Total Devices",
            value: filtered.length,
            color: "text-foreground",
            dot: false
          },
          {
            label: "Active",
            value: totalOn,
            color: totalOn > 0 ? "text-primary" : "text-muted-foreground",
            dot: totalOn > 0
          },
          {
            label: "Offline",
            value: totalOffline,
            color: "text-muted-foreground",
            dot: false
          },
          {
            label: "Rooms",
            value: visibleRooms.length,
            color: "text-foreground",
            dot: false
          }
        ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.06)]",
            children: [
              stat.dot && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-primary animate-pulse" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn("text-lg font-bold font-display", stat.color), children: stat.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: stat.label })
            ]
          },
          stat.label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "device-filters", className: "mb-8 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              "data-ocid": "device-search",
              placeholder: "Search devices…",
              value: search,
              onChange: (e) => setSearch(e.target.value),
              className: "max-w-sm rounded-xl"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: typePills.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                "data-ocid": `filter-type-${p.value}`,
                type: "button",
                onClick: () => setTypeFilter(p.value),
                className: cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200",
                  typeFilter === p.value ? "bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/25" : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground hover:bg-muted/50"
                ),
                children: p.label
              },
              p.value
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-px bg-border hidden sm:block" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "filter-room-all",
                  onClick: () => setRoomFilter("all"),
                  className: cn(
                    "px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200",
                    roomFilter === "all" ? "bg-accent text-accent-foreground border-accent shadow-sm shadow-accent/25" : "bg-card text-muted-foreground border-border hover:border-accent/40 hover:text-foreground hover:bg-muted/50"
                  ),
                  children: "All Rooms"
                }
              ),
              allRooms.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `filter-room-${r.toLowerCase().replace(/\s/g, "-")}`,
                  onClick: () => setRoomFilter(r),
                  className: cn(
                    "px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200",
                    roomFilter === r ? "bg-accent text-accent-foreground border-accent shadow-sm shadow-accent/25" : "bg-card text-muted-foreground border-border hover:border-accent/40 hover:text-foreground hover:bg-muted/50"
                  ),
                  children: r
                },
                r
              ))
            ] })
          ] })
        ] }),
        filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "devices-empty_state",
            className: "flex flex-col items-center justify-center py-24 gap-4 text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-muted flex items-center justify-center shadow-inner", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { size: 28, className: "text-muted-foreground/50" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-lg text-foreground", children: "No devices found" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: search || typeFilter !== "all" || roomFilter !== "all" ? "Try adjusting your filters to see more devices." : "Add your first smart device to get started." })
              ] }),
              !search && typeFilter === "all" && roomFilter === "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  onClick: handleAddOpen,
                  className: "mt-1 gap-2 rounded-xl",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { size: 14 }),
                    "Add Device"
                  ]
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-10", children: visibleRooms.map((room) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          RoomSection,
          {
            room,
            devices: groupedByRoom[room],
            onUpdate: handleUpdate,
            onEdit: handleEditOpen,
            onDeleteRequest: (id) => setDeleteTarget(id),
            loadingId
          },
          room
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Modal,
          {
            open: addOpen,
            onClose: () => setAddOpen(false),
            title: "Add New Device",
            description: "Configure your new smart home device.",
            footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                "data-ocid": "add-device-submit",
                onClick: handleAddSave,
                disabled: !form.name.trim() || isSaving,
                className: "rounded-xl",
                children: [
                  isSaving && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "mr-1.5 animate-spin" }),
                  "Add Device"
                ]
              }
            ),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(DeviceForm, { value: form, onChange: setForm })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Modal,
          {
            open: !!editTarget,
            onClose: () => setEditTarget(null),
            title: "Edit Device",
            description: "Update the device name, type, or room assignment.",
            footer: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                "data-ocid": "edit-device-submit",
                onClick: handleEditSave,
                disabled: !form.name.trim() || isSaving,
                className: "rounded-xl",
                children: [
                  isSaving && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "mr-1.5 animate-spin" }),
                  "Save Changes"
                ]
              }
            ),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(DeviceForm, { value: form, onChange: setForm })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Modal,
          {
            open: !!deleteTarget,
            onClose: () => setDeleteTarget(null),
            title: "Remove Device",
            description: "Are you sure? This cannot be undone.",
            footer: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                "data-ocid": "delete-device-confirm",
                variant: "destructive",
                onClick: handleDeleteConfirm,
                className: "rounded-xl",
                children: "Remove Device"
              }
            ),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "The device will be permanently removed from your smart home. Any schedules linked to it will no longer execute." })
          }
        )
      ]
    }
  );
}
export {
  DevicesPage as default
};
