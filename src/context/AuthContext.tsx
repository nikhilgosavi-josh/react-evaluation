import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { AUTH_KEYS } from "../constants";
import type { AuthUser, AuthContextValue } from "../types";

const AuthContext = createContext<AuthContextValue | null>(null);

function getOrCreateDeviceId(): string {
  let id = localStorage.getItem(AUTH_KEYS.DEVICE_ID);
  if (!id) {
    id = "device-" + crypto.randomUUID().slice(0, 12);
    localStorage.setItem(AUTH_KEYS.DEVICE_ID, id);
  }
  return id;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem(AUTH_KEYS.TOKEN)
  );

  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const raw = localStorage.getItem(AUTH_KEYS.USER);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  const deviceId = getOrCreateDeviceId();

  const saveSession = useCallback((accessToken: string, userData: AuthUser) => {
    localStorage.setItem(AUTH_KEYS.TOKEN, accessToken);
    localStorage.setItem(AUTH_KEYS.USER, JSON.stringify(userData));
    setToken(accessToken);
    setUser(userData);
  }, []);

  const clearSession = useCallback(() => {
    localStorage.removeItem(AUTH_KEYS.TOKEN);
    localStorage.removeItem(AUTH_KEYS.USER);
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        deviceId,
        isLoggedIn: !!token,
        saveSession,
        clearSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
