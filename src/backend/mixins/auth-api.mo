import AuthTypes "../types/auth";
import AuthLib "../lib/auth";
import Map "mo:core/Map";

mixin (
  users : Map.Map<Text, AuthLib.User>,
  sessions : Map.Map<Text, AuthLib.Session>,
) {
  /// Register a new user with email, name, and password; returns session token + user info
  public shared func register(email : Text, name : Text, password : Text) : async AuthTypes.AuthResult {
    AuthLib.register(users, sessions, email, name, password);
  };

  /// Login with email + password; returns session token + user info
  public shared func login(email : Text, password : Text) : async AuthTypes.AuthResult {
    AuthLib.login(users, sessions, email, password);
  };

  /// Get current user info by session token
  public shared func getMe(token : Text) : async ?AuthTypes.UserInfo {
    switch (AuthLib.validateSession(users, sessions, token)) {
      case null null;
      case (?user) ?user.toUserInfo();
    };
  };

  /// Logout: invalidate session token
  public shared func logout(token : Text) : async AuthTypes.SimpleResult {
    AuthLib.logout(sessions, token);
  };

  /// Save theme preference ("light" | "dark") for authenticated user
  public shared func saveThemePreference(token : Text, theme : Text) : async AuthTypes.SimpleResult {
    AuthLib.saveTheme(users, token, sessions, theme);
  };

  /// Get saved theme preference for authenticated user
  public shared func getThemePreference(token : Text) : async ?Text {
    AuthLib.getTheme(users, sessions, token);
  };

  /// Update authenticated user's name and email
  public shared func updateProfile(token : Text, newName : Text, newEmail : Text) : async AuthTypes.SimpleResult {
    AuthLib.updateProfile(users, sessions, token, newName, newEmail);
  };
};
