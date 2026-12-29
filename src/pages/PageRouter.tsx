import { useContext } from 'react';
import Dashboard from '@/pages/Dashboard';
import Inventory from '@/pages/Inventory';
import Wholesale from '@/pages/Wholesale';
import { Page, SettingsPage } from '@/components/AppShell';
import { LangContext } from '@/context/LangContext';
import { ItemsContext } from '@/context/ItemsContext';

export default function PageRouter({ page, resetItems }: { page: Page; resetItems: () => void }) {
  const { lang, setLang, t } = useContext(LangContext)!;
  const { items, setItems } = useContext(ItemsContext)!;
  const hasDemo = items.some((i) => i.isDemo);

  return (
    <>
      {hasDemo && page !== 'wholesale' && page !== 'settings' && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-sm text-amber-300">
          <span>{t('demo_notice')}</span>
          <button
            onClick={() => setItems((prev) => prev.filter((i) => !i.isDemo))}
            className="rounded-md border border-amber-500/40 px-2.5 py-1 text-xs font-medium hover:bg-amber-500/15 transition-colors"
          >
            {t('clear_demo')}
          </button>
        </div>
      )}
      <div key={page} className="animate-fade-in">
        {page === 'dashboard' && <Dashboard />}
        {page === 'inventory' && <Inventory />}
        {page === 'wholesale' && <Wholesale />}
        {page === 'settings' && (
          <SettingsPage
            lang={lang}
            setLang={setLang}
            itemCount={items.length}
            onReset={() => { if (window.confirm(t('reset_confirm'))) resetItems(); }}
          />
        )}
      </div>
    </>
  );
}
