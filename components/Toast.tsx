'use client';

import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useToast } from '@/hooks/useToast';
import type { ToastType } from '@/context/ToastContext';

const TOAST_STYLES: Record<
  ToastType,
  {
    container: string;
    iconColor: string;
    Icon: typeof CheckCircle2;
  }
> = {
  success: {
    container:
      'border-emerald-200 bg-white text-slate-900 dark:border-emerald-800/70 dark:bg-slate-900 dark:text-slate-100',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    Icon: CheckCircle2,
  },
  info: {
    container:
      'border-indigo-200 bg-white text-slate-900 dark:border-indigo-800/70 dark:bg-slate-900 dark:text-slate-100',
    iconColor: 'text-indigo-600 dark:text-indigo-400',
    Icon: Info,
  },
  error: {
    container:
      'border-rose-200 bg-white text-slate-900 dark:border-rose-800/70 dark:bg-slate-900 dark:text-slate-100',
    iconColor: 'text-rose-600 dark:text-rose-400',
    Icon: AlertCircle,
  },
};

export function Toast() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex w-[calc(100vw-2.5rem)] max-w-sm flex-col gap-2.5"
    >
      {toasts.map((toast) => {
        const style = TOAST_STYLES[toast.type];
        const Icon = style.Icon;
        return (
          <div
            key={toast.id}
            role="status"
            className={`flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg shadow-slate-900/10 transition-all dark:shadow-black/40 ${style.container}`}
          >
            <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${style.iconColor}`} />
            <p className="flex-1 text-sm font-medium leading-snug">
              {toast.message}
            </p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Tutup notifikasi"
              className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
