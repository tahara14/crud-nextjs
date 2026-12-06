'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { UserPlus, UserRoundCog, X } from 'lucide-react';
import { formatRupiah } from '@/lib/formatters';
import {
  DEPARTMENTS,
  EMPLOYEE_STATUSES,
  type Department,
  type Employee,
  type EmployeeFormData,
  type EmployeeStatus,
} from '@/types/employee';

interface EmployeeModalProps {
  mode: 'create' | 'edit';
  initialEmployee?: Employee;
  suggestedNip: string;
  isNipDuplicate: (nip: string, excludeId?: string) => boolean;
  onSubmit: (data: EmployeeFormData) => void;
  onClose: () => void;
}

interface FormValues {
  nip: string;
  nama: string;
  email: string;
  telepon: string;
  departemen: Department;
  jabatan: string;
  status: EmployeeStatus;
  tanggalMasuk: string;
  gaji: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function EmployeeModal({
  mode,
  initialEmployee,
  suggestedNip,
  isNipDuplicate,
  onSubmit,
  onClose,
}: EmployeeModalProps) {
  const [values, setValues] = useState<FormValues>(() =>
    initialEmployee
      ? {
          nip: initialEmployee.nip,
          nama: initialEmployee.nama,
          email: initialEmployee.email,
          telepon: initialEmployee.telepon,
          departemen: initialEmployee.departemen,
          jabatan: initialEmployee.jabatan,
          status: initialEmployee.status,
          tanggalMasuk: initialEmployee.tanggalMasuk,
          gaji: String(initialEmployee.gaji),
        }
      : {
          nip: suggestedNip,
          nama: '',
          email: '',
          telepon: '',
          departemen: 'IT',
          jabatan: '',
          status: 'Aktif',
          tanggalMasuk: getTodayIso(),
          gaji: '',
        }
  );

  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleFieldChange = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    const trimmedNip = values.nip.trim();
    if (!trimmedNip) {
      nextErrors.nip = 'NIP wajib diisi.';
    } else if (isNipDuplicate(trimmedNip, initialEmployee?.id)) {
      nextErrors.nip = 'NIP sudah digunakan oleh karyawan lain.';
    }

    if (!values.nama.trim()) {
      nextErrors.nama = 'Nama lengkap wajib diisi.';
    }

    const trimmedEmail = values.email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Email wajib diisi.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Format email tidak valid.';
    }

    const trimmedPhone = values.telepon.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (!trimmedPhone) {
      nextErrors.telepon = 'Nomor telepon wajib diisi.';
    } else if (
      !/^[0-9+\-\s()]+$/.test(trimmedPhone) ||
      digitsOnly.length < 8 ||
      digitsOnly.length > 15
    ) {
      nextErrors.telepon =
        'Nomor telepon harus berisi 8–15 digit angka yang valid.';
    }

