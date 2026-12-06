import type { Metadata } from 'next';
import { EmployeesView } from '@/components/EmployeesView';

export const metadata: Metadata = {
  title: 'Data Karyawan',
};

export default function KaryawanPage() {
  return <EmployeesView />;
}
