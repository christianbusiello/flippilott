import { useContext, useMemo, useState } from 'react';
import { Calculator, TrendingUp, TrendingDown, Scale, Target } from 'lucide-react';
import { PageHeader, Card, Button, Field, inputClass, StatCard } from '@/components/ui';
import { WholesaleInput, computeWholesale } from '@/lib/calc';
import { formatEuro } from '@/lib/storage';
import { ItemsContext } from '@/context/ItemsContext';
import { LangContext } from '@/context/LangContext';

const initialInput: WholesaleInput = {
  weightKg: 10,
  pricePerKg: 5,
  shipping: 20,
  estimatedItems: 25,
  expectedSellPrice: 15,
  sellThroughPct: 70,
  extraExpenses: 0,
};

export default function Wholesale() {
  const { setItems } = useContext(ItemsContext)!;
  const { lang, t } = useContext(LangContext)!;
  const [inp, set_inp] = useState<WholesaleInput>(initialInput);
  const [added, setAdded] = useState(false);

  const result = useMemo(() => computeWholesale(inp), [inp]);

  const set = (key: keyof WholesaleInput) => (e: React.ChangeEvent<HTMLInputElement>) => {
    set_inp({ ...inp, [key]: parseFloat(e.target.value) || 0 });
    setAdded(false);
  };

  const numFields: { key: keyof WholesaleInput; label: string; step?: string }[] = [
    { key: 'weightKg', label: t('weight_kg'), step: '0.1' },
    { key: 'pricePerKg', label: t('price_per_kg'), step: '0.01' },
    { key: 'shipping', label: t('shipping'), step: '0.01' },
    { key: 'estimatedItems', label: t('estimated_items'), step: '1' },
    { key: 'expectedSellPrice', label: t('expected_sell_price'), step: '0.01' },
    { key: 'sellThroughPct', label: t('sell_through'), step: '1' },
    { key: 'extraExpenses', label: t('additional_expenses'), step: '0.01' },
  ];

  const addToInventory = () => {
    if (!setItems) return;
    // Adds a single "bundle lot" placeholder item representing the bundle investment
    const lot = {
      id: crypto.randomUUID(),
      brand: lang === 'it' ? `Lotto ${inp.weightKg}kg` : `${inp.weightKg}kg bundle`,
      category: 'bundle_lot',
      size: `${inp.estimatedItems}×`,
      condition: 'good' as const,
      purchasePrice: Math.round(result.totalInvestment * 100) / 100,
      sellingPrice: 0,
      extraCosts: 0,
      status: 'available' as const,
      soldDate: null,
    };
    setItems((prev) => [lot, ...prev]);
    setAdded(true);
  };

  const profitable = result.estimatedProfit >= 0;

  return (
    <div className="space-y-5">
      <PageHeader title={t('wholesale_title')} sub={t('wholesale_sub')} />

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Inputs */}
        <Card className="p-5">
          <div className="mb-4 flex items-center gap-2">
            <Calculator size={17} className="text-emerald-400" />
            <h2 className="text-sm font-semibold text-white">{lang === 'it' ? 'Parametri del lotto' : 'Bundle parameters'}</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {numFields.map(({ key, label, step }) => (
              <Field key={key} label={label}>
                <input
                  type="number"
                  min="0"
                  step={step}
                  inputMode="decimal"
                  className={inputClass}
                  value={inp[key]}
                  onChange={set(key)}
                />
              </Field>
            ))}
          </div>
          <p className="mt-3 text-xs text-navy-400">{t('unsold_note')}</p>
        </Card>

        {/* Results */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <StatCard label={t('total_investment')} value={formatEuro(result.totalInvestment, lang)} sub={`${t('bundle_cost')}: ${formatEuro(result.bundleCost, lang)}`} />
            <StatCard label={t('estimated_revenue')} value={formatEuro(result.estimatedRevenue, lang)} sub={`${t('expected_sold')}: ${result.expectedSoldItems.toFixed(1)}`} />
          </div>
          <Card className={`p-5 ${profitable ? 'border-emerald-500/30' : 'border-red-500/30'}`}>
            <div className="flex items-center gap-2">
              {profitable ? <TrendingUp size={18} className="text-emerald-400" /> : <TrendingDown size={18} className="text-red-400" />}
              <h2 className="text-sm font-semibold text-white">{t('estimated_profit')}</h2>
            </div>
            <p className={`mt-2 text-3xl font-bold tracking-tight ${profitable ? 'text-emerald-400' : 'text-red-400'}`}>
              {formatEuro(result.estimatedProfit, lang)}
            </p>
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs text-navy-300">
                <span>ROI</span>
                <span className={`font-semibold ${profitable ? 'text-emerald-400' : 'text-red-400'}`}>{result.roi.toFixed(1)}%</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-navy-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${profitable ? 'bg-gradient-to-r from-emerald-600 to-emerald-400' : 'bg-gradient-to-r from-red-600 to-red-400'}`}
                  style={{ width: `${Math.min(Math.abs(result.roi), 100)}%` }}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-navy-400">
                {lang === 'it' ? 'Scala 0–100%: la barra si riempie all\'avvicinarsi del 100% di ROI.' : '0–100% scale: the bar fills as ROI approaches 100%.'}
              </p>
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-center gap-2">
              <Target size={17} className="text-amber-400" />
              <h2 className="text-sm font-semibold text-white">{t('break_even_title')}</h2>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-navy-300">{t('break_even_price')}</p>
                <p className="mt-0.5 text-lg font-semibold text-white">{formatEuro(result.breakEvenPricePerItem, lang)}</p>
              </div>
              <div>
                <p className="text-xs text-navy-300">{t('break_even_items')}</p>
                <p className="mt-0.5 text-lg font-semibold text-white">
                  {result.breakEvenItemsToSell} / {inp.estimatedItems}
                </p>
              </div>
            </div>
          </Card>
          <Button variant="outline" onClick={addToInventory} disabled={result.totalInvestment <= 0} className="w-full">
            <Scale size={16} /> {added ? t('saved') : t('export_item')}
          </Button>
        </div>
      </div>
    </div>
  );
}
