'use client';

import Link from 'next/link';
import { Users } from 'lucide-react';
import { Charts, ChartsSkeleton } from '@/components/Charts';
import { RecentEmployees } from '@/components/RecentEmployees';
import { StatCards, StatCardsSkeleton } from '@/components/StatCards';
import { useEmployees } from '@/hooks/useEmployees';

export function DashboardView() {
  const { employees, isLoading } = useEmployees();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <StatCardsSkeleton />
        <ChartsSkeleton />
        <div className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-indigo-100 bg-linear-to-r from-indigo-600 to-violet-600 p-5 text-white shadow-sm dark:border-indigo-900/50 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h2 className="text-lg font-bold tracking-tight sm:text-xl">
            Selamat Datang di Dashboard SDM
          </h2>
          <p className="mt-1 text-xs text-indigo-100 sm:text-sm">
            Pantau ringkasan karyawan, sebaran departemen, dan status kepegawaian
            secara langsung.
          </p>
        </div>
        <Link
          href="/karyawan"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-indigo-700 shadow-sm transition-colors hover:bg-indigo-50 sm:text-sm"
        >
          <Users className="h-4 w-4" />
          <span>Kelola Karyawan</span>
        </Link>
      </div>

      <StatCards employees={employees} />
      <Charts employees={employees} />
      <RecentEmployees employees={employees} />
    </div>
  );
}
