import type { backendInterface, DeviceInfo, NotificationInfo, ScheduleInfo, UserInfo, DevicesByRoom } from "../backend";
import { DeviceType, NotificationType, RecurrenceType } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000);

const sampleUser: UserInfo = {
  id: "user-1",
  name: "Alex Johnson",
  createdAt: now,
  themePreference: "light",
  email: "alex.johnson@example.com",
};

const sampleDevices: DeviceInfo[] = [
  {
    id: BigInt(1),
    name: "Living Room Light",
    room: "Living Room",
    lastUpdated: now,
    isOnline: true,
    isActive: true,
    deviceType: DeviceType.light,
    settings: [
      { key: "brightness", value: "80" },
      { key: "colorTemp", value: "warm" },
    ],
  },
  {
    id: BigInt(2),
    name: "Bedroom Ceiling Fan",
    room: "Bedroom",
    lastUpdated: now,
    isOnline: true,
    isActive: false,
    deviceType: DeviceType.fan,
    settings: [{ key: "speed", value: "medium" }],
  },
  {
    id: BigInt(3),
    name: "Air Conditioner",
    room: "Living Room",
    lastUpdated: now,
    isOnline: true,
    isActive: true,
    deviceType: DeviceType.appliance,
    settings: [{ key: "temperature", value: "22" }],
  },
  {
    id: BigInt(5),
    name: "Kitchen Light",
    room: "Kitchen",
    lastUpdated: now,
    isOnline: true,
    isActive: false,
    deviceType: DeviceType.light,
    settings: [{ key: "brightness", value: "60" }],
  },
  {
    id: BigInt(6),
    name: "Bedroom Light",
    room: "Bedroom",
    lastUpdated: now,
    isOnline: true,
    isActive: true,
    deviceType: DeviceType.light,
    settings: [{ key: "brightness", value: "40" }],
  },
  {
    id: BigInt(8),
    name: "Washing Machine",
    room: "Laundry",
    lastUpdated: now,
    isOnline: true,
    isActive: false,
    deviceType: DeviceType.appliance,
    settings: [{ key: "mode", value: "normal" }],
  },
];

const sampleDevicesByRoom: DevicesByRoom[] = [
  { room: "Living Room", devices: sampleDevices.filter((d) => d.room === "Living Room") },
  { room: "Bedroom", devices: sampleDevices.filter((d) => d.room === "Bedroom") },
  { room: "Kitchen", devices: sampleDevices.filter((d) => d.room === "Kitchen") },
  { room: "Laundry", devices: sampleDevices.filter((d) => d.room === "Laundry") },
];

const sampleNotifications: NotificationInfo[] = [
  {
    id: BigInt(1),
    title: "Device Offline",
    notifType: NotificationType.device,
    isRead: false,
    message: "Bedroom Ceiling Fan went offline.",
    deviceId: BigInt(2),
    timestamp: now - BigInt(1_000_000_000) * BigInt(3600),
  },
  {
    id: BigInt(2),
    title: "Schedule Executed",
    notifType: NotificationType.info,
    isRead: false,
    message: "Living Room Light turned on as scheduled.",
    deviceId: BigInt(1),
    timestamp: now - BigInt(1_000_000_000) * BigInt(7200),
  },
  {
    id: BigInt(3),
    title: "Schedule Executed",
    notifType: NotificationType.info,
    isRead: true,
    message: "Living Room Light turned on as scheduled.",
    deviceId: BigInt(1),
    timestamp: now - BigInt(1_000_000_000) * BigInt(10800),
  },
  {
    id: BigInt(4),
    title: "Energy Alert",
    notifType: NotificationType.info,
    isRead: true,
    message: "Energy usage exceeded daily threshold.",
    timestamp: now - BigInt(1_000_000_000) * BigInt(86400),
  },
];

