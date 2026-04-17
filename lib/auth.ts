/**
 * lib/auth.ts
 * Full user profile system — localStorage only, SSR-safe.
 */

const TOKEN_KEY = "dronex_token";
const USER_KEY  = "dronex_user";

export interface DroneUser {
  name:    string;
  email:   string;
  phone:   string;
  balance: number;
  orders:  number;
}

/* ── Token helpers ─────────────────────────────── */

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  try { return !!localStorage.getItem(TOKEN_KEY); } catch { return false; }
}

export function setToken(token: string): void {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(TOKEN_KEY, token); } catch {}
}

export function clearToken(): void {
  if (typeof window === "undefined") return;
  try { localStorage.removeItem(TOKEN_KEY); } catch {}
}

/* ── User helpers ──────────────────────────────── */

export function getUser(): DroneUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as DroneUser) : null;
  } catch { return null; }
}

export function setUser(user: DroneUser): void {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(USER_KEY, JSON.stringify(user)); } catch {}
}

export function removeUser(): void {
  if (typeof window === "undefined") return;
  try { localStorage.removeItem(USER_KEY); } catch {}
}

/* ── Combined signup ───────────────────────────── */

export function signup(data: { name: string; email: string; phone: string }): void {
  const user: DroneUser = {
    name:    data.name,
    email:   data.email,
    phone:   data.phone,
    balance: Math.floor(Math.random() * 4500) + 500,  // ₹500–₹5000
    orders:  Math.floor(Math.random() * 11),           // 0–10
  };
  setUser(user);
  setToken("dronex_session_" + Date.now());
}

/* ── Combined logout ───────────────────────────── */

export function logout(): void {
  clearToken();
  removeUser();
}
