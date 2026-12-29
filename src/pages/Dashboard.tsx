import { useContext } from 'react';
import { Euro, TrendingUp, PackageCheck, Percent, Clock, PieChart } from 'lucide-react';
import { PageHeader, StatCard, Card, Chart, Badge } from '@/components/ui';
import { computeStats, monthlySeries, categoryBreakdown, avgMarginPct, recentSales } from '@/lib/calc';
import { formatEuro } from '@/lib/storage';
import { itemProfit } from '@/types';
import { ItemsContext } from '@/context/ItemsContext';
import { LangContext } from '@/context/LangContext';

export default function Dashboard() {
  const { items } = useContext(ItemsContext)!;
  const { lang, t } = useContext(LangContext)!;
  const stats = computeStats(items);
  const series = monthlySeries(items, 6, lang);
  const { slices, colors } = categoryBreakdown(items);
  const margin = avgMarginPct(items);
  const recent = recentSales(items, 5);

  const sold = items.filter((i) => i.status === 'sold');
  const costTotal = sold.reduce((s, i) => s + i.purchasePrice + i.extraCosts, 0);
  const bestCategory = slices[0];

  // Donut geometry (SVG)
  const R = 52;
  const C = 2 * Math.PI * R;
  let acc = 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title={t('dashboard')} sub={t('slogan')} />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        <StatCard label={t('total_revenue')} value={formatEuro(stats.totalRevenue, lang)} />
        <StatCard label={t('realized_profit')} value={formatEuro(stats.realizedProfit, lang)} accent />
        <StatCard label={t('items_sold')} value={String(stats.itemsSold)} />
        <StatCard label={t('available_inventory')} value={String(stats.availableInventory)} sub={`${formatEuro(stats.inventoryValue, lang)} ${lang === 'it' ? 'a costo' : 'at cost'}`} />
        <StatCard label={t('roi')} value={`${stats.roi.toFixed(1)}%`} accent />
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="p-4 sm:p-6 lg:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">{t('sales_chart')}</h2>
            <Badge tone="navy">Beta</Badge>
          </div>
          <Chart data={series} revenueLabel={t('revenue')} profitLabel={t('profit')} />
        </Card>

        <Card className="p-4 sm:p-6 lg:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <PieChart size={16} className="text-emerald-400" />
            <h2 className="text-sm font-semibold text-white">{lang === 'it' ? 'Vendite per categoria' : 'Sales by category'}</h2>
          </div>
          {slices.length === 0 ? (
            <p className="py-8 text-center text-sm text-navy-300">{lang === 'it' ? 'Nessuna vendita registrata.' : 'No sales recorded yet.'}</p>
          ) : (
            <div className="flex items-center gap-5">
              <svg viewBox="0 0 120 120" className="h-32 w-32 shrink-0 -rotate-90">
                <circle cx="60" cy="60" r={R} fill="none" stroke="#243b53" strokeWidth="14" />
                {slices.map((s, i) => {
                  const frac = s.share / 100;
                  const dash = `${frac * C} ${C}`;
                  const offset = -acc;
                  acc += frac * C;
                  return (
                    <circle
                      key={s.category}
                      cx="60" cy="60" r={R} fill="none"
                      stroke={colors[i % colors.length]}
                      strokeWidth="14"
                      strokeDasharray={dash}
                      strokeDashoffset={offset}
                      strokeLinecap="butt"
                    />
                  );
                })}
              </svg>
              <ul className="min-w-0 flex-1 space-y-2">
                {slices.slice(0, 5).map((s, i) => (
                  <li key={s.category} className="flex items-center gap-2 text-sm">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: colors[i % colors.length] }} />
                    <span className="truncate capitalize text-navy-100">{s.category.replace('_', ' ')}</span>
                    <span className="ml-auto shrink-0 font-medium text-white">{s.share.toFixed(0)}%</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-4 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <Clock size={16} className="text-emerald-400" />
            <h2 className="text-sm font-semibold text-white">{lang === 'it' ? 'Vendite recenti' : 'Recent sales'}</h2>
          </div>
          {recent.length === 0 ? (
            <p className="py-6 text-center text-sm text-navy-300">{lang === 'it' ? 'Nessuna vendita ancora.' : 'No sales yet.'}</p>
          ) : (
            <ul className="divide-y divide-navy-800/60">
              {recent.map((it) => (
                <li key={it.id} className="flex items-center gap-3 py-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-sm font-bold uppercase text-emerald-400">
                    {it.brand.slice(0, 2)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-white">{it.brand}</p>
                    <p className="text-xs capitalize text-navy-300">{it.category.replace('_', ' ')} · {it.soldDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-white">{formatEuro(it.sellingPrice, lang)}</p>
                    <p className={`text-xs font-medium ${itemProfit(it) >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      +{formatEuro(itemProfit(it), lang)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2">
          <Card className="flex flex-col justify-between p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400"><Percent size={18} /></span>
            <div className="mt-3">
              <p className="text-xs text-navy-300">{lang === 'it' ? 'Margine medio' : 'Average margin'}</p>
              <p className="mt-0.5 text-2xl font-bold text-white">{margin.toFixed(1)}%</p>
            </div>
          </Card>
          <Card className="flex flex-col justify-between p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-500/10 text-sky-400"><Euro size={18} /></span>
            <div className="mt-3">
              <p className="text-xs text-navy-300">{lang === 'it' ? 'Investito nei venduti' : 'Invested in sold items'}</p>
              <p className="mt-0.5 text-2xl font-bold text-white">{formatEuro(costTotal, lang)}</p>
            </div>
          </Card>
          <Card className="col-span-2 flex items-center gap-3 p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400"><TrendingUp size={18} /></span>
            <div className="min-w-0">
              <p className="text-xs text-navy-300">{lang === 'it' ? 'Categoria migliore' : 'Best category'}</p>
              <p className="truncate text-sm font-semibold text-white">
                {bestCategory
                  ? <span className="capitalize">{bestCategory.category.replace('_', ' ')} — {formatEuro(bestCategory.revenue, lang)}</span>
                  : (lang === 'it' ? 'Registra la prima vendita' : 'Record your first sale')}
              </p>
            </div>
            <PackageCheck size={18} className="ml-auto shrink-0 text-amber-400" />
          </Card>
        </div>
      </div>
    </div>
  );
}
