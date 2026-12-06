'use client';

import Link from 'next/link';
import { ArrowRight, CalendarDays } from 'lucide-react';
import {
  formatDateId,
  getInitials,
  STATUS_BADGE_CLASSES,
} from '@/lib/formatters';
import type { Employee } from '@/types/employee';

interface RecentEmployeesProps {
  employees: Employee[];
}

export function RecentEmployees({ employees }: RecentEmployeesProps) {
  const recentFive = [...employees]
    .sort((a, b) => b.tanggalMasuk.localeCompare(a.tanggalMasuk))
    .slice(0, 5);

  return (
    <section
      aria-label="Karyawan Terbaru Bergabung"
      className="rounded-2xl border border-slate-200 bg-white shadow-2xs dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Karyawan Terbaru Bergabung
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            5 karyawan terakhir berdasarkan tanggal masuk
          </p>
        </div>

        <Link
          href="/karyawan"
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-950"
        >
          <span>Kelola Data Karyawan</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {recentFive.length === 0 ? (
        <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
          Belum ada data karyawan. Klik tombol di atas untuk menambahkan data
          baru.
        </div>
      ) : (
        <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
          {recentFive.map((emp) => (
            <li
              key={emp.id}
              className="flex flex-col gap-3 px-5 py-3.5 transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {getInitials(emp.nama)}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {emp.nama}
                    </p>
                    <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {emp.nip}
                    </span>
                  </div>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {emp.jabatan} • {emp.departemen}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {formatDateId(emp.tanggalMasuk)}
                </span>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    STATUS_BADGE_CLASSES[emp.status]
                  }`}
                >
                  {emp.status}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
