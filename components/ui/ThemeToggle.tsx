"use client";

import React, { useEffect, useState } from "react";

export const ThemeToggle: React.FC<{ className?: string }> = ({ className = "" }) => {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldBeDark = savedTheme === "dark" || (!savedTheme && prefersDark);

    if (shouldBeDark) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  if (!mounted) {
    return (
      <div className={`w-24 h-9 border-3 border-[#0A0A0A] bg-[#E9FA00] opacity-0 ${className}`} />
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`
        inline-flex items-center justify-center gap-1.5 px-3 py-1.5
        font-display font-black text-xs uppercase tracking-wider
        border-3 border-[#0A0A0A] dark:border-[#FDFBF7]
        transition-all duration-100 ease-linear cursor-pointer
        shadow-[3px_3px_0px_#0A0A0A] dark:shadow-[3px_3px_0px_#E9FA00]
        hover:-translate-x-0.5 hover:-translate-y-0.5
        active:translate-x-1 active:translate-y-1 active:shadow-none
        ${
          isDark
            ? "bg-[#0A0A0A] text-[#E9FA00] hover:bg-[#1A1A1A]"
            : "bg-[#E9FA00] text-[#0A0A0A] hover:bg-[#FDFBF7]"
        }
        ${className}
      `}
      title="Toggle Dark / Light Neobrutalism Mode"
    >
      <span>{isDark ? "🌙" : "☀"}</span>
      <span>{isDark ? "DARK" : "LIGHT"}</span>
    </button>
  );
};
