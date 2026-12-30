export type Priority = "high" | "medium" | "low";

/** Form values, also the body of a create request (without userId and done). */
export interface TaskInput {
  title: string;
  notes: string;
  date: string; // yyyy-MM-dd
  start: string; // HH:mm or ""
  end: string; // HH:mm or ""
  category: string;
  priority: Priority;
}

/** A task as returned by the backend (see Task.java). */
export interface Task extends TaskInput {
  id: number;
  userId: string;
  done: boolean;
  createdAt: number;
  updatedAt: number;
}

export type NewTask = TaskInput & { done: boolean };

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Session {
  token: string;
  user: User;
}

export type Tab = "tasks" | "timer" | "summary";
export type Theme = "light" | "dark";
