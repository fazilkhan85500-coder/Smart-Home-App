import AuthTypes "../types/auth";
import Map "mo:core/Map";
import Time "mo:core/Time";

module {
  public type User = AuthTypes.User;
  public type Session = AuthTypes.Session;
  public type UserInfo = AuthTypes.UserInfo;
  public type AuthResult = AuthTypes.AuthResult;
  public type SimpleResult = AuthTypes.SimpleResult;

  /// Convert mutable User to shared UserInfo
  public func toUserInfo(self : User) : UserInfo {
    {
      id = self.id;
      email = self.email;
      name = self.name;
      themePreference = self.themePreference;
      createdAt = self.createdAt;
    };
  };

  /// Generate a pseudo-random session token
  public func generateToken(email : Text, now : Int) : Text {
    let hash = now.toText() # "-" # email # "-" # (now / 1_000_000).toText();
    "tok-" # hash;
  };

  // NOTE: Passwords are stored as plaintext Text.
  // The Internet Computer does not have native bcrypt. In a production app,
  // use an HTTP outcall to a hashing service or a Wasm-compiled hash library.
  public func hashPassword(password : Text) : Text {
    password;
  };

  /// Register a new user with email + password; auto-creates a session
  public func register(
    users : Map.Map<Text, User>,
    sessions : Map.Map<Text, Session>,
    email : Text,
    name : Text,
    password : Text,
  ) : AuthResult {
    switch (users.get(email)) {
      case (?_existing) {
        #err("Invalid email or password");
      };
      case null {
        let now = Time.now();
        let user : User = {
          id = email;
          var email = email;
          var name = name;
          var passwordHash = hashPassword(password);
          var themePreference = "light";
          var createdAt = now;
        };
        users.add(email, user);
        let token = generateToken(email, now);
        let session : Session = {
          token = token;
          userId = email;
          var createdAt = now;
        };
        sessions.add(token, session);
        #ok({ token = token; user = toUserInfo(user) });
      };
    };
  };

  /// Login with email + password; creates a new session on success
  public func login(
    users : Map.Map<Text, User>,
    sessions : Map.Map<Text, Session>,
    email : Text,
    password : Text,
  ) : AuthResult {
    switch (users.get(email)) {
      case null { #err("Invalid email or password") };
      case (?user) {
        if (user.passwordHash != hashPassword(password)) {
          return #err("Invalid email or password");
        };
        let now = Time.now();
        let token = generateToken(email, now);
        let session : Session = {
          token = token;
          userId = email;
          var createdAt = now;
        };
        sessions.add(token, session);
        #ok({ token = token; user = toUserInfo(user) });
      };
    };
  };

  /// Validate session token; return user if valid
  public func validateSession(
    users : Map.Map<Text, User>,
    sessions : Map.Map<Text, Session>,
    token : Text,
  ) : ?User {
    switch (sessions.get(token)) {
      case null null;
      case (?session) {
        users.get(session.userId);
      };
    };
  };

  /// Invalidate (delete) a session token
  public func logout(
    sessions : Map.Map<Text, Session>,
    token : Text,
  ) : SimpleResult {
    switch (sessions.get(token)) {
      case null { #err("Session not found") };
      case (?_) {
        sessions.remove(token);
        #ok;
      };
    };
  };

  /// Save theme preference for a user
  public func saveTheme(
    users : Map.Map<Text, User>,
    token : Text,
    sessions : Map.Map<Text, Session>,
    theme : Text,
  ) : SimpleResult {
    switch (validateSession(users, sessions, token)) {
      case null { #err("Invalid or expired session") };
      case (?user) {
        user.themePreference := theme;
        #ok;
      };
    };
  };

  /// Get theme preference for a user
  public func getTheme(
    users : Map.Map<Text, User>,
    sessions : Map.Map<Text, Session>,
    token : Text,
  ) : ?Text {
    switch (validateSession(users, sessions, token)) {
      case null null;
      case (?user) ?user.themePreference;
    };
  };

  /// Update the authenticated user's name and email
  public func updateProfile(
    users : Map.Map<Text, User>,
    sessions : Map.Map<Text, Session>,
    token : Text,
    newName : Text,
    newEmail : Text,
  ) : SimpleResult {
    switch (validateSession(users, sessions, token)) {
      case null { #err("Invalid or expired session") };
      case (?user) {
        // If email is changing, ensure the new email is not already taken
        if (newEmail != user.email) {
          switch (users.get(newEmail)) {
            case (?_existing) { return #err("Email already in use") };
            case null {};
          };
          // Re-key the user record in the map
          users.remove(user.email);
          user.email := newEmail;
          users.add(newEmail, user);
          // Update any sessions pointing to the old userId
          for ((tok, session) in sessions.entries()) {
            if (session.userId == user.id) {
              sessions.remove(tok);
              let updated : Session = {
                token = session.token;
                userId = newEmail;
                var createdAt = session.createdAt;
              };
              sessions.add(tok, updated);
            };
          };
        };
        user.name := newName;
        #ok;
      };
    };
  };
};
