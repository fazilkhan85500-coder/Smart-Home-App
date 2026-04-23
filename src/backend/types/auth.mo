import Common "common";

module {
  public type UserId = Common.UserId;
  public type SessionToken = Common.SessionToken;
  public type Timestamp = Common.Timestamp;

  public type User = {
    id : UserId;
    var email : Text;
    var name : Text;
    // NOTE: Password is stored as plaintext Text.
    // The Internet Computer does not have native bcrypt or SHA-256 in Motoko base.
    // This is acceptable for a simulated/demo app; use a secure hash in production.
    var passwordHash : Text;
    var themePreference : Text; // "light" | "dark"
    var createdAt : Timestamp;
  };

  public type Session = {
    token : SessionToken;
    userId : UserId;
    var createdAt : Timestamp;
  };

  // Shared (API-boundary) types — no var fields
  public type UserInfo = {
    id : UserId;
    email : Text;
    name : Text;
    themePreference : Text;
    createdAt : Timestamp;
  };

  public type AuthResult = {
    #ok : { token : SessionToken; user : UserInfo };
    #err : Text;
  };

  public type SimpleResult = {
    #ok;
    #err : Text;
  };
};
