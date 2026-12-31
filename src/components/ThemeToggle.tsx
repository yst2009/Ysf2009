"use client";

import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title="Toggle light / dark theme"
      className={`inline-flex items-center justify-center w-9 h-9 rounded-lg bg-elev border border-line text-muted hover:text-fg hover:border-line-strong transition-colors ${className}`}
    >
      <Sun size={15} strokeWidth={1.5} className="hidden dark:block" />
      <Moon size={15} strokeWidth={1.5} className="block dark:hidden" />
    </button>
  );
}
