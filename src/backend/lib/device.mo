import DeviceTypes "../types/device";
import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";

module {
  public type Device = DeviceTypes.Device;
  public type DeviceInfo = DeviceTypes.DeviceInfo;
  public type DeviceSetting = DeviceTypes.DeviceSetting;
  public type DevicesByRoom = DeviceTypes.DevicesByRoom;
  public type AddDeviceRequest = DeviceTypes.AddDeviceRequest;
  public type UpdateDeviceRequest = DeviceTypes.UpdateDeviceRequest;
  public type DeviceResult = DeviceTypes.DeviceResult;
  public type SimpleResult = DeviceTypes.SimpleResult;

  /// Convert mutable Device to shared DeviceInfo
  public func toDeviceInfo(self : Device) : DeviceInfo {
    {
      id = self.id;
      name = self.name;
      deviceType = self.deviceType;
      room = self.room;
      isOnline = self.isOnline;
      isActive = self.isActive;
      lastUpdated = self.lastUpdated;
      settings = self.settings;
    };
  };

  /// Return all devices as DeviceInfo array
  public func listDevices(devices : List.List<Device>) : [DeviceInfo] {
    devices.map<Device, DeviceInfo>(toDeviceInfo).toArray();
  };

  /// Get a single device by id
  public func getDevice(devices : List.List<Device>, id : Nat) : ?DeviceInfo {
    switch (devices.find(func(d : Device) : Bool { d.id == id })) {
      case null null;
      case (?d) ?toDeviceInfo(d);
    };
  };

  /// Add a new device; returns the created DeviceInfo
  public func addDevice(
    devices : List.List<Device>,
    req : AddDeviceRequest,
  ) : DeviceInfo {
    let device : Device = {
      id = devices.size() + 1;
      var name = req.name;
      deviceType = req.deviceType;
      var room = req.room;
      var isOnline = true;
      var isActive = false;
      var lastUpdated = Time.now();
      var settings = req.settings;
    };
    devices.add(device);
    toDeviceInfo(device);
  };

  /// Update device fields; returns updated DeviceInfo or error
  public func updateDevice(
    devices : List.List<Device>,
    req : UpdateDeviceRequest,
  ) : DeviceResult {
    switch (devices.find(func(d : Device) : Bool { d.id == req.id })) {
      case null { #err("Device not found") };
      case (?device) {
        switch (req.name) { case (?n) { device.name := n }; case null {} };
        switch (req.room) { case (?r) { device.room := r }; case null {} };
        switch (req.isOnline) { case (?v) { device.isOnline := v }; case null {} };
        switch (req.isActive) { case (?v) { device.isActive := v }; case null {} };
        switch (req.settings) { case (?s) { device.settings := s }; case null {} };
        device.lastUpdated := Time.now();
        #ok(toDeviceInfo(device));
      };
    };
  };

  /// Delete a device by id
  public func deleteDevice(devices : List.List<Device>, id : Nat) : SimpleResult {
    switch (devices.findIndex(func(d : Device) : Bool { d.id == id })) {
      case null { #err("Device not found") };
      case (?_idx) {
        let filtered = devices.filter(func(d : Device) : Bool { d.id != id });
        devices.clear();
        devices.append(filtered);
        #ok;
      };
    };
  };

  /// Group all devices by room
  public func getDevicesByRoom(devices : List.List<Device>) : [DevicesByRoom] {
    // Collect unique room names
    let roomMap = Map.empty<Text, List.List<DeviceInfo>>();
    devices.forEach(func(d : Device) {
      let info = toDeviceInfo(d);
      switch (roomMap.get(d.room)) {
        case null {
          let lst = List.empty<DeviceInfo>();
          lst.add(info);
          roomMap.add(d.room, lst);
        };
        case (?lst) {
          lst.add(info);
        };
      };
    });
    let result = List.empty<DevicesByRoom>();
    for ((room, lst) in roomMap.entries()) {
      result.add({ room = room; devices = lst.toArray() });
    };
    result.toArray();
  };

  /// Seed sample devices (lights, fans, appliances, security across 4 rooms)
  public func seedDevices(devices : List.List<Device>, startId : Nat) : Nat {
    let now = Time.now();
    var id = startId;

    func mk(
      name : Text,
      dtype : DeviceTypes.DeviceType,
      room : Text,
      isActive : Bool,
      settings : [DeviceSetting],
    ) : Device {
      let d : Device = {
        id = id;
        var name = name;
        deviceType = dtype;
        var room = room;
        var isOnline = true;
        var isActive = isActive;
        var lastUpdated = now;
        var settings = settings;
      };
      id += 1;
      d;
    };

    // Living Room
    devices.add(mk("Smart Bulb", #light, "Living Room", true, [{ key = "brightness"; value = "80" }, { key = "colorTemp"; value = "warm" }]));
    devices.add(mk("Floor Lamp", #light, "Living Room", false, [{ key = "brightness"; value = "60" }, { key = "colorTemp"; value = "cool" }]));
    devices.add(mk("Ceiling Fan", #fan, "Living Room", true, [{ key = "speed"; value = "medium" }]));
    devices.add(mk("Smart TV", #appliance, "Living Room", false, [{ key = "input"; value = "hdmi1" }]));

    // Kitchen
    devices.add(mk("Overhead Light", #light, "Kitchen", true, [{ key = "brightness"; value = "100" }, { key = "colorTemp"; value = "cool" }]));
    devices.add(mk("Exhaust Fan", #fan, "Kitchen", false, [{ key = "speed"; value = "low" }]));
    devices.add(mk("Microwave", #appliance, "Kitchen", false, [{ key = "mode"; value = "reheat" }]));
    devices.add(mk("Smart Fridge", #appliance, "Kitchen", true, [{ key = "temperature"; value = "4" }]));

    // Bedroom
    devices.add(mk("Bedside Lamp", #light, "Bedroom", false, [{ key = "brightness"; value = "30" }, { key = "colorTemp"; value = "warm" }]));
    devices.add(mk("Bedroom Fan", #fan, "Bedroom", true, [{ key = "speed"; value = "low" }]));
    devices.add(mk("AC Unit", #appliance, "Bedroom", false, [{ key = "temperature"; value = "22" }, { key = "mode"; value = "cool" }]));

    // Security
    devices.add(mk("Front Door Camera", #security, "Security", true, [{ key = "resolution"; value = "1080p" }, { key = "recording"; value = "true" }]));
    devices.add(mk("Main Alarm", #security, "Security", false, [{ key = "sensitivity"; value = "high" }]));
    devices.add(mk("Front Door Lock", #security, "Security", true, [{ key = "locked"; value = "true" }]));

    id;
  };
};
