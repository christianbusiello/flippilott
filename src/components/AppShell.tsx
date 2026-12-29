import { useContext, useState } from 'react';
import { Plane, LayoutDashboard, Package, Calculator, Settings as SettingsIcon, Menu, X, Globe, LogOut, Trash2 } from 'lucide-react';
import { Card, Button } from '@/components/ui';
import { Lang, TranslationKey } from '@/lib/i18n';
import { LangContext } from '@/context/LangContext';
import { ReactNode } from 'react';

export type Page = 'dashboard' | 'inventory' | 'wholesale' | 'settings';

const NAV: { id: Page; icon: typeof LayoutDashboard; key: TranslationKey }[] = [
  { id: 'dashboard', icon: LayoutDashboard, key: 'nav_dashboard' },
  { id: 'inventory', icon: Package, key: 'nav_inventory' },
  { id: 'wholesale', icon: Calculator, key: 'nav_wholesale' },
  { id: 'settings', icon: SettingsIcon, key: 'nav_settings' },
];

export default function AppShell({ page, setPage, onLogout, children }: { page: Page; setPage: (p: Page) => void; onLogout: () => void; children: ReactNode }) {
  const { lang, setLang, t } = useContext(LangContext)!;
  const [menuOpen, setMenuOpen] = useState(false);

  const nav = (
    <nav className="flex flex-col gap-1">
      {NAV.map(({ id, icon: Icon, key }) => (
        <button
          key={id}
          onClick={() => { setPage(id); setMenuOpen(false); }}
          className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
            page === id ? 'bg-emerald-500/15 text-emerald-400' : 'text-navy-300 hover:bg-navy-800 hover:text-white'
          }`}
        >
          <Icon size={17} /> {t(key)}
        </button>
      ))}
    </nav>
  );

  const brand = (
    <div className="flex items-center gap-2 px-1">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-navy-950">
        <Plane size={17} strokeWidth={2.4} />
      </span>
      <span className="text-lg font-bold tracking-tight text-white">FlipPilot</span>
    </div>
  );

  const langSwitch = (
    <div className="flex items-center gap-1 rounded-lg border border-navy-700 p-1">
      <Globe size={14} className="ml-1.5 text-navy-300" />
      {(['en', 'it'] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`rounded px-2 py-1 text-xs font-semibold uppercase transition-colors ${
            lang === l ? 'bg-emerald-500 text-navy-950' : 'text-navy-300 hover:text-white'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-navy-950">
      {/* Mobile top bar */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-navy-800/60 bg-navy-950/90 px-4 py-3 backdrop-blur lg:hidden">
        {brand}
        <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg p-2 text-navy-200 hover:bg-navy-800" aria-label="Menu">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>
      {menuOpen && (
        <div className="fixed inset-x-0 top-[57px] z-30 border-b border-navy-800 bg-navy-900 p-4 shadow-xl lg:hidden">
          {nav}
          <div className="mt-4 flex items-center justify-between">
            {langSwitch}
            <Button variant="ghost" onClick={onLogout}><LogOut size={15} /> {t('demo_badge')}</Button>
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col justify-between border-r border-navy-800/60 bg-navy-900/50 p-4 lg:flex">
        <div className="space-y-6">
          {brand}
          {nav}
        </div>
        <div className="space-y-3">
          {langSwitch}
          <button onClick={onLogout} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-navy-300 transition-colors hover:bg-navy-800 hover:text-white">
            <LogOut size={15} /> {t('demo_badge')}
          </button>
        </div>
      </aside>

      <main className="px-4 py-6 sm:px-6 lg:ml-60 lg:px-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}

export function SettingsPage({ lang, setLang, itemCount, onReset }: { lang: Lang; setLang: (l: Lang) => void; itemCount: number; onReset: () => void }) {
  const { t } = useContext(LangContext)!;
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold tracking-tight text-white">{t('settings')}</h1>
      <Card className="p-5">
        <h2 className="text-sm font-semibold text-white">{t('language')}</h2>
        <div className="mt-3 flex gap-2">
          {(['en', 'it'] as Lang[]).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                lang === l ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' : 'border-navy-700 text-navy-300 hover:bg-navy-800'
              }`}
            >
              {l === 'en' ? 'English' : 'Italiano'}
            </button>
          ))}
        </div>
      </Card>
      <Card className="p-5">
        <h2 className="text-sm font-semibold text-white">{t('data_note')}</h2>
        <p className="mt-2 text-sm text-navy-300">{itemCount} {itemCount === 1 ? t('item') : t('items')}</p>
        <Button variant="danger" onClick={onReset} className="mt-4"><Trash2 size={15} /> {t('reset_data')}</Button>
      </Card>
    </div>
  );
}
