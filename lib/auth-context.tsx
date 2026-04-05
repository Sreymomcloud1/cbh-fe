"use client";
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { api, saveTokens, clearTokens, getAccessToken } from "./api";
import type { User, UserRole } from "../types";

export interface StartupRegisterData {
  businessName: string; tagline: string; industry: string; fundingStage: string;
  description: string; location: string; website: string;
  founderName: string; founderEmail: string;
  marketingName: string; marketingEmail: string;
  salesName: string; salesEmail: string;
  accountEmail: string; password: string; plan: "free" | "pro";
  foundedYear?: string; employeeRange?: string;
}

export interface CustomerRegisterData {
  name: string; email: string; password: string;
  phone?: string; company?: string; title?: string;
}

interface AuthContextValue {
  user: User | null;
  isLoggedIn: boolean;
  loading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<{ ok: boolean; message: string }>;
  registerStartup: (data: StartupRegisterData) => Promise<{ ok: boolean; message: string }>;
  registerCustomer: (data: CustomerRegisterData) => Promise<{ ok: boolean; message: string }>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser]       = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // On mount: check for existing token and restore session
  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      setLoading(false);
      return;
    }
    api.get<User>("/api/v1/auth/me")
      .then((res) => {
        if (res.success && res.data) {
          setUser(res.data);
        } else {
          clearTokens();
        }
      })
      .catch(() => clearTokens())
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (email: string, password: string, _role: UserRole) => {
    try {
      const res = await api.post<{ accessToken: string; refreshToken: string; user: User }>(
        "/api/v1/auth/login", { email, password }
      );
      if (!res.success || !res.data) {
        return { ok: false, message: res.message || "Invalid email or password." };
      }
      saveTokens(res.data.accessToken, res.data.refreshToken);
      setUser(res.data.user);
      return { ok: true, message: "Login successful." };
    } catch {
      return { ok: false, message: "Could not connect to server. Please try again." };
    }
  }, []);

  const registerStartup = useCallback(async (data: StartupRegisterData) => {
    try {
      const res = await api.post<{ accessToken: string; refreshToken: string; user: User }>(
        "/api/v1/auth/register/startup", data
      );
      if (!res.success || !res.data) {
        return { ok: false, message: res.errors?.[0] ?? res.message ?? "Registration failed." };
      }
      saveTokens(res.data.accessToken, res.data.refreshToken);
      setUser(res.data.user);
      return { ok: true, message: "Registration successful." };
    } catch {
      return { ok: false, message: "Could not connect to server. Please try again." };
    }
  }, []);

  const registerCustomer = useCallback(async (data: CustomerRegisterData) => {
    try {
      const res = await api.post<{ accessToken: string; refreshToken: string; user: User }>(
        "/api/v1/auth/register/customer", data
      );
      if (!res.success || !res.data) {
        return { ok: false, message: res.errors?.[0] ?? res.message ?? "Registration failed." };
      }
      saveTokens(res.data.accessToken, res.data.refreshToken);
      setUser(res.data.user);
      return { ok: true, message: "Registration successful." };
    } catch {
      return { ok: false, message: "Could not connect to server. Please try again." };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      const refresh = typeof window !== "undefined" ? localStorage.getItem("cbh_refresh") : null;
      if (refresh) {
        await api.post("/api/v1/auth/logout", { refreshToken: refresh });
      }
    } catch {
      // Ignore logout errors — clear tokens regardless
    } finally {
      clearTokens();
      setUser(null);
    }
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const res = await api.get<User>("/api/v1/auth/me");
      if (res.success && res.data) setUser(res.data);
    } catch {
      // Silent — not critical
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isLoggedIn: !!user, loading, login, registerStartup, registerCustomer, logout, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
