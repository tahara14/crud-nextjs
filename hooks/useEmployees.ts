'use client';

import { useContext } from 'react';
import { EmployeeContext } from '@/context/EmployeeContext';

export function useEmployees() {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error('useEmployees harus digunakan di dalam EmployeeProvider.');
  }
  return context;
}
