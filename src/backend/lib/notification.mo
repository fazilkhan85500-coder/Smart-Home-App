import NotifTypes "../types/notification";
import List "mo:core/List";
import Time "mo:core/Time";
import Order "mo:core/Order";

module {
  public type Notification = NotifTypes.Notification;
  public type NotificationInfo = NotifTypes.NotificationInfo;
  public type SimpleResult = NotifTypes.SimpleResult;

  /// Convert mutable Notification to shared NotificationInfo
  public func toNotificationInfo(self : Notification) : NotificationInfo {
    {
      id = self.id;
      notifType = self.notifType;
      title = self.title;
      message = self.message;
      deviceId = self.deviceId;
      timestamp = self.timestamp;
      isRead = self.isRead;
    };
  };

  /// Return all notifications as NotificationInfo array (newest first)
  public func listNotifications(notifications : List.List<Notification>) : [NotificationInfo] {
    let arr = notifications.map<Notification, NotificationInfo>(toNotificationInfo).toArray();
    // Sort newest first by timestamp (descending)
    arr.sort(func(a : NotificationInfo, b : NotificationInfo) : Order.Order {
      if (a.timestamp > b.timestamp) { #less }
      else if (a.timestamp < b.timestamp) { #greater }
      else { #equal };
    });
  };

  /// Mark a notification as read
  public func markRead(notifications : List.List<Notification>, id : Nat) : SimpleResult {
    switch (notifications.find(func(n : Notification) : Bool { n.id == id })) {
      case null { #err("Notification not found") };
      case (?notif) {
        notif.isRead := true;
        #ok;
      };
    };
  };

  /// Remove a notification by id
  public func dismiss(notifications : List.List<Notification>, id : Nat) : SimpleResult {
    switch (notifications.findIndex(func(n : Notification) : Bool { n.id == id })) {
      case null { #err("Notification not found") };
      case (?_idx) {
        let filtered = notifications.filter(func(n : Notification) : Bool { n.id != id });
        notifications.clear();
        notifications.append(filtered);
        #ok;
      };
    };
  };

  /// Seed simulated alerts
  public func seedNotifications(notifications : List.List<Notification>, startId : Nat) : Nat {
    let now = Time.now();
    var id = startId;

    func mk(
      ntype : NotifTypes.NotificationType,
      title : Text,
      message : Text,
      deviceId : ?Nat,
      offsetSec : Int,
    ) : Notification {
      let n : Notification = {
        id = id;
        notifType = ntype;
        title = title;
        message = message;
        deviceId = deviceId;
        timestamp = now - offsetSec * 1_000_000_000;
        var isRead = false;
      };
      id += 1;
      n;
    };

    notifications.add(mk(#security, "Motion Detected", "Motion detected at front door camera", ?12, 300));
    notifications.add(mk(#security, "Alarm Triggered", "Main alarm has been triggered in Security zone", ?13, 1800));
    notifications.add(mk(#device, "Device Offline", "Living Room Smart Bulb went offline unexpectedly", ?1, 3600));
    notifications.add(mk(#device, "Temperature Alert", "Bedroom AC temperature exceeded threshold (28°C)", ?11, 7200));
    notifications.add(mk(#device, "Door Alert", "Smart Fridge door has been open for more than 5 minutes", ?8, 10800));

    id;
  };
};
