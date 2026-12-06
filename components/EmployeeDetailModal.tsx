'use client';

import { useEffect } from 'react';
import {
  Briefcase,
  Building,
  CalendarDays,
  Hash,
  Mail,
  Pencil,
  Phone,
  Wallet,
  X,
} from 'lucide-react';
import {
  formatDateLongId,
  formatRupiah,
  getInitials,
  STATUS_BADGE_CLASSES,
} from '@/lib/formatters';
import type { Employee } from '@/types/employee';

interface EmployeeDetailModalProps {
  employee: Employee | null;
  onClose: () => void;
  onEdit: (employee: Employee) => void;
}

export function EmployeeDetailModal({
  employee,
  onClose,
  onEdit,
}: EmployeeDetailModalProps) {
  useEffect(() => {
    if (!employee) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [employee, onClose]);

  if (!employee) return null;

  const detailItems = [
    {
      label: 'Nomor Induk Pegawai (NIP)',
      value: employee.nip,
      icon: Hash,
      isMono: true,
    },
    {
      label: 'Departemen',
      value: employee.departemen,
      icon: Building,
    },
    {
      label: 'Jabatan',
      value: employee.jabatan,
      icon: Briefcase,
    },
    {
      label: 'Tanggal Masuk',
      value: formatDateLongId(employee.tanggalMasuk),
      icon: CalendarDays,
    },
    {
      label: 'Email Perusahaan',
      value: employee.email,
      icon: Mail,
    },
    {
      label: 'Nomor Telepon',
      value: employee.telepon,
      icon: Phone,
    },
    {
      label: 'Gaji Bulanan',
      value: formatRupiah(employee.gaji),
      icon: Wallet,
      highlight: true,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <div
        className="flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-slate-200 bg-slate-50/70 px-6 py-5 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-lg font-bold text-white shadow-md shadow-indigo-600/20">
              {getInitials(employee.nama)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="detail-modal-title"
                  className="text-lg font-bold text-slate-900 dark:text-slate-100"
                >
                  {employee.nama}
                </h2>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    STATUS_BADGE_CLASSES[employee.status]
                  }`}
                >
                  {employee.status}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                {employee.jabatan} • {employee.departemen}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail karyawan"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-200/60 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {detailItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`rounded-xl border border-slate-200/90 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-800/40 ${
                    item.highlight ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Icon className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
                    <span>{item.label}</span>
                  </div>
                  <p
                    className={`mt-1.5 break-all text-sm font-semibold ${
                      item.isMono ? 'font-mono' : ''
                    } ${
                      item.highlight
                        ? 'text-base text-indigo-700 dark:text-indigo-300'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-slate-200 px-6 py-4 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={() => onEdit(employee)}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 dark:hover:bg-indigo-500"
          >
            <Pencil className="h-4 w-4" />
            <span>Edit Data</span>
          </button>
        </div>
      </div>
    </div>
  );
}
