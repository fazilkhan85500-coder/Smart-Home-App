import SchedTypes "../types/schedule";
import List "mo:core/List";

module {
  public type Schedule = SchedTypes.Schedule;
  public type ScheduleInfo = SchedTypes.ScheduleInfo;
  public type AddScheduleRequest = SchedTypes.AddScheduleRequest;
  public type UpdateScheduleRequest = SchedTypes.UpdateScheduleRequest;
  public type ScheduleResult = SchedTypes.ScheduleResult;
  public type SimpleResult = SchedTypes.SimpleResult;

  /// Convert mutable Schedule to shared ScheduleInfo
  public func toScheduleInfo(self : Schedule) : ScheduleInfo {
    {
      id = self.id;
      userId = self.userId;
      deviceId = self.deviceId;
      title = self.title;
      action = self.action;
      timeHour = self.timeHour;
      timeMinute = self.timeMinute;
      recurrence = self.recurrence;
      isActive = self.isActive;
      createdAt = self.createdAt;
    };
  };

  /// Return all schedules for a given userId
  public func listSchedules(schedules : List.List<Schedule>, userId : Text) : [ScheduleInfo] {
    schedules
      .filter(func(s : Schedule) : Bool { s.userId == userId })
      .map<Schedule, ScheduleInfo>(toScheduleInfo)
      .toArray();
  };

  /// Add a new schedule; returns created ScheduleInfo
  public func addSchedule(
    schedules : List.List<Schedule>,
    userId : Text,
    req : AddScheduleRequest,
    now : Int,
  ) : ScheduleInfo {
    let schedule : Schedule = {
      id = schedules.size() + 1;
      userId = userId;
      var deviceId = req.deviceId;
      var title = req.title;
      var action = req.action;
      var timeHour = req.timeHour;
      var timeMinute = req.timeMinute;
      var recurrence = req.recurrence;
      var isActive = true;
      var createdAt = now;
    };
    schedules.add(schedule);
    toScheduleInfo(schedule);
  };

  /// Update schedule fields; returns updated ScheduleInfo or error
  public func updateSchedule(
    schedules : List.List<Schedule>,
    req : UpdateScheduleRequest,
  ) : ScheduleResult {
    switch (schedules.find(func(s : Schedule) : Bool { s.id == req.id })) {
      case null { #err("Schedule not found") };
      case (?sched) {
        switch (req.deviceId) { case (?v) { sched.deviceId := v }; case null {} };
        switch (req.title) { case (?v) { sched.title := v }; case null {} };
        switch (req.action) { case (?v) { sched.action := v }; case null {} };
        switch (req.timeHour) { case (?v) { sched.timeHour := v }; case null {} };
        switch (req.timeMinute) { case (?v) { sched.timeMinute := v }; case null {} };
        switch (req.recurrence) { case (?v) { sched.recurrence := v }; case null {} };
        switch (req.isActive) { case (?v) { sched.isActive := v }; case null {} };
        #ok(toScheduleInfo(sched));
      };
    };
  };

  /// Delete a schedule by id; user must own it
  public func deleteSchedule(
    schedules : List.List<Schedule>,
    id : Nat,
    userId : Text,
  ) : SimpleResult {
    switch (schedules.find(func(s : Schedule) : Bool { s.id == id })) {
      case null { #err("Schedule not found") };
      case (?sched) {
        if (sched.userId != userId) {
          return #err("Not authorized to delete this schedule");
        };
        let filtered = schedules.filter(func(s : Schedule) : Bool { s.id != id });
        schedules.clear();
        schedules.append(filtered);
        #ok;
      };
    };
  };
};
