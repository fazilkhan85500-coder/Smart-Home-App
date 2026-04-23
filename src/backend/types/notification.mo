import Common "common";

module {
  public type NotificationId = Common.NotificationId;
  public type UserId = Common.UserId;
  public type DeviceId = Common.DeviceId;
  public type Timestamp = Common.Timestamp;

  public type NotificationType = {
    #security;
    #device;
    #info;
  };

  public type Notification = {
    id : NotificationId;
    notifType : NotificationType;
    title : Text;
    message : Text;
    deviceId : ?DeviceId;
    timestamp : Timestamp;
    var isRead : Bool;
  };

  // Shared (API-boundary) type — no var fields
  public type NotificationInfo = {
    id : NotificationId;
    notifType : NotificationType;
    title : Text;
    message : Text;
    deviceId : ?DeviceId;
    timestamp : Timestamp;
    isRead : Bool;
  };

  public type SimpleResult = {
    #ok;
    #err : Text;
  };
};
