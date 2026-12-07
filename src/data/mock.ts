// ダッシュボード表示用のモックデータと型定義。
// 実運用ではこの層をAPI呼び出しに差し替える想定。

export interface MonthlyRevenue {
  month: string; // 例: '1月'
  revenue: number;
  orders: number;
}

export interface CategorySales {
  category: string;
  value: number;
  color: string;
}

export type OrderStatus = 'completed' | 'processing' | 'refunded';

export interface RecentOrder {
  id: string;
  customer: string;
  product: string;
  amount: number;
  date: string; // YYYY-MM-DD
  status: OrderStatus;
}

// 直近12か月の売上と注文数
export const MONTHLY_REVENUE: MonthlyRevenue[] = [
  { month: '9月', revenue: 1820000, orders: 412 },
  { month: '10月', revenue: 2010000, orders: 448 },
  { month: '11月', revenue: 2380000, orders: 521 },
  { month: '12月', revenue: 3120000, orders: 690 },
  { month: '1月', revenue: 2240000, orders: 495 },
  { month: '2月', revenue: 2090000, orders: 470 },
  { month: '3月', revenue: 2560000, orders: 558 },
  { month: '4月', revenue: 2410000, orders: 530 },
  { month: '5月', revenue: 2680000, orders: 574 },
  { month: '6月', revenue: 2890000, orders: 612 },
  { month: '7月', revenue: 3050000, orders: 656 },
  { month: '8月', revenue: 3240000, orders: 701 },
];

// カテゴリ別売上構成
export const CATEGORY_SALES: CategorySales[] = [
  { category: 'コーヒー', value: 4200000, color: '#6366f1' },
  { category: 'お茶', value: 2600000, color: '#10b981' },
  { category: '食品', value: 1900000, color: '#f59e0b' },
  { category: 'お菓子', value: 1500000, color: '#f43f5e' },
  { category: '雑貨', value: 1100000, color: '#0ea5e9' },
];

// 最近の注文
export const RECENT_ORDERS: RecentOrder[] = [
  { id: 'ORD-1042', customer: '田中 太郎', product: 'ハンドドリップ コーヒー豆 200g', amount: 2560, date: '2026-08-25', status: 'completed' },
  { id: 'ORD-1041', customer: '佐藤 花子', product: '焼き菓子アソート 12個', amount: 3200, date: '2026-08-25', status: 'processing' },
  { id: 'ORD-1040', customer: '鈴木 一郎', product: 'ドリップポット 600ml', amount: 4500, date: '2026-08-24', status: 'completed' },
  { id: 'ORD-1039', customer: '高橋 美咲', product: 'オーガニック緑茶 50g', amount: 1960, date: '2026-08-24', status: 'refunded' },
  { id: 'ORD-1038', customer: '伊藤 健', product: '天然はちみつ 300g', amount: 1680, date: '2026-08-23', status: 'completed' },
  { id: 'ORD-1037', customer: '渡辺 由美', product: 'フルーツグラノーラ 400g', amount: 1780, date: '2026-08-23', status: 'completed' },
  { id: 'ORD-1036', customer: '山本 大輔', product: '陶器のマグカップ', amount: 4400, date: '2026-08-22', status: 'processing' },
];

/** 期間（月数）で売上データを絞り込む */
export function getRevenueByPeriod(months: number): MonthlyRevenue[] {
  return MONTHLY_REVENUE.slice(-months);
}
