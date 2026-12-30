import type { NewTask, Session, Task } from "../types";
import { loadSession } from "../features/auth/session";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

/** Fired when the server rejects the saved login, so the app can sign out. */
export const SESSION_EXPIRED = "session-expired";

async function request<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const token = path.startsWith("/auth/") ? undefined : loadSession()?.token;
  const headers: Record<string, string> = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (!res.ok) {
    if (res.status === 401 && token) window.dispatchEvent(new Event(SESSION_EXPIRED));
    const data = await res.json().catch(() => null);
    const fields = data?.fields ? Object.values(data.fields).join(". ") : "";
    throw new Error(fields || data?.error || `Request failed with status ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const register = (name: string, email: string, password: string) =>
  request<Session>("/auth/register", "POST", { name, email, password });
export const login = (email: string, password: string) =>
  request<Session>("/auth/login", "POST", { email, password });
export const googleLogin = (credential: string) =>
  request<Session>("/auth/google", "POST", { credential });

export const fetchTasks = () => request<Task[]>("/tasks");
export const createTask = (task: NewTask) => request<Task>("/tasks", "POST", task);
export const updateTask = (id: number, task: Task) => request<Task>(`/tasks/${id}`, "PUT", task);
export const toggleTaskDone = (id: number) => request<Task>(`/tasks/${id}/done`, "PATCH");
export const deleteTask = (id: number) => request<void>(`/tasks/${id}`, "DELETE");
