import { useEffect } from "react";
import type { Theme } from "../types";

export function useTheme(theme: Theme) {
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    // Keep dark mode from leaking onto the public pages.
    return () => root.classList.remove("dark");
  }, [theme]);
}
