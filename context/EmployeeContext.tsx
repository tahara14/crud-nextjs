'use client';

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { SEED_EMPLOYEES } from '@/data/seedEmployees';
import { generateEmployeeId } from '@/lib/formatters';
import {
  DEPARTMENTS,
  EMPLOYEE_STATUSES,
  type Department,
  type Employee,
  type EmployeeFormData,
  type EmployeeStatus,
} from '@/types/employee';

const STORAGE_KEY = 'karyahub_employees_v1';

interface EmployeeContextValue {
  employees: Employee[];
  isLoading: boolean;
  addEmployee: (data: EmployeeFormData) => Employee;
  updateEmployee: (id: string, data: EmployeeFormData) => void;
  deleteEmployee: (id: string) => void;
  resetDummyData: () => void;
  isNipDuplicate: (nip: string, excludeId?: string) => boolean;
}

export const EmployeeContext = createContext<EmployeeContextValue | undefined>(
  undefined
);

function isValidEmployee(item: unknown): item is Employee {
  if (!item || typeof item !== 'object') return false;
  const record = item as Record<string, unknown>;
  return (
    typeof record.id === 'string' &&
    typeof record.nip === 'string' &&
    typeof record.nama === 'string' &&
    typeof record.email === 'string' &&
    typeof record.telepon === 'string' &&
    typeof record.departemen === 'string' &&
    DEPARTMENTS.includes(record.departemen as Department) &&
    typeof record.jabatan === 'string' &&
    typeof record.status === 'string' &&
    EMPLOYEE_STATUSES.includes(record.status as EmployeeStatus) &&
    typeof record.tanggalMasuk === 'string' &&
    typeof record.gaji === 'number' &&
    Number.isFinite(record.gaji)
  );
}

function saveEmployeesToStorage(list: Employee[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota/access errors
  }
}

function loadOrSeedEmployees(): Employee[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      const seeded = SEED_EMPLOYEES.map((emp) => ({ ...emp }));
      saveEmployeesToStorage(seeded);
      return seeded;
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      const seeded = SEED_EMPLOYEES.map((emp) => ({ ...emp }));
      saveEmployeesToStorage(seeded);
      return seeded;
    }

    const validItems = parsed.filter(isValidEmployee);
    if (parsed.length > 0 && validItems.length === 0) {
      const seeded = SEED_EMPLOYEES.map((emp) => ({ ...emp }));
      saveEmployeesToStorage(seeded);
      return seeded;
    }

    return validItems;
  } catch {
    const seeded = SEED_EMPLOYEES.map((emp) => ({ ...emp }));
    saveEmployeesToStorage(seeded);
    return seeded;
  }
}

export function EmployeeProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const frameId = window.requestAnimationFrame(() => {
      if (cancelled) return;
      const initialData = loadOrSeedEmployees();
      setEmployees(initialData);
      setIsLoading(false);
    });

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      setEmployees(loadOrSeedEmployees());
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const addEmployee = useCallback((data: EmployeeFormData): Employee => {
    const newEmployee: Employee = {
      ...data,
      id: generateEmployeeId(),
      nip: data.nip.trim().toUpperCase(),
      nama: data.nama.trim(),
      email: data.email.trim(),
      telepon: data.telepon.trim(),
      jabatan: data.jabatan.trim(),
    };

    setEmployees((prev) => {
      const next = [newEmployee, ...prev];
      saveEmployeesToStorage(next);
      return next;
    });

    return newEmployee;
  }, []);

  const updateEmployee = useCallback((id: string, data: EmployeeFormData) => {
    setEmployees((prev) => {
      const next = prev.map((emp) =>
        emp.id === id
          ? {
              ...data,
              id,
              nip: data.nip.trim().toUpperCase(),
              nama: data.nama.trim(),
              email: data.email.trim(),
              telepon: data.telepon.trim(),
              jabatan: data.jabatan.trim(),
            }
          : emp
      );
      saveEmployeesToStorage(next);
      return next;
    });
  }, []);

  const deleteEmployee = useCallback((id: string) => {
    setEmployees((prev) => {
      const next = prev.filter((emp) => emp.id !== id);
      saveEmployeesToStorage(next);
      return next;
    });
  }, []);

  const resetDummyData = useCallback(() => {
    const seeded = SEED_EMPLOYEES.map((emp) => ({ ...emp }));
    saveEmployeesToStorage(seeded);
    setEmployees(seeded);
  }, []);

  const isNipDuplicate = useCallback(
    (nip: string, excludeId?: string) => {
      const normalized = nip.trim().toLowerCase();
      if (!normalized) return false;
      return employees.some(
        (emp) =>
          emp.id !== excludeId && emp.nip.trim().toLowerCase() === normalized
      );
    },
    [employees]
  );

  const value = useMemo(
    () => ({
      employees,
      isLoading,
      addEmployee,
      updateEmployee,
      deleteEmployee,
      resetDummyData,
      isNipDuplicate,
    }),
    [
      employees,
      isLoading,
      addEmployee,
      updateEmployee,
      deleteEmployee,
      resetDummyData,
      isNipDuplicate,
    ]
  );

  return (
    <EmployeeContext.Provider value={value}>
      {children}
    </EmployeeContext.Provider>
  );
}
