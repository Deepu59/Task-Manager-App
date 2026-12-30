import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchTasks } from "../../lib/api";
import { useAuth } from "../auth/context";
import type { Tab, Task, Theme, User } from "../../types";

import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import CalendarMonth from "../tasks/CalendarMonth";
import TaskPanel from "../tasks/TaskPanel";
import TimerPanel from "./TimerPanel";
import MonthlySummary from "../tasks/MonthlySummary";

import { useUserStorage } from "../../hooks/useUserStorage";
import { useTheme } from "../../hooks/useTheme";

export default function Dashboard({ user }: { user: User }) {
  const { signOut } = useAuth();
  const [active, setActive] = useState<Tab>("tasks");

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [monthDate, setMonthDate] = useState(new Date());
  const [query, setQuery] = useState("");

  const uid = String(user.id);

  // Tasks now live in the Spring Boot backend, not localStorage. `tasksLoading`/
  // `tasksError` let TaskPanel show a spinner or a retry message instead of
  // silently rendering an empty list while the request is in flight or failed.
  const [tasks, setTasks] = useState<Task[]>([]);
  const [tasksLoading, setTasksLoading] = useState(true);
  const [tasksError, setTasksError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const loadTasks = useCallback(() => {
    setTasksLoading(true);
    setTasksError(null);
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let cancelled = false; // ignore responses that arrive out of date
    fetchTasks()
      .then((data) => {
        if (!cancelled) setTasks(data);
      })
      .catch((err: Error) => {
        if (!cancelled) setTasksError(err.message);
      })
      .finally(() => {
        if (!cancelled) setTasksLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  // preferences per user (theme) — this one stays in localStorage; it's device-local
  // display state, not data worth putting behind a network call.
  const [prefs, setPrefs] = useUserStorage<{ theme: Theme }>(uid, "ts_prefs_v1", {
    theme: "light",
  });
  const theme: Theme = prefs?.theme || "light";
  useTheme(theme);

  const taskCountByDate = useMemo(() => {
    const map: Record<string, number> = {};
    for (const t of tasks) map[t.date] = (map[t.date] || 0) + 1;
    return map;
  }, [tasks]);

  function toggleTheme() {
    setPrefs((p) => ({
      ...p,
      theme: (p?.theme || "light") === "dark" ? "light" : "dark",
    }));
  }

  return (
    <div className="min-h-screen bg-sky-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col md:flex-row">
        <Sidebar active={active} setActive={setActive} />

        <main className="flex-1">
          <TopBar
            selectedDate={selectedDate}
            onToday={() => {
              const now = new Date();
              setSelectedDate(now);
              setMonthDate(now);
            }}
            query={query}
            setQuery={setQuery}
            theme={theme}
            toggleTheme={toggleTheme}
            user={user}
            onSignOut={signOut}
            showSearch={active === "tasks"}
          />

          <div className="p-4">
            {active === "tasks" ? (
              tasksError ? (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
                  Couldn't load tasks: {tasksError}.{" "}
                  <button className="font-semibold underline" onClick={loadTasks}>
                    Retry
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <CalendarMonth
                    monthDate={monthDate}
                    setMonthDate={setMonthDate}
                    selectedDate={selectedDate}
                    onSelectDate={(d) => {
                      setSelectedDate(d);
                      setMonthDate(d);
                    }}
                    taskCountByDate={taskCountByDate}
                  />

                  <TaskPanel
                    tasks={tasks}
                    loading={tasksLoading}
                    onTasksChanged={loadTasks}
                    selectedDate={selectedDate}
                    query={query}
                  />
                </div>
              )
            ) : null}

            {active === "timer" ? <TimerPanel /> : null}

            {active === "summary" ? (
              <MonthlySummary tasks={tasks} monthDate={monthDate} />
            ) : null}
          </div>
        </main>
      </div>
    </div>
  );
}
