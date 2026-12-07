const NAV_ITEMS = [
  { icon: '📊', label: 'ダッシュボード', active: true },
  { icon: '🛍️', label: '注文管理', active: false },
  { icon: '📦', label: '商品', active: false },
  { icon: '👥', label: '顧客', active: false },
  { icon: '⚙️', label: '設定', active: false },
];

export function Sidebar() {
  return (
    <aside className="hidden w-56 shrink-0 flex-col bg-slate-900 p-4 text-slate-100 lg:flex">
      <div className="px-2 py-3 text-lg font-bold">📈 Insight</div>
      <nav className="mt-4 flex flex-col gap-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
              item.active ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
      <div className="mt-auto rounded-lg bg-slate-800 p-3 text-xs text-slate-400">
        ポートフォリオ用デモ<br />ダッシュボードUI
      </div>
    </aside>
  );
}
