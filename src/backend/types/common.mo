module {
  public type UserId = Text; // email address as unique identifier
  public type SessionToken = Text;
  public type Timestamp = Int; // Time.now() nanoseconds
  public type DeviceId = Nat;
  public type NotificationId = Nat;
  public type ScheduleId = Nat;
};