    if (!values.jabatan.trim()) {
      nextErrors.jabatan = 'Jabatan wajib diisi.';
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.tanggalMasuk)) {
      nextErrors.tanggalMasuk = 'Tanggal masuk wajib diisi.';
    }

    const parsedSalary = Number(values.gaji);
    if (!values.gaji.trim()) {
      nextErrors.gaji = 'Gaji bulanan wajib diisi.';
    } else if (!Number.isFinite(parsedSalary) || parsedSalary <= 0) {
      nextErrors.gaji = 'Gaji harus berupa angka lebih dari 0.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit({
      nip: values.nip.trim().toUpperCase(),
      nama: values.nama.trim(),
      email: values.email.trim(),
      telepon: values.telepon.trim(),
      departemen: values.departemen,
      jabatan: values.jabatan.trim(),
      status: values.status,
      tanggalMasuk: values.tanggalMasuk,
      gaji: Math.round(Number(values.gaji)),
    });
  };

  const numericSalary = Number(values.gaji);
  const salaryPreview =
    values.gaji.trim() !== '' && Number.isFinite(numericSalary) && numericSalary > 0
      ? formatRupiah(numericSalary)
      : null;

  const inputBaseClass = (hasError: boolean) =>
    `w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors bg-white text-slate-900 placeholder:text-slate-400 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 ${
      hasError
        ? 'border-rose-500 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'
        : 'border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:focus:border-indigo-400'
    }`;

  const isEdit = mode === 'edit';
  const HeaderIcon = isEdit ? UserRoundCog : UserPlus;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="employee-modal-title"
    >
      <div
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
              <HeaderIcon className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="employee-modal-title"
                className="text-base font-bold text-slate-900 dark:text-slate-100"
              >
                {isEdit ? 'Edit Data Karyawan' : 'Tambah Karyawan Baru'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isEdit
                  ? 'Perbarui informasi profil dan kepegawaian karyawan.'
                  : 'Lengkapi seluruh data karyawan di bawah ini.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="overflow-y-auto px-6 py-5"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="emp-nip"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                NIP <span className="text-rose-500">*</span>
              </label>
              <input
                id="emp-nip"
                type="text"
                placeholder="Contoh: EMP-013"
                value={values.nip}
                onChange={(e) => handleFieldChange('nip', e.target.value)}
                className={`${inputBaseClass(Boolean(errors.nip))} font-mono uppercase`}
              />
              {errors.nip && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.nip}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="emp-nama"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Nama Lengkap <span className="text-rose-500">*</span>
              </label>
              <input
                id="emp-nama"
                type="text"
                placeholder="Contoh: Agus Pratama"
                value={values.nama}
                onChange={(e) => handleFieldChange('nama', e.target.value)}
                className={inputBaseClass(Boolean(errors.nama))}
              />
              {errors.nama && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.nama}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="emp-email"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Email <span className="text-rose-500">*</span>
              </label>
              <input
                id="emp-email"
                type="email"
                placeholder="nama@karyahub.co.id"
                value={values.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                className={inputBaseClass(Boolean(errors.email))}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="emp-telepon"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Nomor Telepon <span className="text-rose-500">*</span>
              </label>
              <input
                id="emp-telepon"
                type="tel"
                placeholder="0812-3456-7890"
                value={values.telepon}
                onChange={(e) => handleFieldChange('telepon', e.target.value)}
                className={inputBaseClass(Boolean(errors.telepon))}
              />
              {errors.telepon && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.telepon}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="emp-departemen"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Departemen <span className="text-rose-500">*</span>
              </label>
              <select
                id="emp-departemen"
                value={values.departemen}
                onChange={(e) =>
                  handleFieldChange('departemen', e.target.value as Department)
                }
                className={inputBaseClass(false)}
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="emp-jabatan"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Jabatan <span className="text-rose-500">*</span>
              </label>
              <input
                id="emp-jabatan"
                type="text"
                placeholder="Contoh: Software Engineer"
                value={values.jabatan}
                onChange={(e) => handleFieldChange('jabatan', e.target.value)}
                className={inputBaseClass(Boolean(errors.jabatan))}
              />
              {errors.jabatan && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.jabatan}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="emp-status"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Status <span className="text-rose-500">*</span>
              </label>
              <select
                id="emp-status"
                value={values.status}
                onChange={(e) =>
                  handleFieldChange('status', e.target.value as EmployeeStatus)
                }
                className={inputBaseClass(false)}
              >
                {EMPLOYEE_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="emp-tanggal"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Tanggal Masuk <span className="text-rose-500">*</span>
              </label>
              <input
                id="emp-tanggal"
                type="date"
                value={values.tanggalMasuk}
                onChange={(e) =>
                  handleFieldChange('tanggalMasuk', e.target.value)
                }
                className={inputBaseClass(Boolean(errors.tanggalMasuk))}
              />
              {errors.tanggalMasuk && (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {errors.tanggalMasuk}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="emp-gaji"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Gaji Bulanan (IDR) <span className="text-rose-500">*</span>
              </label>
              <input
                id="emp-gaji"
                type="number"
                min={1}
                step={50000}
                placeholder="Contoh: 8500000"
                value={values.gaji}
                onChange={(e) => handleFieldChange('gaji', e.target.value)}
                className={inputBaseClass(Boolean(errors.gaji))}
              />
              <div className="mt-1 flex items-center justify-between gap-2">
                {errors.gaji ? (
                  <p className="text-xs text-rose-600 dark:text-rose-400">
                    {errors.gaji}
                  </p>
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {salaryPreview
                      ? `Tampilan format: ${salaryPreview}`
                      : 'Masukkan nominal angka tanpa titik atau koma'}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-500"
            >
              {isEdit ? 'Simpan Perubahan' : 'Tambah Karyawan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
