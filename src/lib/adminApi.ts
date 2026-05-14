import axios from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_API_URL || "http://localhost:3000/api/";

export const adminApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

adminApi.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = sessionStorage.getItem("admin_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

adminApi.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && typeof window !== "undefined") {
      sessionStorage.removeItem("admin_token");
      sessionStorage.removeItem("admin_user");
      document.cookie = "admin_session=; path=/; max-age=0; SameSite=Strict";
      window.location.href = "/admin/login";
    }
    return Promise.reject(err);
  },
);

export function getAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem("admin_token");
}

export function setAdminToken(token: string, user: object): void {
  sessionStorage.setItem("admin_token", token);
  sessionStorage.setItem("admin_user", JSON.stringify(user));
  document.cookie = "admin_session=1; path=/; SameSite=Strict";
}

export function clearAdminToken(): void {
  sessionStorage.removeItem("admin_token");
  sessionStorage.removeItem("admin_user");
  document.cookie = "admin_session=; path=/; max-age=0; SameSite=Strict";
}

export function getAdminUser(): { id: number; username: string; email: string; role: string } | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem("admin_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
