import { formatDelta } from '../lib/format';

interface StatCardProps {
  label: string;
  value: string;
  delta: number;
  icon: string;
}

export function StatCard({ label, value, delta, icon }: StatCardProps) {
  const positive = delta >= 0;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-500">{label}</span>
        <span className="text-xl">{icon}</span>
      </div>
      <div className="mt-3 text-2xl font-bold text-slate-900">{value}</div>
      <div
        className={`mt-2 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
          positive ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
        }`}
      >
        {formatDelta(delta)} <span className="ml-1 text-slate-400">前月比</span>
      </div>
    </div>
  );
}
