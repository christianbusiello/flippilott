import { Item, itemCost, itemProfit } from '@/types';

export interface DashboardStats {
  totalRevenue: number;
  realizedProfit: number;
  itemsSold: number;
  availableInventory: number;
  inventoryValue: number;
  roi: number;
}

export function computeStats(items: Item[]): DashboardStats {
  const sold = items.filter((i) => i.status === 'sold');
  const available = items.filter((i) => i.status === 'available');
  const totalRevenue = sold.reduce((s, i) => s + i.sellingPrice, 0);
  const totalCost = sold.reduce((s, i) => s + itemCost(i), 0);
  const realizedProfit = sold.reduce((s, i) => s + itemProfit(i), 0);
  return {
    totalRevenue,
    realizedProfit,
    itemsSold: sold.length,
    availableInventory: available.length,
    inventoryValue: available.reduce((s, i) => s + itemCost(i), 0),
    roi: totalCost > 0 ? (realizedProfit / totalCost) * 100 : 0,
  };
}

export interface MonthlyPoint {
  month: string; // YYYY-MM
  label: string;
  revenue: number;
  profit: number;
}

const MONTH_KEYS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function monthlySeries(items: Item[], months = 6, lang = 'en'): MonthlyPoint[] {
  const now = new Date();
  const buckets: MonthlyPoint[] = [];
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = lang === 'it'
      ? d.toLocaleDateString('it-IT', { month: 'short' })
      : MONTH_KEYS[d.getMonth()];
    buckets.push({ month: key, label, revenue: 0, profit: 0 });
  }
  const byKey = new Map(buckets.map((b) => [b.month, b]));
  for (const it of items) {
    if (it.status !== 'sold' || !it.soldDate) continue;
    const key = it.soldDate.slice(0, 7);
    const b = byKey.get(key);
    if (!b) continue;
    b.revenue += it.sellingPrice;
    b.profit += itemProfit(it);
  }
  return buckets;
}

export interface CategorySlice {
  category: string;
  revenue: number;
  profit: number;
  count: number;
  share: number; // % of total revenue
}

const DONUT_COLORS = ['#34d399', '#38bdf8', '#fbbf24', '#f87171', '#a78bfa', '#2dd4bf', '#fb923c'];

export function categoryBreakdown(items: Item[]): { slices: CategorySlice[]; colors: string[] } {
  const sold = items.filter((i) => i.status === 'sold');
  const total = sold.reduce((s, i) => s + i.sellingPrice, 0);
  const byCat = new Map<string, CategorySlice>();
  for (const it of sold) {
    const cur = byCat.get(it.category) ?? { category: it.category, revenue: 0, profit: 0, count: 0, share: 0 };
    cur.revenue += it.sellingPrice;
    cur.profit += itemProfit(it);
    cur.count += 1;
    byCat.set(it.category, cur);
  }
  const slices = [...byCat.values()]
    .sort((a, b) => b.revenue - a.revenue)
    .map((s) => ({ ...s, share: total > 0 ? (s.revenue / total) * 100 : 0 }));
  return { slices, colors: DONUT_COLORS };
}

export function avgMarginPct(items: Item[]): number {
  const sold = items.filter((i) => i.status === 'sold');
  const revenue = sold.reduce((s, i) => s + i.sellingPrice, 0);
  if (revenue === 0) return 0;
  return (sold.reduce((s, i) => s + itemProfit(i), 0) / revenue) * 100;
}

export function recentSales(items: Item[], n = 5): Item[] {
  return items
    .filter((i) => i.status === 'sold' && i.soldDate)
    .sort((a, b) => (a.soldDate! < b.soldDate! ? 1 : -1))
    .slice(0, n);
}

export function exportCsv(items: Item[]): string {
  const head = ['brand', 'category', 'size', 'condition', 'purchase_price', 'extra_costs', 'selling_price', 'status', 'sold_date'];
  const rows = items.map((i) =>
    [i.brand, i.category, i.size, i.condition, i.purchasePrice, i.extraCosts, i.sellingPrice, i.status, i.soldDate ?? '']
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(',')
  );
  return [head.join(','), ...rows].join('\n');
}

export interface WholesaleInput {
  weightKg: number;
  pricePerKg: number;
  shipping: number;
  estimatedItems: number;
  expectedSellPrice: number;
  sellThroughPct: number;
  extraExpenses: number;
}

export interface WholesaleResult {
  bundleCost: number;
  totalInvestment: number;
  expectedSoldItems: number;
  estimatedRevenue: number;
  estimatedProfit: number;
  roi: number;
  breakEvenPricePerItem: number;
  breakEvenItemsToSell: number;
}

export function computeWholesale(inp: WholesaleInput): WholesaleResult {
  const bundleCost = inp.weightKg * inp.pricePerKg;
  const totalInvestment = bundleCost + inp.shipping + inp.extraExpenses;
  const expectedSoldItems = inp.estimatedItems * (inp.sellThroughPct / 100);
  const estimatedRevenue = expectedSoldItems * inp.expectedSellPrice;
  const estimatedProfit = estimatedRevenue - totalInvestment;
  const roi = totalInvestment > 0 ? (estimatedProfit / totalInvestment) * 100 : 0;
  const breakEvenPricePerItem = expectedSoldItems > 0 ? totalInvestment / expectedSoldItems : 0;
  const breakEvenItemsToSell = inp.expectedSellPrice > 0 ? Math.ceil(totalInvestment / inp.expectedSellPrice) : 0;
  return {
    bundleCost,
    totalInvestment,
    expectedSoldItems,
    estimatedRevenue,
    estimatedProfit,
    roi,
    breakEvenPricePerItem,
    breakEvenItemsToSell,
  };
}
