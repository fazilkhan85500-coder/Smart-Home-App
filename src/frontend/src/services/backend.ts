/**
 * Backend service layer — thin wrappers over actor calls.
 * The Motoko backend currently has an empty interface, so all
 * operations are simulated locally and stored in localStorage
 * until the backend is extended.
 */
import type { User, Device, Notification, Schedule, AuthResult } from '../types';

// ─── Simulated data store ──────────────────────────────────────────────────────

const STORAGE_KEYS = {
  USERS: 'smarthome_users',
  PASSWORDS: 'smarthome_passwords',
  DEVICES: 'smarthome_devices',
  NOTIFICATIONS: 'smarthome_notifications',
  SCHEDULES: 'smarthome_schedules',
  SESSION: 'smarthome_session',
} as const;

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

// ─── Seed data ─────────────────────────────────────────────────────────────────

// ALL devices start as OFF (isOn: false) for every new user.
// Never set isOn: true here — users must activate devices manually after login.
function seedDevices(): Device[] {
  return [
    { id: 'd1', name: 'Ceiling Lights', type: 'light', room: 'Kitchen', isOn: false, isOnline: true, settings: { brightness: 80, colorTemp: 65 }, lastUpdated: Date.now() },
    { id: 'd2', name: 'Coffee Maker', type: 'appliance', room: 'Kitchen', isOn: false, isOnline: true, settings: { mode: 'brewing' }, lastUpdated: Date.now() },
    { id: 'd3', name: 'Reading Lamp', type: 'light', room: 'Bedroom', isOn: false, isOnline: true, settings: { brightness: 60, colorTemp: 30 }, lastUpdated: Date.now() },
    { id: 'd4', name: 'Humidifier', type: 'appliance', room: 'Bedroom', isOn: false, isOnline: true, settings: { mode: 'idle' }, lastUpdated: Date.now() },
    { id: 'd5', name: 'Ambient Lighting', type: 'light', room: 'Living Room', isOn: false, isOnline: true, settings: { brightness: 75, colorTemp: 50 }, lastUpdated: Date.now() },
    { id: 'd6', name: 'Smart TV', type: 'appliance', room: 'Living Room', isOn: false, isOnline: true, settings: { mode: 'idle' }, lastUpdated: Date.now() },
    { id: 'd7', name: 'Ceiling Fan', type: 'fan', room: 'Living Room', isOn: false, isOnline: true, settings: { speed: 'medium', temperature: 22, mode: 'cooling' }, lastUpdated: Date.now() },
    { id: 'd8', name: 'Front Door Lock', type: 'security', room: 'Security', isOn: false, isOnline: true, settings: { locked: true }, lastUpdated: Date.now() },
    { id: 'd9', name: 'Indoor Camera', type: 'security', room: 'Security', isOn: false, isOnline: true, settings: { cameraFeed: 'live', alarmActive: false }, lastUpdated: Date.now() },
    { id: 'd10', name: 'Garage Light', type: 'light', room: 'Garage', isOn: false, isOnline: true, settings: { brightness: 100, colorTemp: 80 }, lastUpdated: Date.now() },
    { id: 'd11', name: 'Air Purifier', type: 'appliance', room: 'Bedroom', isOn: false, isOnline: true, settings: { mode: 'idle' }, lastUpdated: Date.now() },
  ];
}

function seedNotifications(): Notification[] {
  return [
    { id: 'n1', title: 'Motion Detected', message: 'Indoor Camera detected motion in the living room.', severity: 'alert', deviceId: 'd9', isRead: false, timestamp: Date.now() - 300000 },
    { id: 'n2', title: 'Front Door Unlocked', message: 'The front door was unlocked at 3:42 PM.', severity: 'warning', deviceId: 'd8', isRead: false, timestamp: Date.now() - 1200000 },
    { id: 'n3', title: 'Air Purifier Online', message: 'Air Purifier in the bedroom is online and ready.', severity: 'info', deviceId: 'd11', isRead: true, timestamp: Date.now() - 3600000 },
    { id: 'n4', title: 'Schedule Executed', message: 'Ceiling Lights turned on as scheduled.', severity: 'info', deviceId: 'd1', isRead: true, timestamp: Date.now() - 7200000 },
    { id: 'n5', title: 'Energy Alert', message: 'Living room energy usage is 20% above normal.', severity: 'warning', isRead: true, timestamp: Date.now() - 86400000 },
  ];
}

