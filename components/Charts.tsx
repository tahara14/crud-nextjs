'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useTheme } from '@/hooks/useTheme';
import {
  DEPARTMENTS,
  EMPLOYEE_STATUSES,
  type Employee,
  type EmployeeStatus,
} from '@/types/employee';

interface ChartsProps {
  employees: Employee[];
}

const STATUS_COLORS: Record<EmployeeStatus, string> = {
  Aktif: '#10b981',
  Cuti: '#f59e0b',
  Resign: '#f43f5e',
};

interface TooltipPayloadItem {
  name?: string;
  value?: number;
  payload?: {
    departemen?: string;
    jumlah?: number;
    name?: string;
    value?: number;
    percent?: number;
  };
}

function DepartmentTooltip({
  active,
  payload,
  isDark,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  isDark: boolean;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div
      className={`rounded-xl border px-3.5 py-2.5 text-xs shadow-lg ${
        isDark
          ? 'border-slate-700 bg-slate-800 text-slate-100'
          : 'border-slate-200 bg-white text-slate-900'
      }`}
    >
      <p className="font-semibold">{item.departemen}</p>
      <p className="mt-0.5 text-indigo-600 dark:text-indigo-400">
        {item.jumlah ?? 0} karyawan
      </p>
    </div>
  );
}

function StatusTooltip({
  active,
  payload,
  total,
  isDark,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  total: number;
  isDark: boolean;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  const count = item.value ?? 0;
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;

  return (
    <div
      className={`rounded-xl border px-3.5 py-2.5 text-xs shadow-lg ${
        isDark
          ? 'border-slate-700 bg-slate-800 text-slate-100'
          : 'border-slate-200 bg-white text-slate-900'
      }`}
    >
      <p className="font-semibold">Status: {item.name}</p>
      <p className="mt-0.5 text-slate-600 dark:text-slate-300">
        {count} karyawan ({pct}%)
      </p>
    </div>
  );
}

export function ChartsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {Array.from({ length: 2 }).map((_, index) => (
        <div
          key={index}
          className="h-92 animate-pulse rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="h-5 w-48 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-2 h-3.5 w-64 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-6 h-64 rounded-xl bg-slate-100 dark:bg-slate-800/60" />
        </div>
      ))}
    </div>
  );
}

export function Charts({ employees }: ChartsProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const departmentData = DEPARTMENTS.map((dept) => ({
    departemen: dept,
    jumlah: employees.filter((emp) => emp.departemen === dept).length,
  }));

  const statusData = EMPLOYEE_STATUSES.map((status) => ({
    name: status,
    value: employees.filter((emp) => emp.status === status).length,
    color: STATUS_COLORS[status],
  }));

  const totalEmployees = employees.length;
  const axisTickColor = isDark ? '#94a3b8' : '#64748b';
  const gridStrokeColor = isDark ? '#1e293b' : '#e2e8f0';

  return (
    <section
      aria-label="Grafik Analitik Karyawan"
      className="grid grid-cols-1 gap-6 lg:grid-cols-2"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Karyawan per Departemen
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Distribusi jumlah karyawan pada masing-masing divisi
          </p>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <BarChart
              data={departmentData}
              margin={{ top: 10, right: 12, left: -16, bottom: 4 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke={gridStrokeColor}
              />
              <XAxis
                dataKey="departemen"
                tick={{ fill: axisTickColor, fontSize: 12 }}
                axisLine={{ stroke: gridStrokeColor }}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fill: axisTickColor, fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{
                  fill: isDark
                    ? 'rgba(99, 102, 241, 0.12)'
                    : 'rgba(99, 102, 241, 0.08)',
                }}
                content={<DepartmentTooltip isDark={isDark} />}
              />
              <Bar
                dataKey="jumlah"
                name="Jumlah Karyawan"
                fill={isDark ? '#818cf8' : '#4f46e5'}
                radius={[8, 8, 0, 0]}
                maxBarSize={48}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Proporsi Status Karyawan
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Perbandingan status aktif, cuti, dan resign saat ini
          </p>
        </div>

        {totalEmployees === 0 ? (
          <div className="flex h-72 items-center justify-center rounded-xl border border-dashed border-slate-200 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
            Belum ada data karyawan untuk ditampilkan.
          </div>
        ) : (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="46%"
                  innerRadius="54%"
                  outerRadius="78%"
                  paddingAngle={3}
                  strokeWidth={0}
                >
                  {statusData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  content={
                    <StatusTooltip total={totalEmployees} isDark={isDark} />
                  }
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  iconType="circle"
                  formatter={(value: string) => (
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {value}
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </section>
  );
}
