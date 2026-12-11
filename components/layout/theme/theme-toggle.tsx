"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const STORAGE_KEY = "yeodam_theme";
const THEME_EVENT = "yeodam-theme-change";

type ThemeMode = "light" | "dark";

function readTheme(): ThemeMode {
  if (typeof document === "undefined") return "light";
  const attr = document.documentElement.dataset.mode;
  if (attr === "dark" || attr === "light") return attr;
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function subscribe(callback: () => void) {
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function applyTheme(nextMode: ThemeMode) {
  const root = document.documentElement;
  root.dataset.mode = nextMode;
  root.classList.toggle("dark", nextMode === "dark");
  try {
    window.localStorage.setItem(STORAGE_KEY, nextMode);
  } catch {
    // 저장 공간 제한 시 메모리 상태만 유지
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

export default function ThemeToggle() {
  const mode = useSyncExternalStore<ThemeMode>(
    subscribe,
    readTheme,
    () => "light",
  );

  const isDark = mode === "dark";

  const handleToggle = () => {
    applyTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
      aria-pressed={isDark}
      title={isDark ? "라이트 모드" : "다크 모드"}
      className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] text-[var(--travel-ink)] transition-colors duration-150 hover:border-[var(--travel-rule-strong)] hover:text-[var(--travel-accent)]"
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
      ) : (
        <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
