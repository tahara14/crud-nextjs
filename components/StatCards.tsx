'use client';

import { CalendarClock, UserCheck, Users, Wallet } from 'lucide-react';
import { formatRupiah } from '@/lib/formatters';
import { DEPARTMENTS, type Employee } from '@/types/employee';

interface StatCardsProps {
  employees: Employee[];
}

export function StatCardsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="h-32 animate-pulse rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-start justify-between">
            <div className="space-y-2.5">
              <div className="h-3.5 w-24 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-7 w-20 rounded bg-slate-200 dark:bg-slate-800" />
            </div>
            <div className="h-10 w-10 rounded-xl bg-slate-200 dark:bg-slate-800" />
          </div>
          <div className="mt-4 h-3 w-36 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
      ))}
    </div>
  );
}

export function StatCards({ employees }: StatCardsProps) {
  const totalCount = employees.length;
  const activeCount = employees.filter((e) => e.status === 'Aktif').length;
  const leaveCount = employees.filter((e) => e.status === 'Cuti').length;
  const resignCount = employees.filter((e) => e.status === 'Resign').length;

  const totalSalary = employees.reduce((sum, emp) => sum + emp.gaji, 0);
  const avgSalary = totalCount > 0 ? totalSalary / totalCount : 0;

  const activePercent =
    totalCount > 0 ? Math.round((activeCount / totalCount) * 100) : 0;
  const leavePercent =
    totalCount > 0 ? Math.round((leaveCount / totalCount) * 100) : 0;

  const cards = [
    {
      title: 'Total Karyawan',
      value: String(totalCount),
      subtitle: `${DEPARTMENTS.length} departemen • ${resignCount} resign`,
      icon: Users,
      iconBg:
        'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400',
    },
    {
      title: 'Karyawan Aktif',
      value: String(activeCount),
      subtitle: `${activePercent}% dari total karyawan`,
      icon: UserCheck,
      iconBg:
        'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400',
    },
    {
      title: 'Sedang Cuti',
      value: String(leaveCount),
      subtitle: `${leavePercent}% dari total karyawan`,
      icon: CalendarClock,
      iconBg:
        'bg-amber-50 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400',
    },
    {
      title: 'Total Gaji Bulanan',
      value: formatRupiah(totalSalary),
      subtitle: `Rata-rata: ${formatRupiah(avgSalary)}`,
      icon: Wallet,
      iconBg:
        'bg-violet-50 text-violet-600 dark:bg-violet-950/70 dark:text-violet-400',
    },
  ];

  return (
    <section
      aria-label="Statistik Utama Karyawan"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {card.title}
                </p>
                <p className="mt-1.5 truncate text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  {card.value}
                </p>
              </div>
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${card.iconBg}`}
              >
                <Icon className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              {card.subtitle}
            </p>
          </div>
        );
      })}
    </section>
  );
}
