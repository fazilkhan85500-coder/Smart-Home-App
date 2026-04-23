import AuthLib "lib/auth";
import DeviceLib "lib/device";
import NotifLib "lib/notification";
import SchedLib "lib/schedule";
import AuthMixin "mixins/auth-api";
import DeviceMixin "mixins/device-api";
import NotifMixin "mixins/notification-api";
import SchedMixin "mixins/schedule-api";

import Map "mo:core/Map";
import List "mo:core/List";


actor {
  // --- Auth state ---
  let users = Map.empty<Text, AuthLib.User>();
  let sessions = Map.empty<Text, AuthLib.Session>();

  // --- Device state ---
  let devices = List.empty<DeviceLib.Device>();

  // --- Notification state ---
  let notifications = List.empty<NotifLib.Notification>();

  // --- Schedule state ---
  let schedules = List.empty<SchedLib.Schedule>();

  // --- Seed initial data ---
  ignore DeviceLib.seedDevices(devices, 1);
  ignore NotifLib.seedNotifications(notifications, 1);

  // --- Mixin composition ---
  include AuthMixin(users, sessions);
  include DeviceMixin(devices, users, sessions);
  include NotifMixin(notifications, users, sessions);
  include SchedMixin(schedules, users, sessions);
};