function seedSchedules(): Schedule[] {
  return [
    { id: 's1', deviceId: 'd1', deviceName: 'Ceiling Lights', action: 'on', time: '07:00', frequency: 'daily', enabled: true },
    { id: 's2', deviceId: 'd1', deviceName: 'Ceiling Lights', action: 'off', time: '23:00', frequency: 'daily', enabled: true },
    { id: 's3', deviceId: 'd3', deviceName: 'Reading Lamp', action: 'on', time: '20:00', frequency: 'weekdays', enabled: true },
    { id: 's4', deviceId: 'd7', deviceName: 'Ceiling Fan', action: 'off', time: '01:00', frequency: 'daily', enabled: false },
  ];
}

// ─── Auth Service ──────────────────────────────────────────────────────────────

export const authService = {
  login(email: string, password: string): AuthResult {
    const users = load<User[]>(STORAGE_KEYS.USERS, []);
    const user = users.find(u => u.email === email);
    if (!user) {
      return { success: false, error: 'Invalid email or password.' };
    }
    const passwords = load<Record<string, string>>(STORAGE_KEYS.PASSWORDS, {});
    if (passwords[user.id] !== password) {
      return { success: false, error: 'Invalid email or password.' };
    }
    const token = btoa(`${email}:${Date.now()}`);
    save(STORAGE_KEYS.SESSION, { token, userId: user.id });
    return { success: true, sessionToken: token, user };
  },

  register(email: string, name: string, password: string): AuthResult {
    const users = load<User[]>(STORAGE_KEYS.USERS, []);
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'Email address already registered.' };
    }
    const newUser: User = { id: `u_${Date.now()}`, name, email, theme: 'light' };
    users.push(newUser);
    save(STORAGE_KEYS.USERS, users);

    // Store password
    const passwords = load<Record<string, string>>(STORAGE_KEYS.PASSWORDS, {});
    passwords[newUser.id] = password;
    save(STORAGE_KEYS.PASSWORDS, passwords);

    // Initialize fresh data for new user
    save(STORAGE_KEYS.DEVICES, seedDevices());
    save(STORAGE_KEYS.NOTIFICATIONS, seedNotifications());
    save(STORAGE_KEYS.SCHEDULES, seedSchedules());

    const token = btoa(`${email}:${Date.now()}`);
    save(STORAGE_KEYS.SESSION, { token, userId: newUser.id });
    return { success: true, sessionToken: token, user: newUser };
  },

  logout(): void {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  },

  getCurrentSession(): { token: string; userId: string } | null {
    return load<{ token: string; userId: string } | null>(STORAGE_KEYS.SESSION, null);
  },

  getUserById(id: string): User | null {
    const users = load<User[]>(STORAGE_KEYS.USERS, []);
    return users.find(u => u.id === id) ?? null;
  },

  updateUser(user: User): void {
    const users = load<User[]>(STORAGE_KEYS.USERS, []);
    const idx = users.findIndex(u => u.id === user.id);
    if (idx >= 0) users[idx] = user;
    save(STORAGE_KEYS.USERS, users);
  },
};

// ─── Device Service ────────────────────────────────────────────────────────────

