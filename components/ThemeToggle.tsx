"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  }, [isDark]);

  return (
    <button
      type="button"
      className="button button--primary theme-toggle"
      aria-pressed={isDark}
      onClick={() => setIsDark((current) => !current)}
    >
      {isDark ? "Light" : "Dark"}
    </button>
  );
}
