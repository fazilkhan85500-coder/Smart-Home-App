import Common "common";

module {
  public type ScheduleId = Common.ScheduleId;
  public type DeviceId = Common.DeviceId;
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type RecurrenceType = {
    #daily;
    #weekdays;
    #weekends;
    #once;
  };

  public type ScheduleAction = {
    #turnOn;
    #turnOff;
    #setSetting : { key : Text; value : Text };
  };

  public type Schedule = {
    id : ScheduleId;
    userId : UserId;
    var deviceId : DeviceId;
    var title : Text;
    var action : ScheduleAction;
    var timeHour : Nat;   // 0-23
    var timeMinute : Nat; // 0-59
    var recurrence : RecurrenceType;
    var isActive : Bool;
    var createdAt : Timestamp;
  };

  // Shared (API-boundary) type — no var fields
  public type ScheduleInfo = {
    id : ScheduleId;
    userId : UserId;
    deviceId : DeviceId;
    title : Text;
    action : ScheduleAction;
    timeHour : Nat;
    timeMinute : Nat;
    recurrence : RecurrenceType;
    isActive : Bool;
    createdAt : Timestamp;
  };

  public type AddScheduleRequest = {
    deviceId : DeviceId;
    title : Text;
    action : ScheduleAction;
    timeHour : Nat;
    timeMinute : Nat;
    recurrence : RecurrenceType;
  };

  public type UpdateScheduleRequest = {
    id : ScheduleId;
    deviceId : ?DeviceId;
    title : ?Text;
    action : ?ScheduleAction;
    timeHour : ?Nat;
    timeMinute : ?Nat;
    recurrence : ?RecurrenceType;
    isActive : ?Bool;
  };

  public type ScheduleResult = {
    #ok : ScheduleInfo;
    #err : Text;
  };

  public type SimpleResult = {
    #ok;
    #err : Text;
  };
};
