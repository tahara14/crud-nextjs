'use client';

import { usePathname } from 'next/navigation';
import { Menu, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

interface NavbarProps {
  onOpenSidebar: () => void;
}

function getPageMeta(pathname: string): { title: string; subtitle: string } {
  if (pathname.startsWith('/karyawan')) {
    return {
      title: 'Data Karyawan',
      subtitle: 'Kelola informasi, pencarian, dan data karyawan perusahaan',
    };
  }
  return {
    title: 'Dashboard',
    subtitle: 'Ringkasan analitik dan statistik SDM terkini',
  };
}

export function Navbar({ onOpenSidebar }: NavbarProps) {
  const pathname = usePathname();
  const { theme, isMounted, toggleTheme } = useTheme();
  const { title, subtitle } = getPageMeta(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white/85 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/85 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Buka menu navigasi"
          className="rounded-xl border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div>
          <h1 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-lg">
            {title}
          </h1>
          <p className="hidden text-xs text-slate-500 dark:text-slate-400 sm:block">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={
            isMounted && theme === 'dark'
              ? 'Beralih ke Mode Terang'
              : 'Beralih ke Mode Gelap'
          }
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          {!isMounted ? (
            <span className="h-4 w-4 rounded-full bg-slate-200 dark:bg-slate-700" />
          ) : theme === 'dark' ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-indigo-600" />
          )}
          <span className="hidden sm:inline">
            {!isMounted
              ? 'Tema'
              : theme === 'dark'
                ? 'Mode Terang'
                : 'Mode Gelap'}
          </span>
        </button>
      </div>
    </header>
  );
}
