import React, { createContext, useContext, useMemo, useState } from "react";
import type { Role, User } from "../types";
import { users } from "../mock/mockData";

type AuthState = {
  user: User | null;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  hasRole: (role: Role) => boolean;
};

const AuthContext = createContext<AuthState | null>(null);

const LS_KEY = "ca_auth_user";

function validateMockCredentials(email: string, password: string): { user: User | null; error?: string } {
  const adminOk = email === "admin@codearena.dev" && password === "admin123";
  const userOk = email === "user@codearena.dev" && password === "user123";

  if (!adminOk && !userOk) return { user: null, error: "Email sau parolă greșite (mock)." };

  const found = users.find(u => u.email === email) ?? null;
  return { user: found };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  });

  const value = useMemo<AuthState>(() => ({
    user,
    login(email: string, password: string) {
      const res = validateMockCredentials(email.trim().toLowerCase(), password);
      if (!res.user) return { ok: false, error: res.error ?? "Login failed." };
      setUser(res.user);
      localStorage.setItem(LS_KEY, JSON.stringify(res.user));
      return { ok: true };
    },
    logout() {
      setUser(null);
      localStorage.removeItem(LS_KEY);
    },
    hasRole(role: Role) {
      return user?.role === role;
    }
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
