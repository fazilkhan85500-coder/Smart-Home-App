import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type DeviceId = bigint;
export interface AddScheduleRequest {
    title: string;
    action: ScheduleAction;
    recurrence: RecurrenceType;
    deviceId: DeviceId;
    timeHour: bigint;
    timeMinute: bigint;
}
export type Timestamp = bigint;
export type SimpleResult = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: string;
};
export type DeviceResult = {
    __kind__: "ok";
    ok: DeviceInfo;
} | {
    __kind__: "err";
    err: string;
};
export interface DeviceSetting {
    key: string;
    value: string;
}
export interface ScheduleInfo {
    id: ScheduleId;
    title: string;
    action: ScheduleAction;
    userId: UserId;
    createdAt: Timestamp;
    isActive: boolean;
    recurrence: RecurrenceType;
    deviceId: DeviceId;
    timeHour: bigint;
    timeMinute: bigint;
}
export interface UpdateDeviceRequest {
    id: DeviceId;
    name?: string;
    room?: string;
    isOnline?: boolean;
    isActive?: boolean;
    settings?: Array<DeviceSetting>;
}
export interface UserInfo {
    id: UserId;
    name: string;
    createdAt: Timestamp;
    themePreference: string;
    email: string;
}
export interface NotificationInfo {
    id: NotificationId;
    title: string;
    notifType: NotificationType;
    isRead: boolean;
    message: string;
    deviceId?: DeviceId;
    timestamp: Timestamp;
}
export interface AddDeviceRequest {
    name: string;
    room: string;
    settings: Array<DeviceSetting>;
    deviceType: DeviceType;
}
export type UserId = string;
export type ScheduleId = bigint;
export interface DeviceInfo {
    id: DeviceId;
    name: string;
    room: string;
    lastUpdated: Timestamp;
    isOnline: boolean;
    isActive: boolean;
    settings: Array<DeviceSetting>;
    deviceType: DeviceType;
}
export type NotificationId = bigint;
export type SessionToken = string;
export type ScheduleResult = {
    __kind__: "ok";
    ok: ScheduleInfo;
} | {
    __kind__: "err";
    err: string;
};
export type ScheduleAction = {
    __kind__: "turnOn";
    turnOn: null;
} | {
    __kind__: "setSetting";
    setSetting: {
        key: string;
        value: string;
    };
} | {
    __kind__: "turnOff";
    turnOff: null;
};
export interface DevicesByRoom {
    room: string;
    devices: Array<DeviceInfo>;
}
export interface UpdateScheduleRequest {
    id: ScheduleId;
    title?: string;
    action?: ScheduleAction;
    isActive?: boolean;
    recurrence?: RecurrenceType;
    deviceId?: DeviceId;
    timeHour?: bigint;
    timeMinute?: bigint;
}
export type AuthResult = {
    __kind__: "ok";
    ok: {
        token: SessionToken;
        user: UserInfo;
    };
} | {
    __kind__: "err";
    err: string;
};
export enum DeviceType {
    fan = "fan",
    appliance = "appliance",
    security = "security",
    light = "light"
}
export enum NotificationType {
    info = "info",
    security = "security",
    device = "device"
}
export enum RecurrenceType {
    weekdays = "weekdays",
    weekends = "weekends",
    once = "once",
    daily = "daily"
}
export interface backendInterface {
    addDevice(token: string, req: AddDeviceRequest): Promise<DeviceResult>;
    addSchedule(token: string, req: AddScheduleRequest): Promise<ScheduleResult>;
    deleteDevice(token: string, id: bigint): Promise<SimpleResult>;
    deleteSchedule(token: string, id: bigint): Promise<SimpleResult>;
    dismissNotification(token: string, id: bigint): Promise<SimpleResult>;
    getDevice(token: string, id: bigint): Promise<DeviceInfo | null>;
    getDevices(token: string): Promise<Array<DeviceInfo>>;
    getDevicesByRoom(token: string): Promise<Array<DevicesByRoom>>;
    getMe(token: string): Promise<UserInfo | null>;
    getNotifications(token: string): Promise<Array<NotificationInfo>>;
    getSchedules(token: string): Promise<Array<ScheduleInfo>>;
    getThemePreference(token: string): Promise<string | null>;
    login(email: string, password: string): Promise<AuthResult>;
    logout(token: string): Promise<SimpleResult>;
    markNotificationRead(token: string, id: bigint): Promise<SimpleResult>;
    register(email: string, name: string, password: string): Promise<AuthResult>;
    saveThemePreference(token: string, theme: string): Promise<SimpleResult>;
    updateDevice(token: string, req: UpdateDeviceRequest): Promise<DeviceResult>;
    updateProfile(token: string, newName: string, newEmail: string): Promise<SimpleResult>;
    updateSchedule(token: string, req: UpdateScheduleRequest): Promise<ScheduleResult>;
}
