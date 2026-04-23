import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  deviceService,
  notificationService,
  scheduleService,
} from "../services/backend";
import type { Device, DevicesByRoom, Notification, Schedule } from "../types";

interface AppContextValue {
  devices: Device[];
  devicesByRoom: DevicesByRoom;
  notifications: Notification[];
  schedules: Schedule[];
  unreadCount: number;
  isLoading: boolean;
  // Device ops
  updateDevice: (device: Device) => void;
  addDevice: (device: Omit<Device, "id" | "lastUpdated">) => void;
  removeDevice: (id: string) => void;
  // Notification ops
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  dismissNotification: (id: string) => void;
  // Schedule ops
  addSchedule: (schedule: Omit<Schedule, "id">) => void;
  updateSchedule: (schedule: Schedule) => void;
  removeSchedule: (id: string) => void;
  // Refresh
  refresh: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function groupByRoom(devices: Device[]): DevicesByRoom {
  return devices.reduce<DevicesByRoom>((acc, device) => {
    if (!acc[device.room]) acc[device.room] = [];
    acc[device.room].push(device);
    return acc;
  }, {});
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [devices, setDevices] = useState<Device[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const load = useCallback(() => {
    setDevices(deviceService.getAll());
    setNotifications(notificationService.getAll());
    setSchedules(scheduleService.getAll());
    setIsLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const updateDevice = useCallback((device: Device) => {
    setDevices(deviceService.update(device));
  }, []);

  const addDevice = useCallback(
    (device: Omit<Device, "id" | "lastUpdated">) => {
      setDevices(deviceService.add(device));
    },
    [],
  );

  const removeDevice = useCallback((id: string) => {
    setDevices(deviceService.remove(id));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(notificationService.markRead(id));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications(notificationService.markAllRead());
  }, []);

  const dismissNotification = useCallback((id: string) => {
    setNotifications(notificationService.dismiss(id));
  }, []);

  const addSchedule = useCallback((schedule: Omit<Schedule, "id">) => {
    setSchedules(scheduleService.add(schedule));
  }, []);

  const updateSchedule = useCallback((schedule: Schedule) => {
    setSchedules(scheduleService.update(schedule));
  }, []);

  const removeSchedule = useCallback((id: string) => {
    setSchedules(scheduleService.remove(id));
  }, []);

  const unreadCount = notifications.filter((n) => !n.isRead).length;
  const devicesByRoom = groupByRoom(devices);

  return (
    <AppContext.Provider
      value={{
        devices,
        devicesByRoom,
        notifications,
        schedules,
        unreadCount,
        isLoading,
        updateDevice,
        addDevice,
        removeDevice,
        markNotificationRead,
        markAllNotificationsRead,
        dismissNotification,
        addSchedule,
        updateSchedule,
        removeSchedule,
        refresh: load,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
