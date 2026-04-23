import Common "common";

module {
  public type DeviceId = Common.DeviceId;
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type DeviceType = {
    #light;
    #fan;
    #appliance;
    #security;
  };

  // Flexible settings bag — stored as key/value pairs
  public type DeviceSetting = {
    key : Text;
    value : Text;
  };

  public type Device = {
    id : DeviceId;
    var name : Text;
    deviceType : DeviceType;
    var room : Text;
    var isOnline : Bool;
    var isActive : Bool;
    var lastUpdated : Timestamp;
    var settings : [DeviceSetting]; // brightness, speed, mode, temperature, etc.
  };

  // Shared (API-boundary) type — no var fields
  public type DeviceInfo = {
    id : DeviceId;
    name : Text;
    deviceType : DeviceType;
    room : Text;
    isOnline : Bool;
    isActive : Bool;
    lastUpdated : Timestamp;
    settings : [DeviceSetting];
  };

  public type DevicesByRoom = {
    room : Text;
    devices : [DeviceInfo];
  };

  public type AddDeviceRequest = {
    name : Text;
    deviceType : DeviceType;
    room : Text;
    settings : [DeviceSetting];
  };

  public type UpdateDeviceRequest = {
    id : DeviceId;
    name : ?Text;
    room : ?Text;
    isOnline : ?Bool;
    isActive : ?Bool;
    settings : ?[DeviceSetting];
  };

  public type DeviceResult = {
    #ok : DeviceInfo;
    #err : Text;
  };

  public type SimpleResult = {
    #ok;
    #err : Text;
  };
};