const sampleSchedules: ScheduleInfo[] = [
  {
    id: BigInt(1),
    title: "Morning Lights",
    action: { __kind__: "turnOn", turnOn: null },
    userId: "user-1",
    createdAt: now,
    isActive: true,
    recurrence: RecurrenceType.daily,
    deviceId: BigInt(1),
    timeHour: BigInt(7),
    timeMinute: BigInt(0),
  },
  {
    id: BigInt(2),
    title: "Night Lights Off",
    action: { __kind__: "turnOff", turnOff: null },
    userId: "user-1",
    createdAt: now,
    isActive: true,
    recurrence: RecurrenceType.daily,
    deviceId: BigInt(1),
    timeHour: BigInt(23),
    timeMinute: BigInt(0),
  },
  {
    id: BigInt(3),
    title: "Weekday AC",
    action: { __kind__: "turnOn", turnOn: null },
    userId: "user-1",
    createdAt: now,
    isActive: false,
    recurrence: RecurrenceType.weekdays,
    deviceId: BigInt(3),
    timeHour: BigInt(8),
    timeMinute: BigInt(30),
  },
];

const mockToken = "mock-session-token-123";

export const mockBackend: backendInterface = {
  addDevice: async (_token, req) => ({
    __kind__: "ok",
    ok: {
      id: BigInt(99),
      name: req.name,
      room: req.room,
      lastUpdated: now,
      isOnline: true,
      isActive: false,
      deviceType: req.deviceType,
      settings: req.settings,
    },
  }),
  addSchedule: async (_token, req) => ({
    __kind__: "ok",
    ok: {
      id: BigInt(99),
      title: req.title,
      action: req.action,
      userId: "user-1",
      createdAt: now,
      isActive: true,
      recurrence: req.recurrence,
      deviceId: req.deviceId,
      timeHour: req.timeHour,
      timeMinute: req.timeMinute,
    },
  }),
  deleteDevice: async () => ({ __kind__: "ok", ok: null }),
  deleteSchedule: async () => ({ __kind__: "ok", ok: null }),
  dismissNotification: async () => ({ __kind__: "ok", ok: null }),
  getDevice: async (_token, id) => sampleDevices.find((d) => d.id === id) ?? null,
  getDevices: async () => sampleDevices,
  getDevicesByRoom: async () => sampleDevicesByRoom,
  getMe: async () => sampleUser,
  getNotifications: async () => sampleNotifications,
  getSchedules: async () => sampleSchedules,
  getThemePreference: async () => "light",
  login: async (_email, _password) => ({
    __kind__: "ok",
    ok: { token: mockToken, user: sampleUser },
  }),
  logout: async () => ({ __kind__: "ok", ok: null }),
  markNotificationRead: async () => ({ __kind__: "ok", ok: null }),
  register: async (_email, name, _password) => ({
    __kind__: "ok",
    ok: {
      token: mockToken,
      user: { ...sampleUser, name },
    },
  }),
  saveThemePreference: async () => ({ __kind__: "ok", ok: null }),
  updateProfile: async () => ({ __kind__: "ok", ok: null }),
  updateDevice: async (_token, req) => ({
    __kind__: "ok",
    ok: {
      ...(sampleDevices.find((d) => d.id === req.id) ?? sampleDevices[0]),
      ...req,
      settings: req.settings ?? sampleDevices.find((d) => d.id === req.id)?.settings ?? [],
    },
  }),
  updateSchedule: async (_token, req) => ({
    __kind__: "ok",
    ok: {
      ...(sampleSchedules.find((s) => s.id === req.id) ?? sampleSchedules[0]),
      ...req,
      action: req.action ?? sampleSchedules.find((s) => s.id === req.id)?.action ?? { __kind__: "turnOn", turnOn: null },
      recurrence: req.recurrence ?? sampleSchedules.find((s) => s.id === req.id)?.recurrence ?? RecurrenceType.daily,
      deviceId: req.deviceId ?? sampleSchedules.find((s) => s.id === req.id)?.deviceId ?? BigInt(1),
      timeHour: req.timeHour ?? sampleSchedules.find((s) => s.id === req.id)?.timeHour ?? BigInt(0),
      timeMinute: req.timeMinute ?? sampleSchedules.find((s) => s.id === req.id)?.timeMinute ?? BigInt(0),
    },
  }),
};
