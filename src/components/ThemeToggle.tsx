"use client";

import { useEffect, useState } from "react";

function isDaytime(date: Date = new Date()): boolean {
  const hour = date.getHours();
  return hour >= 7 && hour < 19; // 7:00 AM - 6:59 PM
}

function applyTheme(light: boolean) {
  if (light) {
    document.documentElement.setAttribute("data-theme", "light");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
}

export function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const syncWithSchedule = () => {
      const dayNow = isDaytime();
      const currentPeriod = dayNow ? "day" : "night";
      const savedTheme = localStorage.getItem("cxg-theme");
      const savedPeriod = localStorage.getItem("cxg-theme-period");

      if (savedTheme && savedPeriod === currentPeriod) {
        const light = savedTheme === "light";
        applyTheme(light);
        setIsLight(light);
      } else {
        applyTheme(dayNow);
        setIsLight(dayNow);
      }
    };

    syncWithSchedule();
    const interval = setInterval(syncWithSchedule, 60_000);
    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => {
    const nextLight = !isLight;
    const currentPeriod = isDaytime() ? "day" : "night";
    setIsLight(nextLight);
    applyTheme(nextLight);
    localStorage.setItem("cxg-theme", nextLight ? "light" : "dark");
    localStorage.setItem("cxg-theme-period", currentPeriod);
  };

  return (
    <button
      type="button"
      className={`bulb-toggle${isLight ? " on" : ""}`}
      onClick={toggleTheme}
      aria-label={
        isLight
          ? "Turn light bulb off (Dark mode)"
          : "Turn light bulb on (Light mode)"
      }
      title={
        isLight
          ? "Light Mode ON (Auto 7 AM–7 PM) — Click for Dark Mode"
          : "Dark Mode (Auto 7 PM–7 AM) — Click for Light Mode"
      }
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {isLight && (
          <>
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="19.78" y1="4.22" x2="18.36" y2="5.64" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
          </>
        )}
        <path
          d="M9 18h6M10 21h4M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"
          fill={isLight ? "currentColor" : "none"}
          fillOpacity={isLight ? "0.2" : "0"}
        />
      </svg>
    </button>
  );
}
