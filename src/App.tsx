import { useMemo, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { StatCard } from './components/StatCard';
import { RevenueChart } from './components/RevenueChart';
import { OrdersBarChart } from './components/OrdersBarChart';
import { CategoryPieChart } from './components/CategoryPieChart';
import { RecentOrdersTable } from './components/RecentOrdersTable';
import { CATEGORY_SALES, RECENT_ORDERS, getRevenueByPeriod } from './data/mock';
import { formatYen } from './lib/format';

const PERIODS = [
  { months: 6, label: '6か月' },
  { months: 12, label: '12か月' },
];

function App() {
  const [months, setMonths] = useState(12);
  const revenue = useMemo(() => getRevenueByPeriod(months), [months]);

  const kpis = useMemo(() => {
    const totalRevenue = revenue.reduce((sum, r) => sum + r.revenue, 0);
    const totalOrders = revenue.reduce((sum, r) => sum + r.orders, 0);
    const avg = totalOrders ? Math.round(totalRevenue / totalOrders) : 0;

    const last = revenue[revenue.length - 1];
    const prev = revenue[revenue.length - 2];
    const pct = (a: number, b: number) => (b ? ((a - b) / b) * 100 : 0);

    return {
      totalRevenue,
      totalOrders,
      avg,
      revDelta: prev ? pct(last.revenue, prev.revenue) : 0,
      ordDelta: prev ? pct(last.orders, prev.orders) : 0,
      avgDelta:
        prev && prev.orders && last.orders
          ? pct(last.revenue / last.orders, prev.revenue / prev.orders)
          : 0,
    };
  }, [revenue]);

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">ダッシュボード</h1>
            <p className="mt-1 text-sm text-slate-500">売上と注文の状況を可視化します。</p>
          </div>
          <div className="flex rounded-lg border border-slate-200 bg-white p-1 shadow-sm">
            {PERIODS.map((p) => (
              <button
                key={p.months}
                onClick={() => setMonths(p.months)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                  months === p.months
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="総売上" value={formatYen(kpis.totalRevenue)} delta={kpis.revDelta} icon="💰" />
          <StatCard label="注文数" value={`${kpis.totalOrders.toLocaleString('ja-JP')}件`} delta={kpis.ordDelta} icon="🛍️" />
          <StatCard label="平均注文単価" value={formatYen(kpis.avg)} delta={kpis.avgDelta} icon="📊" />
          <StatCard label="コンバージョン率" value="3.2%" delta={0.4} icon="🎯" />
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RevenueChart data={revenue} />
          </div>
          <CategoryPieChart data={CATEGORY_SALES} />
        </div>

        <div className="mt-4">
          <OrdersBarChart data={revenue} />
        </div>

        <div className="mt-4">
          <RecentOrdersTable orders={RECENT_ORDERS} />
        </div>

        <footer className="mt-8 text-center text-xs text-slate-400">
          © 2026 Insight Dashboard — ポートフォリオ用デモアプリ
        </footer>
      </main>
    </div>
  );
}

export default App;
