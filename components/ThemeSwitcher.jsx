"use client";
import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { showThemeToast } from "@/lib/swal";

export default function ThemeSwitcher() {
  const theme = useAppStore((s) => s.theme);
  const initTheme = useAppStore((s) => s.initTheme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  const isDark = theme === "dark";

  const handleToggle = () => {
    const next = toggleTheme();
    showThemeToast({
      theme: next,
      themeName: next === "dark" ? "Dark Mode" : "Light Mode",
    });
  };

  return (
    <button
      type="button"
      className="theme-toggle-btn"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      aria-pressed={isDark}
      onClick={handleToggle}
    >
      {isDark ? (
        <Sun size={18} strokeWidth={2} aria-hidden="true" />
      ) : (
        <Moon size={18} strokeWidth={2} aria-hidden="true" />
      )}
    </button>
  );
}
