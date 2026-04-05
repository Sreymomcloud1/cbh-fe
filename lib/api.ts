// lib/api.ts
// Central API client. Every fetch in the app goes through apiFetch().
// Handles: base URL, Authorization header, token refresh, error parsing.

const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

// ─── Token helpers (localStorage) ────────────────────────────────────────────

export function getAccessToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('cbh_access');
}

export function getRefreshToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('cbh_refresh');
}

export function saveTokens(access: string, refresh: string) {
  localStorage.setItem('cbh_access', access);
  localStorage.setItem('cbh_refresh', refresh);
}

export function clearTokens() {
  localStorage.removeItem('cbh_access');
  localStorage.removeItem('cbh_refresh');
}

// ─── Try to refresh the access token ─────────────────────────────────────────

let refreshing: Promise<boolean> | null = null;

async function tryRefresh(): Promise<boolean> {
  // Deduplicate concurrent refresh calls
  if (refreshing) return refreshing;

  refreshing = (async () => {
    const refresh = getRefreshToken();
    if (!refresh) return false;

    try {
      const res = await fetch(`${BASE}/api/v1/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: refresh }),
      });
      const json = await res.json();
      if (json.success) {
        saveTokens(json.data.accessToken, json.data.refreshToken);
        return true;
      }
      clearTokens();
      return false;
    } catch {
      return false;
    } finally {
      refreshing = null;
    }
  })();

  return refreshing;
}

// ─── API response shape ───────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T;
  errors?: string[];
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// ─── Core fetch wrapper ───────────────────────────────────────────────────────

export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit = {},
  retry = true
): Promise<ApiResponse<T>> {
  const token = getAccessToken();

  const headers: Record<string, string> = {
    ...(options.body instanceof FormData
      ? {}                                    // let browser set multipart boundary
      : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers as Record<string, string> ?? {}),
  };

  const res = await fetch(`${BASE}${path}`, { ...options, headers });

  // Token expired — attempt one refresh then retry
  if (res.status === 401 && retry) {
    const refreshed = await tryRefresh();
    if (refreshed) return apiFetch<T>(path, options, false);
    // Refresh failed — clear tokens but do NOT redirect automatically.
    // Pages that require auth handle their own redirect via useAuth().
    clearTokens();
    return { success: false, message: "Session expired. Please sign in again.", data: null as T };
  }

  const json = await res.json();
  return json as ApiResponse<T>;
}

// ─── Convenience methods ──────────────────────────────────────────────────────

export const api = {
  get: <T = unknown>(path: string) =>
    apiFetch<T>(path, { method: 'GET' }),

  post: <T = unknown>(path: string, body: unknown) =>
    apiFetch<T>(path, { method: 'POST', body: JSON.stringify(body) }),

  put: <T = unknown>(path: string, body: unknown) =>
    apiFetch<T>(path, { method: 'PUT', body: JSON.stringify(body) }),

  patch: <T = unknown>(path: string, body: unknown) =>
    apiFetch<T>(path, { method: 'PATCH', body: JSON.stringify(body) }),

  delete: <T = unknown>(path: string) =>
    apiFetch<T>(path, { method: 'DELETE' }),

  // For multipart/form-data (file uploads)
  upload: <T = unknown>(path: string, formData: FormData) =>
    apiFetch<T>(path, { method: 'POST', body: formData }),
};
