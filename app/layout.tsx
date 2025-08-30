import './globals.css';
import type { ReactNode } from 'react';
import { Manrope } from 'next/font/google';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', weight: ['300','400','500','600','700','800'] });

export const metadata = {
  title: 'Hedamo Product Showcase',
  description: 'Card-based product details inspired by Samsung Weather',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable}`}>
      <body className="min-h-screen bg-surface text-slate-900 dark:bg-surface-dark dark:text-slate-100">
        <div className="fixed inset-0 -z-10 bg-radial-fade" aria-hidden />
        <header className="sticky top-0 z-10 backdrop-blur bg-white/70 dark:bg-surface-dark/60 border-b border-slate-200/60 dark:border-slate-800/60">
          <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
            <Link href="/" className="text-lg font-semibold tracking-tight">Hedamo</Link>
            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
              <ThemeToggle />
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-6xl px-4 pb-10 pt-6 text-center text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} Hedamo · Demo UI
        </footer>
      </body>
    </html>
  );
}

// ThemeToggle moved to components/ThemeToggle
