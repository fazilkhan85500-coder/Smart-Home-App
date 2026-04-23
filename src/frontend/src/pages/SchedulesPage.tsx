import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  Pencil,
  Plus,
  Trash2,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { Modal } from "../components/Modal";
import { useApp } from "../contexts/AppContext";
import type { Device, Schedule, ScheduleFrequency } from "../types";

const FREQ_LABELS: Record<ScheduleFrequency, string> = {
  once: "Once",
  daily: "Daily",
  weekdays: "Weekdays",
  weekends: "Weekends",
};

const FREQ_OPTIONS: ScheduleFrequency[] = [
  "daily",
  "weekdays",
  "weekends",
  "once",
];

// ─── Custom Device Selector ────────────────────────────────────────────────────

function DeviceSelector({
  deviceOptions,
  deviceId,
  setDeviceId,
}: {
  deviceOptions: Device[];
  deviceId: string;
  setDeviceId: (v: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const selected = deviceOptions.find((d) => d.id === deviceId);

  return (
    <div
      className="rounded-xl border border-input bg-background overflow-hidden transition-all duration-200 focus-within:ring-2 focus-within:ring-primary/30 focus-within:border-primary/60"
      data-ocid="schedule-device-select"
    >
      <button
        type="button"
        onClick={() => setIsOpen((p) => !p)}
        className="w-full flex items-center gap-3 px-3.5 py-2.5 text-sm text-left transition-colors duration-150 hover:bg-muted/60"
        aria-expanded={isOpen}
        aria-label="Select device"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10">
          <Zap size={13} className="text-primary" />
        </span>
        <span className="truncate flex-1 text-foreground font-medium">
          {selected ? selected.name : "Select a device"}
        </span>
        {selected && (
          <span className="text-xs text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full shrink-0">
            {selected.room}
          </span>
        )}
        {isOpen ? (
          <ChevronUp size={15} className="text-muted-foreground shrink-0" />
        ) : (
          <ChevronDown size={15} className="text-muted-foreground shrink-0" />
        )}
      </button>

      {isOpen && (
        <div className="border-t border-border bg-background">
          <ScrollArea className="h-44">
            <div className="p-1.5 space-y-0.5">
              {deviceOptions.map((d) => {
                const isSel = d.id === deviceId;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      setDeviceId(d.id);
                      setIsOpen(false);
                    }}
                    className={[
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-left transition-all duration-150",
                      isSel
                        ? "bg-primary text-primary-foreground font-medium shadow-xs"
                        : "text-foreground hover:bg-muted/70 hover:translate-x-0.5",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-md",
                        isSel ? "bg-primary-foreground/20" : "bg-muted",
                      ].join(" ")}
                    >
                      <Zap
                        size={11}
                        className={
                          isSel ? "text-primary-foreground" : "text-primary"
                        }
                      />
                    </span>
                    <span className="truncate flex-1">{d.name}</span>
                    <span
                      className={[
                        "text-xs shrink-0 px-1.5 py-0.5 rounded-full",
                        isSel
                          ? "bg-primary-foreground/20 text-primary-foreground/80"
                          : "bg-muted text-muted-foreground",
                      ].join(" ")}
                    >
                      {d.room}
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  );
}

// ─── Schedule Form ─────────────────────────────────────────────────────────────

function ScheduleForm({
  deviceOptions,
  deviceId,
  setDeviceId,
  time,
  setTime,
  freq,
  setFreq,
}: {
  deviceOptions: Device[];
  deviceId: string;
  setDeviceId: (v: string) => void;
  time: string;
  setTime: (v: string) => void;
  freq: ScheduleFrequency;
  setFreq: (v: ScheduleFrequency) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label className="text-sm font-medium text-foreground">Device</Label>
        <DeviceSelector
          deviceOptions={deviceOptions}
          deviceId={deviceId}
          setDeviceId={setDeviceId}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground">Time</Label>
          <div className="relative">
            <Clock
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
            <Input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="pl-9 rounded-xl h-10"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label className="text-sm font-medium text-foreground">
            Frequency
          </Label>
          <Select
            value={freq}
            onValueChange={(v) => setFreq(v as ScheduleFrequency)}
          >
            <SelectTrigger className="rounded-xl h-10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {FREQ_OPTIONS.map((f) => (
                <SelectItem key={f} value={f}>
                  {FREQ_LABELS[f]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}

// ─── Add Schedule Modal ────────────────────────────────────────────────────────

function AddScheduleModal({
  open,
  onClose,
  deviceOptions,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  deviceOptions: Device[];
  onAdd: (s: Omit<Schedule, "id">) => void;
}) {
  const [deviceId, setDeviceId] = useState(deviceOptions[0]?.id ?? "");
  const [time, setTime] = useState("07:00");
  const [freq, setFreq] = useState<ScheduleFrequency>("daily");

  const handleSubmit = () => {
    if (!deviceId) {
      toast.error("Select a device.");
      return;
    }
    const deviceName = deviceOptions.find((d) => d.id === deviceId)?.name ?? "";
    onAdd({
      deviceId,
      deviceName,
      action: "on",
      time,
      frequency: freq,
      enabled: true,
    });
    onClose();
    toast.success("Schedule created!");
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="New Schedule"
      footer={
        <Button onClick={handleSubmit} data-ocid="save-schedule-btn">
          Create Schedule
        </Button>
      }
    >
      <ScheduleForm
        deviceOptions={deviceOptions}
        deviceId={deviceId}
        setDeviceId={setDeviceId}
        time={time}
        setTime={setTime}
        freq={freq}
        setFreq={setFreq}
      />
    </Modal>
  );
}

// ─── Edit Schedule Modal ───────────────────────────────────────────────────────

function EditScheduleModal({
  open,
  onClose,
  schedule,
  deviceOptions,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  schedule: Schedule | null;
  deviceOptions: Device[];
  onSave: (s: Schedule) => void;
}) {
  const [deviceId, setDeviceId] = useState(schedule?.deviceId ?? "");
  const [time, setTime] = useState(schedule?.time ?? "07:00");
  const [freq, setFreq] = useState<ScheduleFrequency>(
    schedule?.frequency ?? "daily",
  );

  useEffect(() => {
    if (schedule) {
      setDeviceId(schedule.deviceId);
      setTime(schedule.time);
      setFreq(schedule.frequency);
    }
  }, [schedule]);

  if (!schedule) return null;

  const handleSave = () => {
    if (!deviceId) {
      toast.error("Select a device.");
      return;
    }
    const deviceName = deviceOptions.find((d) => d.id === deviceId)?.name ?? "";
    onSave({ ...schedule, deviceId, deviceName, time, frequency: freq });
    onClose();
    toast.success("Schedule updated!");
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Edit Schedule"
      footer={
        <div className="flex gap-2 justify-end">
          <Button onClick={handleSave} data-ocid="save-edit-schedule-btn">
            Save Changes
          </Button>
        </div>
      }
    >
      <ScheduleForm
        deviceOptions={deviceOptions}
        deviceId={deviceId}
        setDeviceId={setDeviceId}
        time={time}
        setTime={setTime}
        freq={freq}
        setFreq={setFreq}
      />
    </Modal>
  );
}

// ─── Schedule Card ─────────────────────────────────────────────────────────────

function ScheduleCard({
  schedule,
  index,
  onToggle,
  onEdit,
  onDelete,
}: {
  schedule: Schedule;
  index: number;
  onToggle: (s: Schedule) => void;
  onEdit: (s: Schedule) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div
      className={[
        "group relative flex items-center gap-4 rounded-xl border bg-card transition-all duration-200",
        "hover:shadow-elevated hover:-translate-y-px",
        schedule.enabled
          ? "border-border shadow-subtle"
          : "border-border/60 shadow-xs opacity-70",
      ].join(" ")}
      data-ocid={`schedule-card.item.${index}`}
    >
      {/* Left accent bar */}
      <div
        className={[
          "absolute left-0 top-3 bottom-3 w-[3px] rounded-full transition-colors duration-200",
          schedule.enabled ? "bg-accent" : "bg-muted-foreground/20",
        ].join(" ")}
      />

      <div className="flex items-center gap-4 pl-5 pr-4 py-4 w-full">
        {/* Clock icon */}
        <div
          className={[
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200",
            schedule.enabled
              ? "bg-accent/15 text-accent"
              : "bg-muted text-muted-foreground",
          ].join(" ")}
        >
          <Clock size={18} />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-foreground truncate leading-snug">
            {schedule.deviceName}
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock size={10} className="opacity-70" />
              {schedule.time}
            </span>
            <span className="text-muted-foreground/40 text-xs">·</span>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar size={10} className="opacity-70" />
              {FREQ_LABELS[schedule.frequency]}
            </span>
          </div>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Active label + toggle */}
          <div className="flex flex-col items-end gap-1 mr-1">
            <span
              className={[
                "text-[10px] font-semibold uppercase tracking-wider leading-none",
                schedule.enabled ? "text-accent" : "text-muted-foreground/50",
              ].join(" ")}
            >
              {schedule.enabled ? "Active" : "Inactive"}
            </span>
            <Switch
              checked={schedule.enabled}
              onCheckedChange={() => onToggle(schedule)}
              aria-label="Toggle schedule"
              data-ocid={`schedule.toggle.${index}`}
            />
          </div>

          {/* Edit */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10 opacity-0 group-hover:opacity-100 transition-all duration-150"
            onClick={() => onEdit(schedule)}
            aria-label="Edit schedule"
            data-ocid={`schedule.edit_button.${index}`}
          >
            <Pencil size={13} />
          </Button>

          {/* Delete */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-all duration-150"
            onClick={() => {
              onDelete(schedule.id);
              toast.success("Schedule removed.");
            }}
            aria-label="Delete schedule"
            data-ocid={`schedule.delete_button.${index}`}
          >
            <Trash2 size={13} />
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Add Button ────────────────────────────────────────────────────────────────

function AddScheduleButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid="schedules.add_button"
      className={[
        "w-full flex items-center gap-3 px-5 py-4 rounded-xl border-2 border-dashed",
        "border-primary/30 bg-primary/5 text-primary",
        "transition-all duration-200 hover:border-primary/50 hover:bg-primary/10 hover:shadow-subtle",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
      ].join(" ")}
      aria-label="Add new schedule"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
        <Plus size={16} className="text-primary" />
      </span>
      <span className="font-semibold text-sm">Add New Schedule</span>
    </button>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function SchedulesPage() {
  const { schedules, devices, addSchedule, updateSchedule, removeSchedule } =
    useApp();
  const [addOpen, setAddOpen] = useState(false);
  const [editSchedule, setEditSchedule] = useState<Schedule | null>(null);

  const handleToggle = (schedule: Schedule) => {
    const nowEnabled = !schedule.enabled;
    updateSchedule({ ...schedule, enabled: nowEnabled });
    if (nowEnabled) {
      toast.success(`${schedule.deviceName} schedule is now ON`, {
        description: `Scheduled at ${schedule.time} · ${FREQ_LABELS[schedule.frequency]}`,
        duration: 4000,
      });
    }
  };

  return (
    <Layout
      pageTitle="Schedules"
      headerRight={
        <Button
          size="sm"
          onClick={() => setAddOpen(true)}
          data-ocid="schedules.primary_button"
          className="gap-2"
        >
          <Plus size={15} />
          New Schedule
        </Button>
      }
    >
      <div className="space-y-3">
        {schedules.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-20 gap-4"
            data-ocid="schedules.empty_state"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted/60">
              <Clock size={30} className="text-muted-foreground/50" />
            </div>
            <div className="text-center space-y-1">
              <p className="font-semibold text-foreground text-sm">
                No schedules yet
              </p>
              <p className="text-xs text-muted-foreground">
                Automate your devices by creating your first schedule.
              </p>
            </div>
            <Button
              size="sm"
              onClick={() => setAddOpen(true)}
              data-ocid="schedules.empty_state_button"
              className="gap-2 mt-1"
            >
              <Plus size={14} />
              Create First Schedule
            </Button>
          </div>
        ) : (
          <>
            {/* Stats row */}
            <div className="grid grid-cols-2 gap-3 mb-2">
              <div className="card-subtle px-4 py-3">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                  Total
                </p>
                <p className="text-2xl font-bold font-display text-foreground mt-0.5">
                  {schedules.length}
                </p>
              </div>
              <div className="card-subtle px-4 py-3">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                  Active
                </p>
                <p className="text-2xl font-bold font-display text-accent mt-0.5">
                  {schedules.filter((s) => s.enabled).length}
                </p>
              </div>
            </div>

            {/* Cards */}
            {schedules.map((schedule, i) => (
              <ScheduleCard
                key={schedule.id}
                schedule={schedule}
                index={i + 1}
                onToggle={handleToggle}
                onEdit={setEditSchedule}
                onDelete={(id) => removeSchedule(id)}
              />
            ))}

            {/* Add button at bottom */}
            <div className="pt-1">
              <AddScheduleButton onClick={() => setAddOpen(true)} />
            </div>
          </>
        )}
      </div>

      <AddScheduleModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        deviceOptions={devices}
        onAdd={addSchedule}
      />
      <EditScheduleModal
        open={editSchedule !== null}
        onClose={() => setEditSchedule(null)}
        schedule={editSchedule}
        deviceOptions={devices}
        onSave={updateSchedule}
      />
    </Layout>
  );
}
