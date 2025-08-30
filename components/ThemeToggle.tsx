"use client";
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const setTheme = (mode: 'light' | 'dark') => {
    const root = document.documentElement;
    if (mode === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('theme', mode);
  };

  useEffect(() => {
    const saved = (localStorage.getItem('theme') as 'light' | 'dark' | null) ?? 'light';
    setTheme(saved);
  }, []);

  if (!mounted) return null;

  return (
    <div className="inline-flex overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
      <button className="px-2 py-1 text-xs hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => setTheme('light')}>
        Light
      </button>
      <button className="px-2 py-1 text-xs hover:bg-slate-100 dark:hover:bg-slate-800" onClick={() => setTheme('dark')}>
        Dark
      </button>
    </div>
  );
}
