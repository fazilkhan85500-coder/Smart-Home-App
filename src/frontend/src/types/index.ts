// ─── Enums ────────────────────────────────────────────────────────────────────

export type DeviceType = "light" | "fan" | "appliance" | "security";
export type FanSpeed = "low" | "medium" | "high";
export type ApplianceMode =
  | "cooling"
  | "heating"
  | "fan"
  | "auto"
  | "washing"
  | "drying"
  | "brewing"
  | "idle";
export type NotificationSeverity = "info" | "warning" | "alert";
export type ScheduleFrequency = "once" | "daily" | "weekdays" | "weekends";

// ─── Core Types ───────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  theme: "light" | "dark";
  avatarUrl?: string;
}

export interface DeviceSettings {
  // Light settings
  brightness?: number; // 0–100
  colorTemp?: number; // 2700K–6500K (mapped 0–100)
  // Fan settings
  speed?: FanSpeed;
  // Appliance settings
  temperature?: number; // AC target temp °C
  mode?: ApplianceMode;
  // Security settings
  locked?: boolean;
  cameraFeed?: string; // URL or status
  alarmActive?: boolean;
}

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  room: string;
  isOn: boolean;
  isOnline: boolean;
  settings: DeviceSettings;
  lastUpdated: number; // epoch ms
}

export interface DevicesByRoom {
  [room: string]: Device[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  severity: NotificationSeverity;
  deviceId?: string;
  isRead: boolean;
  timestamp: number; // epoch ms
}

export interface Schedule {
  id: string;
  deviceId: string;
  deviceName: string;
  action: "on" | "off";
  time: string; // "HH:MM" 24h
  frequency: ScheduleFrequency;
  enabled: boolean;
  days?: number[]; // for custom day selection
}

export interface AuthResult {
  success: boolean;
  sessionToken?: string;
  user?: User;
  error?: string;
}
