"use client";

import { useEffect } from "react";
import Icon from "./Icon";

export default function Toggle() {
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("theme");
      const theme = savedTheme || "dark";
      if (theme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } catch {
      // localStorage unavailable
    }
  }, []);

  const handleToggle = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // localStorage unavailable
    }
  };

  return (
    <button
      aria-label="Toggle light and dark mode"
      onClick={handleToggle}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-10 h-10 rounded-full bg-[#0D1117] dark:bg-[#161B27] border border-white/8 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-indigo-500/30 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 shadow-md select-none"
    >
      <Icon icon="wi:day-sunny" className="dark:hidden w-5 h-5 text-amber-400" />
      <Icon icon="ri:moon-line" className="hidden dark:block w-4 h-4" />
    </button>
  );
}
