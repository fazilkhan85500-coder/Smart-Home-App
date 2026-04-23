import DeviceTypes "../types/device";
import DeviceLib "../lib/device";
import AuthLib "../lib/auth";
import List "mo:core/List";
import Map "mo:core/Map";

mixin (
  devices : List.List<DeviceLib.Device>,
  users : Map.Map<Text, AuthLib.User>,
  sessions : Map.Map<Text, AuthLib.Session>,
) {
  /// Return all devices (token required)
  public shared func getDevices(token : Text) : async [DeviceTypes.DeviceInfo] {
    switch (AuthLib.validateSession(users, sessions, token)) {
      case null { [] };
      case (?_) { DeviceLib.listDevices(devices) };
    };
  };

  /// Return single device by id (token required)
  public shared func getDevice(token : Text, id : Nat) : async ?DeviceTypes.DeviceInfo {
    switch (AuthLib.validateSession(users, sessions, token)) {
      case null { null };
      case (?_) { DeviceLib.getDevice(devices, id) };
    };
  };

  /// Return devices grouped by room (token required)
  public shared func getDevicesByRoom(token : Text) : async [DeviceTypes.DevicesByRoom] {
    switch (AuthLib.validateSession(users, sessions, token)) {
      case null { [] };
      case (?_) { DeviceLib.getDevicesByRoom(devices) };
    };
  };

  /// Add a new device (token required)
  public shared func addDevice(token : Text, req : DeviceTypes.AddDeviceRequest) : async DeviceTypes.DeviceResult {
    switch (AuthLib.validateSession(users, sessions, token)) {
      case null { #err("Invalid or expired session") };
      case (?_) {
        let info = DeviceLib.addDevice(devices, req);
        #ok(info);
      };
    };
  };

  /// Update device fields or state (toggle on/off, settings) (token required)
  public shared func updateDevice(token : Text, req : DeviceTypes.UpdateDeviceRequest) : async DeviceTypes.DeviceResult {
    switch (AuthLib.validateSession(users, sessions, token)) {
      case null { #err("Invalid or expired session") };
      case (?_) { DeviceLib.updateDevice(devices, req) };
    };
  };

  /// Delete a device by id (token required)
  public shared func deleteDevice(token : Text, id : Nat) : async DeviceTypes.SimpleResult {
    switch (AuthLib.validateSession(users, sessions, token)) {
      case null { #err("Invalid or expired session") };
      case (?_) { DeviceLib.deleteDevice(devices, id) };
    };
  };
};
