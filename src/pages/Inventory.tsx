import { useContext, useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, Search, Package, Download } from 'lucide-react';
import { Item, ItemStatus, Condition, CONDITIONS, CATEGORIES, itemCost, itemProfit } from '@/types';
import { exportCsv } from '@/lib/calc';
import { PageHeader, Card, Button, Badge, Modal, Field, inputClass } from '@/components/ui';
import { formatEuro } from '@/lib/storage';
import { ItemsContext } from '@/context/ItemsContext';
import { LangContext } from '@/context/LangContext';

const emptyDraft = {
  brand: '',
  category: CATEGORIES[0] as string,
  size: '',
  condition: 'good' as Condition,
  purchasePrice: '',
  sellingPrice: '',
  extraCosts: '',
  status: 'available' as ItemStatus,
};

type Draft = typeof emptyDraft;

export default function Inventory() {
  const { items, setItems } = useContext(ItemsContext)!;
  const { lang, t } = useContext(LangContext)!;
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [filter, setFilter] = useState<'all' | ItemStatus>('all');
  const [query, setQuery] = useState('');

  const statusLabels: Record<ItemStatus, string> = { available: t('available'), sold: t('sold') };
  const conditionLabels: Record<Condition, string> = {
    new: lang === 'it' ? 'Nuovo' : 'New',
    like_new: lang === 'it' ? 'Come nuovo' : 'Like new',
    good: lang === 'it' ? 'Buono' : 'Good',
    fair: lang === 'it' ? 'Discreto' : 'Fair',
  };

  const filtered = useMemo(() => {
    return items
      .filter((i) => filter === 'all' || i.status === filter)
      .filter((i) => {
        const q = query.trim().toLowerCase();
        if (!q) return true;
        return i.brand.toLowerCase().includes(q) || i.category.toLowerCase().includes(q) || i.size.toLowerCase().includes(q);
      })
      .slice()
      .sort((a, b) => {
        if (a.isDemo !== b.isDemo) return a.isDemo ? 1 : -1;
        if (a.status !== b.status) return a.status === 'sold' ? 1 : -1;
        return a.brand.localeCompare(b.brand);
      });
  }, [items, filter, query]);

  const openAdd = () => {
    setEditingId(null);
    setDraft(emptyDraft);
    setModalOpen(true);
  };

  const openEdit = (it: Item) => {
    setEditingId(it.id);
    setDraft({
      brand: it.brand,
      category: it.category,
      size: it.size,
      condition: it.condition,
      purchasePrice: String(it.purchasePrice),
      sellingPrice: it.sellingPrice ? String(it.sellingPrice) : '',
      extraCosts: it.extraCosts ? String(it.extraCosts) : '',
      status: it.status,
    });
    setModalOpen(true);
  };

  const save = () => {
    const purchasePrice = parseFloat(draft.purchasePrice) || 0;
    const sellingPrice = parseFloat(draft.sellingPrice) || 0;
    const extraCosts = parseFloat(draft.extraCosts) || 0;
    const brand = draft.brand.trim();
    if (!brand || purchasePrice <= 0) return;

    if (editingId) {
      setItems((prev) =>
        prev.map((it) =>
          it.id === editingId
            ? {
                ...it,
                brand,
                category: draft.category,
                size: draft.size.trim(),
                condition: draft.condition,
                purchasePrice,
                sellingPrice,
                extraCosts,
                status: draft.status,
                soldDate: draft.status === 'sold' && !it.soldDate ? new Date().toISOString().slice(0, 10) : it.soldDate,
              }
            : it
        )
      );
    } else {
      const newItem: Item = {
        id: crypto.randomUUID(),
        brand,
        category: draft.category,
        size: draft.size.trim(),
        condition: draft.condition,
        purchasePrice,
        sellingPrice,
        extraCosts,
        status: draft.status,
        soldDate: draft.status === 'sold' ? new Date().toISOString().slice(0, 10) : null,
      };
      setItems((prev) => [newItem, ...prev]);
    }
    setModalOpen(false);
  };

  const remove = (id: string) => {
    if (window.confirm(t('confirm_delete'))) {
      setItems((prev) => prev.filter((i) => i.id !== id));
    }
  };

  const toggleStatus = (it: Item) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === it.id
          ? { ...i, status: i.status === 'sold' ? 'available' : 'sold', soldDate: i.status === 'sold' ? null : new Date().toISOString().slice(0, 10) }
          : i
      )
    );
  };

  const valid = draft.brand.trim() !== '' && (parseFloat(draft.purchasePrice) || 0) > 0;

  const downloadCsv = () => {
    const blob = new Blob([exportCsv(items)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'flippilot-inventory.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalStockValue = items.filter((i) => i.status === 'available').reduce((s, i) => s + itemCost(i), 0);
  const totalProfit = items.reduce((s, i) => s + itemProfit(i), 0);

  return (
    <div className="space-y-5">
      <PageHeader
        title={t('inventory')}
        sub={`${items.length} ${items.length === 1 ? t('item') : t('items')}`}
        action={
          <div className="flex gap-2">
            <Button variant="outline" onClick={downloadCsv} disabled={items.length === 0}>
              <Download size={16} /> CSV
            </Button>
            <Button onClick={openAdd}>
              <Plus size={16} /> {t('add_item')}
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-3">
        <Card className="px-4 py-3">
          <p className="text-xs text-navy-300">{lang === 'it' ? 'Valore magazzino' : 'Stock value'}</p>
          <p className="mt-0.5 text-lg font-bold text-white">{formatEuro(totalStockValue, lang)}</p>
        </Card>
        <Card className="px-4 py-3">
          <p className="text-xs text-navy-300">{t('profit_col')}</p>
          <p className={`mt-0.5 text-lg font-bold ${totalProfit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>{formatEuro(totalProfit, lang)}</p>
        </Card>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Nike, jeans, M…" className={`${inputClass} pl-9`} />
        </div>
        <div className="flex gap-1.5">
          {(['all', 'available', 'sold'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                filter === f ? 'bg-emerald-500 text-navy-950' : 'border border-navy-700 text-navy-300 hover:bg-navy-800'
              }`}
            >
              {f === 'all' ? t('filter_all') : statusLabels[f]}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 py-14 text-center">
          <Package size={32} className="text-navy-600" />
          <p className="text-sm text-navy-300">{t('no_items')}</p>
          <Button onClick={openAdd} variant="outline"><Plus size={16} /> {t('add_item')}</Button>
        </Card>
      ) : (
        <>
          {/* Desktop table */}
          <Card className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-800 text-left text-xs uppercase tracking-wide text-navy-300">
                  <th className="px-4 py-3 font-medium">{t('brand')}</th>
                  <th className="px-4 py-3 font-medium">{t('category')}</th>
                  <th className="px-4 py-3 font-medium">{t('size')}</th>
                  <th className="px-4 py-3 font-medium">{t('condition')}</th>
                  <th className="px-4 py-3 text-right font-medium">{t('cost')}</th>
                  <th className="px-4 py-3 text-right font-medium">{t('revenue')}</th>
                  <th className="px-4 py-3 text-right font-medium">{t('profit_col')}</th>
                  <th className="px-4 py-3 font-medium">{t('status')}</th>
                  <th className="px-4 py-3 text-right font-medium">{t('actions')}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((it) => (
                  <tr key={it.id} className="border-b border-navy-800/60 last:border-0 hover:bg-navy-800/30 transition-colors">
                    <td className="px-4 py-3 font-medium text-white">
                      {it.brand}
                      {it.isDemo && <span className="ml-2"><Badge tone="amber">Demo</Badge></span>}
                    </td>
                    <td className="px-4 py-3 capitalize text-navy-200">{it.category}</td>
                    <td className="px-4 py-3 text-navy-200">{it.size || '—'}</td>
                    <td className="px-4 py-3 text-navy-200">{conditionLabels[it.condition]}</td>
                    <td className="px-4 py-3 text-right text-navy-200">{formatEuro(itemCost(it), lang)}</td>
                    <td className="px-4 py-3 text-right text-navy-200">{it.status === 'sold' ? formatEuro(it.sellingPrice, lang) : '—'}</td>
                    <td className={`px-4 py-3 text-right font-medium ${it.status === 'sold' ? (itemProfit(it) >= 0 ? 'text-emerald-400' : 'text-red-400') : 'text-navy-400'}`}>
                      {it.status === 'sold' ? formatEuro(itemProfit(it), lang) : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => toggleStatus(it)} title={t('status')}>
                        <Badge tone={it.status === 'sold' ? 'navy' : 'emerald'}>{statusLabels[it.status]}</Badge>
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => openEdit(it)} className="rounded-lg p-1.5 text-navy-300 hover:bg-navy-700 hover:text-white transition-colors" aria-label={t('edit_item')}>
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => remove(it.id)} className="rounded-lg p-1.5 text-navy-300 hover:bg-red-500/10 hover:text-red-400 transition-colors" aria-label={t('delete_item')}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          {/* Mobile cards */}
          <div className="grid gap-3 md:hidden">
            {filtered.map((it) => (
              <Card key={it.id} className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="flex items-center gap-2 font-semibold text-white">
                      {it.brand}
                      {it.isDemo && <Badge tone="amber">Demo</Badge>}
                    </p>
                    <p className="mt-0.5 text-xs capitalize text-navy-300">
                      {it.category}{it.size ? ` · ${it.size}` : ''} · {conditionLabels[it.condition]}
                    </p>
                  </div>
                  <button onClick={() => toggleStatus(it)}>
                    <Badge tone={it.status === 'sold' ? 'navy' : 'emerald'}>{statusLabels[it.status]}</Badge>
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-[11px] text-navy-300">{t('cost')}</p>
                    <p className="text-sm font-medium text-navy-100">{formatEuro(itemCost(it), lang)}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-navy-300">{t('revenue')}</p>
                    <p className="text-sm font-medium text-navy-100">{it.status === 'sold' ? formatEuro(it.sellingPrice, lang) : '—'}</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-navy-300">{t('profit_col')}</p>
                    <p className={`text-sm font-medium ${it.status === 'sold' ? (itemProfit(it) >= 0 ? 'text-emerald-400' : 'text-red-400') : 'text-navy-400'}`}>
                      {it.status === 'sold' ? formatEuro(itemProfit(it), lang) : '—'}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex justify-end gap-2">
                  <Button variant="ghost" onClick={() => openEdit(it)}><Pencil size={14} /> {t('edit_item')}</Button>
                  <Button variant="danger" onClick={() => remove(it.id)}><Trash2 size={14} /> {t('delete_item')}</Button>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      {modalOpen && (
        <Modal title={editingId ? t('edit_item') : t('add_item')} onClose={() => setModalOpen(false)}>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label={t('brand')}>
              <input className={inputClass} value={draft.brand} onChange={(e) => setDraft({ ...draft, brand: e.target.value })} placeholder="Nike" />
            </Field>
            <Field label={t('category')}>
              <select className={inputClass} value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>
                {CATEGORIES.map((c) => <option key={c} value={c} className="capitalize">{c.replace('_', ' ')}</option>)}
              </select>
            </Field>
            <Field label={t('size')}>
              <input className={inputClass} value={draft.size} onChange={(e) => setDraft({ ...draft, size: e.target.value })} placeholder="M / 32 / 43" />
            </Field>
            <Field label={t('condition')}>
              <select className={inputClass} value={draft.condition} onChange={(e) => setDraft({ ...draft, condition: e.target.value as Condition })}>
                {CONDITIONS.map((c) => <option key={c} value={c}>{conditionLabels[c]}</option>)}
              </select>
            </Field>
            <Field label={t('purchase_price')}>
              <input type="number" min="0" step="0.01" inputMode="decimal" className={inputClass} value={draft.purchasePrice} onChange={(e) => setDraft({ ...draft, purchasePrice: e.target.value })} placeholder="8.00" />
            </Field>
            <Field label={t('extra_costs')}>
              <input type="number" min="0" step="0.01" inputMode="decimal" className={inputClass} value={draft.extraCosts} onChange={(e) => setDraft({ ...draft, extraCosts: e.target.value })} placeholder="0.00" />
            </Field>
            <Field label={t('selling_price')}>
              <input type="number" min="0" step="0.01" inputMode="decimal" className={inputClass} value={draft.sellingPrice} onChange={(e) => setDraft({ ...draft, sellingPrice: e.target.value })} placeholder="35.00" />
            </Field>
            <Field label={t('status')}>
              <select className={inputClass} value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as ItemStatus })}>
                <option value="available">{t('available')}</option>
                <option value="sold">{t('sold')}</option>
              </select>
            </Field>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>{t('cancel')}</Button>
            <Button onClick={save} disabled={!valid}>{t('save')}</Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
