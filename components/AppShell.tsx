'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { ConfirmModal } from '@/components/ConfirmModal';
import { Navbar } from '@/components/Navbar';
import { Sidebar } from '@/components/Sidebar';
import { Toast } from '@/components/Toast';
import { useEmployees } from '@/hooks/useEmployees';
import { useToast } from '@/hooks/useToast';

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const { resetDummyData } = useEmployees();
  const { showToast } = useToast();

  useEffect(() => {
    if (!mobileSidebarOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileSidebarOpen]);

  const handleConfirmReset = () => {
    resetDummyData();
    setIsResetModalOpen(false);
    showToast('Data berhasil direset ke 12 data karyawan awal.', 'info');
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 lg:h-screen lg:overflow-hidden">
      <Sidebar
        isOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
        onRequestReset={() => setIsResetModalOpen(true)}
      />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <Navbar onOpenSidebar={() => setMobileSidebarOpen(true)} />
        <main className="min-h-0 flex-1 lg:overflow-y-auto">
          <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </main>
      </div>

      <ConfirmModal
        isOpen={isResetModalOpen}
        title="Reset Data Dummy?"
        description="Semua perubahan, penambahan, atau penghapusan data karyawan saat ini akan diganti kembali dengan 12 data karyawan dummy awal."
        confirmLabel="Ya, Reset Data"
        variant="warning"
        onConfirm={handleConfirmReset}
        onCancel={() => setIsResetModalOpen(false)}
      />

      <Toast />
    </div>
  );
}
