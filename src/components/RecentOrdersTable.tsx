import type { OrderStatus, RecentOrder } from '../data/mock';
import { formatYen } from '../lib/format';

const STATUS_MAP: Record<OrderStatus, { label: string; cls: string }> = {
  completed: { label: '完了', cls: 'bg-emerald-100 text-emerald-700' },
  processing: { label: '処理中', cls: 'bg-amber-100 text-amber-700' },
  refunded: { label: '返金', cls: 'bg-rose-100 text-rose-700' },
};

export function RecentOrdersTable({ orders }: { orders: RecentOrder[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 font-semibold text-slate-900">最近の注文</h3>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="text-slate-500">
            <tr className="border-b border-slate-100">
              <th className="pb-3 font-medium">注文番号</th>
              <th className="pb-3 font-medium">顧客</th>
              <th className="pb-3 font-medium">商品</th>
              <th className="pb-3 font-medium">金額</th>
              <th className="pb-3 font-medium">日付</th>
              <th className="pb-3 font-medium">状態</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => {
              const status = STATUS_MAP[order.status];
              return (
                <tr key={order.id} className="hover:bg-slate-50">
                  <td className="py-3 font-medium text-slate-700">{order.id}</td>
                  <td className="py-3 text-slate-700">{order.customer}</td>
                  <td className="py-3 text-slate-500">{order.product}</td>
                  <td className="py-3 font-medium text-slate-900">{formatYen(order.amount)}</td>
                  <td className="py-3 text-slate-500">{order.date}</td>
                  <td className="py-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${status.cls}`}
                    >
                      {status.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
