import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { authService } from "../services/backend";
import type { User } from "../types";

interface AuthContextValue {
  user: User | null;
  sessionToken: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const session = authService.getCurrentSession();
    if (session) {
      const foundUser = authService.getUserById(session.userId);
      if (foundUser) {
        setUser(foundUser);
        setSessionToken(session.token);
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback((token: string, newUser: User) => {
    setSessionToken(token);
    setUser(newUser);
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setSessionToken(null);
    setUser(null);
  }, []);

  const updateUser = useCallback((updated: User) => {
    authService.updateUser(updated);
    setUser(updated);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        sessionToken,
        isLoading,
        isAuthenticated: !!sessionToken && !!user,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