export const deviceService = {
  getAll(): Device[] {
    const stored = load<Device[] | null>(STORAGE_KEYS.DEVICES, null);
    if (!stored) {
      // No data stored — brand-new user. Seed with all devices OFF.
      const initial = seedDevices();
      save(STORAGE_KEYS.DEVICES, initial);
      return initial;
    }
    // Migration: ensure air purifier is online.
    // IMPORTANT: only fix isOnline — never touch isOn to preserve user's chosen state.
    const airPurifier = stored.find(d => d.id === 'd11');
    if (airPurifier && !airPurifier.isOnline) {
      const fixed = stored.map(d =>
        d.id === 'd11'
          ? { ...d, isOnline: true, lastUpdated: Date.now() }
          : d
      );
      save(STORAGE_KEYS.DEVICES, fixed);
      return fixed;
    }
    return stored;
  },

  save(devices: Device[]): void {
    save(STORAGE_KEYS.DEVICES, devices);
  },

  update(device: Device): Device[] {
    const devices = this.getAll();
    const updated = devices.map(d => d.id === device.id ? { ...device, lastUpdated: Date.now() } : d);
    this.save(updated);
    return updated;
  },

  add(device: Omit<Device, 'id' | 'lastUpdated'>): Device[] {
    const devices = this.getAll();
    const newDevice: Device = { ...device, id: `d_${Date.now()}`, lastUpdated: Date.now() };
    devices.push(newDevice);
    this.save(devices);
    return devices;
  },

  remove(id: string): Device[] {
    const devices = this.getAll().filter(d => d.id !== id);
    this.save(devices);
    return devices;
  },
};

// ─── Notification Service ──────────────────────────────────────────────────────

export const notificationService = {
  getAll(): Notification[] {
    const stored = load<Notification[] | null>(STORAGE_KEYS.NOTIFICATIONS, null);
    if (!stored) {
      const initial = seedNotifications();
      save(STORAGE_KEYS.NOTIFICATIONS, initial);
      return initial;
    }
    return stored;
  },

  markRead(id: string): Notification[] {
    const notifications = this.getAll().map(n => n.id === id ? { ...n, isRead: true } : n);
    save(STORAGE_KEYS.NOTIFICATIONS, notifications);
    return notifications;
  },

  markAllRead(): Notification[] {
    const notifications = this.getAll().map(n => ({ ...n, isRead: true }));
    save(STORAGE_KEYS.NOTIFICATIONS, notifications);
    return notifications;
  },

  dismiss(id: string): Notification[] {
    const notifications = this.getAll().filter(n => n.id !== id);
    save(STORAGE_KEYS.NOTIFICATIONS, notifications);
    return notifications;
  },

  add(notification: Omit<Notification, 'id' | 'timestamp'>): Notification[] {
    const notifications = this.getAll();
    const newNotif: Notification = { ...notification, id: `n_${Date.now()}`, timestamp: Date.now() };
    notifications.unshift(newNotif);
    save(STORAGE_KEYS.NOTIFICATIONS, notifications);
    return notifications;
  },
};

// ─── Schedule Service ──────────────────────────────────────────────────────────

export const scheduleService = {
  getAll(): Schedule[] {
    const stored = load<Schedule[] | null>(STORAGE_KEYS.SCHEDULES, null);
    if (!stored) {
      const initial = seedSchedules();
      save(STORAGE_KEYS.SCHEDULES, initial);
      return initial;
    }
    return stored;
  },

  add(schedule: Omit<Schedule, 'id'>): Schedule[] {
    const schedules = this.getAll();
    const newSchedule: Schedule = { ...schedule, id: `s_${Date.now()}` };
    schedules.push(newSchedule);
    save(STORAGE_KEYS.SCHEDULES, schedules);
    return schedules;
  },

  update(schedule: Schedule): Schedule[] {
    const schedules = this.getAll();
    const updated = schedules.map(s => s.id === schedule.id ? { ...schedule } : s);
    save(STORAGE_KEYS.SCHEDULES, updated);
    return updated;
  },

  remove(id: string): Schedule[] {
    const schedules = this.getAll().filter(s => s.id !== id);
    save(STORAGE_KEYS.SCHEDULES, schedules);
    return schedules;
  },
};
