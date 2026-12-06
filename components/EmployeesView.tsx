'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { ConfirmModal } from '@/components/ConfirmModal';
import { EmployeeDetailModal } from '@/components/EmployeeDetailModal';
import { EmployeeModal } from '@/components/EmployeeModal';
import { EmployeeTable } from '@/components/EmployeeTable';
import { useEmployees } from '@/hooks/useEmployees';
import { useToast } from '@/hooks/useToast';
import { getNextNipSuggestion } from '@/lib/formatters';
import type { Employee, EmployeeFormData } from '@/types/employee';

type FormModalState =
  | { open: false }
  | { open: true; mode: 'create' }
  | { open: true; mode: 'edit'; employee: Employee };

export function EmployeesView() {
  const {
    employees,
    isLoading,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    isNipDuplicate,
  } = useEmployees();
  const { showToast } = useToast();

  const [formModal, setFormModal] = useState<FormModalState>({ open: false });
  const [detailEmployee, setDetailEmployee] = useState<Employee | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Employee | null>(null);

  const handleOpenCreate = () => {
    setFormModal({ open: true, mode: 'create' });
  };

  const handleOpenEdit = (employee: Employee) => {
    setDetailEmployee(null);
    setFormModal({ open: true, mode: 'edit', employee });
  };

  const handleFormSubmit = (data: EmployeeFormData) => {
    if (!formModal.open) return;

    if (formModal.mode === 'create') {
      addEmployee(data);
      setFormModal({ open: false });
      showToast(`Karyawan "${data.nama}" berhasil ditambahkan.`, 'success');
    } else {
      updateEmployee(formModal.employee.id, data);
      setFormModal({ open: false });
      showToast(`Data "${data.nama}" berhasil diperbarui.`, 'success');
    }
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const deletedName = deleteTarget.nama;
    deleteEmployee(deleteTarget.id);
    setDeleteTarget(null);
    showToast(`Data karyawan "${deletedName}" berhasil dihapus.`, 'success');
  };

  if (isLoading) {
    return (
      <div className="space-y-5">
        <div className="h-16 animate-pulse rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
        <div className="h-96 animate-pulse rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Daftar Seluruh Karyawan
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Total tercatat{' '}
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
              {employees.length} karyawan
            </span>{' '}
            di penyimpanan lokal browser.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenCreate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 dark:hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Karyawan</span>
        </button>
      </div>

      <EmployeeTable
        employees={employees}
        onAdd={handleOpenCreate}
        onView={(employee) => setDetailEmployee(employee)}
        onEdit={handleOpenEdit}
        onDelete={(employee) => setDeleteTarget(employee)}
      />

      {formModal.open && (
        <EmployeeModal
          key={
            formModal.mode === 'edit' ? formModal.employee.id : 'create-modal'
          }
          mode={formModal.mode}
          initialEmployee={
            formModal.mode === 'edit' ? formModal.employee : undefined
          }
          suggestedNip={getNextNipSuggestion(employees)}
          isNipDuplicate={isNipDuplicate}
          onSubmit={handleFormSubmit}
          onClose={() => setFormModal({ open: false })}
        />
      )}

      <EmployeeDetailModal
        employee={detailEmployee}
        onClose={() => setDetailEmployee(null)}
        onEdit={handleOpenEdit}
      />

      <ConfirmModal
        isOpen={deleteTarget !== null}
        title="Hapus Data Karyawan?"
        description={
          deleteTarget
            ? `Apakah Anda yakin ingin menghapus data karyawan "${deleteTarget.nama}" (${deleteTarget.nip})? Tindakan ini tidak dapat dibatalkan.`
            : ''
        }
        confirmLabel="Ya, Hapus"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
