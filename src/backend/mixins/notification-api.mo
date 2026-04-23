import NotifTypes "../types/notification";
import NotifLib "../lib/notification";
import AuthLib "../lib/auth";
import List "mo:core/List";
import Map "mo:core/Map";

mixin (
  notifications : List.List<NotifLib.Notification>,
  users : Map.Map<Text, AuthLib.User>,
  sessions : Map.Map<Text, AuthLib.Session>,
) {
  /// Return all notifications for authenticated user
  public shared func getNotifications(token : Text) : async [NotifTypes.NotificationInfo] {
    switch (AuthLib.validateSession(users, sessions, token)) {
      case null { [] };
      case (?_) { NotifLib.listNotifications(notifications) };
    };
  };

  /// Mark a notification as read by id
  public shared func markNotificationRead(token : Text, id : Nat) : async NotifTypes.SimpleResult {
    switch (AuthLib.validateSession(users, sessions, token)) {
      case null { #err("Invalid or expired session") };
      case (?_) { NotifLib.markRead(notifications, id) };
    };
  };

  /// Dismiss (remove) a notification by id
  public shared func dismissNotification(token : Text, id : Nat) : async NotifTypes.SimpleResult {
    switch (AuthLib.validateSession(users, sessions, token)) {
      case null { #err("Invalid or expired session") };
      case (?_) { NotifLib.dismiss(notifications, id) };
    };
  };
};
