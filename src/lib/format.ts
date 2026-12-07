/** 数値を日本円表記に整形する */
export function formatYen(amount: number): string {
  return `¥${amount.toLocaleString('ja-JP')}`;
}

/** 大きな金額を万・千で短縮表記する（グラフ軸用） */
export function formatCompact(amount: number): string {
  if (amount >= 10000) return `${(amount / 10000).toFixed(1)}万`;
  if (amount >= 1000) return `${(amount / 1000).toFixed(0)}千`;
  return String(amount);
}

/** 前月比などの増減率を符号付きで整形する */
export function formatDelta(delta: number): string {
  const sign = delta > 0 ? '+' : '';
  return `${sign}${delta.toFixed(1)}%`;
}
