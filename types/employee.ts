export type Department =
  | 'IT'
  | 'HRD'
  | 'Finance'
  | 'Marketing'
  | 'Operasional';

export type EmployeeStatus = 'Aktif' | 'Cuti' | 'Resign';

export interface Employee {
  id: string;
  nip: string;
  nama: string;
  email: string;
  telepon: string;
  departemen: Department;
  jabatan: string;
  status: EmployeeStatus;
  tanggalMasuk: string;
  gaji: number;
}

export type EmployeeFormData = Omit<Employee, 'id'>;

export const DEPARTMENTS: Department[] = [
  'IT',
  'HRD',
  'Finance',
  'Marketing',
  'Operasional',
];

export const EMPLOYEE_STATUSES: EmployeeStatus[] = ['Aktif', 'Cuti', 'Resign'];
