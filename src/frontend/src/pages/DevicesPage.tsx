import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { Edit2, Home, Loader2, PlusCircle, Trash2 } from "lucide-react";
import { type ChangeEvent, useState } from "react";
import { toast } from "sonner";
import { DeviceIcon } from "../components/DeviceIcon";
import { Layout } from "../components/Layout";
import { Modal } from "../components/Modal";
import { StatusBadge } from "../components/StatusBadge";
import { useApp } from "../contexts/AppContext";
import type { Device, DeviceType } from "../types";

// ─── Constants ────────────────────────────────────────────────────────────────

const DEVICE_TYPES: { value: DeviceType; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "fan", label: "Fan" },
  { value: "appliance", label: "Appliance" },
];

const ROOMS = [
  "Kitchen",
  "Bedroom",
  "Living Room",
  "Bathroom",
  "Garage",
  "Office",
  "Other",
];

// Icon container bg per device type (on/off state)
const TYPE_ICON_BG: Record<DeviceType, { on: string; off: string }> = {
  light: {
    on: "bg-amber-500/15 border border-amber-500/30 shadow-[0_0_12px_rgba(245,158,11,0.15)]",
    off: "bg-muted/60 border border-border",
  },
  fan: {
    on: "bg-sky-500/15 border border-sky-500/30 shadow-[0_0_12px_rgba(14,165,233,0.15)]",
    off: "bg-muted/60 border border-border",
  },
  appliance: {
    on: "bg-emerald-500/15 border border-emerald-500/30 shadow-[0_0_12px_rgba(16,185,129,0.15)]",
    off: "bg-muted/60 border border-border",
  },
  security: {
    on: "bg-violet-500/15 border border-violet-500/30",
    off: "bg-muted/60 border border-border",
  },
};

const TYPE_LABEL: Record<DeviceType, string> = {
  light: "Light",
  fan: "Fan",
  appliance: "Appliance",
  security: "Device",
};

