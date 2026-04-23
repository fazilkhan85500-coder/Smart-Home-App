import SchedTypes "../types/schedule";
import SchedLib "../lib/schedule";
import AuthLib "../lib/auth";
import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";

mixin (
  schedules : List.List<SchedLib.Schedule>,
  users : Map.Map<Text, AuthLib.User>,
  sessions : Map.Map<Text, AuthLib.Session>,
) {
  /// Return all schedules for the authenticated user
  public shared func getSchedules(token : Text) : async [SchedTypes.ScheduleInfo] {
    switch (AuthLib.validateSession(users, sessions, token)) {
      case null { [] };
      case (?user) { SchedLib.listSchedules(schedules, user.id) };
    };
  };

  /// Create a new schedule for the authenticated user
  public shared func addSchedule(token : Text, req : SchedTypes.AddScheduleRequest) : async SchedTypes.ScheduleResult {
    switch (AuthLib.validateSession(users, sessions, token)) {
      case null { #err("Invalid or expired session") };
      case (?user) {
        let info = SchedLib.addSchedule(schedules, user.id, req, Time.now());
        #ok(info);
      };
    };
  };

  /// Update an existing schedule
  public shared func updateSchedule(token : Text, req : SchedTypes.UpdateScheduleRequest) : async SchedTypes.ScheduleResult {
    switch (AuthLib.validateSession(users, sessions, token)) {
      case null { #err("Invalid or expired session") };
      case (?_) { SchedLib.updateSchedule(schedules, req) };
    };
  };

  /// Delete a schedule by id (must own it)
  public shared func deleteSchedule(token : Text, id : Nat) : async SchedTypes.SimpleResult {
    switch (AuthLib.validateSession(users, sessions, token)) {
      case null { #err("Invalid or expired session") };
      case (?user) { SchedLib.deleteSchedule(schedules, id, user.id) };
    };
  };
};
