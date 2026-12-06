'use client';

import type { ReactNode } from 'react';
import { EmployeeProvider } from '@/context/EmployeeContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/context/ToastContext';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <ToastProvider>
        <EmployeeProvider>{children}</EmployeeProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