// Top accent strip per device type when active
const TYPE_ACCENT: Record<DeviceType, string> = {
  light: "from-amber-500/70 to-amber-400/40",
  fan: "from-sky-500/70 to-sky-400/40",
  appliance: "from-emerald-500/70 to-emerald-400/40",
  security: "from-violet-500/70 to-violet-400/40",
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function timeAgo(ms: number): string {
  const diff = Date.now() - ms;
  if (diff < 60_000) return "just now";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m ago`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h ago`;
  return `${Math.floor(diff / 86_400_000)}d ago`;
}

function getDeviceStatus(
  device: Device,
): "active" | "offline" | "alert" | null {
  if (!device.isOnline) return "offline";
  if (device.settings.alarmActive) return "alert";
  if (device.isOn) return "active";
  return null;
}

// ─── Device Card ──────────────────────────────────────────────────────────────

interface DeviceCardProps {
  device: Device;
  index: number;
  onUpdate: (d: Device) => void;
  onEdit: (d: Device) => void;
  onDeleteRequest: (id: string) => void;
  loadingId: string | null;
}

function DeviceCard({
  device,
  index,
  onUpdate,
  onEdit,
  onDeleteRequest,
  loadingId,
}: DeviceCardProps) {
  const isLoading = loadingId === device.id;
  const status = getDeviceStatus(device);
  const iconBg = TYPE_ICON_BG[device.type];
  const accentGradient = TYPE_ACCENT[device.type];

  function handleToggle() {
    const newIsOn = !device.isOn;
    onUpdate({ ...device, isOn: newIsOn, lastUpdated: Date.now() });
    if (newIsOn) {
      toast.success(`${device.name} activated`, {
        description: `${device.room} · Turned on`,
        duration: 4000,
      });
    }
  }

  return (
    <div
      data-ocid={`device-card.item.${index}`}
      className={cn(
        "group relative flex flex-col rounded-2xl border overflow-hidden",
        "transition-all duration-300 ease-out",
        "shadow-[0_2px_8px_rgba(0,0,0,0.06)]",
        "hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:-translate-y-0.5",
        "bg-card",
        device.isOn ? "border-primary/20" : "border-border",
        !device.isOnline && "opacity-60",
      )}
    >
      {/* Type-colored top accent bar */}
      <div
        className={cn(
          "h-[3px] w-full bg-gradient-to-r transition-opacity duration-300",
          accentGradient,
          device.isOn ? "opacity-100" : "opacity-0",
        )}
      />

      {/* Status badge — top right */}
      {status !== null && (
        <div className="absolute top-3 right-3 z-10">
          <StatusBadge status={status} />
        </div>
      )}

      {/* Card header */}
      <div className="p-5 pb-3 flex items-start gap-4">
        {/* Icon container */}
        <div
          className={cn(
            "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl",
            "transition-all duration-300",
            device.isOn ? iconBg.on : iconBg.off,
          )}
        >
          <DeviceIcon
            type={device.type}
            name={device.name}
            isOn={device.isOn}
            size={26}
          />
        </div>

        {/* Name + room label */}
        <div className="flex-1 min-w-0 pt-1 pr-10">
          <p className="font-display font-semibold text-base text-foreground leading-tight truncate">
            {device.name}
          </p>
          <span className="text-xs text-muted-foreground uppercase tracking-wider mt-0.5 block">
            {device.room} · {TYPE_LABEL[device.type]}
          </span>
        </div>
      </div>

      {/* Toggle + time row */}
      <div className="px-5 pb-3 flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">
          {timeAgo(device.lastUpdated)}
        </span>
        <Switch
          data-ocid={`device-toggle.${index}`}
          checked={device.isOn}
          onCheckedChange={handleToggle}
          disabled={!device.isOnline || isLoading}
          aria-label={`Toggle ${device.name}`}
          className="scale-110"
        />
      </div>

      {/* Actions row */}
      <div className="px-5 pb-4 flex items-center gap-2">
        <div className="flex items-center gap-1 ml-auto">
          <Button
            data-ocid={`device-edit.${index}`}
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-all duration-200"
            onClick={() => onEdit(device)}
            aria-label={`Edit ${device.name}`}
          >
            <Edit2 size={14} />
          </Button>
          <Button
            data-ocid={`device-delete.${index}`}
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all duration-200"
            onClick={() => onDeleteRequest(device.id)}
            disabled={isLoading}
            aria-label={`Delete ${device.name}`}
          >
            {isLoading ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Trash2 size={14} />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Room Section ─────────────────────────────────────────────────────────────

function RoomSection({
  room,
  devices,
  onUpdate,
  onEdit,
  onDeleteRequest,
  loadingId,
}: {
  room: string;
  devices: Device[];
  onUpdate: (d: Device) => void;
  onEdit: (d: Device) => void;
  onDeleteRequest: (id: string) => void;
  loadingId: string | null;
}) {
  const onCount = devices.filter((d) => d.isOn).length;
  const offlineCount = devices.filter((d) => !d.isOnline).length;
  const roomSlug = room.toLowerCase().replace(/\s/g, "-");

  return (
    <section data-ocid={`room-section-${roomSlug}`}>
      {/* Room header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
            <Home size={14} className="text-primary" />
          </div>
          <h2 className="font-display font-bold text-lg text-foreground tracking-tight">
            {room}
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-muted text-muted-foreground border border-border">
            {devices.length} device{devices.length !== 1 ? "s" : ""}
          </span>
          {onCount > 0 && (
            <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-primary/12 text-primary border border-primary/25">
              <span className="mr-1 h-1.5 w-1.5 rounded-full bg-primary inline-block" />
              {onCount} on
            </span>
          )}
          {offlineCount > 0 && (
            <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-muted text-muted-foreground/70 border border-border">
              {offlineCount} offline
            </span>
          )}
        </div>

        {/* Divider line */}
        <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
      </div>

      {/* Devices grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {devices.map((device, i) => (
          <DeviceCard
            key={device.id}
            device={device}
            index={i + 1}
            onUpdate={onUpdate}
            onEdit={onEdit}
            onDeleteRequest={onDeleteRequest}
            loadingId={loadingId}
          />
        ))}
      </div>
    </section>
  );
}

// ─── Device Form ──────────────────────────────────────────────────────────────

interface DeviceFormState {
  name: string;
  type: DeviceType;
  room: string;
}

const EMPTY_FORM: DeviceFormState = {
  name: "",
  type: "light",
  room: "Living Room",
};

function DeviceForm({
  value,
  onChange,
}: {
  value: DeviceFormState;
  onChange: (v: DeviceFormState) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="device-name">Device Name</Label>
        <Input
          id="device-name"
          data-ocid="device-name-input"
          placeholder="e.g. Bedroom Ceiling Light"
          value={value.name}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onChange({ ...value, name: e.target.value })
          }
          maxLength={60}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="device-type">Device Type</Label>
        <Select
          value={value.type}
          onValueChange={(v) => onChange({ ...value, type: v as DeviceType })}
        >
          <SelectTrigger id="device-type" data-ocid="device-type-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DEVICE_TYPES.map((dt) => (
              <SelectItem key={dt.value} value={dt.value}>
                {dt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="device-room">Room</Label>
        <Select
          value={value.room}
          onValueChange={(v) => onChange({ ...value, room: v })}
        >
          <SelectTrigger id="device-room" data-ocid="device-room-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ROOMS.map((r) => (
              <SelectItem key={r} value={r}>
                {r}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

type FilterType = "all" | DeviceType;

export default function DevicesPage() {
  const { devices, updateDevice, addDevice, removeDevice } = useApp();

  const [typeFilter, setTypeFilter] = useState<FilterType>("all");
  const [roomFilter, setRoomFilter] = useState<string>("all");
  const [search, setSearch] = useState("");

  const [addOpen, setAddOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Device | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const [form, setForm] = useState<DeviceFormState>(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const allRooms = Array.from(new Set(devices.map((d) => d.room))).sort();

  const filtered = devices.filter((d) => {
    if (typeFilter !== "all" && d.type !== typeFilter) return false;
    if (roomFilter !== "all" && d.room !== roomFilter) return false;
    if (search && !d.name.toLowerCase().includes(search.toLowerCase()))
      return false;
    return true;
  });

  const roomOrder = Array.from(new Set(devices.map((d) => d.room)));
  const groupedByRoom = roomOrder.reduce<Record<string, Device[]>>(
    (acc, room) => {
      const roomDevices = filtered.filter((d) => d.room === room);
      if (roomDevices.length > 0) acc[room] = roomDevices;
      return acc;
    },
    {},
  );
  const visibleRooms = Object.keys(groupedByRoom);

  // ─── Handlers ────────────────────────────────────────────────────────────

  function handleUpdate(device: Device) {
    setLoadingId(device.id);
    updateDevice(device);
    setTimeout(() => setLoadingId(null), 400);
  }

  function handleEditOpen(device: Device) {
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
      lastUpdated: Date.now(),
    });
    setTimeout(() => {
      setIsSaving(false);
      setEditTarget(null);
      toast.success("Device updated");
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
      settings: {},
    });
    setTimeout(() => {
      setIsSaving(false);
      setAddOpen(false);
      toast.success("Device added");
    }, 300);
  }

  function handleDeleteConfirm() {
    if (!deleteTarget) return;
    const name = devices.find((d) => d.id === deleteTarget)?.name ?? "Device";
    removeDevice(deleteTarget);
    setDeleteTarget(null);
    toast.success(`${name} removed`);
  }

  const totalOn = filtered.filter((d) => d.isOn).length;
  const totalOffline = filtered.filter((d) => !d.isOnline).length;

  const typePills: { value: FilterType; label: string }[] = [
    { value: "all", label: "All" },
    ...DEVICE_TYPES,
  ];

  return (
    <Layout
      pageTitle="My Devices"
      headerRight={
        <Button
          data-ocid="add-device-btn"
          size="sm"
          className="gap-2 rounded-xl shadow-sm px-4"
          onClick={handleAddOpen}
        >
          <PlusCircle size={15} />
          Add Device
        </Button>
      }
    >
      {/* ── Summary Stats Bar ─────────────────────────────────────────────── */}
      <div className="mb-6 flex flex-wrap gap-3">
        {[
          {
            label: "Total Devices",
            value: filtered.length,
            color: "text-foreground",
            dot: false,
          },
          {
            label: "Active",
            value: totalOn,
            color: totalOn > 0 ? "text-primary" : "text-muted-foreground",
            dot: totalOn > 0,
          },
          {
            label: "Offline",
            value: totalOffline,
            color: "text-muted-foreground",
            dot: false,
          },
          {
            label: "Rooms",
            value: visibleRooms.length,
            color: "text-foreground",
            dot: false,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
          >
            {stat.dot && (
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            )}
            <span className={cn("text-lg font-bold font-display", stat.color)}>
              {stat.value}
            </span>
            <span className="text-xs text-muted-foreground">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* ── Filter Bar ────────────────────────────────────────────────────── */}
      <div data-ocid="device-filters" className="mb-8 space-y-3">
        <Input
          data-ocid="device-search"
          placeholder="Search devices…"
          value={search}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setSearch(e.target.value)
          }
          className="max-w-sm rounded-xl"
        />

        <div className="flex flex-wrap gap-3 items-center">
          {/* Type filter pills */}
          <div className="flex flex-wrap gap-1.5">
            {typePills.map((p) => (
              <button
                key={p.value}
                data-ocid={`filter-type-${p.value}`}
                type="button"
                onClick={() => setTypeFilter(p.value)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200",
                  typeFilter === p.value
                    ? "bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/25"
                    : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground hover:bg-muted/50",
                )}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="h-4 w-px bg-border hidden sm:block" />

          {/* Room filter pills */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              data-ocid="filter-room-all"
              onClick={() => setRoomFilter("all")}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200",
                roomFilter === "all"
                  ? "bg-accent text-accent-foreground border-accent shadow-sm shadow-accent/25"
                  : "bg-card text-muted-foreground border-border hover:border-accent/40 hover:text-foreground hover:bg-muted/50",
              )}
            >
              All Rooms
            </button>
            {allRooms.map((r) => (
              <button
                key={r}
                type="button"
                data-ocid={`filter-room-${r.toLowerCase().replace(/\s/g, "-")}`}
                onClick={() => setRoomFilter(r)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200",
                  roomFilter === r
                    ? "bg-accent text-accent-foreground border-accent shadow-sm shadow-accent/25"
                    : "bg-card text-muted-foreground border-border hover:border-accent/40 hover:text-foreground hover:bg-muted/50",
                )}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Grouped Rooms ─────────────────────────────────────────────────── */}
      {filtered.length === 0 ? (
        <div
          data-ocid="devices-empty_state"
          className="flex flex-col items-center justify-center py-24 gap-4 text-center"
        >
          <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center shadow-inner">
            <PlusCircle size={28} className="text-muted-foreground/50" />
          </div>
          <div className="space-y-1">
            <p className="font-display font-bold text-lg text-foreground">
              No devices found
            </p>
            <p className="text-sm text-muted-foreground max-w-xs">
              {search || typeFilter !== "all" || roomFilter !== "all"
                ? "Try adjusting your filters to see more devices."
                : "Add your first smart device to get started."}
            </p>
          </div>
          {!search && typeFilter === "all" && roomFilter === "all" && (
            <Button
              size="sm"
              onClick={handleAddOpen}
              className="mt-1 gap-2 rounded-xl"
            >
              <PlusCircle size={14} />
              Add Device
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-10">
          {visibleRooms.map((room) => (
            <RoomSection
              key={room}
              room={room}
              devices={groupedByRoom[room]}
              onUpdate={handleUpdate}
              onEdit={handleEditOpen}
              onDeleteRequest={(id) => setDeleteTarget(id)}
              loadingId={loadingId}
            />
          ))}
        </div>
      )}

      {/* ── Add Device Modal ───────────────────────────────────────────────── */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add New Device"
        description="Configure your new smart home device."
        footer={
          <Button
            data-ocid="add-device-submit"
            onClick={handleAddSave}
            disabled={!form.name.trim() || isSaving}
            className="rounded-xl"
          >
            {isSaving && <Loader2 size={14} className="mr-1.5 animate-spin" />}
            Add Device
          </Button>
        }
      >
        <DeviceForm value={form} onChange={setForm} />
      </Modal>

      {/* ── Edit Device Modal ──────────────────────────────────────────────── */}
      <Modal
        open={!!editTarget}
        onClose={() => setEditTarget(null)}
        title="Edit Device"
        description="Update the device name, type, or room assignment."
        footer={
          <Button
            data-ocid="edit-device-submit"
            onClick={handleEditSave}
            disabled={!form.name.trim() || isSaving}
            className="rounded-xl"
          >
            {isSaving && <Loader2 size={14} className="mr-1.5 animate-spin" />}
            Save Changes
          </Button>
        }
      >
        <DeviceForm value={form} onChange={setForm} />
      </Modal>

      {/* ── Delete Confirm Modal ───────────────────────────────────────────── */}
      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Remove Device"
        description="Are you sure? This cannot be undone."
        footer={
          <Button
            data-ocid="delete-device-confirm"
            variant="destructive"
            onClick={handleDeleteConfirm}
            className="rounded-xl"
          >
            Remove Device
          </Button>
        }
      >
        <p className="text-sm text-muted-foreground">
          The device will be permanently removed from your smart home. Any
          schedules linked to it will no longer execute.
        </p>
      </Modal>
    </Layout>
  );
}
